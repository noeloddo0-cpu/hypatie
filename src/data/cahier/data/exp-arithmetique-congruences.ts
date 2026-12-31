import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — exp-arithmetique-congruences (Congruences et arithmétique modulaire). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "exp-arithmetique-congruences-p3-s0": [
    { title: r`Définition de la congruence modulo $n$`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\in\mathbb N^*$. On a $a\equiv b\pmod n$ si et seulement si :`, type: "qcm", options: [r`$n\mid(a-b)$`, r`$n\mid(a+b)$`, r`$a-b=n$`, r`$a+b$ est un multiple de $n$, car la congruence traduit la divisibilité de la somme $a+b$ par $n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écriture de $45$ modulo $7$`, prompt: r`Quel entier $k$ vérifie l'égalité $45=3+7k$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Congruence $38\equiv 3$ modulo $5$`, prompt: r`A-t-on $38\equiv 3\pmod 5$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Trois lectures de $17\equiv 2$ modulo $5$`, prompt: r`Parmi les assertions suivantes, lesquelles sont équivalentes à $17\equiv 2\pmod 5$ ?`, type: "multi", options: [r`$5\mid(17-2)$`, r`$17=2+5k$ pour un certain $k\in\mathbb Z$`, r`$17$ et $2$ ont le même reste dans la division euclidienne par $5$`, r`$5\mid(17+2)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Écriture de $52$ modulo $6$`, prompt: r`Quel entier $k$ vérifie l'égalité $52=4+6k$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Assertion non équivalente`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\in\mathbb N^*$. Laquelle des assertions suivantes n'est pas équivalente aux trois autres ?`, type: "qcm", options: [r`$a\equiv b\pmod n$`, r`$n\mid(a-b)$`, r`$a=b+kn$ pour un certain $k\in\mathbb Z$`, r`$n\mid(a+b)$, car la somme $a+b$ doit être un multiple de $n$ pour que $a$ et $b$ soient congrus`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Écriture de $-17$ modulo $7$`, prompt: r`Quel entier $k$ vérifie l'égalité $-17=4+7k$ ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 2 },
    { title: r`Congruence $-3\equiv 4$ modulo $7$`, prompt: r`A-t-on $-3\equiv 4\pmod 7$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Congruence entre $29$ et $8$ modulo $7$`, prompt: r`Soit $a=29$, $b=8$ et $n=7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$29\equiv 8\pmod 7$`, r`$7\mid 21$`, r`Il existe $k\in\mathbb Z$ tel que $29=8+7k$`, r`$7\mid(29+8)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste commun de $100$ et $37$ modulo $9$`, prompt: r`Quel est le reste commun des divisions euclidiennes de $100$ et de $37$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Écriture de $-39$ modulo $11$`, prompt: r`Quel entier $k$ vérifie l'égalité $-39=5+11k$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Même reste et divisibilité de la différence`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\in\mathbb N^*$. Si $a$ et $b$ ont le même reste $r$ dans la division euclidienne par $n$, alors :`, type: "qcm", options: [r`$a-b=n$`, r`$a=b$`, r`$a-b$ est un multiple de $n$`, r`$a+b$ est un multiple de $n$, car la somme de deux nombres ayant le même reste reste divisible par $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Congruence $2026\equiv 1$ modulo $9$`, prompt: r`A-t-on $2026\equiv 1\pmod 9$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Assertions équivalentes à une congruence`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\in\mathbb N^*$. Quelles assertions sont équivalentes à $a\equiv b\pmod n$ ?`, type: "multi", options: [r`$n\mid(a-b)$`, r`Il existe $k\in\mathbb Z$ tel que $a=b+kn$`, r`$a$ et $b$ ont le même reste dans la division euclidienne par $n$`, r`$n\mid(a+b)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reste de $a-b$ modulo $13$`, prompt: r`Les entiers $a$ et $b$ ont le même reste $6$ dans la division euclidienne par $13$. Quel est le reste de la division euclidienne de $a-b$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Affirmation fausse sur les trois lectures`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\in\mathbb N^*$. Laquelle des affirmations suivantes est fausse ?`, type: "qcm", options: [r`$a\equiv b\pmod n$ si et seulement si $n\mid(a-b)$`, r`$a\equiv b\pmod n$ si et seulement si $n\mid(a+b)$`, r`$a\equiv b\pmod n$ si et seulement s'il existe $k\in\mathbb Z$ tel que $a=b+kn$`, r`$a\equiv b\pmod n$ si et seulement si $a$ et $b$ ont le même reste dans la division euclidienne par $n$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Affirmation fausse pour $17$, $2$ et $5$`, prompt: r`Pour $a=17$, $b=2$ et $n=5$, laquelle des assertions suivantes est fausse ?`, type: "qcm", options: [r`$17\equiv 2\pmod 5$`, r`$17=2+5\times 3$`, r`$5\mid(17-2)$`, r`$5\mid(17+2)$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Congruence $123\equiv -3$ modulo $7$`, prompt: r`A-t-on $123\equiv -3\pmod 7$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Congruence entre $50$ et $14$ modulo $12$`, prompt: r`Soit $a=50$, $b=14$ et $n=12$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$50\equiv 14\pmod{12}$`, r`$12\mid 36$`, r`$50$ et $14$ ont le même reste dans la division euclidienne par $12$`, r`$50=14+12\times 4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Différence multiple de $15$`, prompt: r`On sait que $a\equiv b\pmod{15}$ et que $a-b$ est un multiple de $15$ strictement compris entre $-20$ et $0$. Que vaut $a-b$ ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p3-s1": [
    { title: r`Reste normalisé de $-1$ modulo $6$`, prompt: r`Quel est le reste normalisé de $-1$ modulo $6$, c'est-à-dire l'unique entier $r\in\{0,1,\dots,5\}$ tel que $-1\equiv r\pmod 6$ ?`, type: "qcm", options: [r`$5$`, r`$1$`, r`$-1$`, r`$-1$, car le reste normalisé conserve toujours le signe du nombre dont on cherche le reste`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Réduction de $17$ modulo $6$`, prompt: r`Quel est l'unique entier $r\in\{0,1,\dots,5\}$ tel que $17\equiv r\pmod 6$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Congruence $-7\equiv 2$ modulo $3$`, prompt: r`A-t-on $-7\equiv 2\pmod 3$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Congruences vraies`, prompt: r`Parmi les congruences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$17\equiv 5\pmod 6$`, r`$-1\equiv 5\pmod 6$`, r`$-7\equiv 2\pmod 3$`, r`$10\equiv 1\pmod 5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Réduction de $2026$ modulo $9$`, prompt: r`Quel est l'unique entier $r\in\{0,1,\dots,8\}$ tel que $2026\equiv r\pmod 9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Reste normalisé de $-20$ modulo $7$`, prompt: r`Quel est le reste normalisé de $-20$ modulo $7$, c'est-à-dire l'unique entier $r\in\{0,1,\dots,6\}$ tel que $-20\equiv r\pmod 7$ ?`, type: "qcm", options: [r`$-6$`, r`$6$`, r`$1$`, r`$0$, car $-20$ est un multiple de $7$ lorsque l'on tient compte du signe`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Réduction de $-37$ modulo $8$`, prompt: r`Quel est l'unique entier $r\in\{0,1,\dots,7\}$ tel que $-37\equiv r\pmod 8$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Congruence $10\equiv 0$ modulo $5$`, prompt: r`A-t-on $10\equiv 0\pmod 5$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Réductions de $10$`, prompt: r`Parmi les congruences suivantes concernant l'entier $10$, lesquelles sont vraies ?`, type: "multi", options: [r`$10\equiv 0\pmod 5$`, r`$10\equiv 1\pmod 3$`, r`$10\equiv 2\pmod 4$`, r`$10\equiv 2\pmod 5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Réduction de $100$ modulo $13$`, prompt: r`Quel est l'unique entier $r\in\{0,1,\dots,12\}$ tel que $100\equiv r\pmod{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Réduction de $-100$ modulo $13$`, prompt: r`Quel est l'unique entier $r\in\{0,1,\dots,12\}$ tel que $-100\equiv r\pmod{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste normalisé et congruence`, prompt: r`Soit $a\in\mathbb Z$ et $r$ son reste normalisé modulo $n$, avec $n\ge 2$. Alors :`, type: "qcm", options: [r`$r=n-a$`, r`$r\in\{0,1,\dots,n-1\}$ et $a\equiv r\pmod n$`, r`$r\in\{-n,\dots,-1\}$ et $a\equiv r\pmod n$`, r`$r\in\{1,2,\dots,n\}$ et $a\equiv r\pmod n$, car il faut exclure le reste nul`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Congruence $-100\equiv 4$ modulo $13$`, prompt: r`A-t-on $-100\equiv 4\pmod{13}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Caractérisations du reste normalisé $7$ modulo $11$`, prompt: r`Le reste normalisé de $a$ modulo $11$ est $7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a\equiv 7\pmod{11}$`, r`Il existe $q\in\mathbb Z$ tel que $a=11q+7$`, r`$a-7$ est un multiple de $11$`, r`$a\equiv -7\pmod{11}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Réduction de $2026$ modulo $7$`, prompt: r`Quel est l'unique entier $r\in\{0,1,\dots,6\}$ tel que $2026\equiv r\pmod 7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Reste normalisé de $-2026$ modulo $7$`, prompt: r`Quel est le reste normalisé de $-2026$ modulo $7$, c'est-à-dire l'unique entier $r\in\{0,1,\dots,6\}$ tel que $-2026\equiv r\pmod 7$ ?`, type: "qcm", options: [r`$3$, car il suffit de reprendre le reste de $2026$ par $7$ sans tenir compte du signe`, r`$-3$`, r`$-4$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Reste normalisé de $-1000$ modulo $13$`, prompt: r`Quel est le reste normalisé de $-1000$ modulo $13$, c'est-à-dire l'unique entier $r\in\{0,1,\dots,12\}$ tel que $-1000\equiv r\pmod{13}$ ?`, type: "qcm", options: [r`$12$, car $-1000$ est négatif et le reste doit garder le signe du dividende`, r`$-12$`, r`$1$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Congruence $-2026\equiv 3$ modulo $7$`, prompt: r`A-t-on $-2026\equiv 3\pmod 7$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Entiers congrus à $-1$ modulo $7$`, prompt: r`Soit $a\in\mathbb Z$ tel que $a\equiv -1\pmod 7$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le reste normalisé de $a$ modulo $7$ est $6$`, r`$a\equiv 6\pmod 7$`, r`Il existe $q\in\mathbb Z$ tel que $a=7q+6$`, r`Le reste normalisé de $a$ modulo $7$ est $-1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Reste de $-12345$ par $17$`, prompt: r`Quel est le reste de la division euclidienne de $-12345$ par $17$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p3-s2": [
    { title: r`Relation d'équivalence et congruence`, prompt: r`Pour $n\ge 2$, la relation « être congru modulo $n$ » sur $\mathbb Z$ est :`, type: "qcm", options: [r`réflexive et symétrique, mais pas transitive`, r`symétrique et transitive, mais pas réflexive`, r`réflexive, symétrique et transitive`, r`réflexive et antisymétrique, car la congruence se comporte comme l'égalité dans $\mathbb Z$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de propriétés à vérifier`, prompt: r`Pour montrer que la relation $a\equiv b\pmod n$ est une relation d'équivalence sur $\mathbb Z$, combien de propriétés faut-il vérifier ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Réflexivité modulo $5$`, prompt: r`La relation $a\equiv b\pmod 5$ vérifie-t-elle $a\equiv a\pmod 5$ pour tout $a\in\mathbb Z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés de la congruence modulo $n$`, prompt: r`Soit $n\ge 2$ et $a,b\in\mathbb Z$. Quelles propriétés la relation $a\equiv b\pmod n$ vérifie-t-elle ?`, type: "multi", options: [r`Elle est réflexive`, r`Elle est symétrique`, r`Elle est transitive`, r`Elle est antisymétrique`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Valeur de $k$ dans $17=5+6k$`, prompt: r`Déterminer l'entier $k$ tel que $17=5+6k$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Symétrie de la congruence`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\ge 2$. Si $a\equiv b\pmod n$, alors :`, type: "qcm", options: [r`$b\equiv a\pmod n$`, r`$a\equiv -b\pmod n$`, r`$a+b\equiv 0\pmod n$`, r`$a\equiv b+1\pmod n$, car décaler $b$ d'une unité conserve la congruence`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de $a-c$ modulo $7$`, prompt: r`On sait que $a\equiv b\pmod 7$ et que $b\equiv c\pmod 7$. Quel est le reste de la division euclidienne de $a-c$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Symétrie modulo $9$`, prompt: r`Si $a\equiv b\pmod 9$, a-t-on $b\equiv a\pmod 9$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Conséquences de $a\equiv b$ modulo $n$`, prompt: r`Soit $a,b\in\mathbb Z$ et $n\ge 2$ tels que $a\equiv b\pmod n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$b\equiv a\pmod n$`, r`$n\mid(a-b)$`, r`$n\mid(b-a)$`, r`$a=b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de $b$ modulo $12$`, prompt: r`On sait que $b\equiv a\pmod{12}$ et que le reste de la division euclidienne de $a$ par $12$ vaut $5$. Quel est le reste de la division euclidienne de $b$ par $12$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Chaîne de congruences modulo $13$`, prompt: r`Soit $a,b,c\in\mathbb Z$ tels que $a\equiv b\pmod{13}$, $b\equiv c\pmod{13}$ et $c\equiv 4\pmod{13}$. Quel est le reste normalisé de $a$ modulo $13$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Propriété qui permet de conclure $a\equiv c$`, prompt: r`On sait que $a\equiv b\pmod 7$ et que $b\equiv c\pmod 7$. Quelle propriété de la congruence modulo $7$ permet de conclure que $a\equiv c\pmod 7$ ?`, type: "qcm", options: [r`La réflexivité`, r`La transitivité`, r`La symétrie`, r`L'antisymétrie, car deux entiers congrus modulo $7$ seraient alors égaux dans $\mathbb Z$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Transitivité modulo $6$`, prompt: r`Si $a\equiv b\pmod 6$ et $b\equiv c\pmod 6$, a-t-on $a\equiv c\pmod 6$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Trois propriétés valables pour tous entiers`, prompt: r`Soit $n\ge 2$ et $a,b,c\in\mathbb Z$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a\equiv a\pmod n$`, r`Si $a\equiv b\pmod n$, alors $b\equiv a\pmod n$`, r`Si $a\equiv b\pmod n$ et $b\equiv c\pmod n$, alors $a\equiv c\pmod n$`, r`Si $a\equiv b\pmod n$, alors $a=b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reste de $b$ modulo $8$`, prompt: r`On sait que $b\equiv a\pmod 8$ et que le reste de la division euclidienne de $a$ par $8$ vaut $3$. Quel est le reste de la division euclidienne de $b$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Couple non congru modulo $6$`, prompt: r`Parmi les couples $(a\,;\,b)$ suivants, lequel n'est pas formé de deux entiers congrus modulo $6$ ?`, type: "qcm", options: [r`$(14\,;\,2)$`, r`$(10\,;\,2)$`, r`$(-1\,;\,5)$`, r`$(7\,;\,1)$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Relation qui n'est pas une relation d'équivalence`, prompt: r`Laquelle des relations suivantes, définies sur $\mathbb Z$, n'est pas une relation d'équivalence ?`, type: "qcm", options: [r`$a\equiv b\pmod 5$`, r`$a$ et $b$ ont le même reste dans la division par $4$`, r`$3\mid(a-b)$`, r`$a\le b$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Antisymétrie de la congruence modulo $7$`, prompt: r`La relation $a\equiv b\pmod 7$ est-elle antisymétrique, c'est-à-dire : $a\equiv b\pmod 7$ et $b\equiv a\pmod 7$ impliquent-ils $a=b$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Chaîne de congruences modulo $12$`, prompt: r`Soit $a,b,c\in\mathbb Z$ tels que $a\equiv b\pmod{12}$ et $b\equiv c\pmod{12}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a\equiv c\pmod{12}$`, r`$12\mid(a-c)$`, r`$c\equiv a\pmod{12}$`, r`$a-c=12$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Chaîne de quatre congruences modulo $5$`, prompt: r`Soit $a,b,c,d\in\mathbb Z$ tels que $a\equiv b\pmod 5$, $b\equiv c\pmod 5$, $c\equiv d\pmod 5$ et $d\equiv 3\pmod 5$. Quel est le reste normalisé de $a$ modulo $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p3-s3": [
    { title: r`Classe de $0$ modulo $4$`, prompt: r`La classe de congruence de $0$ modulo $4$, notée $0+4\mathbb Z$, est :`, type: "qcm", options: [r`$4\mathbb Z$`, r`$4\mathbb Z+1$`, r`$\{0\}$`, r`$\{0\,;\,4\,;\,8\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nombre de classes modulo $5$`, prompt: r`Combien de classes de congruence existe-t-il modulo $5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Appartenance de $12$ à la classe $2+5\mathbb Z$`, prompt: r`A-t-on $12\in 2+5\mathbb Z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Écritures de la classe de $1$ modulo $3$`, prompt: r`Parmi les écritures suivantes, lesquelles désignent la classe de congruence de $1$ modulo $3$ ?`, type: "multi", options: [r`$1+3\mathbb Z$`, r`$\dots\,;\,-5\,;\,-2\,;\,1\,;\,4\,;\,7\,;\,\dots$`, r`$4+3\mathbb Z$`, r`$3\mathbb Z$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Représentant normalisé de $17+5\mathbb Z$`, prompt: r`Quel est l'unique entier de $\{0,1,2,3,4\}$ qui appartient à la classe $17+5\mathbb Z$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Entier de la classe $3+7\mathbb Z$`, prompt: r`Parmi les entiers suivants, lequel appartient à la classe $3+7\mathbb Z$ ?`, type: "qcm", options: [r`$-3$`, r`$-4$`, r`$13$`, r`$22$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Réduction de la classe $12+4\mathbb Z$`, prompt: r`Quel est l'entier $r\in\{0,1,2,3\}$ tel que $12+4\mathbb Z=r+4\mathbb Z$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Égalité $5+3\mathbb Z=2+3\mathbb Z$`, prompt: r`A-t-on l'égalité d'ensembles $5+3\mathbb Z=2+3\mathbb Z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Propriétés des classes modulo $n$`, prompt: r`Soit $n\ge 2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Deux entiers ont la même classe modulo $n$ si et seulement s'ils sont congrus modulo $n$`, r`Les classes $0+n\mathbb Z, 1+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ sont deux à deux disjointes`, r`La réunion des classes $0+n\mathbb Z, 1+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ est $\mathbb Z$`, r`La classe $0+n\mathbb Z$ est vide`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Représentant normalisé de $-7+5\mathbb Z$`, prompt: r`Quel est l'entier $r\in\{0,1,2,3,4\}$ tel que $-7+5\mathbb Z=r+5\mathbb Z$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Classe de $-1$ modulo $4$`, prompt: r`Modulo $4$, laquelle des classes suivantes contient l'entier $-1$ ?`, type: "qcm", options: [r`$0+4\mathbb Z$`, r`$1+4\mathbb Z$`, r`$3+4\mathbb Z$`, r`$2+4\mathbb Z$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Réduction de la classe $2026+9\mathbb Z$`, prompt: r`Quel est l'entier $r\in\{0,1,\dots,8\}$ tel que $2026+9\mathbb Z=r+9\mathbb Z$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Disjointure de $1+4\mathbb Z$ et $3+4\mathbb Z$`, prompt: r`Les classes $1+4\mathbb Z$ et $3+4\mathbb Z$ sont-elles disjointes ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Partition de $\mathbb Z$ par les classes modulo $n$`, prompt: r`Soit $n\ge 2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les classes $0+n\mathbb Z, 1+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ sont deux à deux disjointes`, r`Tout entier appartient à l'une des classes $0+n\mathbb Z, \dots, (n-1)+n\mathbb Z$`, r`Deux classes distinctes modulo $n$ peuvent avoir un élément commun`, r`Il y a exactement $n$ classes de congruence modulo $n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Plus petit positif de $-3+5\mathbb Z$`, prompt: r`Quel est le plus petit entier strictement positif appartenant à la classe $-3+5\mathbb Z$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Nombre de classes modulo $n$`, prompt: r`Soit $n\ge 2$. Combien de classes de congruence existe-t-il modulo $n$ ?`, type: "qcm", options: [r`$n-1$`, r`$n$`, r`$n+1$`, r`une infinité`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Caractérisation de la même classe`, prompt: r`Soit $n\ge 2$ et $a,b\in\mathbb Z$. Les entiers $a$ et $b$ ont la même classe de congruence modulo $n$ si et seulement si :`, type: "qcm", options: [r`$a=b$`, r`$n\mid(a+b)$`, r`$a\equiv b\pmod n$`, r`leurs restes dans la division par $n$ sont différents`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Propriétés de la classe $a+n\mathbb Z$`, prompt: r`Soit $a\in\mathbb Z$ et $n\ge 2$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a\in a+n\mathbb Z$`, r`$a+n\mathbb Z=\{a+kn\mid k\in\mathbb Z\}$`, r`Si $b\equiv a\pmod n$, alors $b+n\mathbb Z=a+n\mathbb Z$`, r`$a+n\mathbb Z$ est un ensemble fini`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Entiers congrus à $2$ modulo $7$ entre $0$ et $70$`, prompt: r`Combien y a-t-il d'entiers $k$ tels que $0\le k<70$ et $k\equiv 2\pmod 7$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Élément générique de la classe $3+7\mathbb Z$`, prompt: r`Exprimer en fonction de l'entier $k$ un élément quelconque de la classe $3+7\mathbb Z$.`, type: "expression", answer: { type: "expression", expected: "3+7*k", variable: "k" }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p3-s4": [
    { title: r`Congruence certaine modulo un diviseur de $12$`, prompt: r`Si $a\equiv b\pmod{12}$, laquelle des congruences suivantes est certaine ?`, type: "qcm", options: [r`$a\equiv b\pmod 6$`, r`$a\equiv b\pmod 8$`, r`$a\equiv b\pmod{24}$`, r`$a\equiv b\pmod 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grand diviseur propre de $18$`, prompt: r`On sait que $a\equiv b\pmod{18}$. Quel est le plus grand diviseur $m$ de $18$, avec $m<18$, tel que l'on puisse affirmer $a\equiv b\pmod m$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Congruence $3\equiv 1$ modulo $2$`, prompt: r`A-t-on $3\equiv 1\pmod 2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Réductions d'une congruence modulo $24$`, prompt: r`Si $a\equiv b\pmod{24}$, quelles congruences sont vraies ?`, type: "multi", options: [r`$a\equiv b\pmod 2$`, r`$a\equiv b\pmod 3$`, r`$a\equiv b\pmod 6$`, r`$a\equiv b\pmod 5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Réduction de $17$ modulo $4$`, prompt: r`Quel est l'entier $r\in\{0,1,2,3\}$ tel que $17\equiv r\pmod 4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Conséquence d'une congruence modulo $6$`, prompt: r`Si $a\equiv b\pmod 6$, laquelle des congruences suivantes est certaine ?`, type: "qcm", options: [r`$a\equiv b\pmod{12}$`, r`$a\equiv b\pmod 4$`, r`$a\equiv b\pmod 3$`, r`$a\equiv b\pmod 5$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Réciproque de la réduction d'un module`, prompt: r`La réciproque est-elle vraie : si $a\equiv b\pmod 2$, alors $a\equiv b\pmod 4$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Reste de $a-b$ modulo $4$`, prompt: r`On sait que $a\equiv b\pmod{20}$. Quel est le reste de la division euclidienne de $a-b$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Conséquences de $m\mid n$ et $a\equiv b\pmod n$`, prompt: r`Soit $m$ et $n$ deux entiers tels que $m\mid n$, et $a\equiv b\pmod n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a\equiv b\pmod m$`, r`$m\mid(a-b)$`, r`$n\mid(a-b)$`, r`$a=b$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Réduire $2026\equiv 1$ modulo $9$ vers le module $3$`, prompt: r`On sait que $2026\equiv 1\pmod 9$. Quel est le reste de la division euclidienne de $2026$ par $3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Congruence la plus forte`, prompt: r`Laquelle des congruences suivantes est la plus forte, c'est-à-dire implique toutes les autres ?`, type: "qcm", options: [r`$a\equiv b\pmod 2$`, r`$a\equiv b\pmod 3$`, r`$a\equiv b\pmod 4$`, r`$a\equiv b\pmod{12}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Module qui ne divise pas $16$`, prompt: r`On sait que $a\equiv b\pmod{16}$. Parmi $m=2$, $m=3$, $m=4$ et $m=8$, pour quelle valeur de $m$ ne peut-on pas conclure que $a\equiv b\pmod m$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Réduction de $10$ vers le module $5$`, prompt: r`Si $a\equiv b\pmod{10}$, implique-t-on $a\equiv b\pmod 5$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Implications entre modules`, prompt: r`Parmi les implications suivantes, lesquelles sont vraies pour tous entiers $a$ et $b$ ?`, type: "multi", options: [r`$(a\equiv b\pmod{14})\Rightarrow(a\equiv b\pmod 7)$`, r`$(a\equiv b\pmod 7)\Rightarrow(a\equiv b\pmod{14})$`, r`$(a\equiv b\pmod{15})\Rightarrow(a\equiv b\pmod 5)$`, r`$(a\equiv b\pmod{15})\Rightarrow(a\equiv b\pmod 3)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Reste de $3$ par $4$`, prompt: r`Quel est le reste de la division euclidienne de $3$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Module $n$ impliquant le module $12$`, prompt: r`Soit $n$ un entier tel que, pour tous entiers $a$ et $b$, $a\equiv b\pmod n$ implique $a\equiv b\pmod{12}$. Lequel des entiers suivants peut convenir pour $n$ ?`, type: "qcm", options: [r`$6$`, r`$8$`, r`$18$`, r`$24$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Implication fausse entre modules`, prompt: r`Laquelle des implications suivantes est fausse ?`, type: "qcm", options: [r`Si $4\mid n$ et $a\equiv b\pmod n$, alors $a\equiv b\pmod 4$`, r`Si $a\equiv b\pmod{12}$, alors $a\equiv b\pmod 6$`, r`Si $a\equiv b\pmod 6$, alors $a\equiv b\pmod{12}$`, r`Si $a\equiv b\pmod 8$, alors $a\equiv b\pmod 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Module $15$ et module $10$`, prompt: r`Une congruence modulo $15$ implique-t-elle une congruence modulo $10$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Reste de $a$ modulo $9$`, prompt: r`On sait que $a\equiv b\pmod{36}$ et que $b\equiv 5\pmod 9$. Quel est le reste de la division euclidienne de $a$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Implications valables quand $m\mid n$`, prompt: r`Soit $m$ et $n$ deux entiers tels que $m\mid n$. Quelles implications sont vraies pour tous entiers $a$ et $b$ ?`, type: "multi", options: [r`$(a\equiv b\pmod n)\Rightarrow(a\equiv b\pmod m)$`, r`$(a\equiv b\pmod m)\Rightarrow(a\equiv b\pmod n)$`, r`Si $m=n$, ces deux implications sont équivalentes`, r`$(a\equiv b\pmod{12})\Rightarrow(a\equiv b\pmod 4)$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p3-s5": [
    { title: r`Signification de $7\equiv 1$ modulo $3$`, prompt: r`La congruence $7\equiv 1\pmod 3$ signifie que :`, type: "qcm", options: [r`$7-1$ est divisible par $3$`, r`$7=1$`, r`$7+1$ est divisible par $3$`, r`$7$ et $1$ ont le même quotient dans la division par $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Congruence et égalité`, prompt: r`La congruence $7\equiv 1\pmod 3$ implique-t-elle l'égalité $7=1$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Reste de $5$ par $4$`, prompt: r`Quel est le reste de la division euclidienne de $5$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Affirmations vraies autour de $7$ et $3$`, prompt: r`Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$7\equiv 1\pmod 3$`, r`$7\ne 1$`, r`$3\mid(7-1)$`, r`$7=1$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Divisibilité de $5-1$ par $4$`, prompt: r`A-t-on $4\mid(5-1)$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Justification correcte de $5\equiv 1$ modulo $4$`, prompt: r`Quelle est la raison correcte de la congruence $5\equiv 1\pmod 4$ ?`, type: "qcm", options: [r`Parce que $4\mid(5+1)$`, r`Parce que $5+1=6$ est pair`, r`Parce que $4\mid(5-1)$`, r`Parce que $5$ et $1$ sont impairs`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Valeur de $3+5k$ pour $k=4$`, prompt: r`On considère l'entier $a=3+5k$ avec $k=4$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 2 },
    { title: r`Peut-on écrire $a=b$ ?`, prompt: r`Si $a\equiv b\pmod n$, peut-on écrire $a=b$ dans $\mathbb Z$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Ce que dit vraiment $a\equiv b$ modulo $n$`, prompt: r`Soit $a\equiv b\pmod n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$n\mid(a-b)$`, r`$a$ et $b$ ont le même reste dans la division par $n$`, r`$a=b$ dans $\mathbb Z$`, r`$a$ et $b$ ont le même quotient dans la division par $n$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Reste de $20$ par $6$`, prompt: r`Quel est le reste de la division euclidienne de $20$ par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Erreur avec $5\equiv 1$ modulo $4$`, prompt: r`Un élève écrit : « $5\equiv 1\pmod 4$ donc $4\mid(5+1)$ ». Quelle erreur commet-il ?`, type: "qcm", options: [r`La congruence $5\equiv 1\pmod 4$ est fausse`, r`Il confond $n\mid(a-b)$ et $n\mid(a+b)$`, r`Il devrait écrire $5=1$ dans $\mathbb Z$`, r`Il confond le quotient et le reste dans la division par $4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus grand module pour $11\equiv 5$`, prompt: r`Soit $a=11$ et $b=5$. Quel est le plus grand entier $n>1$ tel que $a\equiv b\pmod n$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Une congruence donne-t-elle $a-b=0$ ?`, prompt: r`La congruence $a\equiv b\pmod n$ permet-elle d'affirmer que $a-b=0$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Affirmations correctes autour de $12$ et $5$`, prompt: r`Quelles affirmations sont correctes ?`, type: "multi", options: [r`$12\equiv 2\pmod 5$ et pourtant $12\ne 2$`, r`$5\mid(12-2)$`, r`$12\equiv 2\pmod 5$ signifie que $12$ et $2$ ont le même reste dans la division par $5$`, r`$12\equiv 2\pmod 5$ signifie que $12=2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Entiers congrus à $1$ modulo $3$ entre $1$ et $30$`, prompt: r`Combien y a-t-il d'entiers $a$ tels que $1\le a\le 30$ et $a\equiv 1\pmod 3$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Affirmation vraie pour tous entiers`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie pour tous $a,b\in\mathbb Z$ et $n\ge 2$ ?`, type: "qcm", options: [r`$a\equiv b\pmod n$ implique $a=b$`, r`$a\equiv b\pmod n$ équivaut à $n\mid(a+b)$`, r`$a\equiv b\pmod n$ implique $n\mid(a-b)$`, r`$a\equiv b\pmod n$ implique que $a$ et $b$ ont le même quotient dans la division par $n$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Congruence vraie avec $8$ et $2$`, prompt: r`Laquelle des congruences suivantes est vraie ?`, type: "qcm", options: [r`$8\equiv 2\pmod 4$`, r`$8\equiv 2\pmod 5$`, r`$8\equiv 2\pmod 7$`, r`$8\equiv 2\pmod 6$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Même quotient dans la division euclidienne`, prompt: r`Un élève affirme : « $a\equiv b\pmod n$ donc $a$ et $b$ ont le même quotient dans la division euclidienne par $n$ ». Cette affirmation est-elle vraie ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Congruences vraies autour de $13$`, prompt: r`Lesquelles des congruences suivantes sont vraies ?`, type: "multi", options: [r`$13\equiv 1\pmod 6$`, r`$13\equiv 1\pmod 4$`, r`$13\equiv 1\pmod 3$`, r`$13\equiv 1\pmod 5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Plus petit entier $a>3$ congru à $3$ modulo $8$`, prompt: r`Quel est le plus petit entier $a>3$ tel que $a\equiv 3\pmod 8$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p4-s0": [
    { title: r`Reste de $14+19$ modulo $5$`, prompt: r`Quel est le reste de la division euclidienne de $14+19$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Compatibilité avec l'addition`, prompt: r`Soit $n\in\mathbb{N}^*$. Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, laquelle de ces congruences est toujours vraie ?`, type: "qcm", options: [r`$a+c\equiv b-d\pmod n$`, r`$a+c\equiv b+d\pmod n$`, r`$a+c\equiv bd\pmod n$`, r`$a-c\equiv b+d\pmod n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme de congruences modulo $7$`, prompt: r`Si $a\equiv3\pmod7$ et $c\equiv4\pmod7$, a-t-on $a+c\equiv0\pmod7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $23\times14$ modulo $5$`, prompt: r`Quel est le reste de la division euclidienne de $23\times14$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Compatibilité avec la soustraction`, prompt: r`Soit $n\in\mathbb{N}^*$. Si $a\equiv b\pmod n$, alors $a-c$ est congru à :`, type: "qcm", options: [r`$b-c$`, r`$b+c$`, r`$bc$`, r`$-b-c$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de $38\times47$ modulo $9$`, prompt: r`Quel est le reste de la division euclidienne de $38\times47$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Compatibilité avec le produit`, prompt: r`Soit $n\in\mathbb{N}^*$. Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, laquelle de ces congruences est toujours vraie ?`, type: "qcm", options: [r`$a-c\equiv b+d\pmod n$`, r`$a+c\equiv bd\pmod n$`, r`$ac\equiv bd\pmod n$`, r`$a+c\equiv b-d\pmod n$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Produit de congruences modulo $5$`, prompt: r`Si $a\equiv2\pmod5$ et $c\equiv3\pmod5$, a-t-on $ac\equiv1\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Somme, différence et produit modulo $7$`, prompt: r`On sait que $a\equiv4\pmod7$ et $c\equiv5\pmod7$. Cocher les congruences vraies.`, type: "multi", options: [r`$a+c\equiv2\pmod7$`, r`$a-c\equiv6\pmod7$`, r`$ac\equiv6\pmod7$`, r`$a-c\equiv1\pmod7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Identité de la démonstration`, prompt: r`Soit $n\in\mathbb{N}^*$. Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, alors $ac-bd$ est égal à :`, type: "qcm", options: [r`$a(c-d)+d(a-b)$`, r`$a(c+d)+d(a-b)$`, r`$a(c-d)-d(a-b)$`, r`$(a-b)(c-d)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Reste de $123\times456$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $123\times456$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Reste de $37^2$ modulo $10$`, prompt: r`Quel est le reste de la division euclidienne de $37^2$ par $10$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Produit congru à $3$ modulo $7$`, prompt: r`A-t-on $41\times53\equiv3\pmod7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Congruences modulo $8$`, prompt: r`On sait que $a\equiv5\pmod8$ et $c\equiv7\pmod8$. Cocher les affirmations vraies.`, type: "multi", options: [r`$a+c\equiv4\pmod8$`, r`$a-c\equiv6\pmod8$`, r`$ac\equiv3\pmod8$`, r`$ac\equiv5\pmod8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reste de $87\times65-41$ modulo $9$`, prompt: r`Quel est le reste de la division euclidienne de $87\times65-41$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Reste de $2026\times2027+2028$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2026\times2027+2028$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Simplification par $c$ interdite`, prompt: r`Un élève affirme : si $ac\equiv bc\pmod n$, alors $a\equiv b\pmod n$. Pourquoi ce raisonnement est-il faux en général ?`, type: "qcm", options: [r`car la compatibilité n'est pas vraie pour la division`, r`car $n$ est toujours un nombre premier`, r`car $c$ est toujours nul`, r`car $ac\equiv bc\pmod n$ n'a jamais de sens`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Carrés congrus sans nombres congrus`, prompt: r`Modulo $8$, a-t-on $3^2\equiv1^2$ sans avoir $3\equiv1\pmod8$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Opérations et division`, prompt: r`Cocher les affirmations vraies pour $n\in\mathbb{N}^*$.`, type: "multi", options: [r`si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, alors $ac\equiv bd\pmod n$`, r`si $ac\equiv bc\pmod n$, alors nécessairement $a\equiv b\pmod n$`, r`modulo $6$, $2\times3\equiv2\times0$ mais $3\not\equiv0\pmod6$`, r`si $a\equiv b\pmod n$, alors $a-c\equiv b-c\pmod n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Reste de $315\times412-271$ modulo $13$`, prompt: r`Quel est le reste de la division euclidienne de $315\times412-271$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p4-s1": [
    { title: r`Reste de $a+5$ modulo $7$`, prompt: r`On sait que $a\equiv3\pmod7$. Quel est le reste de la division euclidienne de $a+5$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Addition d'un même entier aux deux membres`, prompt: r`Si $a\equiv b\pmod n$ et $c\in\mathbb Z$, alors :`, type: "qcm", options: [r`$a+c\equiv b\pmod n$`, r`$a+c\equiv b-c\pmod n$`, r`$a+c\equiv b+c\pmod n$`, r`$ac\equiv b\pmod n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérifier $a+7\equiv2\pmod9$`, prompt: r`Si $a\equiv4\pmod9$, a-t-on $a+7\equiv2\pmod9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $3a$ modulo $8$`, prompt: r`On sait que $a\equiv5\pmod8$. Quel est le reste de la division euclidienne de $3a$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Reste de $4a$ modulo $5$`, prompt: r`On sait que $a\equiv2\pmod5$. Alors $4a$ est congru, modulo $5$, à :`, type: "qcm", options: [r`$3$`, r`$1$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de $a-15$ modulo $11$`, prompt: r`On sait que $a\equiv6\pmod{11}$. Quel est le reste de la division euclidienne de $a-15$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Multiplication par un même entier`, prompt: r`Si $a\equiv b\pmod n$, laquelle de ces congruences est vraie pour tout $c\in\mathbb Z$ ?`, type: "qcm", options: [r`$a-c\equiv b+c\pmod n$`, r`$ac\equiv b\pmod n$`, r`$a+c\equiv b-c\pmod n$`, r`$ac\equiv bc\pmod n$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifier $a+4\equiv0\pmod7$`, prompt: r`Si $a\equiv2\pmod7$, a-t-on $a+4\equiv0\pmod7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Congruences avec $a\equiv4\pmod9$`, prompt: r`On sait que $a\equiv4\pmod9$. Cocher les congruences vraies.`, type: "multi", options: [r`$a+5\equiv0\pmod9$`, r`$a-6\equiv7\pmod9$`, r`$3a\equiv3\pmod9$`, r`$a+2\equiv5\pmod9$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de $a+8$ modulo $10$`, prompt: r`On sait que $a\equiv3\pmod{10}$. Alors $a+8$ est congru, modulo $10$, à :`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de $a+33$ modulo $14$`, prompt: r`On sait que $a\equiv9\pmod{14}$. Quel est le reste de la division euclidienne de $a+33$ par $14$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Reconnaître une congruence vraie modulo $12$`, prompt: r`On sait que $a\equiv b\pmod{12}$. Laquelle de ces congruences est vraie pour tout entier $c$ ?`, type: "qcm", options: [r`$a-c\equiv b+c\pmod{12}$`, r`$ac\equiv b\pmod{12}$`, r`$5a\equiv5b\pmod{12}$`, r`$a+5\equiv b-5\pmod{12}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vérifier $a-17\equiv0\pmod{12}$`, prompt: r`Si $a\equiv5\pmod{12}$, a-t-on $a-17\equiv0\pmod{12}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Cas particulier avec $a\equiv b\pmod{10}$`, prompt: r`On sait que $a\equiv b\pmod{10}$ et $c$ est un entier. Cocher les affirmations vraies.`, type: "multi", options: [r`$a+c\equiv b+c\pmod{10}$`, r`$ac\equiv bc\pmod{10}$`, r`$2a-3\equiv2b-3\pmod{10}$`, r`$ac\equiv b\pmod{10}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reste de $4a+5$ modulo $15$`, prompt: r`On sait que $a\equiv7\pmod{15}$. Quel est le reste de la division euclidienne de $4a+5$ par $15$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Reste de $3a-3b+41$ modulo $20$`, prompt: r`On sait que $a\equiv b\pmod{20}$. Quel est le reste de la division euclidienne de $3a-3b+41$ par $20$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Congruence qui n'est pas toujours vraie`, prompt: r`Si $a\equiv b\pmod{18}$, laquelle de ces congruences n'est pas toujours vraie ?`, type: "qcm", options: [r`$a+7\equiv b+7\pmod{18}$`, r`$4a\equiv4b\pmod{18}$`, r`$a-7\equiv b-7\pmod{18}$`, r`$a+7\equiv b\pmod{18}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Vérifier $a+5\equiv b-5\pmod{12}$`, prompt: r`Si $a\equiv b\pmod{12}$, a-t-on toujours $a+5\equiv b-5\pmod{12}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Cas particulier pour tout entier $c$`, prompt: r`On sait que $a\equiv b\pmod{12}$. Cocher les congruences vraies pour tout entier $c$.`, type: "multi", options: [r`$a+c\equiv b+c\pmod{12}$`, r`$ac\equiv bc\pmod{12}$`, r`$a+c\equiv b-c\pmod{12}$`, r`$a-c\equiv b-c\pmod{12}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Reste de $ab+a+b$ modulo $11$`, prompt: r`On sait que $a\equiv3\pmod{11}$ et $b\equiv8\pmod{11}$. Quel est le reste de la division euclidienne de $ab+a+b$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p4-s2": [
    { title: r`Reste de $7^3$ modulo $5$`, prompt: r`Quel est le reste de la division euclidienne de $7^3$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Énoncé du théorème des puissances`, prompt: r`Si $a\equiv b\pmod n$ et $k\in\mathbb N^*$, alors :`, type: "qcm", options: [r`$a^k\equiv b\pmod n$`, r`$a^k\equiv kb\pmod n$`, r`$a^k\equiv b^k\pmod n$`, r`$a^k\equiv b+k\pmod n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérifier $4^5\equiv1\pmod3$`, prompt: r`Comme $4\equiv1\pmod3$, a-t-on $4^5\equiv1\pmod3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $12^2$ modulo $5$`, prompt: r`Quel est le reste de la division euclidienne de $12^2$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Reste de $6^4$ modulo $5$`, prompt: r`Comme $6\equiv1\pmod5$, le reste de la division euclidienne de $6^4$ par $5$ est :`, type: "qcm", options: [r`$1$`, r`$0$`, r`$4$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de $10^3$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $10^3$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Reconnaître la bonne puissance`, prompt: r`Si $a\equiv b\pmod n$ et $k\in\mathbb N^*$, laquelle de ces congruences est toujours vraie ?`, type: "qcm", options: [r`$a^k\equiv b\pmod n$`, r`$a^k\equiv kb\pmod n$`, r`$a^k\equiv b+k\pmod n$`, r`$a^k\equiv b^k\pmod n$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifier $2^5\equiv1\pmod3$`, prompt: r`Comme $2\equiv-1\pmod3$, a-t-on $2^5\equiv1\pmod3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Puissances d'entiers congrus modulo $5$`, prompt: r`On sait que $a\equiv b\pmod5$. Cocher les congruences vraies.`, type: "multi", options: [r`$a^2\equiv b^2\pmod5$`, r`$a^3\equiv b^3\pmod5$`, r`$a^2\equiv b\pmod5$`, r`$a^4\equiv b^4\pmod5$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Reste de $2^5$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^5$ par $7$ ?`, type: "qcm", options: [r`$1$`, r`$4$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de $5^4$ modulo $9$`, prompt: r`Quel est le reste de la division euclidienne de $5^4$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste de $3^5$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $3^5$ par $7$ ?`, type: "qcm", options: [r`$5$`, r`$2$`, r`$3$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérifier $5^7\equiv1\pmod6$`, prompt: r`Comme $5\equiv-1\pmod6$, a-t-on $5^7\equiv1\pmod6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Puissances et somme modulo $7$`, prompt: r`On sait que $a\equiv b\pmod7$. Cocher les affirmations vraies.`, type: "multi", options: [r`$a^2\equiv b^2\pmod7$`, r`$a^5\equiv b^5\pmod7$`, r`$a^2+b\equiv b^2+b\pmod7$`, r`$a^2\equiv b\pmod7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Reste de $2^{10}$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reste de $17^3$ modulo $10$`, prompt: r`Quel est le reste de la division euclidienne de $17^3$ par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Congruence fausse sur les puissances`, prompt: r`Si $a\equiv b\pmod n$ et $k\in\mathbb N^*$, laquelle de ces congruences n'est pas toujours vraie ?`, type: "qcm", options: [r`$a^k\equiv b^k\pmod n$`, r`$a^2\equiv b^2\pmod n$`, r`$a^3\equiv b^3\pmod n$`, r`$a^k\equiv kb\pmod n$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Vérifier $3^8\equiv1\pmod4$`, prompt: r`Comme $3\equiv-1\pmod4$, a-t-on $3^8\equiv1\pmod4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Puissances et somme modulo $9$`, prompt: r`On sait que $a\equiv b\pmod9$. Cocher les congruences vraies.`, type: "multi", options: [r`$a^2\equiv b^2\pmod9$`, r`$a^5\equiv b^5\pmod9$`, r`$a^2\equiv b\pmod9$`, r`$a^2+a\equiv b^2+b\pmod9$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Reste de $2^{20}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{20}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p4-s3": [
    { title: r`Reste de $a^2+1$ modulo $5$`, prompt: r`On sait que $a\equiv2\pmod5$. Quel est le reste de la division euclidienne de $a^2+1$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Conséquence du théorème des puissances`, prompt: r`Si $a\equiv b\pmod n$ et $P\in\mathbb Z[X]$, alors :`, type: "qcm", options: [r`$P(a)\equiv P(b)+1\pmod n$`, r`$P(a)\equiv b\pmod n$`, r`$P(a)\equiv P(b)\pmod n$`, r`$P(a)\equiv aP(b)\pmod n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérifier $a^2+1\equiv2\pmod4$`, prompt: r`Si $a\equiv3\pmod4$, a-t-on $a^2+1\equiv2\pmod4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $a^3$ modulo $7$`, prompt: r`On sait que $a\equiv2\pmod7$. Quel est le reste de la division euclidienne de $a^3$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reste de $x^2+2x$ en $5$ modulo $4$`, prompt: r`Comme $5\equiv1\pmod4$, le reste de la division euclidienne de $5^2+2\times5$ par $4$ est :`, type: "qcm", options: [r`$3$`, r`$1$`, r`$2$`, r`$0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de $a^2-3a+1$ modulo $9$`, prompt: r`On sait que $a\equiv4\pmod9$. Quel est le reste de la division euclidienne de $a^2-3a+1$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Divisibilité de $P(a)-P(b)$`, prompt: r`Si $a\equiv b\pmod n$ et $P(x)=2x^2+3x-1$, alors $P(a)-P(b)$ est divisible par :`, type: "qcm", options: [r`$a$`, r`$2$`, r`$P(a)$`, r`$n$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifier $a^3+a\equiv0\pmod5$`, prompt: r`Si $a\equiv2\pmod5$, a-t-on $a^3+a\equiv0\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Polynômes et congruence modulo $6$`, prompt: r`On sait que $a\equiv b\pmod6$. Cocher les affirmations vraies.`, type: "multi", options: [r`$a^2+1\equiv b^2+1\pmod6$`, r`$2a^3-a\equiv2b^3-b\pmod6$`, r`$a^2\equiv b\pmod6$`, r`$a^2+a\equiv b^2+b\pmod6$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Reste de $a^2+3a$ modulo $7$`, prompt: r`On sait que $a\equiv2\pmod7$. Alors $a^2+3a$ est congru, modulo $7$, à :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$4$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de $a^3+a^2+a$ modulo $8$`, prompt: r`On sait que $a\equiv5\pmod8$. Quel est le reste de la division euclidienne de $a^3+a^2+a$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Reste de $a^3-2a$ modulo $10$`, prompt: r`On sait que $a\equiv3\pmod{10}$. Alors $a^3-2a$ est congru, modulo $10$, à :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Vérifier $a^2+a+1\equiv0\pmod5$`, prompt: r`Si $a\equiv2\pmod5$, a-t-on $a^2+a+1\equiv0\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Polynômes et congruence modulo $8$`, prompt: r`On sait que $a\equiv b\pmod8$. Cocher les congruences vraies.`, type: "multi", options: [r`$a^2+3a\equiv b^2+3b\pmod8$`, r`$a^2\equiv b\pmod8$`, r`$a^3-1\equiv b^3-1\pmod8$`, r`$a^3+a+5\equiv b^3+b+5\pmod8$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Reste de $2a^3-a+4$ modulo $11$`, prompt: r`On sait que $a\equiv3\pmod{11}$. Quel est le reste de la division euclidienne de $2a^3-a+4$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Reste de $a^3-2a+1$ modulo $13$`, prompt: r`On sait que $a\equiv4\pmod{13}$. Quel est le reste de la division euclidienne de $a^3-2a+1$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Congruence qui n'est pas toujours vraie`, prompt: r`On sait que $a\equiv b\pmod{12}$. Laquelle de ces congruences n'est pas toujours vraie ?`, type: "qcm", options: [r`$a^2\equiv b^2\pmod{12}$`, r`$a^5-3a\equiv b^5-3b\pmod{12}$`, r`$4a^3+a\equiv4b^3+b\pmod{12}$`, r`$a^2\equiv b\pmod{12}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Vérifier $a^2+2a\equiv0\pmod6$`, prompt: r`Si $a\equiv2\pmod6$, a-t-on $a^2+2a\equiv0\pmod6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Polynômes à coefficients entiers modulo $5$`, prompt: r`On sait que $a\equiv b\pmod5$. Cocher les affirmations vraies.`, type: "multi", options: [r`$P(a)\equiv P(b)\pmod5$ pour tout $P\in\mathbb Z[X]$`, r`$a^4+2a^2\equiv b^4+2b^2\pmod5$`, r`$a^3-2a\equiv b^3-2b\pmod5$`, r`$a^2\equiv b\pmod5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Reste de $2026^2+2026+1$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2026^2+2026+1$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p5-s0": [
    { title: r`Reste de $2^{10}$ modulo $7$`, prompt: r`On sait que $2^3\equiv1\pmod7$. Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Réduction de l'exposant quand $a^k\equiv1$`, prompt: r`Si $a^k\equiv1\pmod n$, alors pour $q\ge0$ et $0\le s<k$, $a^{qk+s}$ est congru à :`, type: "qcm", options: [r`$a^q$`, r`$a^k$`, r`$a^s$`, r`$a^{s+q}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Vérifier $3^9\equiv3\pmod5$`, prompt: r`Comme $3^4\equiv1\pmod5$, a-t-on $3^9\equiv3\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $7^6$ modulo $10$`, prompt: r`On sait que $7^2\equiv-1\pmod{10}$. Quel est le reste de la division euclidienne de $7^6$ par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Reste de $2^8$ modulo $9$`, prompt: r`Comme $2^6\equiv1\pmod9$, le reste de la division euclidienne de $2^8$ par $9$ est :`, type: "qcm", options: [r`$4$`, r`$2$`, r`$8$`, r`$7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de $5^7$ modulo $7$`, prompt: r`On sait que $5^3\equiv-1\pmod7$. Quel est le reste de la division euclidienne de $5^7$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Réduction de l'exposant quand $a^k\equiv-1$`, prompt: r`Si $a^k\equiv-1\pmod n$, alors pour $q\ge0$ et $0\le s<k$, $a^{qk+s}$ est congru à :`, type: "qcm", options: [r`$a^s$`, r`$(-1)^s a^q$`, r`$-a^s$`, r`$(-1)^q a^s$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Vérifier $2^{11}\equiv4\pmod5$`, prompt: r`Comme $2^4\equiv1\pmod5$, a-t-on $2^{11}\equiv4\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Réduction avec $a^3\equiv1\pmod n$`, prompt: r`On sait que $a^3\equiv1\pmod n$. Cocher les affirmations vraies.`, type: "multi", options: [r`$a^6\equiv1\pmod n$`, r`$a^4\equiv1\pmod n$`, r`$a^7\equiv a\pmod n$`, r`$a^{10}\equiv a\pmod n$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Reste de $3^7$ modulo $10$`, prompt: r`Comme $3^2\equiv-1\pmod{10}$, le reste de la division euclidienne de $3^7$ par $10$ est :`, type: "qcm", options: [r`$1$`, r`$3$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reste de $5^{22}$ modulo $13$`, prompt: r`On sait que $5^4\equiv1\pmod{13}$. Quel est le reste de la division euclidienne de $5^{22}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Reste de $2^{20}$ modulo $9$`, prompt: r`Comme $2^6\equiv1\pmod9$, le reste de la division euclidienne de $2^{20}$ par $9$ est :`, type: "qcm", options: [r`$2$`, r`$4$`, r`$7$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Vérifier $4^7\equiv1\pmod5$`, prompt: r`Comme $4^2\equiv1\pmod5$, a-t-on $4^7\equiv1\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Réduction avec $a^4\equiv-1\pmod n$`, prompt: r`On sait que $a^4\equiv-1\pmod n$. Cocher les congruences vraies.`, type: "multi", options: [r`$a^8\equiv1\pmod n$`, r`$a^{12}\equiv-1\pmod n$`, r`$a^9\equiv-a\pmod n$`, r`$a^{13}\equiv-a\pmod n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Reste de $2^{10}$ modulo $9$`, prompt: r`On sait que $2^3\equiv-1\pmod9$. Quel est le reste de la division euclidienne de $2^{10}$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Reste de $2^{100}$ modulo $11$`, prompt: r`On sait que $2^{10}\equiv1\pmod{11}$. Quel est le reste de la division euclidienne de $2^{100}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Comportement de la suite des restes`, prompt: r`Soit $a\in\mathbb Z$ et $n\ge2$. La suite des restes $r_m$ de la division de $a^m$ par $n$ :`, type: "qcm", options: [r`est toujours périodique de période $n$`, r`prend un nombre fini de valeurs donc finit par être périodique`, r`est strictement croissante`, r`n'est jamais périodique`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Vérifier $2^{10}\equiv7\pmod9$`, prompt: r`Comme $2^3\equiv-1\pmod9$, a-t-on $2^{10}\equiv7\pmod9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Réduction avec $a^5\equiv1\pmod n$`, prompt: r`On sait que $a^5\equiv1\pmod n$. Cocher les affirmations vraies.`, type: "multi", options: [r`$a^{15}\equiv1\pmod n$`, r`$a^{17}\equiv a^2\pmod n$`, r`$a^{23}\equiv a^3\pmod n$`, r`$a^6\equiv1\pmod n$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Reste de $2^{17}$ modulo $11$`, prompt: r`On sait que $2^5\equiv-1\pmod{11}$. Quel est le reste de la division euclidienne de $2^{17}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p5-s1": [
    { title: r`Ordre de $2$ modulo $7$`, prompt: r`Quel est l'ordre de $2$ modulo $7$, c'est-à-dire le plus petit entier $k\ge1$ tel que $2^k\equiv1\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Réduction de l'exposant par une période`, prompt: r`Si $k$ est une période de $a$ modulo $n$ et si $m=qk+s$ avec $0\le s<k$, alors $a^m$ est congru à :`, type: "qcm", options: [r`$a^k$`, r`$a^s$`, r`$a^q$`, r`$a^{s+k}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ordre de $3$ modulo $5$`, prompt: r`L'ordre de $3$ modulo $5$ est-il égal à $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $2^{100}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{100}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Ordre de $4$ modulo $5$`, prompt: r`L'ordre de $4$ modulo $5$ est :`, type: "qcm", options: [r`$4$`, r`$3$`, r`$2$`, r`$1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordre de $3$ modulo $7$`, prompt: r`Quel est l'ordre de $3$ modulo $7$, c'est-à-dire le plus petit entier $k\ge1$ tel que $3^k\equiv1\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Ordre de $2$ modulo $9$`, prompt: r`L'ordre de $2$ modulo $9$ est :`, type: "qcm", options: [r`$3$`, r`$6$`, r`$9$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ordre de $2$ modulo $5$`, prompt: r`L'ordre de $2$ modulo $5$ est-il égal à $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Puissances de $2$ modulo $7$`, prompt: r`On sait que $2^3\equiv1\pmod7$. Cocher les affirmations vraies.`, type: "multi", options: [r`l'ordre de $2$ modulo $7$ est $3$`, r`$2^{30}\equiv1\pmod7$`, r`$2^{31}\equiv2\pmod7$`, r`$2^{32}\equiv1\pmod7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Chiffre des unités de $3^{2025}$`, prompt: r`Quel est le chiffre des unités de $3^{2025}$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de $3^{2026}$ modulo $5$`, prompt: r`Quel est le reste de la division euclidienne de $3^{2026}$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Ordre de $7$ modulo $10$`, prompt: r`L'ordre de $7$ modulo $10$ est :`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vérifier $2^{2026}\equiv7\pmod9$`, prompt: r`Comme $2^6\equiv1\pmod9$, a-t-on $2^{2026}\equiv7\pmod9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Puissances de $7$ modulo $10$`, prompt: r`On sait que $7^2\equiv-1\pmod{10}$. Cocher les affirmations vraies.`, type: "multi", options: [r`l'ordre de $7$ modulo $10$ est $4$`, r`$7^4\equiv1\pmod{10}$`, r`le chiffre des unités de $7^{2026}$ est $1$`, r`$7^{2026}\equiv9\pmod{10}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Reste de $1+2+\cdots+2^{2026}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $1+2+\cdots+2^{2026}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Reste de $5^{2026}$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $5^{2026}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Définition de l'ordre modulo $n$`, prompt: r`Soit $a$ et $n$ deux entiers premiers entre eux. L'ordre de $a$ modulo $n$ est :`, type: "qcm", options: [r`toujours égal à $n$`, r`le plus grand entier $k\ge1$ tel que $a^k\equiv1\pmod n$`, r`toujours égal à $n-1$`, r`le plus petit entier $k\ge1$ tel que $a^k\equiv1\pmod n$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Vérifier $7^{2026}\equiv1\pmod{10}$`, prompt: r`Comme $7^2\equiv-1\pmod{10}$, a-t-on $7^{2026}\equiv1\pmod{10}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Chiffres des unités de puissances de $3$`, prompt: r`On sait que $3^4\equiv1\pmod{10}$. Cocher les affirmations vraies.`, type: "multi", options: [r`le chiffre des unités de $3^{2024}$ est $1$`, r`le chiffre des unités de $3^{2025}$ est $1$`, r`$3^{2026}\equiv9\pmod{10}$`, r`$3^{2027}\equiv7\pmod{10}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Reste de $3^{2026}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $3^{2026}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p5-s2": [
    { title: r`Reste de $2^{10}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Chiffre des unités de $2^5$`, prompt: r`Quel est le chiffre des unités de $2^5$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$8$`, r`$6$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Chiffre des unités de $3^6$`, prompt: r`Le chiffre des unités de $3^6$ est-il égal à $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $3^5$ modulo $8$`, prompt: r`Quel est le reste de la division euclidienne de $3^5$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Reste de $2^m$ modulo $8$ pour $m\ge3$`, prompt: r`Pour tout entier $m\ge3$, le reste de la division euclidienne de $2^m$ par $8$ est :`, type: "qcm", options: [r`$2$`, r`$4$`, r`$0$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Chiffre des unités de $2^{10}$`, prompt: r`Quel est le chiffre des unités de $2^{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reste de $2^m$ modulo $7$ pour $m\equiv2\pmod3$`, prompt: r`Si $m\equiv2\pmod3$, le reste de la division euclidienne de $2^m$ par $7$ est :`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reste de $2^4$ modulo $8$`, prompt: r`Le reste de la division euclidienne de $2^4$ par $8$ est-il égal à $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Cycles de $2$ et de $3$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$2^{12}\equiv1\pmod7$`, r`$3^8\equiv1\pmod{10}$`, r`$2^6\equiv0\pmod8$`, r`$3^4\equiv3\pmod8$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Chiffre des unités de $3^{10}$`, prompt: r`Quel est le chiffre des unités de $3^{10}$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$7$`, r`$9$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reste de $2^{2026}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2026}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Chiffre des unités de $2^{2026}$`, prompt: r`Quel est le chiffre des unités de $2^{2026}$ ?`, type: "qcm", options: [r`$6$`, r`$4$`, r`$8$`, r`$2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chiffre des unités de $3^{2025}$`, prompt: r`Le chiffre des unités de $3^{2025}$ est-il égal à $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Cycles avec les exposants $2026$ et $2027$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$3^{2026}\equiv1\pmod8$`, r`$3^{2027}\equiv3\pmod8$`, r`$2^{2026}\equiv1\pmod7$`, r`$2^{2026}\equiv0\pmod8$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Reste de $3^{2026}$ modulo $8$`, prompt: r`Quel est le reste de la division euclidienne de $3^{2026}$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reste de $2^{2026}$ modulo $9$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2026}$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Réduire l'exposant modulo la bonne période`, prompt: r`Pour calculer $2^{2026}$ modulo $9$, il faut :`, type: "qcm", options: [r`réduire $2026$ modulo $9$, car $2^9\equiv1\pmod9$`, r`réduire $2026$ modulo $6$, car $2^6\equiv1\pmod9$`, r`réduire $2026$ modulo $4$, car $2^4\equiv1\pmod9$`, r`réduire $2026$ modulo $3$, car $2^3\equiv1\pmod9$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Reste de $3^{2026}$ modulo $8$`, prompt: r`Le reste de la division euclidienne de $3^{2026}$ par $8$ est-il égal à $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Cycles et exposants $2025$ et $2026$`, prompt: r`Cocher les affirmations vraies.`, type: "multi", options: [r`$2^{2025}\equiv1\pmod7$`, r`$3^{2026}\equiv1\pmod{10}$`, r`$2^{2026}\equiv2\pmod7$`, r`$2^{2026}\equiv4\pmod{10}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Reste de $1+3+3^2+\cdots+3^{2026}$ modulo $8$`, prompt: r`Quel est le reste de la division euclidienne de $1+3+3^2+\cdots+3^{2026}$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p6-s0": [
    { title: r`Critère de divisibilité par quatre`, prompt: r`Dans l'écriture décimale d'un entier naturel $N$, à quelle condition $N$ est-il divisible par $4$ ?`, type: "qcm", options: [r`Son chiffre des unités est pair.`, r`La somme de ses chiffres est divisible par $4$.`, r`Le nombre formé par ses deux derniers chiffres est divisible par $4$.`, r`Ses deux derniers chiffres sont divisibles par $2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reste d'une division par cinq`, prompt: r`Quel est le reste de la division euclidienne de $3\,478$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Divisibilité de 2026 par quatre`, prompt: r`Le nombre $2\,026$ est-il divisible par $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Nombres pairs parmi quatre entiers`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $2$ ?`, type: "multi", options: [r`$14$`, r`$27$`, r`$30$`, r`$51$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Multiples de cinq entre un et cent`, prompt: r`Combien y a-t-il d'entiers compris entre $1$ et $100$ inclus qui sont divisibles par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Reconnaître un multiple de vingt-cinq`, prompt: r`Parmi les nombres suivants, lequel est divisible par $25$ ?`, type: "qcm", options: [r`$2\,024$`, r`$2\,075$`, r`$2\,030$`, r`$2\,090$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste modulo quatre d'un grand nombre`, prompt: r`Quel est le reste de la division euclidienne de $123\,457$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Divisibilité de 12345 par vingt-cinq`, prompt: r`Le nombre $12\,345$ est-il divisible par $25$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Multiples de quatre parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $4$ ?`, type: "multi", options: [r`$312$`, r`$418$`, r`$724$`, r`$1\,030$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Plus petit multiple de vingt-cinq après 2026`, prompt: r`Quel est le plus petit entier naturel divisible par $25$ et strictement supérieur à $2\,026$ ?`, type: "numeric", answer: { type: "numeric", value: 2050 }, difficulty: 3 },
    { title: r`Chiffre des unités pour être divisible par quatre`, prompt: r`On considère le nombre $N=5\,74a$, où $a$ est un chiffre. Parmi les valeurs suivantes de $a$, laquelle rend $N$ divisible par $4$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de multiples de vingt-cinq à trois chiffres`, prompt: r`Combien de nombres à trois chiffres, compris entre $100$ et $999$, sont divisibles par $25$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 3 },
    { title: r`Implications entre divisibilités par deux, quatre, cinq, dix et vingt-cinq`, prompt: r`Soit $N$ un entier naturel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $N$ est divisible par $4$, alors $N$ est divisible par $2$.`, r`Si $N$ est divisible par $2$ et par $5$, alors $N$ est divisible par $10$.`, r`Si $N$ est divisible par $25$, alors $N$ est divisible par $5$.`, r`Si $N$ est divisible par $4$, alors $N$ est divisible par $8$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Terminaison par cinquante et divisibilité par vingt-cinq`, prompt: r`Un entier naturel dont l'écriture décimale se termine par $50$ est-il toujours divisible par $25$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Somme des chiffres possibles pour un multiple de quatre`, prompt: r`On considère le nombre $N=2\,02a$ où $a$ est un chiffre. On suppose que $N$ est divisible par $4$. Quelle est la somme de toutes les valeurs possibles de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Nombres à quatre chiffres impairs divisibles par vingt-cinq`, prompt: r`Combien de nombres à quatre chiffres sont divisibles par $25$ et ont tous leurs chiffres impairs ?`, type: "qcm", options: [r`$16$`, r`$20$`, r`$25$`, r`$50$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Reste d'une grande puissance modulo vingt-cinq`, prompt: r`Quel est le reste de la division euclidienne de $2\,027^{2\,027}$ par $25$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Caractérisations des divisibilités par deux, quatre et vingt-cinq`, prompt: r`Soit $N$ un entier naturel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$N$ est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$.`, r`$N$ est divisible par $25$ si et seulement si son chiffre des unités est $0$ ou $5$.`, r`$N$ est divisible par $2$ si et seulement si son chiffre des unités est pair.`, r`Si $N$ est divisible par $4$, alors $N$ est divisible par $25$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Multiple de vingt-cinq et divisibilité par quatre`, prompt: r`Un entier naturel divisible par $25$ est-il nécessairement divisible par $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Nombres à quatre chiffres terminés par deux et divisibles par quatre`, prompt: r`Combien de nombres à quatre chiffres sont divisibles par $4$ et se terminent par le chiffre $2$ ?`, type: "qcm", options: [r`$450$`, r`$225$`, r`$500$`, r`$900$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p6-s1": [
    { title: r`Critère de divisibilité par trois`, prompt: r`Un entier naturel $N$ est divisible par $3$ si et seulement si :`, type: "qcm", options: [r`Son chiffre des unités est $0$, $3$, $6$ ou $9$.`, r`La somme de ses chiffres est divisible par $3$.`, r`Le nombre formé par ses deux derniers chiffres est divisible par $3$.`, r`Le produit de ses chiffres est divisible par $3$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reste de 2026 modulo neuf`, prompt: r`Quel est le reste de la division euclidienne de $2\,026$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Divisibilité de 45123 par trois`, prompt: r`Le nombre $45\,123$ est-il divisible par $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Multiples de neuf parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $9$ ?`, type: "multi", options: [r`$108$`, r`$124$`, r`$207$`, r`$319$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Somme des chiffres d'un nombre`, prompt: r`Quelle est la somme des chiffres du nombre $5\,804$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 2 },
    { title: r`Nombre non divisible par neuf`, prompt: r`Parmi les nombres suivants, lequel n'est pas divisible par $9$ ?`, type: "qcm", options: [r`$126$`, r`$234$`, r`$342$`, r`$451$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Chiffre des unités pour être divisible par neuf`, prompt: r`On considère le nombre $N=3\,12a$, où $a$ est un chiffre. Quelle valeur de $a$ rend $N$ divisible par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Divisibilité de 987 par neuf`, prompt: r`Le nombre $987$ est-il divisible par $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Divisibilité par trois et par neuf`, prompt: r`Soit $N$ un entier naturel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $N$ est divisible par $9$, alors $N$ est divisible par $3$.`, r`Si $N$ est divisible par $3$, alors $N$ est divisible par $9$.`, r`$N$ et la somme de ses chiffres ont le même reste modulo $9$.`, r`$N$ et la somme de ses chiffres ont le même reste modulo $3$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Reste de 12345 modulo neuf`, prompt: r`Quel est le reste de la division euclidienne de $12\,345$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Chiffre des unités pour être divisible par neuf`, prompt: r`On considère le nombre $N=2\,02a$, où $a$ est un chiffre. Parmi les valeurs suivantes de $a$, laquelle rend $N$ divisible par $9$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$5$`, r`$6$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombre de multiples de neuf à deux chiffres`, prompt: r`Combien de nombres à deux chiffres sont divisibles par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Divisibles par trois mais pas par neuf`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $3$ mais pas par $9$ ?`, type: "multi", options: [r`$123$`, r`$459$`, r`$624$`, r`$711$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Somme des chiffres égale à vingt-sept`, prompt: r`Un entier naturel dont la somme des chiffres vaut $27$ est-il toujours divisible par $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Plus petit multiple de neuf après 2026`, prompt: r`Quel est le plus petit entier naturel strictement supérieur à $2\,026$ qui est divisible par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 2034 }, difficulty: 4 },
    { title: r`Nombres à trois chiffres de somme des chiffres égale à neuf`, prompt: r`Combien de nombres à trois chiffres ont une somme des chiffres égale à $9$ ?`, type: "qcm", options: [r`$36$`, r`$45$`, r`$55$`, r`$64$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Reste d'une puissance de deux modulo neuf`, prompt: r`Quel est le reste de la division euclidienne de $2^{2\,026}$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Propriétés de la somme des chiffres modulo trois et neuf`, prompt: r`Soit $N$ un entier naturel. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$N$ est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.`, r`$N$ est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$.`, r`Si la somme des chiffres de $N$ vaut $18$, alors $N$ est divisible par $9$.`, r`Si $N$ est divisible par $9$, alors la somme de ses chiffres est égale à $9$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Somme des chiffres égale à douze`, prompt: r`Un entier naturel dont la somme des chiffres vaut $12$ est-il divisible par $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Nombres à deux chiffres divisibles par trois mais pas par neuf`, prompt: r`Combien de nombres à deux chiffres sont divisibles par $3$ mais pas par $9$ ?`, type: "qcm", options: [r`$20$`, r`$10$`, r`$25$`, r`$30$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p6-s2": [
    { title: r`Critère de divisibilité par onze`, prompt: r`Un entier naturel $N$ est divisible par $11$ si et seulement si :`, type: "qcm", options: [r`La somme alternée de ses chiffres, en partant du chiffre des unités avec le signe $+$, est divisible par $11$.`, r`La somme de ses chiffres est divisible par $11$.`, r`Le nombre formé par ses deux derniers chiffres est divisible par $11$.`, r`La différence entre son chiffre des unités et son chiffre des dizaines est divisible par $11$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de 2026 modulo onze`, prompt: r`Quel est le reste de la division euclidienne de $2\,026$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Divisibilité de 1232 par onze`, prompt: r`Le nombre $1\,232$ est-il divisible par $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Multiples de onze parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $11$ ?`, type: "multi", options: [r`$121$`, r`$314$`, r`$209$`, r`$156$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Somme alternée d'un nombre à quatre chiffres`, prompt: r`Quelle est la somme alternée des chiffres du nombre $5\,804$, calculée en partant du chiffre des unités avec le signe $+$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Nombre non divisible par onze`, prompt: r`Parmi les nombres suivants, lequel n'est pas divisible par $11$ ?`, type: "qcm", options: [r`$506$`, r`$715$`, r`$867$`, r`$913$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reste de 12345 modulo onze`, prompt: r`Quel est le reste de la division euclidienne de $12\,345$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Divisibilité de 45672 par onze`, prompt: r`Le nombre $45\,672$ est-il divisible par $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Multiples de onze autour de 2026`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $11$ ?`, type: "multi", options: [r`$2\,024$`, r`$2\,026$`, r`$3\,311$`, r`$2\,025$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Plus petit multiple de onze après 2026`, prompt: r`Quel est le plus petit entier naturel strictement supérieur à $2\,026$ qui est divisible par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 2035 }, difficulty: 3 },
    { title: r`Nombre de multiples de onze à trois chiffres`, prompt: r`Combien de nombres à trois chiffres sont divisibles par $11$ ?`, type: "qcm", options: [r`$80$`, r`$81$`, r`$82$`, r`$90$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Chiffre manquant pour être divisible par onze`, prompt: r`On considère le nombre $N=3\,4a6$, où $a$ est un chiffre. Quelle valeur de $a$ rend $N$ divisible par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Propriétés de la somme alternée`, prompt: r`Soit $N$ un entier naturel et $S$ sa somme alternée, calculée en partant du chiffre des unités avec le signe $+$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$N$ est divisible par $11$ si et seulement si $S$ est divisible par $11$.`, r`Pour $N$ à quatre chiffres s'écrivant $abcd$ avec $a\ne0$, on a $S=d-c+b-a$.`, r`Si $S=-11$, alors $N$ est divisible par $11$.`, r`Si $S=11$, alors $N$ n'est pas divisible par $11$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme alternée nulle`, prompt: r`Un entier naturel dont la somme alternée est égale à $0$ est-il toujours divisible par $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reste de 1234567 modulo onze`, prompt: r`Quel est le reste de la division euclidienne de $1\,234\,567$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Nombres à quatre chiffres se terminant par trois et divisibles par onze`, prompt: r`Combien de nombres à quatre chiffres sont divisibles par $11$ et se terminent par le chiffre $3$ ?`, type: "qcm", options: [r`$80$`, r`$81$`, r`$83$`, r`$82$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Reste d'une puissance de dix modulo onze`, prompt: r`Quel est le reste de la division euclidienne de $10^{2\,026}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Somme alternée et divisibilité par onze`, prompt: r`Soit $N$ un entier naturel et $S$ sa somme alternée. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$N \equiv S \pmod{11}$.`, r`Si $S=22$, alors $N$ est divisible par $11$.`, r`Si $N$ est divisible par $11$, alors $S=0$.`, r`Si $S=-11$, alors $N$ est divisible par $11$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Somme alternée égale à onze`, prompt: r`Un entier divisible par $11$ peut-il avoir une somme alternée égale à $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Nombres à trois chiffres de somme alternée nulle`, prompt: r`Combien de nombres à trois chiffres ont une somme alternée égale à $0$ ?`, type: "qcm", options: [r`$36$`, r`$45$`, r`$54$`, r`$55$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p6-s3": [
    { title: r`Critère de divisibilité par six`, prompt: r`Un entier naturel $N$ est divisible par $6$ si et seulement si :`, type: "qcm", options: [r`$N$ est divisible par $2$ et par $3$.`, r`$N$ est divisible par $3$ et par $9$.`, r`$N$ est divisible par $2$ et par $4$.`, r`Son chiffre des unités est $6$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de 365 modulo sept`, prompt: r`Une année ordinaire compte $365$ jours. Quel est le reste de la division euclidienne de $365$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Divisibilité de 123456 par six`, prompt: r`Le nombre $123\,456$ est-il divisible par $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Multiples de quinze parmi quatre nombres`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $15$ ?`, type: "multi", options: [r`$105$`, r`$250$`, r`$315$`, r`$410$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Reste de 366 modulo sept`, prompt: r`Une année bissextile compte $366$ jours. Quel est le reste de la division euclidienne de $366$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Nombre non divisible par douze`, prompt: r`Parmi les nombres suivants, lequel n'est pas divisible par $12$ ?`, type: "qcm", options: [r`$132$`, r`$156$`, r`$204$`, r`$246$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Preuve par neuf du produit 17 fois 23`, prompt: r`Dans la preuve par $9$ du produit $17\times23=391$, quel reste obtient-on du côté du résultat, c'est-à-dire le reste de la division euclidienne de $391$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Année 2028 bissextile`, prompt: r`L'année $2\,028$ est-elle bissextile ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Affirmations sur les critères composés`, prompt: r`Concernant les critères composés de divisibilité, quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour tester la divisibilité par $6$, on peut tester la divisibilité par $2$ et par $3$ car ces entiers sont premiers entre eux.`, r`Pour tester la divisibilité par $12$, on peut tester la divisibilité par $3$ et par $4$.`, r`Pour tester la divisibilité par $8$, il suffit de tester la divisibilité par $2$ et par $4$.`, r`Pour tester la divisibilité par $15$, on peut tester la divisibilité par $3$ et par $5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Jours écoulés jusqu'au 26 décembre 2026`, prompt: r`Le $1^{\text{er}}$ janvier $2\,026$ est un jeudi. Le $26$ décembre $2\,026$ est le $360^{\text{e}}$ jour de l'année $2\,026$. Combien de jours se sont écoulés depuis le $1^{\text{er}}$ janvier $2\,026$ jusqu'à cette date ?`, type: "numeric", answer: { type: "numeric", value: 359 }, difficulty: 3 },
    { title: r`Année bissextile parmi quatre années`, prompt: r`Parmi les années suivantes, laquelle est bissextile ?`, type: "qcm", options: [r`$1\,900$`, r`$2\,100$`, r`$2\,300$`, r`$2\,024$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Jours écoulés du 1er janvier au 1er mars 2026`, prompt: r`L'année $2\,026$ est ordinaire : son mois de février compte $28$ jours et son mois de janvier en compte $31$. Combien de jours se sont écoulés du $1^{\text{er}}$ janvier $2\,026$ au $1^{\text{er}}$ mars $2\,026$ ?`, type: "numeric", answer: { type: "numeric", value: 59 }, difficulty: 3 },
    { title: r`Critères composés et années bissextiles`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Un nombre divisible par $2$ et par $3$ est divisible par $6$.`, r`Un nombre divisible par $4$ et par $6$ est divisible par $24$.`, r`Une année divisible par $4$ est toujours bissextile.`, r`Une année divisible par $400$ est bissextile.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Divisibilité par huit et facteurs non premiers entre eux`, prompt: r`Un entier divisible par $2$ et par $4$ est-il toujours divisible par $8$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Preuve par neuf du produit 34 fois 12`, prompt: r`Pour contrôler le produit $34\times12=408$ par la preuve par $9$, on calcule le produit des restes modulo $9$ de $34$ et de $12$. Quel reste modulo $9$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Jour de la semaine du 1er janvier 2029`, prompt: r`Le $1^{\text{er}}$ janvier $2\,026$ est un jeudi. Quel jour de la semaine est le $1^{\text{er}}$ janvier $2\,029$ ?`, type: "qcm", options: [r`Samedi`, r`Lundi`, r`Dimanche`, r`Mardi`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre de jours de l'année 1900`, prompt: r`Combien de jours compte l'année $1\,900$ ?`, type: "numeric", answer: { type: "numeric", value: 365 }, difficulty: 5 },
    { title: r`Années bissextiles et décalage des jours`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'année $2\,000$ est bissextile.`, r`L'année $2\,100$ est bissextile.`, r`Une année ordinaire décale le jour de la semaine de $1$ modulo $7$.`, r`Entre le $1^{\text{er}}$ janvier $2\,026$ et le $1^{\text{er}}$ janvier $2\,027$, il s'écoule $366$ jours.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Année 2100 bissextile`, prompt: r`L'année $2\,100$ est-elle bissextile ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Égalité rejetée par la preuve par neuf`, prompt: r`Parmi les égalités suivantes, laquelle est rejetée par la preuve par $9$ ?`, type: "qcm", options: [r`$23\times14=322$`, r`$17\times23=391$`, r`$24\times13=302$`, r`$34\times12=408$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p7-s0": [
    { title: r`Définition de l'inverse modulo n`, prompt: r`Soit $n\ge2$ et $a$ un entier. Un entier $u$ est un inverse de $a$ modulo $n$ lorsque :`, type: "qcm", options: [r`$a+u\equiv1\pmod n$`, r`$a-u\equiv1\pmod n$`, r`$au\equiv1\pmod n$`, r`$au\equiv0\pmod n$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Inverse de trois modulo sept`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $3u\equiv1\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Vérifier qu'un entier est un inverse`, prompt: r`L'entier $5$ est-il un inverse de $3$ modulo $7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Inverses de deux modulo neuf`, prompt: r`Parmi les nombres suivants, lesquels sont inverses de $2$ modulo $9$ ?`, type: "multi", options: [r`$5$`, r`$4$`, r`$7$`, r`$14$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 1 },
    { title: r`Inverse de quatre modulo neuf`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $4u\equiv1\pmod9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Inverse de trois modulo dix`, prompt: r`Parmi les nombres suivants, lequel est l'inverse de $3$ modulo $10$ ?`, type: "qcm", options: [r`$3$`, r`$7$`, r`$9$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Inverse de cinq modulo douze`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $5u\equiv1\pmod{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Inverse de quatre modulo six`, prompt: r`L'entier $4$ possède-t-il un inverse modulo $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés élémentaires d'un inverse`, prompt: r`Soit $n\ge2$ et $a$ un entier. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $u$ est un inverse de $a$ modulo $n$, alors $u+n$ est aussi un inverse de $a$ modulo $n$.`, r`Si $u$ est un inverse de $a$ modulo $n$, alors $a$ est un inverse de $u$ modulo $n$.`, r`L'entier $0$ possède un inverse modulo $n$ pour tout $n\ge2$.`, r`Si $au\equiv1\pmod n$, alors $u$ est un inverse de $a$ modulo $n$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Inverse de sept modulo quinze`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $7u\equiv1\pmod{15}$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Unicité de l'inverse modulo n`, prompt: r`Soit $n\ge2$ et $a$ un entier. Si $u$ et $u'$ sont deux inverses de $a$ modulo $n$, alors :`, type: "qcm", options: [r`$u+u'\equiv0\pmod n$`, r`$u-u'\equiv1\pmod n$`, r`$u\equiv u'\pmod n$`, r`$uu'\equiv0\pmod n$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inverse de trois modulo dix-sept`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $3u\equiv1\pmod{17}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Conséquences de la définition d'inverse`, prompt: r`Soit $n\ge2$ et $a$ un entier possédant un inverse $u$ modulo $n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$u$ est unique modulo $n$.`, r`$a$ est un inverse de $u$ modulo $n$.`, r`Pour tout entier $k$, $u+kn$ est un inverse de $a$ modulo $n$.`, r`$u^2$ est un inverse de $a$ modulo $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Symétrie de la relation d'inverse`, prompt: r`Si $u$ est un inverse de $a$ modulo $n$, alors $a$ est-il un inverse de $u$ modulo $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inverse de cinq modulo treize`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $5u\equiv1\pmod{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Nombre de classes d'inverses modulo n`, prompt: r`Soit $n\ge2$ et $a$ un entier. Combien de classes d'inverses de $a$ modulo $n$ peuvent exister ?`, type: "qcm", options: [r`Aucune ou exactement une.`, r`Toujours exactement deux.`, r`Toujours exactement une.`, r`Exactement $n$ classes distinctes.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Inverse de sept modulo vingt`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $7u\equiv1\pmod{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Étapes de la preuve d'unicité`, prompt: r`Soient $n\ge2$ et $a,u,u'$ des entiers tels que $au\equiv1\pmod n$ et $au'\equiv1\pmod n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$u\equiv u'\pmod n$.`, r`$u-u'$ est divisible par $n$.`, r`$u(au')\equiv u'\pmod n$.`, r`$auu'\equiv0\pmod n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Deux inverses d'un même entier`, prompt: r`Deux entiers $u$ et $u'$ inverses d'un même entier $a$ modulo $n$ sont-ils toujours congrus modulo $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Entier possédant un inverse modulo dix`, prompt: r`Parmi les entiers suivants, lequel possède un inverse modulo $10$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$5$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p7-s1": [
    { title: r`Condition d'existence d'un inverse`, prompt: r`Soit $a\in\mathbb{Z}$ et $n\ge2$. L'entier $a$ possède un inverse modulo $n$ si et seulement si :`, type: "qcm", options: [r`$a$ est un nombre premier.`, r`$\operatorname{PGCD}(a,n)=1$.`, r`$\operatorname{PGCD}(a,n)=n$.`, r`$n$ est un nombre premier.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`PGCD de huit et quinze`, prompt: r`Quel est le PGCD de $8$ et de $15$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Existence de l'inverse de quatre modulo neuf`, prompt: r`L'entier $4$ possède-t-il un inverse modulo $9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Entiers possédant un inverse modulo dix`, prompt: r`Parmi les entiers suivants, lesquels possèdent un inverse modulo $10$ ?`, type: "multi", options: [r`$3$`, r`$5$`, r`$7$`, r`$9$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Inverse de deux modulo cinq`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $2u\equiv1\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Entier sans inverse modulo douze`, prompt: r`Parmi les entiers suivants, lequel ne possède pas d'inverse modulo $12$ ?`, type: "qcm", options: [r`$5$`, r`$7$`, r`$11$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inverse de sept modulo neuf`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $7u\equiv1\pmod9$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Existence de l'inverse de neuf modulo quinze`, prompt: r`L'entier $9$ possède-t-il un inverse modulo $15$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Théorème d'existence et cas du module premier`, prompt: r`Soit $n\ge2$ et $a$ un entier. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $\operatorname{PGCD}(a,n)=1$, alors $a$ possède un inverse modulo $n$.`, r`Si $a$ possède un inverse modulo $n$, alors $\operatorname{PGCD}(a,n)=1$.`, r`Si $n$ est premier et $a$ n'est pas divisible par $n$, alors $a$ possède un inverse modulo $n$.`, r`Si $a$ possède un inverse modulo $n$, alors $a$ est un nombre premier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Inverse de huit modulo onze`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $8u\equiv1\pmod{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Entier possédant un inverse modulo quatorze`, prompt: r`Parmi les entiers suivants, lequel possède un inverse modulo $14$ ?`, type: "qcm", options: [r`$4$`, r`$6$`, r`$21$`, r`$9$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Inverse de six modulo treize`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $6u\equiv1\pmod{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Caractérisation et stabilité par congruence`, prompt: r`Soit $n\ge2$ et $a\in\mathbb{Z}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$.`, r`Si $n$ est premier et $a\not\equiv0\pmod n$, alors $a$ possède un inverse modulo $n$.`, r`$n$ possède toujours un inverse modulo $n$.`, r`Si $a\equiv b\pmod n$, alors $a$ possède un inverse modulo $n$ si et seulement si $b$ en possède un.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Inverse modulo un nombre premier`, prompt: r`Si $n$ est un nombre premier et $2\le a<n$, l'entier $a$ possède-t-il toujours un inverse modulo $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inverse de dix modulo vingt et un`, prompt: r`Quel est le plus petit entier naturel $u$ tel que $10u\equiv1\pmod{21}$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 4 },
    { title: r`Nombre d'entiers inversibles modulo douze`, prompt: r`Combien d'entiers $a$ tels que $1\le a\le12$ possèdent un inverse modulo $12$ ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$6$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Somme des entiers inversibles modulo dix`, prompt: r`Quelle est la somme des entiers $a$ tels que $1\le a\le10$ et $\operatorname{PGCD}(a,10)=1$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 5 },
    { title: r`Stabilité de l'existence de l'inverse`, prompt: r`Soit $n\ge2$ et $a$ un entier. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$.`, r`Si $\operatorname{PGCD}(a,n)=1$, l'inverse de $a$ modulo $n$ est unique modulo $n$.`, r`Si $a$ possède un inverse modulo $n$, alors $a^2$ possède aussi un inverse modulo $n$.`, r`$n-1$ ne possède jamais d'inverse modulo $n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Inverse de n moins un modulo n`, prompt: r`Soit $n\ge2$. L'entier $n-1$ possède-t-il toujours un inverse modulo $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Inverse de dix-sept modulo cent`, prompt: r`Quel est l'inverse de $17$ modulo $100$, c'est-à-dire l'entier $u$ tel que $17u\equiv1\pmod{100}$ avec $0\le u<100$ ?`, type: "qcm", options: [r`$47$`, r`$63$`, r`$53$`, r`$83$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p7-s2": [
    { title: r`Résolution de trois x congru à cinq modulo sept`, prompt: r`L'équation $3x\equiv5\pmod7$ a pour unique solution modulo $7$ :`, type: "qcm", options: [r`$x\equiv2\pmod7$`, r`$x\equiv4\pmod7$`, r`$x\equiv5\pmod7$`, r`$x\equiv6\pmod7$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résolution de cinq x congru à sept modulo douze`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $5x\equiv7\pmod{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Existence de solutions pour quatre x congru à trois modulo six`, prompt: r`L'équation $4x\equiv3\pmod6$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Solutions de six x congru à quatre modulo dix`, prompt: r`Parmi les entiers suivants, lesquels sont solutions de l'équation $6x\equiv4\pmod{10}$ ?`, type: "multi", options: [r`$4$`, r`$6$`, r`$9$`, r`$3$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Nombre de solutions de huit x congru à quatre modulo douze`, prompt: r`Combien de solutions modulo $12$ l'équation $8x\equiv4\pmod{12}$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Nombre de solutions de huit x congru à six modulo quatorze`, prompt: r`Combien de solutions modulo $14$ l'équation $8x\equiv6\pmod{14}$ possède-t-elle ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Résolution de six x congru à neuf modulo quinze`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $6x\equiv9\pmod{15}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Existence de solutions pour six x congru à trois modulo neuf`, prompt: r`L'équation $6x\equiv3\pmod9$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Théorème de résolution de ax congru à b modulo n`, prompt: r`Soit $n\ge2$, $a$ et $b$ deux entiers et $d=\operatorname{PGCD}(a,n)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $d\nmid b$, l'équation $ax\equiv b\pmod n$ n'a aucune solution.`, r`Si $d\mid b$, l'équation est équivalente à $\frac{a}{d}x\equiv\frac{b}{d}\pmod{\frac{n}{d}}$.`, r`Si $d\mid b$, l'équation possède exactement $d$ solutions modulo $n$.`, r`Si $d\mid b$, l'équation possède exactement $d$ solutions modulo $\frac{n}{d}$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nombre de solutions de neuf x congru à six modulo douze`, prompt: r`Combien de solutions modulo $12$ l'équation $9x\equiv6\pmod{12}$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Nombre de solutions de douze x congru à six modulo dix-huit`, prompt: r`L'équation $12x\equiv6\pmod{18}$ admet, modulo $18$, exactement :`, type: "qcm", options: [r`$0$ solution`, r`$2$ solutions`, r`$6$ solutions`, r`$18$ solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Résolution de quatorze x congru à quatre modulo vingt`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $14x\equiv4\pmod{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Solutions de dix x congru à deux modulo quatorze`, prompt: r`Parmi les entiers suivants, lesquels sont solutions de l'équation $10x\equiv2\pmod{14}$ ?`, type: "multi", options: [r`$3$`, r`$4$`, r`$10$`, r`$12$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Existence de solutions pour dix x congru à quatre modulo quinze`, prompt: r`L'équation $10x\equiv4\pmod{15}$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Résolution de quinze x congru à neuf modulo vingt-quatre`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $15x\equiv9\pmod{24}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Résolution de dix-huit x congru à douze modulo trente`, prompt: r`L'équation $18x\equiv12\pmod{30}$ a pour plus petite solution dans $\mathbb{N}$ :`, type: "qcm", options: [r`$2$`, r`$6$`, r`$12$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Nombre de solutions de vingt-quatre x congru à trente-six modulo soixante`, prompt: r`Combien de solutions modulo $60$ l'équation $24x\equiv36\pmod{60}$ possède-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Structure de l'ensemble des solutions`, prompt: r`Soit $n\ge2$, $a$ et $b$ deux entiers et $d=\operatorname{PGCD}(a,n)$. On suppose $d\mid b$ et on note $x_0$ une solution de l'équation $ax\equiv b\pmod n$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Les solutions dans $\mathbb{Z}$ sont exactement les entiers $x\equiv x_0\pmod{\frac{n}{d}}$.`, r`L'entier $x_0+\frac{n}{d}$ est aussi une solution de l'équation.`, r`Les $d$ solutions modulo $n$ sont $x_0$, $x_0+\frac{n}{d}$, $\ldots$, $x_0+(d-1)\frac{n}{d}$.`, r`Si $x_0$ est une solution, alors $x_0+n$ n'est pas une solution de l'équation.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Existence de solutions pour huit x congru à quatre modulo douze`, prompt: r`L'équation $8x\equiv4\pmod{12}$ possède-t-elle une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Liste des solutions de huit x congru à six modulo quatorze`, prompt: r`La liste complète des solutions modulo $14$ de l'équation $8x\equiv6\pmod{14}$ est :`, type: "qcm", options: [r`$x\equiv6\pmod{14}$ et $x\equiv13\pmod{14}$`, r`$x\equiv6\pmod{14}$ uniquement`, r`$x\equiv6\pmod{14}$, $x\equiv13\pmod{14}$ et $x\equiv7\pmod{14}$`, r`$x\equiv3\pmod{14}$ et $x\equiv10\pmod{14}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p7-s3": [
    { title: r`Système modulo trois et modulo cinq`, prompt: r`Le système $\begin{cases}x\equiv1\pmod3\\ x\equiv2\pmod5\end{cases}$ a pour unique solution modulo $15$ :`, type: "qcm", options: [r`$x\equiv7\pmod{15}$`, r`$x\equiv12\pmod{15}$`, r`$x\equiv2\pmod{15}$`, r`$x\equiv13\pmod{15}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Système modulo quatre et modulo cinq`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $x\equiv1\pmod4$ et $x\equiv2\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 1 },
    { title: r`Compatibilité modulo quatre et modulo six`, prompt: r`Le système $\begin{cases}x\equiv1\pmod4\\ x\equiv2\pmod6\end{cases}$ possède-t-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Solutions d'un système modulo trois et cinq`, prompt: r`Parmi les entiers suivants, lesquels sont solutions du système $\begin{cases}x\equiv1\pmod3\\ x\equiv2\pmod5\end{cases}$ ?`, type: "multi", options: [r`$7$`, r`$12$`, r`$22$`, r`$10$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Système modulo trois et modulo quatre`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $x\equiv2\pmod3$ et $x\equiv1\pmod4$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Système modulo quatre et modulo six`, prompt: r`Le système $\begin{cases}x\equiv3\pmod4\\ x\equiv1\pmod6\end{cases}$ a pour solution modulo $12$ :`, type: "qcm", options: [r`$x\equiv1\pmod{12}$`, r`$x\equiv7\pmod{12}$`, r`$x\equiv9\pmod{12}$`, r`$x\equiv11\pmod{12}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Système modulo cinq et modulo sept`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $x\equiv3\pmod5$ et $x\equiv2\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 2 },
    { title: r`Compatibilité modulo quatre et modulo six`, prompt: r`Le système $\begin{cases}x\equiv2\pmod4\\ x\equiv4\pmod6\end{cases}$ possède-t-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Méthode de résolution d'un système de congruences`, prompt: r`Soient $n_1,n_2\ge2$ et $a_1,a_2$ des entiers. Quelles affirmations sont vraies ?`, type: "multi", options: [r`En posant $x=a_1+n_1k$, le système équivaut à $n_1k\equiv a_2-a_1\pmod{n_2}$.`, r`Si $d=\operatorname{PGCD}(n_1,n_2)$ ne divise pas $a_2-a_1$, le système n'a aucune solution.`, r`Si le système a une solution, alors il y en a une unique modulo $\operatorname{PPCM}(n_1,n_2)$.`, r`Si $n_1$ et $n_2$ ne sont pas premiers entre eux, le système n'a jamais de solution.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Plus petite solution supérieure à cent`, prompt: r`Quel est le plus petit entier naturel strictement supérieur à $100$ tel que $x\equiv2\pmod3$ et $x\equiv3\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 113 }, difficulty: 3 },
    { title: r`Système modulo quatre et modulo six`, prompt: r`Le système $\begin{cases}x\equiv3\pmod4\\ x\equiv5\pmod6\end{cases}$ a pour solution modulo $12$ :`, type: "qcm", options: [r`$x\equiv1\pmod{12}$`, r`$x\equiv5\pmod{12}$`, r`Le système n'a aucune solution.`, r`$x\equiv11\pmod{12}$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Système modulo six et modulo neuf`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $x\equiv1\pmod6$ et $x\equiv4\pmod9$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Systèmes admettant une solution`, prompt: r`Parmi les systèmes suivants, lesquels possèdent au moins une solution ?`, type: "multi", options: [r`$x\equiv1\pmod4$ et $x\equiv3\pmod6$`, r`$x\equiv2\pmod4$ et $x\equiv1\pmod6$`, r`$x\equiv1\pmod6$ et $x\equiv3\pmod8$`, r`$x\equiv2\pmod6$ et $x\equiv4\pmod9$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Compatibilité modulo six et modulo neuf`, prompt: r`Le système $\begin{cases}x\equiv2\pmod6\\ x\equiv8\pmod9\end{cases}$ possède-t-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Plus petite solution supérieure à cinquante`, prompt: r`Quel est le plus petit entier naturel strictement supérieur à $50$ tel que $x\equiv5\pmod8$ et $x\equiv1\pmod{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 61 }, difficulty: 4 },
    { title: r`Nombre de solutions modulo soixante`, prompt: r`Le système $\begin{cases}x\equiv2\pmod6\\ x\equiv4\pmod{10}\end{cases}$ admet, modulo $60$, exactement :`, type: "qcm", options: [r`$0$ solution`, r`$1$ solution`, r`$2$ solutions`, r`$6$ solutions`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Système modulo dix et modulo quatorze`, prompt: r`Quel est le plus petit entier naturel $x$ tel que $x\equiv3\pmod{10}$ et $x\equiv1\pmod{14}$ ?`, type: "numeric", answer: { type: "numeric", value: 43 }, difficulty: 5 },
    { title: r`Théorème des restes chinois et forme des solutions`, prompt: r`Soient $n_1,n_2\ge2$, $a_1,a_2$ des entiers et $d=\operatorname{PGCD}(n_1,n_2)$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système admet une solution si et seulement si $d\mid(a_2-a_1)$.`, r`Lorsqu'il y a des solutions, ce sont exactement les entiers $x\equiv a_1+n_1k_0\pmod{\operatorname{PPCM}(n_1,n_2)}$.`, r`Si $n_1$ et $n_2$ sont premiers entre eux, il y a toujours une unique solution modulo $n_1n_2$.`, r`Si $d\nmid(a_2-a_1)$, le système admet exactement $d$ solutions modulo $\operatorname{PPCM}(n_1,n_2)$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Compatibilité modulo six et modulo huit`, prompt: r`Le système $\begin{cases}x\equiv1\pmod6\\ x\equiv4\pmod8\end{cases}$ possède-t-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Paramètre a dans un système de congruences`, prompt: r`Soit $a$ un entier. Le système $\begin{cases}x\equiv a\pmod6\\ x\equiv3\pmod8\end{cases}$ possède une solution pour :`, type: "qcm", options: [r`toutes les valeurs de $a$`, r`les valeurs impaires de $a$ uniquement`, r`les valeurs paires de $a$ uniquement`, r`aucune valeur de $a$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p8-s0": [
    { title: r`Nombre de restes à tester modulo $N$`, prompt: r`Pour montrer que $N$ divise $P(n)$ pour tout entier $n$, combien de restes suffit-il de tester modulo $N$ ?`, type: "qcm", options: [r`$N$ restes, de $0$ à $N-1$.`, r`$2$ restes, $0$ et $1$.`, r`$N-1$ restes, de $1$ à $N-1$.`, r`Une infinité de restes.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Restes possibles modulo $7$`, prompt: r`Combien y a-t-il de restes possibles dans la division euclidienne d'un entier par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Valeur du reste modulo $4$`, prompt: r`Le reste de la division euclidienne d'un entier $n$ par $4$ peut-il être égal à $4$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Principe du test sur les restes`, prompt: r`Lesquelles des affirmations suivantes, portant sur le test sur les restes modulo $N$ avec $N\ge2$, sont vraies ?`, type: "multi", options: [r`Si $n\equiv r\pmod N$, alors $P(n)\equiv P(r)\pmod N$ pour tout polynôme $P$ à coefficients entiers.`, r`Pour montrer que $N$ divise $P(n)$ pour tout $n$, il suffit de vérifier que $N$ divise $P(r)$ pour chacun des restes $r$ de $0$ à $N-1$.`, r`Il suffit de tester $n=0$ et $n=1$ pour conclure pour tout entier $n$.`, r`Tester les $N$ restes modulo $N$ constitue une démonstration complète.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Reste de $17$ par $5$`, prompt: r`Quel est le reste de la division euclidienne de $17$ par $5$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$2$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Carrés modulo $4$`, prompt: r`Quels sont les restes possibles de $n^2$ modulo $4$ lorsque $n$ parcourt les entiers ?`, type: "qcm", options: [r`$0$, $1$ et $2$`, r`$0$ et $1$`, r`$1$ et $2$`, r`$0$, $1$ et $3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carré d'un entier congru à $3$ modulo $4$`, prompt: r`Lorsque $n\equiv3\pmod 4$, à quel reste modulo $4$ le carré $n^2$ est-il congru ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Parité de $n^2+n+1$`, prompt: r`Le nombre $n^2+n+1$ est-il pair pour tout entier $n$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Carrés modulo $8$`, prompt: r`Lesquelles des affirmations suivantes, portant sur les carrés modulo $8$, sont vraies ?`, type: "multi", options: [r`Pour tout entier $n$ impair, $n^2\equiv1\pmod 8$.`, r`Les carrés modulo $8$ sont $0$, $1$ et $4$.`, r`Pour tout entier $n$, $n^2\equiv0$ ou $4\pmod 8$.`, r`Si $n$ est pair, alors $n^2\equiv0$ ou $4\pmod 8$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Reste de $4^3$ modulo $9$`, prompt: r`Quel est le reste de la division euclidienne de $4^3$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Reste jamais atteint par un cube modulo $9$`, prompt: r`Lequel des nombres suivants n'est jamais congru à un cube $n^3$ modulo $9$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$8$`, r`$2$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reste de $n^3-n$ modulo $3$ pour $n=5$`, prompt: r`Quel est le reste de la division euclidienne de $n^3-n$ par $3$ lorsque $n=5$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Divisibilité de $n^2+n+1$ par $5$`, prompt: r`Existe-t-il un entier $n$ tel que $5$ divise $n^2+n+1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Plus petite solution supérieure ou égale à $5$`, prompt: r`Les solutions de $n^3\equiv1\pmod 7$ sont $n\equiv1$, $2$ ou $4\pmod 7$. Quel est le plus petit entier $n\ge5$ solution ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Preuve de $6\mid(n^3-n)$`, prompt: r`Lesquelles des affirmations suivantes, portant sur la divisibilité de $n^3-n$ par $6$, sont vraies ?`, type: "multi", options: [r`Pour tout entier $n$, $n^3-n\equiv0\pmod 2$.`, r`Pour tout entier $n$, $n^3-n\equiv0\pmod 3$.`, r`Comme $2$ et $3$ sont premiers entre eux, $6\mid(n^3-n)$ pour tout entier $n$.`, r`Il faut tester les six restes modulo $6$ pour conclure.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Pourquoi le test fini est une démonstration`, prompt: r`Pourquoi le test des $N$ restes modulo $N$ permet-il de conclure pour tout entier $n$ ?`, type: "qcm", options: [r`Tout entier est congru à l'un des $N$ restes et les congruences sont compatibles avec les polynômes.`, r`Parce que tout entier $N\ge2$ est un nombre premier.`, r`Parce que tout polynôme $P$ est de degré au plus $N$.`, r`Parce que les $N$ restes sont tous des nombres premiers.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Quatre entiers consécutifs`, prompt: r`Le produit $n(n+1)(n+2)(n+3)$ est-il divisible par $24$ pour tout entier $n$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Trois entiers consécutifs`, prompt: r`Lesquelles des affirmations suivantes, portant sur des produits d'entiers consécutifs, sont vraies ?`, type: "multi", options: [r`Parmi trois entiers consécutifs, l'un au moins est divisible par $3$.`, r`Parmi trois entiers consécutifs, deux au moins sont pairs.`, r`Le produit $n(n+1)(n+2)$ est divisible par $6$ pour tout entier $n$.`, r`Le produit $n(n+1)$ est pair pour tout entier $n$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Équation $n^3\equiv2\pmod 9$`, prompt: r`L'équation $n^3\equiv2\pmod 9$ admet-elle une solution entière $n$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse sur les carrés modulo $3$, $4$ et $8$`, prompt: r`Lesquelles des affirmations suivantes, portant sur les carrés d'entiers, sont vraies ?`, type: "multi", options: [r`Pour tout entier $n$, $4$ ne divise pas $n^2+1$.`, r`Pour tout entier $n$, $3$ ne divise pas $n^2+1$.`, r`Modulo $8$, les carrés des entiers sont $0$, $1$ et $4$.`, r`Pour tout entier $n$, $n^2\equiv2\pmod 4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p9-s0": [
    { title: r`Signification de $7\equiv1\pmod 3$`, prompt: r`Que signifie exactement l'écriture $7\equiv1\pmod 3$ ?`, type: "qcm", options: [r`$7$ et $1$ ont le même reste $1$ dans la division par $3$.`, r`$7=1$.`, r`$7$ est divisible par $1$.`, r`$7-1$ est divisible par $7$.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de $-17$ par $5$`, prompt: r`Quel est le reste de la division euclidienne de $-17$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Congruence et égalité`, prompt: r`L'écriture $7\equiv1\pmod 3$ signifie-t-elle que $7=1$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Comprendre une congruence`, prompt: r`Lesquelles des affirmations suivantes, portant sur la congruence $a\equiv b\pmod n$, sont vraies ?`, type: "multi", options: [r`$a\equiv b\pmod n$ signifie que $n$ divise $a-b$.`, r`Une congruence ne permet jamais de conclure une égalité dans $\mathbb{Z}$.`, r`$7\equiv1\pmod 3$ est une congruence vraie.`, r`$7\equiv1\pmod 3$ permet d'affirmer que $7=1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 1 },
    { title: r`Reste de $2026$ par $9$`, prompt: r`Quel est le reste de la division euclidienne de $2026$ par $9$ ?`, type: "qcm", options: [r`$0$`, r`$2$`, r`$1$`, r`$7$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Simplifier par un facteur commun`, prompt: r`Dans la congruence $2\times3\equiv2\times0\pmod 6$, peut-on simplifier par $2$ pour écrire $3\equiv0\pmod 6$ ?`, type: "qcm", options: [r`Oui, car on peut toujours diviser une congruence par un facteur commun.`, r`Non, car $\operatorname{PGCD}(2,6)=2\neq1$.`, r`Oui, car $2\times3=6\equiv0\pmod 6$.`, r`Non, car le nombre $2$ n'est pas un nombre premier.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Ramener un reste non normalisé`, prompt: r`Un entier $N$ vérifie $N\equiv10\pmod 9$. Quel est le reste de la division euclidienne de $N$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Carrés congrus et nombres congrus`, prompt: r`Modulo $8$, a-t-on $3^2\equiv1^2\pmod 8$ ? Cela entraîne-t-il $3\equiv1\pmod 8$ ? Répondre oui ou non à la question posée : l'implication est-elle vraie ?`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Pièges sur les carrés et les restes`, prompt: r`Lesquelles des affirmations suivantes, portant sur des erreurs fréquentes, sont vraies ?`, type: "multi", options: [r`Si $a^2\equiv b^2\pmod n$, on ne peut pas toujours en déduire $a\equiv b\pmod n$.`, r`Modulo $8$, on a $3^2\equiv1^2\pmod 8$ mais $3\not\equiv1\pmod 8$.`, r`Pour simplifier $ac\equiv bc\pmod n$ par $c$, il suffit que $c\neq0$.`, r`Le reste de la division euclidienne de $-17$ par $5$ est $-2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Reste de $-23$ par $7$`, prompt: r`Quel est le reste de la division euclidienne de $-23$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Période pour réduire l'exposant`, prompt: r`Pour calculer $2^{2026}$ modulo $9$, quelle réduction de l'exposant est correcte ?`, type: "qcm", options: [r`Réduire $2026$ modulo $9$, ce qui donne $2^{2026}\equiv2^1\pmod 9$.`, r`Réduire $2026$ modulo $3$, ce qui donne $2^{2026}\equiv2^1\pmod 9$.`, r`Réduire $2026$ modulo $8$, ce qui donne $2^{2026}\equiv2^2\pmod 9$.`, r`Réduire $2026$ modulo $6$, la période de $2$ modulo $9$, ce qui donne $2^{2026}\equiv2^4\equiv7\pmod 9$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Calcul de $2^{2026}$ modulo $9$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2026}$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Domaine du petit théorème de Fermat`, prompt: r`Le petit théorème de Fermat permet-il d'affirmer $2^8\equiv1\pmod 9$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Reste de $2^8$ par $9$`, prompt: r`Quel est le reste de la division euclidienne de $2^8$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Fermat et ses hypothèses`, prompt: r`Lesquelles des affirmations suivantes, portant sur le petit théorème de Fermat, sont vraies ?`, type: "multi", options: [r`Modulo $9$, on a $2^8\equiv4\not\equiv1$, car $9$ n'est pas premier.`, r`Modulo $7$, on a $7^{2026}\equiv0\pmod 7$, car $7$ divise la base.`, r`Pour tout nombre premier $p$ et tout entier $a$, on a toujours $a^{p-1}\equiv1\pmod p$.`, r`Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Condition pour simplifier une congruence`, prompt: r`Pour diviser une congruence $ac\equiv bc\pmod n$ par $c$, quelle condition suffit ?`, type: "qcm", options: [r`$\operatorname{PGCD}(c,n)=1$.`, r`$c\neq0$.`, r`$c$ est un nombre pair.`, r`$c$ divise $n$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Le lemme d'Euclide sans hypothèse`, prompt: r`L'affirmation « si $a\mid bc$, alors $a\mid b$ ou $a\mid c$ » est-elle vraie pour tous entiers $a$, $b$ et $c$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Théorème de Gauss et contre-exemple`, prompt: r`Lesquelles des affirmations suivantes, portant sur la divisibilité d'un produit, sont vraies ?`, type: "multi", options: [r`Si $a\mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a\mid c$.`, r`On a $6\mid(4\times9)$, mais $6\nmid4$ et $6\nmid9$.`, r`Si $a\mid bc$, alors $a\mid b$ ou $a\mid c$, sans aucune hypothèse.`, r`Si $a$ est premier et $a\mid bc$, alors $a\mid b$ ou $a\mid c$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Divisibilité par $2$ et par $4$`, prompt: r`Un entier divisible par $2$ et par $4$ est-il nécessairement divisible par $8$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Critères composés et critères classiques`, prompt: r`Lesquelles des affirmations suivantes, portant sur les critères de divisibilité, sont vraies ?`, type: "multi", options: [r`Un entier divisible par $3$ et par $6$ est divisible par $18$.`, r`Un entier divisible par $2$ et par $4$ n'est pas nécessairement divisible par $8$.`, r`Pour tester la divisibilité par $4$, on regarde les deux derniers chiffres.`, r`Pour le critère de divisibilité par $11$, la somme alternée part du chiffre des unités avec le signe $+$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-methodes-s0": [
    { title: r`Chiffre des unités de 3 puissance 121`, prompt: r`Quel est le chiffre des unités de l'entier $3^{121}$ ?`, type: "qcm", options: [r`$9$`, r`$7$`, r`$3$`, r`$1$, car on réduit $121$ à $0$ modulo $4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reste de 5 puissance 40 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $5^{40}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Reste de 2 puissance 2025 modulo 10`, prompt: r`Quel est le reste de la division euclidienne de $2^{2025}$ par $10$ ?`, type: "short", answer: { type: "short", accepted: ["2"] }, difficulty: 1 },
    { title: r`Congruences vraies par compatibilité et calcul`, prompt: r`Parmi les congruences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$3^4\equiv 1\pmod{10}$`, r`$2^3\equiv 1\pmod 7$`, r`$7^2\equiv 1\pmod{10}$`, r`$5^6\equiv 1\pmod 7$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Reste de 5 puissance 2026 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $5^{2026}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Réduire l'exposant modulo la période 10`, prompt: r`On donne $3^{10}\equiv 1\pmod{11}$. Pour tout entier $x$ tel que $0\le x\le 6$, on note $r$ l'entier tel que $0\le r<10$ et $3^{113+x}\equiv 3^{r}\pmod{11}$. Exprimer $r$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "x+3", variable: "x" }, difficulty: 2 },
    { title: r`Comportement des restes des puissances de 2 modulo 10`, prompt: r`À propos des restes de la division euclidienne de $2^m$ par $10$ pour $m\ge 1$, quelle affirmation est vraie ?`, type: "qcm", options: [r`La suite des restes atteint $1$ lorsque $m$ est multiple de $4$.`, r`Les restes forment le cycle $2,4,8,6$ et la suite est périodique de période $4$.`, r`Les restes forment le cycle $2,4,8$ de période $3$.`, r`La suite des restes n'est jamais périodique.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Période, petit théorème de Fermat et théorème d'Euler`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a^T\equiv 1\pmod n$ et $m=qT+r$ avec $0\le r<T$, alors $a^m\equiv a^r\pmod n$.`, r`Modulo $10$, la suite des restes des puissances de $2$ atteint la valeur $1$ à partir de $m=4$.`, r`Si $p$ est premier et si $p$ ne divise pas $a$, alors $a^{p-1}\equiv 1\pmod p$.`, r`Si $\operatorname{PGCD}(a,n)=1$, alors $a^{\varphi(n)}\equiv 1\pmod n$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Exposants donnant le reste 7 modulo 10`, prompt: r`On sait que $3^4\equiv 1\pmod{10}$. Les exposants $m$ tels que $3^m\equiv 7\pmod{10}$ sont exactement les entiers de la forme $4k+r$, où $k$ est un entier naturel et $r\in\{0\,;\,1\,;\,2\,;\,3\}$. Exprimer $m$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "4*k+3", variable: "k" }, difficulty: 3 },
    { title: r`Reste de 2026 puissance 2026 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2026^{2026}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Divisibilité par 5 de 7 puissance 2024 plus 1`, prompt: r`Le nombre $7^{2024}+1$ est-il divisible par $5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Reste de 2 puissance 4q plus 2 modulo 10`, prompt: r`Pour tout entier naturel $q$, à quoi est congru $2^{4q+2}$ modulo $10$ ?`, type: "qcm", options: [r`$4$`, r`$2$, car l'exposant se réduit à $2$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Formule de la somme des puissances de 3`, prompt: r`Pour tout entier naturel $x\ge 1$, on pose $S_x = 1 + 3 + 3^2 + \dots + 3^{x-1}$. Exprimer $S_x$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(3^x-1)/2", variable: "x" }, difficulty: 4 },
    { title: r`Reste de 2 puissance 2026 plus 3 puissance 2026 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $2^{2026}+3^{2026}$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Petit théorème de Fermat, indicatrice d'Euler et contre-exemple`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $a$, on a $a^{10}\equiv 1\pmod{11}$.`, r`Pour tout entier $a$ non divisible par $11$, on a $a^{10}\equiv 1\pmod{11}$.`, r`$\varphi(10)=4$.`, r`Si $a^6\equiv 1\pmod 7$, alors $a\equiv 1\pmod 7$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 4 },
    { title: r`Reste de 2 puissance 2026 modulo 13`, prompt: r`On sait que $2^{12}\equiv 1\pmod{13}$. Quelle est la valeur du reste de la division euclidienne de $2^{2026}$ par $13$ ?`, type: "qcm", options: [r`$6$`, r`$10$`, r`$4$`, r`$12$, en réduisant l'exposant modulo $10$ au lieu de $12$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Reste de 3 puissance 3 puissance 100 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $3^{3^{100}}$ par $7$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$6$`, r`$4$, en réduisant $3^{100}$ modulo $7$ au lieu de $6$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Exposants donnant le reste 11 modulo 17`, prompt: r`On donne $3^{16}\equiv 1\pmod{17}$. Les exposants $m$ tels que $3^m\equiv 11\pmod{17}$ sont exactement les entiers de la forme $16k+r$, où $k$ est un entier naturel et $r$ est un entier tel que $0\le r<16$. Exprimer $m$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "16*k+7", variable: "k" }, difficulty: 5 },
    { title: r`Chiffre des unités de la somme des puissances de 3`, prompt: r`On pose $S = 1 + 3 + 3^2 + \dots + 3^{2025}$. Quel est le chiffre des unités de $S$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
    { title: r`Reste de 2 puissance 2n plus 1 plus 3 puissance 2n plus 1 modulo 5`, prompt: r`Pour tout entier naturel $n$, on pose $A_n = 2^{2n+1} + 3^{2n+1}$. À quoi est congru $A_n$ modulo $5$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-methodes-s1": [
    { title: r`Inverse de 7 modulo 11`, prompt: r`Quel entier $u$ compris entre $1$ et $10$ vérifie $7u \equiv 1 \pmod{11}$ ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$8$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Résoudre 5x ≡ 3 modulo 7`, prompt: r`Résoudre dans $\mathbb{Z}$ la congruence $5x \equiv 3 \pmod 7$. Quelle est la plus petite solution strictement positive ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Inverse de 3 modulo 10`, prompt: r`Résoudre la congruence $3x \equiv 1 \pmod{10}$. Donner la solution $x$ comprise entre $0$ et $9$.`, type: "short", answer: { type: "short", accepted: ["7"] }, difficulty: 1 },
    { title: r`Solution de 4x ≡ b modulo 9 en fonction de b`, prompt: r`Soit $b$ un entier. On considère la congruence $4x \equiv b \pmod 9$. Exprimer la solution $x$ modulo $9$ en fonction de $b$, sans réduire le coefficient modulo $9$.`, type: "expression", answer: { type: "expression", expected: "7*b", variable: "b" }, difficulty: 1 },
    { title: r`Résoudre 9x ≡ 4 modulo 13`, prompt: r`Résoudre dans $\mathbb{Z}$ la congruence $9x \equiv 4 \pmod{13}$. Quelle est la solution $x$ comprise entre $0$ et $12$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Solution de 12x ≡ 5 modulo 17`, prompt: r`Quelle est la solution modulo $17$ de la congruence $12x \equiv 5 \pmod{17}$ ?`, type: "qcm", options: [r`$x\equiv 16\pmod{17}$`, r`$x\equiv 5\pmod{17}$`, r`$x\equiv 10\pmod{17}$`, r`$x\equiv 7\pmod{17}$, car $12\times7=84\equiv -1\pmod{17}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la résolution avec PGCD égal à 1`, prompt: r`Soient $a$ et $b$ deux entiers et $n$ un entier naturel non nul tels que $\operatorname{PGCD}(a,n)=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Il existe des entiers $u$ et $v$ tels que $au+nv=1$.`, r`La congruence $ax\equiv b\pmod n$ admet une unique solution modulo $n$.`, r`Si $u$ est un inverse de $a$ modulo $n$, alors $x\equiv ub\pmod n$.`, r`Si $u$ est un inverse de $a$ modulo $n$, alors $x\equiv u+b\pmod n$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Solutions de 6x ≡ 4 modulo 14`, prompt: r`Résoudre la congruence $6x \equiv 4 \pmod{14}$. Quelle est la plus grande solution modulo $14$, comprise entre $0$ et $13$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Nombre de solutions de 14x ≡ 21 modulo 35`, prompt: r`Combien la congruence $14x \equiv 21 \pmod{35}$ admet-elle de solutions modulo $35$ ?`, type: "qcm", options: [r`$1$`, r`$7$`, r`$5$`, r`Aucune solution, car $14$ et $35$ ne sont pas premiers entre eux.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des solutions de 12x ≡ 8 modulo 20`, prompt: r`On considère la congruence $12x \equiv 8 \pmod{20}$. Calculer la somme des représentants compris entre $0$ et $19$ de ses solutions modulo $20$.`, type: "numeric", answer: { type: "numeric", value: 46 }, difficulty: 3 },
    { title: r`Existence de solutions pour 10x ≡ 6 modulo 15`, prompt: r`La congruence $10x \equiv 6 \pmod{15}$ admet-elle au moins une solution ? Répondre par oui ou par non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Solution de 3x ≡ 5k modulo 11 en fonction de k`, prompt: r`Soit $k$ un entier. On considère la congruence $3x \equiv 5k \pmod{11}$. Sa solution modulo $11$ s'écrit $x \equiv r k \pmod{11}$ avec $r \in \{0\,;\,1\,;\,\ldots\,;\,10\}$. Donner l'expression de $rk$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "9*k", variable: "k" }, difficulty: 3 },
    { title: r`Résoudre 23x ≡ 7 modulo 41 par Euclide`, prompt: r`Quelle proposition donne la solution modulo $41$ de la congruence $23x \equiv 7 \pmod{41}$ ?`, type: "qcm", options: [r`$x\equiv 11\pmod{41}$`, r`$x\equiv 25\pmod{41}$`, r`$x\equiv 7\pmod{41}$`, r`$x\equiv 30\pmod{41}$, car $16\times 7=112\equiv 30\pmod{41}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Résoudre 34x ≡ 26 modulo 60`, prompt: r`Résoudre la congruence $34x \equiv 26 \pmod{60}$. Quelle est la plus petite solution strictement positive ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 4 },
    { title: r`Forme générale des solutions de 12x ≡ 5 modulo 25`, prompt: r`On résout dans $\mathbb{Z}$ la congruence $12x \equiv 5 \pmod{25}$. Ses solutions sont les entiers de la forme $x = 25k + r$, où $k$ est un entier et $r$ un entier tel que $0 \le r < 25$. Exprimer $x$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "25*k+15", variable: "k" }, difficulty: 4 },
    { title: r`Analyse de la congruence 10x ≡ 15 modulo 25`, prompt: r`On considère la congruence $10x \equiv 15 \pmod{25}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\operatorname{PGCD}(10,25)=5$ divise $15$, donc il y a exactement $5$ solutions modulo $25$.`, r`La congruence équivaut à $2x\equiv 3\pmod 5$.`, r`Les solutions modulo $25$ sont $3$, $8$, $13$, $18$ et $23$.`, r`La congruence admet une unique solution, car $10$ et $25$ sont premiers entre eux.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Solutions de 20x ≡ 14 modulo 26`, prompt: r`On considère la congruence $20x \equiv 14 \pmod{26}$. Après réduction par le PGCD, ses solutions sont les entiers $x = 13k + r$, où $k\in\mathbb{Z}$ et $r$ est un entier tel que $0 \le r < 13$. Exprimer $x$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "13*k+2", variable: "k" }, difficulty: 5 },
    { title: r`Toutes les solutions de 35x ≡ 10 modulo 50`, prompt: r`Quelles sont toutes les solutions modulo $50$ de la congruence $35x \equiv 10 \pmod{50}$ ?`, type: "qcm", options: [r`$x\equiv 6\pmod{50}$ est la seule solution, car $7$ est inversible modulo $10$.`, r`$x\equiv 2\pmod{10}$`, r`$x\equiv 6\pmod{50}$`, r`$x\equiv 6\,;\,16\,;\,26\,;\,36\,;\,46\pmod{50}$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Affirmations sur la congruence 18x ≡ 12 modulo 30`, prompt: r`On considère la congruence $18x \equiv 12 \pmod{30}$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`$\operatorname{PGCD}(18,30)=6$ divise $12$, donc il y a $6$ solutions modulo $30$.`, r`Les solutions sont les entiers $x\equiv 4\pmod 5$.`, r`$x=9$ est solution, car $18\times9=162\equiv 12\pmod{30}$.`, r`$x=14$ n'est pas solution de la congruence.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Problème de synthèse : 37x ≡ 11 modulo 100`, prompt: r`Un entier $x$ compris entre $0$ et $99$ vérifie $37x \equiv 11 \pmod{100}$. Quelle est sa valeur ?`, type: "qcm", options: [r`$73$`, r`$3$`, r`$7$`, r`$97$, en prenant pour inverse de $37$ l'entier $27\equiv -73\pmod{100}$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-methodes-s2": [
    { title: r`Reste de 4^3 - 4 modulo 6`, prompt: r`Quel est le reste de la division euclidienne de $4^3 - 4$ par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Restes possibles d'un carré modulo 4`, prompt: r`Quels sont les restes possibles de $x^2$ dans la division euclidienne par $4$, lorsque $x$ parcourt les entiers ?`, type: "qcm", options: [r`$\{0\,;\,2\}$`, r`$\{0\,;\,1\,;\,2\,;\,3\}$`, r`$\{0\,;\,1\}$`, r`$\{1\,;\,3\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Reste de 13 au carré modulo 8`, prompt: r`Quel est le reste de la division euclidienne de $13^2$ par $8$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Exprimer x^2 - 1 pour x = 2k + 1`, prompt: r`On écrit un entier impair sous la forme $x = 2k + 1$, où $k$ est un entier. Exprimer $x^2 - 1$ en fonction de $k$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "4*k^2+4*k", variable: "k" }, difficulty: 1 },
    { title: r`Parité d'un entier dont le carré vaut 1 modulo 8`, prompt: r`Soit $x$ un entier tel que $x^2 \equiv 1 \pmod 8$. Que peut-on dire de la parité de $x$ ? Répondre par « pair » ou « impair ».`, type: "short", answer: { type: "short", accepted: ["impair", "x est impair"] }, difficulty: 2 },
    { title: r`Reste de 2023 au carré modulo 8`, prompt: r`Quel est le reste de la division euclidienne de $2023^2$ par $8$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$4$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Carrés modulo 4 et modulo 8`, prompt: r`À propos des carrés modulo $4$ et modulo $8$, quelles affirmations sont vraies ?`, type: "multi", options: [r`Tout carré est congru à $0$ ou à $1$ modulo $4$.`, r`$x^2 \equiv 2 \pmod 4$ n'a pas de solution.`, r`Tout carré est congru à $0$, à $1$ ou à $4$ modulo $8$.`, r`$x^2 + y^2 \equiv 3 \pmod 4$ a des solutions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Nombre de solutions de 2x congru à 4 modulo 6`, prompt: r`Combien y a-t-il de restes $x$ modulo $6$ vérifiant la congruence $2x \equiv 4 \pmod 6$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Différence de x^3 - x entre x + 1 et x`, prompt: r`Développer et réduire l'expression $(x+1)^3 - (x+1) - (x^3 - x)$.`, type: "expression", answer: { type: "expression", expected: "3*x^2+3*x", variable: "x" }, difficulty: 3 },
    { title: r`Solutions de x^2 congru à x modulo 10`, prompt: r`Quels sont les restes $x$ modulo $10$ tels que $x^2 \equiv x \pmod{10}$ ?`, type: "qcm", options: [r`$\{0\,;\,1\,;\,5\,;\,6\}$`, r`$\{0\,;\,1\}$`, r`$\{0\,;\,1\,;\,4\,;\,5\}$`, r`$\{0\,;\,5\,;\,6\}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Équation x^2 + y^2 congru à 3 modulo 4`, prompt: r`L'équation $x^2 + y^2 \equiv 3 \pmod 4$ admet-elle des solutions entières $x$ et $y$ ? Répondre par « oui » ou « non ».`, type: "short", answer: { type: "short", accepted: ["non", "aucune", "aucune solution"] }, difficulty: 3 },
    { title: r`Recombinaison modulo 6 à partir de modulo 2 et modulo 3`, prompt: r`On cherche des entiers $x$ vérifiant simultanément deux congruences. Quelles implications sont vraies ?`, type: "multi", options: [r`$x \equiv 1 \pmod 2$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 5 \pmod 6$.`, r`$x \equiv 0 \pmod 2$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 2 \pmod 6$.`, r`$x \equiv 1 \pmod 2$ et $x \equiv 1 \pmod 3$ impliquent $x \equiv 5 \pmod 6$.`, r`$x \equiv 0 \pmod 2$ et $x \equiv 1 \pmod 3$ impliquent $x \equiv 4 \pmod 6$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Somme de trois carrés modulo 8`, prompt: r`Quel est le seul reste modulo $8$ qui ne peut pas s'écrire comme la somme de trois carrés d'entiers ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$6$`, r`$7$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Reste modulo 35 par recombinaison de modulo 5 et modulo 7`, prompt: r`Un entier $x$ vérifie $x \equiv 2 \pmod 5$ et $x \equiv 3 \pmod 7$. Quel est le reste de $x$ dans la division euclidienne par $35$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 4 },
    { title: r`Différence f(x+2) - f(x) pour f(x) = x^3 - x`, prompt: r`On pose $f(x) = x^3 - x$. Exprimer $f(x+2) - f(x)$ en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "6*x^2+12*x+6", variable: "x" }, difficulty: 4 },
    { title: r`Recombinaison modulo 12 à partir de modulo 4 et modulo 3`, prompt: r`Quelles implications concernant un entier $x$ sont vraies ?`, type: "multi", options: [r`$x \equiv 1 \pmod 4$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 5 \pmod{12}$.`, r`$x \equiv 3 \pmod 4$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 6 \pmod{12}$.`, r`$x \equiv 2 \pmod 4$ et $x \equiv 1 \pmod 3$ impliquent $x \equiv 10 \pmod{12}$.`, r`$x \equiv 0 \pmod 4$ et $x \equiv 0 \pmod 3$ impliquent $x \equiv 0 \pmod{12}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Nombre de solutions de x^2 congru à 1 modulo 24`, prompt: r`Combien y a-t-il de restes $x$ modulo $24$ tels que $x^2 \equiv 1 \pmod{24}$ ?`, type: "qcm", options: [r`$2$`, r`$4$`, r`$6$`, r`$8$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Plus petit entier vérifiant trois congruences`, prompt: r`Quel est le plus petit entier naturel $n$ tel que $n \equiv 3 \pmod 4$, $n \equiv 2 \pmod 5$ et $n \equiv 4 \pmod 7$ ?`, type: "numeric", answer: { type: "numeric", value: 67 }, difficulty: 5 },
    { title: r`Plus grand diviseur commun à tous les n^7 - n`, prompt: r`Quel est le plus grand entier naturel $d$ tel que $n^7 - n$ soit divisible par $d$ pour tout entier $n$ ?`, type: "qcm", options: [r`$6$`, r`$12$`, r`$42$`, r`$84$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Accroissement de x^5 - x entre x + 1 et x`, prompt: r`Développer et réduire l'expression $(x+1)^5 - (x+1) - (x^5 - x)$.`, type: "expression", answer: { type: "expression", expected: "5*x^4+10*x^3+10*x^2+5*x", variable: "x" }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-methodes-s3": [
    { title: r`Solution modulo 15 par substitution`, prompt: r`Quelle est la solution modulo $15$ du système $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 5$ ?`, type: "qcm", options: [r`$x \equiv 2 \pmod{15}$`, r`$x \equiv 7 \pmod{15}$`, r`$x \equiv 8 \pmod{15}$`, r`$x \equiv 13 \pmod{15}$, car $1 + 3 \times 4 = 13$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Plus petit entier solution de deux congruences`, prompt: r`Déterminer le plus petit entier strictement positif solution du système $x \equiv 3 \pmod 5$, $x \equiv 4 \pmod 7$.`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 1 },
    { title: r`Module des solutions d'un système compatible`, prompt: r`Le système $x \equiv 3 \pmod 4$, $x \equiv 5 \pmod 6$ est compatible. Modulo quel entier naturel non nul les solutions sont-elles toutes congruentes ?`, type: "short", answer: { type: "short", accepted: ["12"] }, difficulty: 1 },
    { title: r`Solution générale en fonction de k`, prompt: r`Résoudre le système $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 5$. Donner l'expression de la solution générale en fonction de l'entier $k$, sous la forme $a + 15k$ où $a$ est un entier à déterminer.`, type: "expression", answer: { type: "expression", expected: "7+15*k", variable: "k" }, difficulty: 1 },
    { title: r`Système avec modules non premiers entre eux`, prompt: r`Quelle est l'ensemble des solutions du système $x \equiv 2 \pmod 6$, $x \equiv 5 \pmod 9$ ?`, type: "qcm", options: [r`Aucune solution, car $6$ et $9$ ne sont pas premiers entre eux.`, r`$x \equiv 14 \pmod{54}$`, r`$x \equiv 5 \pmod{18}$`, r`$x \equiv 14 \pmod{18}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Plus petit entier solution avec PGCD 2`, prompt: r`Déterminer le plus petit entier strictement positif solution du système $x \equiv 5 \pmod 6$, $x \equiv 3 \pmod 8$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 2 },
    { title: r`Restes chinois et méthode de substitution`, prompt: r`À propos du théorème des restes chinois et de la méthode de substitution, quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $m$ et $n$ sont premiers entre eux, le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ admet une unique solution modulo $mn$.`, r`Pour résoudre ce système, on peut poser $x = a + mk$ avec $k \in \mathbb{Z}$ et reporter dans la seconde congruence.`, r`Si $m$ et $n$ ne sont pas premiers entre eux, le système n'admet jamais de solution.`, r`L'inverse de $m$ modulo $n$ peut se trouver par l'algorithme d'Euclide étendu (Bézout) ou par essai lorsque $n$ est petit.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Solution paramétrée par a modulo 35`, prompt: r`Soit $a$ un entier. Le système $x \equiv a \pmod 5$, $x \equiv 0 \pmod 7$ admet une unique solution modulo $35$. Exprimer cette solution modulo $35$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "21*a", variable: "a" }, difficulty: 2 },
    { title: r`Trois congruences de proche en proche`, prompt: r`Quelle est la solution modulo $30$ du système $x \equiv 1 \pmod 2$, $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 5$ ?`, type: "qcm", options: [r`$x \equiv 23 \pmod{30}$`, r`$x \equiv 17 \pmod{30}$`, r`$x \equiv 23 \pmod{60}$`, r`$x \equiv 5 \pmod{30}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Plus petite solution de trois congruences`, prompt: r`Déterminer le plus petit entier strictement positif solution du système $x \equiv 2 \pmod 5$, $x \equiv 3 \pmod 7$, $x \equiv 4 \pmod 9$.`, type: "numeric", answer: { type: "numeric", value: 157 }, difficulty: 3 },
    { title: r`Analyse d'un système non premier`, prompt: r`On considère le système $x \equiv 3 \pmod 4$, $x \equiv 5 \pmod 6$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système est incompatible car $4$ et $6$ ne sont pas premiers entre eux.`, r`Le système admet des solutions, toutes congruentes modulo $12$.`, r`$11$ est une solution du système.`, r`Les solutions sont exactement les entiers $x \equiv 11 \pmod{24}$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Toutes les solutions modulo 12 en fonction de k`, prompt: r`Résoudre le système $x \equiv 3 \pmod 4$, $x \equiv 1 \pmod 6$. Donner l'expression de toutes les solutions en fonction de l'entier $k$, sous la forme $a + 12k$ où $a$ est un entier à déterminer.`, type: "expression", answer: { type: "expression", expected: "7+12*k", variable: "k" }, difficulty: 3 },
    { title: r`Plus petite solution au-delà de 100`, prompt: r`On cherche les entiers $x$ tels que $x \equiv 2 \pmod 3$, $x \equiv 3 \pmod 4$ et $x \equiv 4 \pmod 5$. Quel est le plus petit entier $x$ strictement supérieur à $100$ ?`, type: "qcm", options: [r`$x = 59$`, r`$x = 99$`, r`$x = 119$`, r`$x = 179$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Plus petite solution supérieure à 2024`, prompt: r`Déterminer le plus petit entier strictement supérieur à $2024$ solution du système $x \equiv 1 \pmod 3$, $x \equiv 2 \pmod 5$, $x \equiv 3 \pmod 7$.`, type: "numeric", answer: { type: "numeric", value: 2047 }, difficulty: 4 },
    { title: r`Conditions d'existence et de structure`, prompt: r`Soient $m$ et $n$ deux entiers naturels non nuls, $a$ et $b$ deux entiers. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ admet des solutions si et seulement si $a \equiv b \pmod{\operatorname{PGCD}(m,n)}$.`, r`Lorsqu'il existe des solutions, elles forment une unique classe modulo $\operatorname{PPCM}(m,n)$.`, r`Si $\operatorname{PGCD}(m,n) > 1$, le système admet toujours exactement $\operatorname{PGCD}(m,n)$ classes de solutions modulo $mn$.`, r`Lorsqu'il existe des solutions, il y en a exactement $\operatorname{PGCD}(m,n)$ classes distinctes modulo $\operatorname{PPCM}(m,n)$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Solution modulo 30 en fonction du paramètre a`, prompt: r`Soit $a$ un entier impair. On considère le système $x \equiv a \pmod 6$, $x \equiv 1 \pmod{10}$. Exprimer la solution de ce système modulo $30$ en fonction de $a$.`, type: "expression", answer: { type: "expression", expected: "10*a-9", variable: "a" }, difficulty: 4 },
    { title: r`Trois modules non premiers deux à deux`, prompt: r`Quelle est l'ensemble des solutions du système $x \equiv 1 \pmod 6$, $x \equiv 3 \pmod 8$, $x \equiv 4 \pmod 9$ ?`, type: "qcm", options: [r`$x \equiv 67 \pmod{216}$`, r`$x \equiv 67 \pmod{72}$`, r`$x \equiv 31 \pmod{72}$`, r`Aucune solution, car $6$, $8$ et $9$ ne sont pas deux à deux premiers entre eux.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Quatre congruences en cascade`, prompt: r`Déterminer le plus petit entier strictement positif $n$ tel que $n \equiv 1 \pmod 2$, $n \equiv 2 \pmod 3$, $n \equiv 3 \pmod 4$ et $n \equiv 4 \pmod 5$.`, type: "short", answer: { type: "short", accepted: ["59"] }, difficulty: 5 },
    { title: r`Contrôle de qualité par paquets`, prompt: r`Des pièces sont rangées par paquets de $7$, de $11$ ou de $13$. Il reste respectivement $3$, $5$ et $6$ pièces. Le nombre total $N$ de pièces est compris entre $1000$ et $2000$. Quelle est la valeur de $N$ ?`, type: "qcm", options: [r`$N = 500$`, r`$N = 1001$`, r`$N = 1496$`, r`$N = 1501$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Système de trois congruences modulo 990`, prompt: r`Déterminer le plus petit entier strictement positif solution du système $x \equiv 2 \pmod 9$, $x \equiv 3 \pmod{10}$, $x \equiv 4 \pmod{11}$.`, type: "numeric", answer: { type: "numeric", value: 983 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s0": [
    { title: r`Écriture binaire de 45`, prompt: r`L'écriture de l'entier $45$ en base $2$ est :`, type: "qcm", options: [r`$(101011)_2$`, r`$(110101)_2$`, r`$(101101)_2$`, r`$(1001101)_2$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur décimale de (11011) en base 2`, prompt: r`Quelle est la valeur décimale du nombre dont l'écriture en base $2$ est $(11011)_2$ ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 1 },
    { title: r`Chiffre des unités en base 5 de 120`, prompt: r`L'écriture en base $5$ de l'entier $120$ se termine-t-elle par le chiffre $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Chiffre des unités en base 6 de 2026`, prompt: r`Quel est le chiffre des unités de l'écriture en base $6$ de l'entier $2\,026$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Première division de l'algorithme`, prompt: r`Pour obtenir les chiffres de l'écriture en base $b$ d'un entier $N\ge0$, quelle première opération effectue-t-on ?`, type: "qcm", options: [r`On divise $N$ par $b$ et on note $c_0$ le reste.`, r`On divise $N$ par $b$ et on note $c_0$ le quotient.`, r`On divise $N$ par $10$ et on note $c_0$ le reste.`, r`On divise $b$ par $N$ et on note $c_0$ le reste.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Conversion de (231) en base 8`, prompt: r`Quelle est la valeur décimale du nombre dont l'écriture en base $8$ est $(231)_8$ ?`, type: "numeric", answer: { type: "numeric", value: 153 }, difficulty: 2 },
    { title: r`Chiffre des septaines de 300 en base 7`, prompt: r`On écrit $300$ en base $7$. Quel est le chiffre des septaines, c'est-à-dire le coefficient de $7^1$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Valeur décimale de (12) en base b`, prompt: r`Soit un entier $b\ge2$. Quelle est la valeur décimale du nombre dont l'écriture en base $b$ est $(12)_b$ ? Donner l'expression en fonction de $b$.`, type: "expression", answer: { type: "expression", expected: "b+2", variable: "b" }, difficulty: 2 },
    { title: r`Propriétés de l'écriture en base b`, prompt: r`Parmi les affirmations suivantes sur l'écriture en base $b$ (avec $b\ge2$), lesquelles sont vraies ?`, type: "multi", options: [r`L'écriture en base $b$ d'un entier $N\ge0$ est unique.`, r`Les chiffres d'une écriture en base $b$ appartiennent à $\{0\,;\,1\,;\,\ldots\,;\,b-1\}$.`, r`Le chiffre des unités en base $b$ est le reste de la division euclidienne de $N$ par $b$.`, r`Tout entier s'écrit en base $b$ avec exactement $b$ chiffres.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Divisibilité par 3 de (203) en base 4`, prompt: r`Le nombre dont l'écriture en base $4$ est $(203)_4$ est-il divisible par $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Somme des chiffres en base 3 de 2026`, prompt: r`On écrit l'entier $2\,026$ en base $3$. Quelle est la somme des chiffres de cette écriture ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Critère de divisibilité par 3 en base 4`, prompt: r`En base $4$, quelle condition caractérise la divisibilité par $3$ ?`, type: "qcm", options: [r`Le chiffre des unités en base $4$ doit être divisible par $3$.`, r`La somme des chiffres en base $4$ doit être divisible par $3$.`, r`La somme des chiffres en base $4$ doit être divisible par $4$.`, r`L'écriture en base $4$ ne doit contenir aucun chiffre $3$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver la base à partir de (31)`, prompt: r`On dispose d'un entier $b\ge2$ tel que le nombre dont l'écriture en base $b$ est $(31)_b$ vaille $16$ en base $10$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Divisibilité par 4 de (444) en base 5`, prompt: r`Le nombre dont l'écriture en base $5$ est $(444)_5$ est-il divisible par $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Valeur décimale de (123) en base b`, prompt: r`Soit un entier $b\ge3$. Exprimer en fonction de $b$ la valeur décimale du nombre dont l'écriture en base $b$ est $(123)_b$.`, type: "expression", answer: { type: "expression", expected: "b^2+2*b+3", variable: "b" }, difficulty: 4 },
    { title: r`Nombre de chiffres 1 de 3 puissance 10 en base 2`, prompt: r`On écrit $3^{10}$ en base $2$. Quelle est la somme des chiffres de cette écriture binaire ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Nombre minimal de chiffres en base 3`, prompt: r`On considère un entier naturel dont l'écriture en base $3$ a une somme de chiffres égale à $2\,026$. Quel est le nombre minimal de chiffres d'une telle écriture ?`, type: "numeric", answer: { type: "numeric", value: 1013 }, difficulty: 5 },
    { title: r`Racine carrée de (121) en base b`, prompt: r`Soit un entier $b\ge2$. Le nombre dont l'écriture en base $b$ est $(121)_b$ est le carré d'un entier. Exprimer cet entier en fonction de $b$.`, type: "expression", answer: { type: "expression", expected: "b+1", variable: "b" }, difficulty: 5 },
    { title: r`Critères de somme des chiffres en base b`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`En base $10$, un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.`, r`En base $4$, un entier est divisible par $3$ si et seulement si la somme de ses chiffres en base $4$ est divisible par $3$.`, r`Si $b\equiv1\pmod d$, la divisibilité par $d$ dépend uniquement du chiffre des unités en base $b$.`, r`Si $b\equiv-1\pmod d$, l'entier est congru à la somme de ses chiffres modulo $d$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Condition équivalente de divisibilité en base b`, prompt: r`Soit $b\ge2$ et $d\ge2$ tels que $b\equiv1\pmod d$. Un entier $N$ s'écrit $N=(c_k\cdots c_0)_b$. Laquelle des conditions suivantes est équivalente à $d\mid N$ ?`, type: "qcm", options: [r`$d\mid c_0$`, r`$d\mid(c_0+c_1+\cdots+c_k)$`, r`$d\mid c_i$ pour tout $i$`, r`$d\mid b$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s1": [
    { title: r`Reste de 1000 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $1\,000$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Factorisation de 1001`, prompt: r`Parmi les produits suivants, lequel est égal à $1\,001$ ?`, type: "qcm", options: [r`$7\times11\times17$`, r`$7\times11\times13$`, r`$7\times13\times17$`, r`$11\times13\times17$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Divisibilité de 1001 par 11`, prompt: r`L'entier $1\,001$ est-il divisible par $11$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de 1000 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $1\,000$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Congruence de 1000 modulo 7`, prompt: r`À quelle classe modulo $7$ appartient l'entier $1\,000$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$7$`, r`$6$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reste de 456123 modulo 7`, prompt: r`En écrivant $456\,123$ en blocs de trois chiffres, quel est le reste de sa division euclidienne par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Reste de 7654321 modulo 11`, prompt: r`En écrivant $7\,654\,321$ en blocs de trois chiffres, quel est le reste de sa division euclidienne par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Divisibilité de 1001 par 7, 11 et 13`, prompt: r`L'entier $1\,001$ est-il divisible simultanément par $7$, $11$ et $13$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Somme alternée des blocs de 5431982`, prompt: r`On partage $N=5\,431\,982$ en blocs de trois chiffres à partir des unités. Laquelle des quantités suivantes est congrue à $N$ modulo $7$, modulo $11$ et modulo $13$ ?`, type: "qcm", options: [r`$982+431$`, r`$-982-431$`, r`$982-431$`, r`$431-982$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés de 1001 et de 1000`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On a $1\,001=7\times11\times13$.`, r`On a $1\,000\equiv-1\pmod7$.`, r`On a $1\,000\equiv-1\pmod{13}$.`, r`L'entier $1\,001$ est divisible par $9$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de 12345678 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $12\,345\,678$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Critère de divisibilité par 11`, prompt: r`Quelle condition caractérise la divisibilité d'un entier par $11$ ?`, type: "qcm", options: [r`La somme alternée de ses chiffres, en partant des unités, est divisible par $11$.`, r`La somme de ses chiffres est divisible par $11$.`, r`Le nombre formé par ses trois derniers chiffres est divisible par $11$.`, r`Le produit de ses chiffres est divisible par $11$.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Chiffre manquant pour être divisible par 11`, prompt: r`Le nombre $12\,3d4$, où $d$ est un chiffre entre $0$ et $9$, est divisible par $11$. Quelle est la valeur de $d$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Critère commun à 7, 11 et 13`, prompt: r`Le critère des blocs de trois chiffres permet-il de tester simultanément la divisibilité par $7$, par $11$ et par $13$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Différence entre N et la somme alternée des blocs`, prompt: r`On écrit $N=B_0+1000B_1$ et on pose $b=B_1$. Exprimer $N-(B_0-B_1)$ en fonction de $b$.`, type: "expression", answer: { type: "expression", expected: "1001*b", variable: "b" }, difficulty: 4 },
    { title: r`Reste de 10 puissance 2026 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $10^{2\,026}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Reste de 12345678901 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $12\,345\,678\,901$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Multiples de 1001 jusqu'à 10000`, prompt: r`Combien d'entiers strictement positifs inférieurs ou égaux à $10\,000$ sont divisibles à la fois par $7$, par $11$ et par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 5 },
    { title: r`Divisibilité de 1000 puissance 2026 plus 1 par 7`, prompt: r`L'entier $1\,000^{2\,026}+1$ est-il divisible par $7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Nombres divisibles par 11`, prompt: r`Parmi les nombres suivants, lesquels sont divisibles par $11$ ?`, type: "multi", options: [r`$9\,372$`, r`$8\,515$`, r`$7\,623$`, r`$5\,432$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s2": [
    { title: r`Ordre de 2 modulo 5`, prompt: r`Quel est l'ordre de $2$ modulo $5$, c'est-à-dire le plus petit entier $k\ge1$ tel que $2^k\equiv1\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Ordre de 3 modulo 7`, prompt: r`Quel est l'ordre de $3$ modulo $7$, c'est-à-dire le plus petit entier $k\ge1$ tel que $3^k\equiv1\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Réduction d'un exposant par la période`, prompt: r`Si $a^k\equiv1\pmod n$ et si $m=qk+s$ avec $0\le s<k$, à quoi l'entier $a^m$ est-il congru modulo $n$ ?`, type: "qcm", options: [r`$a^k$`, r`$a^q$`, r`$a^s$`, r`$a^{m-k}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Périodicité dès le départ des puissances de 2`, prompt: r`La suite des restes de $2^m$ modulo $7$, pour $m\ge0$, est-elle périodique de période $3$ dès le départ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Ordre de 4 modulo 5`, prompt: r`Quel est l'ordre de $4$ modulo $5$, c'est-à-dire le plus petit entier $k\ge1$ tel que $4^k\equiv1\pmod5$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["2", "deux"] }, difficulty: 2 },
    { title: r`Ordre de 3 modulo 8`, prompt: r`Quel est l'ordre de $3$ modulo $8$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reste de 2 puissance 100 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2^{100}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Principe des tiroirs appliqué aux puissances`, prompt: r`Soit $a\in\mathbb Z$ et $n\ge2$ avec $\operatorname{PGCD}(a,n)=1$. Que garantit le principe des tiroirs appliqué aux $n+1$ entiers $a^0,a^1,\ldots,a^n$ ?`, type: "qcm", options: [r`Il existe deux exposants distincts $i$ et $j$ tels que $a^i\equiv a^j\pmod n$.`, r`Les $n+1$ entiers ont des restes deux à deux distincts modulo $n$.`, r`L'un des entiers $a^i$ est nul modulo $n$.`, r`L'ordre de $a$ modulo $n$ est égal à $n$.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Puissance d'un entier premier avec n`, prompt: r`Si $\operatorname{PGCD}(a,n)=1$, a-t-on $\operatorname{PGCD}(a^i,n)=1$ pour tout entier $i\ge0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Ordre de 2 modulo 9`, prompt: r`Quel est l'ordre de $2$ modulo $9$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Ordre de 2 modulo 11`, prompt: r`Quel est l'ordre de $2$ modulo $11$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Reste de 3 puissance 2026 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $3^{2\,026}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Propriétés de l'ordre d'un entier modulo n`, prompt: r`Soit $a\in\mathbb Z$ et $n\ge2$ avec $\operatorname{PGCD}(a,n)=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`L'ordre de $a$ modulo $n$ est le plus petit entier $k\ge1$ tel que $a^k\equiv1\pmod n$.`, r`Si $k$ est l'ordre de $a$ modulo $n$ et si $a^m\equiv1\pmod n$, alors $k\mid m$.`, r`L'ordre de $a$ modulo $n$ est un entier compris entre $1$ et $n$.`, r`Pour $a=2$ et $n=7$, l'ordre de $a$ modulo $n$ est $7$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Encadrement de la période obtenue`, prompt: r`Dans le théorème d'existence d'une période pour les puissances, la période $k$ obtenue vérifie-t-elle toujours $1\le k\le n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Ordre de 3 modulo 13`, prompt: r`Quel est l'ordre de $3$ modulo $13$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Ordre de 2 modulo 31`, prompt: r`Quel est l'ordre de $2$ modulo $31$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Reste de 7 puissance 2026 modulo 9`, prompt: r`Quel est le reste de la division euclidienne de $7^{2\,026}$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Périodicité dès le départ pour les puissances de 2`, prompt: r`Pour un entier $n\ge2$, à quelle condition la suite des restes de $2^m$ modulo $n$ est-elle périodique dès le départ ?`, type: "qcm", options: [r`Lorsque $n$ est pair.`, r`Lorsque $n$ est impair.`, r`Lorsque $n$ est divisible par $3$.`, r`Pour tout $n\ge2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Ordre de 2 modulo 2 puissance 10 moins 1`, prompt: r`L'ordre de $2$ modulo $2^{10}-1$ est-il égal à $10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Conséquences de l'existence d'une période`, prompt: r`Soit $a\in\mathbb Z$ et $n\ge2$ avec $\operatorname{PGCD}(a,n)=1$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $a^k\equiv1\pmod n$, alors $a^{m+k}\equiv a^m\pmod n$ pour tout $m\ge0$.`, r`L'ordre de $a$ modulo $n$ divise toujours $n$.`, r`Pour $j\ge i$, on a $a^j\equiv a^i\pmod n$ si et seulement si $a^{j-i}\equiv1\pmod n$.`, r`L'ordre de $a$ modulo $n$ est toujours égal à $n$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s3": [
    { title: r`Énoncé de Fermat lorsque p ne divise pas a`, prompt: r`Soit $p$ un nombre premier et $a$ un entier tel que $p\nmid a$. Quelle congruence est toujours vraie ?`, type: "qcm", options: [r`$a^{p-1}\equiv1\pmod p$`, r`$a^{p}\equiv0\pmod p$`, r`$a^{p-1}\equiv0\pmod p$`, r`$a^{p-2}\equiv1\pmod p$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de 2 puissance 4 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $2^4$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Reste de 5 puissance 3 modulo 3`, prompt: r`Quel est le reste de la division euclidienne de $5^3$ par $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Cas du nombre premier 2`, prompt: r`Pour tout entier $a$, a-t-on $a^2\equiv a\pmod2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formule valable pour tout entier a`, prompt: r`Pour tout entier $a$ et tout nombre premier $p$, quelle congruence est vraie ?`, type: "qcm", options: [r`$a^{p-1}\equiv1\pmod p$`, r`$p\mid a$`, r`$a^p\equiv a\pmod p$`, r`$a^p\equiv1\pmod p$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reste de 2 puissance 10 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Reste de 3 puissance 12 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $3^{12}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Factorisation de a puissance 7 moins a`, prompt: r`Factoriser l'expression $a^7-a$ en produit de deux facteurs, où $a$ est un entier.`, type: "expression", answer: { type: "expression", expected: "a*(a^6-1)", variable: "a" }, difficulty: 2 },
    { title: r`Contre-exemple avec 14 modulo 7`, prompt: r`A-t-on $14^6\equiv1\pmod7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Couples vérifiant les hypothèses de Fermat`, prompt: r`Parmi les couples $(p,a)$ suivants, lesquels vérifient l'hypothèse « $p$ est premier et $p\nmid a$ », donc $a^{p-1}\equiv1\pmod p$ ?`, type: "multi", options: [r`$p=5$ et $a=7$`, r`$p=7$ et $a=7$`, r`$p=11$ et $a=3$`, r`$p=9$ et $a=2$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Reste de 2 puissance 102 modulo 101`, prompt: r`Quel est le reste de la division euclidienne de $2^{102}$ par $101$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste de 3 puissance un million modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $3^{1\,000\,000}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Divisibilité du coefficient binômial par p`, prompt: r`Dans la démonstration par récurrence de $a^p\equiv a\pmod p$, pourquoi $p$ divise-t-il $\binom pk$ pour $1\le k\le p-1$ ?`, type: "qcm", options: [r`Parce que $k!$ n'est pas divisible par $p$ et que $p$ divise $k!\binom pk$.`, r`Parce que $\binom pk$ est toujours un nombre premier.`, r`Parce que $k!$ est divisible par $p$ pour tout $1\le k\le p-1$.`, r`Parce que l'égalité $a^p\equiv a\pmod p$ a été vérifiée pour $a=1$.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Théorème de Fermat pour un entier négatif`, prompt: r`L'égalité $a^p\equiv a\pmod p$ reste-t-elle vraie pour tout entier relatif $a$, y compris négatif, lorsque $p$ est premier ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reste de moins 3 puissance 5 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $(-3)^5$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Reste de 2 puissance 2026 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $2^{2\,026}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Reste de 5 puissance 2026 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $5^{2\,026}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Passage de a puissance p à a puissance p moins 1`, prompt: r`Comment déduit-on $a^{p-1}\equiv1\pmod p$ de $a^p\equiv a\pmod p$ lorsque $p$ est premier et $p\nmid a$ ?`, type: "qcm", options: [r`On simplifie par $a$ dans $a(a^{p-1}-1)\equiv0\pmod p$ sans condition.`, r`On écrit $p\mid a(a^{p-1}-1)$, puis le lemme d'Euclide s'applique car $p$ est premier et $p\nmid a$.`, r`On applique le théorème de Bézout aux entiers $a$ et $a^{p-1}-1$.`, r`On utilise le fait que $a^{p-1}-1$ est toujours divisible par $p$, même si $p\mid a$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Cas où p divise a`, prompt: r`Si $p$ est un nombre premier tel que $p\mid a$, peut-on affirmer que $a^{p-1}\equiv1\pmod p$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse sur le petit théorème de Fermat`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout nombre premier $p$ et tout entier $a$, on a $a^p\equiv a\pmod p$.`, r`Pour tout nombre premier $p$ et tout entier $a$, on a $a^{p-1}\equiv1\pmod p$.`, r`Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$.`, r`Pour $p=2$ et $a$ impair, on a bien $a^2\equiv a\equiv1\pmod2$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s4": [
    { title: r`Reste de 2 puissance 6 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2^6$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Réduction de l'exposant modulo p moins 1`, prompt: r`Soit $p$ un nombre premier, $a$ un entier non divisible par $p$, et $m\equiv s\pmod{p-1}$ avec $0\le s<p-1$. À quoi $a^m$ est-il congru modulo $p$ ?`, type: "qcm", options: [r`$a^m\equiv a^s\pmod p$`, r`$a^m\equiv a^{m-s}\pmod p$`, r`$a^m\equiv a^{p-1}\pmod p$`, r`$a^m\equiv a^{s-p+1}\pmod p$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de 3 puissance 10 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $3^{10}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Congruence de 3 puissance 4 modulo 5`, prompt: r`A-t-on $3^4\equiv1\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de 2 puissance 5 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $2^5$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Reste de 2 puissance 2027 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2^{2\,027}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Reste de 3 puissance 2027 modulo 11`, prompt: r`Quel est le reste de la division euclidienne de $3^{2\,027}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Validité de la réduction de l'exposant`, prompt: r`Parmi les affirmations suivantes sur la réduction de l'exposant, laquelle est vraie ?`, type: "qcm", options: [r`Si $p$ est premier et $p\nmid a$, on peut réduire l'exposant modulo $p$.`, r`Si $p\mid a$, on peut réduire l'exposant modulo $p-1$ dans $a^m\pmod p$.`, r`Si $p$ n'est pas premier, la réduction de l'exposant modulo $p-1$ n'est pas valable en général.`, r`La réduction de l'exposant modulo $p-1$ est valable pour tout entier $p\ge2$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Réduction sans l'hypothèse p ne divise pas a`, prompt: r`Peut-on réduire l'exposant modulo $p-1$ dans $a^m\pmod p$ sans supposer $p\nmid a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Vérifier des réductions d'exposants`, prompt: r`Parmi les congruences suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $p=7$ et $a=2$, on a $2^{45}\equiv2^3\pmod7$.`, r`Pour $p=5$ et $a=2$, on a $2^{40}\equiv1\pmod5$.`, r`Pour $p=9$ et $a=2$, on a $2^{10}\equiv2^2\pmod9$.`, r`Pour $p=11$ et $a=3$, on a $3^{25}\equiv3^5\pmod{11}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Reste de 7 puissance 2026 modulo 5`, prompt: r`Quel est le reste de la division euclidienne de $7^{2\,026}$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Reste de 13 puissance 2027 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $13^{2\,027}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Reste de 5 puissance 2027 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $5^{2\,027}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Réduction de l'exposant de 10 modulo 7`, prompt: r`A-t-on $10^{2\,026}\equiv10^4\pmod7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reste de 3 puissance 7 modulo 8`, prompt: r`Quel est le reste de la division euclidienne de $3^7$ par $8$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$5$`, r`$7$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Reste de 2 puissance 3 puissance 2026 modulo 7`, prompt: r`Quel est le reste de la division euclidienne de $2^{3^{2\,026}}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reste de 2 puissance 2 puissance 2026 modulo 13`, prompt: r`Quel est le reste de la division euclidienne de $2^{2^{2\,026}}$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Comparaison de puissances de 6 modulo 13`, prompt: r`A-t-on $6^{2\,027}\equiv6^{10}\pmod{13}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Synthèse sur la réduction des exposants`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$.`, r`Si $p$ est premier et $p\nmid a$, alors $a^m\equiv a^s\pmod p$ dès que $m\equiv s\pmod{p-1}$, avec $a^0=1$.`, r`Si $p$ n'est pas premier, la réduction de l'exposant modulo $p-1$ est toujours valable.`, r`Si $p\mid a$, alors $a^m\equiv0\pmod p$ pour tout entier $m\ge1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Identifier une réduction incorrecte`, prompt: r`Parmi les quatre congruences suivantes, trois sont vraies et une est fausse. Laquelle est fausse ?`, type: "qcm", options: [r`$2^{10}\equiv2^4\pmod7$`, r`$5^{11}\equiv5^5\pmod7$`, r`$3^{15}\equiv3^5\pmod{11}$`, r`$2^{9}\equiv2\pmod9$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s5": [
    { title: r`Inverse de 2 modulo 5`, prompt: r`Quel est l'inverse de $2$ modulo $5$, c'est-à-dire l'entier $b$ compris entre $1$ et $4$ tel que $2b\equiv1\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Inverse de 3 modulo 5`, prompt: r`Quel est l'inverse de $3$ modulo $5$, c'est-à-dire l'entier $b$ compris entre $1$ et $4$ tel que $3b\equiv1\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Formule de l'inverse par Fermat`, prompt: r`Soit $p$ un nombre premier et $a$ un entier non divisible par $p$. Quel est l'inverse de $a$ modulo $p$ ?`, type: "qcm", options: [r`$a^{p-1}$`, r`$a^{p}$`, r`$a^{p-2}$`, r`$-a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Inverse de zéro modulo 7`, prompt: r`L'entier $0$ possède-t-il un inverse modulo $7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Inverse de moins 1 modulo 7`, prompt: r`Quel est l'inverse de $-1$ modulo $7$, choisi entre $0$ et $6$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Inverse de 4 modulo 7`, prompt: r`Quel est l'inverse de $4$ modulo $7$, choisi entre $1$ et $6$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inverse de 2 modulo 11`, prompt: r`Quel est l'inverse de $2$ modulo $11$, choisi entre $1$ et $10$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Reconnaître un couple d'inverses modulo 7`, prompt: r`Parmi les couples suivants, lequel est formé de deux entiers inverses l'un de l'autre modulo $7$ ?`, type: "qcm", options: [r`$2$ et $4$`, r`$2$ et $3$`, r`$3$ et $4$`, r`$5$ et $5$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Vérifier l'inverse de 3 modulo 11`, prompt: r`L'inverse de $3$ modulo $11$ est-il $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Inverse de 5 modulo 13`, prompt: r`Quel est l'inverse de $5$ modulo $13$, choisi entre $1$ et $12$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Résoudre 2x congru à 3 modulo 7`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $6$ de l'équation $2x\equiv3\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Résoudre 5x congru à 2 modulo 11`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $10$ de l'équation $5x\equiv2\pmod{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Inverse d'un entier modulo 11 par Fermat`, prompt: r`Soit $a$ un entier non divisible par $11$. Exprimer l'inverse de $a$ modulo $11$ sous la forme d'une puissance de $a$.`, type: "expression", answer: { type: "expression", expected: "a^9", variable: "a" }, difficulty: 4 },
    { title: r`Existence de l'inverse modulo un nombre premier`, prompt: r`Tout entier non divisible par un nombre premier $p$ possède-t-il un inverse modulo $p$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inverse de 7 modulo 17`, prompt: r`Quel est l'inverse de $7$ modulo $17$, choisi entre $1$ et $16$ ?`, type: "qcm", options: [r`$3$`, r`$7$`, r`$12$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inverse de 2 puissance 2026 modulo 11`, prompt: r`Quel est l'inverse de $2^{2\,026}$ modulo $11$, choisi entre $1$ et $10$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Résoudre 2026x congru à 1 modulo 2027`, prompt: r`On admet que $2\,027$ est un nombre premier. Quelle est la solution $x$ comprise entre $0$ et $2\,026$ de l'équation $2\,026x\equiv1\pmod{2\,027}$ ?`, type: "numeric", answer: { type: "numeric", value: 2026 }, difficulty: 5 },
    { title: r`Inverse d'un produit modulo p`, prompt: r`Soit $p$ un nombre premier et $a,b$ deux entiers non divisibles par $p$. Quel est l'inverse de $ab$ modulo $p$ ?`, type: "qcm", options: [r`$a^{p-1}b^{p-1}$`, r`$a^{p-2}b^{p-2}$`, r`$a^{p-2}+b^{p-2}$`, r`$ab^{p-2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Inverse à partir d'une puissance égale à 1`, prompt: r`Si $a^k\equiv1\pmod p$ avec $k\ge1$ et $a$ non divisible par $p$, l'inverse de $a$ modulo $p$ est-il $a^{k-1}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur l'inverse modulo p`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $p$ est premier et $p\nmid a$, l'inverse de $a$ modulo $p$ est $a^{p-2}$.`, r`L'inverse de $0$ modulo $5$ est $0$.`, r`Si $ab\equiv1\pmod p$, alors $ba\equiv1\pmod p$ et $b$ est l'inverse de $a$.`, r`Si $p$ est premier et $p\nmid a$, l'inverse de $a$ modulo $p$, choisi dans $\{1\,;\,\ldots\,;\,p-1\}$, est le reste de $a^{p-2}$ modulo $p$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s6": [
    { title: r`Petit système modulo 2 et 3`, prompt: r`Le système $x\equiv1\pmod2$ et $x\equiv2\pmod3$ admet une unique solution modulo $6$. Quelle est cette solution ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Système modulo 3 et 5`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $14$ du système $x\equiv2\pmod5$ et $x\equiv1\pmod3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Hypothèse du théorème des restes chinois`, prompt: r`Quelle hypothèse sur les modules $n_1,\ldots,n_k$ du théorème des restes chinois est requise ?`, type: "qcm", options: [r`Ils sont tous premiers.`, r`Ils sont deux à deux premiers entre eux.`, r`Ils sont tous distincts.`, r`Ils sont tous pairs.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Existence pour deux modules premiers entre eux`, prompt: r`Le système $x\equiv1\pmod2$ et $x\equiv0\pmod3$ admet-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Module d'unicité pour 4 et 9`, prompt: r`Par le théorème des restes chinois, les solutions d'un système de congruences de modules $4$ et $9$ sont uniques modulo quel entier ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 2 },
    { title: r`Système modulo 4 et 5`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $19$ du système $x\equiv3\pmod4$ et $x\equiv2\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Système modulo 4 et 7`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $27$ du système $x\equiv2\pmod4$ et $x\equiv5\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Choix des inverses dans la démonstration`, prompt: r`Dans la démonstration du théorème des restes chinois, on pose $N_i=N/n_i$ et on choisit un entier $u_i$ vérifiant :`, type: "qcm", options: [r`$N_i u_i\equiv0\pmod{n_i}$`, r`$N_i u_i\equiv a_i\pmod{n_i}$`, r`$N_i u_i\equiv1\pmod{n_i}$`, r`$u_i\equiv N_i\pmod{n_i}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Système modulo 4 et 6 avec restes égaux`, prompt: r`Le système $x\equiv1\pmod4$ et $x\equiv1\pmod6$ admet-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Reconnaître les solutions d'un système`, prompt: r`Parmi les entiers suivants, lesquels sont solutions du système $x\equiv4\pmod5$ et $x\equiv2\pmod7$ ?`, type: "multi", options: [r`$9$`, r`$19$`, r`$44$`, r`$79$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Système modulo 2, 3 et 5`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $29$ du système $x\equiv1\pmod2$, $x\equiv2\pmod3$ et $x\equiv3\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 3 },
    { title: r`Système modulo 3, 5 et 7`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $104$ du système $x\equiv1\pmod3$, $x\equiv4\pmod5$ et $x\equiv3\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 94 }, difficulty: 3 },
    { title: r`Critère pour deux modules non premiers entre eux`, prompt: r`Le système $x\equiv a\pmod m$, $x\equiv b\pmod n$ admet des solutions si et seulement si :`, type: "qcm", options: [r`$a\equiv b\pmod{\operatorname{PGCD}(m,n)}$`, r`$a\equiv b\pmod{\operatorname{PPCM}(m,n)}$`, r`$m$ et $n$ sont premiers entre eux`, r`$a$ et $b$ sont premiers entre eux`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Système modulo 4 et 6 incompatible`, prompt: r`Le système $x\equiv1\pmod4$ et $x\equiv2\pmod6$ admet-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Système modulo 6 et 9`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $17$ du système $x\equiv2\pmod6$ et $x\equiv5\pmod9$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Système modulo 5, 7 et 9`, prompt: r`Quelle est la solution $x$ comprise entre $0$ et $314$ du système $x\equiv2\pmod5$, $x\equiv3\pmod7$ et $x\equiv4\pmod9$ ?`, type: "numeric", answer: { type: "numeric", value: 157 }, difficulty: 4 },
    { title: r`Plus petit entier positif et trois restes`, prompt: r`Quel est le plus petit entier strictement positif $N$ tel que $N\equiv1\pmod4$, $N\equiv2\pmod5$ et $N\equiv3\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`Systèmes admettant des solutions`, prompt: r`Parmi les systèmes suivants, lesquels admettent au moins une solution entière ?`, type: "multi", options: [r`$x\equiv1\pmod4$ et $x\equiv3\pmod6$`, r`$x\equiv2\pmod4$ et $x\equiv3\pmod6$`, r`$x\equiv1\pmod6$ et $x\equiv4\pmod9$`, r`$x\equiv2\pmod8$ et $x\equiv5\pmod{12}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Système modulo 4 et 6 compatible`, prompt: r`Le système $x\equiv2\pmod4$ et $x\equiv4\pmod6$ admet-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Système modulo 8, 9 et 10`, prompt: r`Quelle est la solution $N$ comprise entre $0$ et $359$ du système $N\equiv3\pmod8$, $N\equiv5\pmod9$ et $N\equiv7\pmod{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 347 }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p10-s7": [
    { title: r`Valeur de 4 puissance 5 moins 4`, prompt: r`Quelle est la valeur de l'entier $4^5-4$ ?`, type: "numeric", answer: { type: "numeric", value: 1020 }, difficulty: 1 },
    { title: r`Divisibilité universelle par 30`, prompt: r`Laquelle des divisibilités suivantes est vraie pour tout entier $n$ ?`, type: "qcm", options: [r`$12\mid(n^5-n)$`, r`$30\mid(n^5-n)$`, r`$60\mid(n^5-n)$`, r`$7\mid(n^5-n)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Divisibilité de 5 puissance 5 moins 5`, prompt: r`L'entier $5^5-5$ est-il divisible par $30$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`PGCD de deux valeurs de n puissance 5 moins n`, prompt: r`Quel est le PGCD des entiers $2^5-2$ et $3^5-3$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Facteurs premiers utilisés pour 30`, prompt: r`Quels sont les trois nombres premiers dont la divisibilité de $n^5-n$ permet de conclure que $30$ divise $n^5-n$ ?`, type: "qcm", options: [r`$2$, $3$ et $5$`, r`$2$, $3$ et $7$`, r`$3$, $5$ et $7$`, r`$2$, $5$ et $7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Reste de 2 puissance 5 moins 2 modulo 4`, prompt: r`Quel est le reste de la division euclidienne de $2^5-2$ par $4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Quotient de 6 puissance 5 moins 6 par 30`, prompt: r`Combien vaut le quotient $\dfrac{6^5-6}{30}$ ?`, type: "numeric", answer: { type: "numeric", value: 259 }, difficulty: 2 },
    { title: r`Diviseur universel parmi quatre entiers`, prompt: r`Lequel des entiers suivants divise $n^5-n$ pour tout entier $n$ ?`, type: "qcm", options: [r`$12$`, r`$9$`, r`$15$`, r`$60$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Divisibilité par 4 de n puissance 5 moins n`, prompt: r`L'entier $n^5-n$ est-il divisible par $4$ pour tout entier $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Diviseurs universels de n puissance 5 moins n`, prompt: r`Parmi les entiers suivants, lesquels divisent $n^5-n$ pour tout entier $n$ ?`, type: "multi", options: [r`$2$`, r`$3$`, r`$5$`, r`$4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Reste de 2026 puissance 5 modulo 30`, prompt: r`Quel est le reste de la division euclidienne de $2\,026^5$ par $30$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 3 },
    { title: r`Reste du produit 3 puissance 5 fois 7 puissance 5 modulo 30`, prompt: r`Quel est le reste de la division euclidienne de $3^5\times7^5$ par $30$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 3 },
    { title: r`Passage de la divisibilité par 2, 3, 5 à 30`, prompt: r`Pourquoi peut-on conclure que $30$ divise $n^5-n$ à partir de la divisibilité de $n^5-n$ par $2$, par $3$ et par $5$ ?`, type: "qcm", options: [r`Parce que $2$, $3$ et $5$ sont deux à deux premiers entre eux, donc leur produit $30$ divise $n^5-n$.`, r`Parce que la somme $2+3+5=10$ divise $n^5-n$.`, r`Parce que l'un des trois nombres $2$, $3$ ou $5$ suffit à garantir la divisibilité par $30$.`, r`Parce que $30$ est un nombre pair.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Divisibilité par 6 de n puissance 5 moins n`, prompt: r`Pour tout entier $n$, l'entier $n^5-n$ est-il divisible par $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Plus petit n tel que 60 divise n puissance 5 moins n`, prompt: r`Quel est le plus petit entier $n\ge2$ tel que $60$ divise $n^5-n$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Plus grand diviseur universel de n puissance 5 moins n`, prompt: r`Quel est le plus grand entier strictement positif qui divise $n^5-n$ pour tout entier $n$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Nombre de solutions de n puissance 5 congru à n modulo 210`, prompt: r`Combien d'entiers $n$ vérifiant $0\le n<210$ satisfont $n^5\equiv n\pmod{210}$ ?`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 5 },
    { title: r`Reste de 7 puissance 2026 modulo 30`, prompt: r`Quel est le reste de la division euclidienne de $7^{2\,026}$ par $30$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 5 },
    { title: r`Divisibilité par 240 pour les entiers impairs`, prompt: r`L'entier $240$ divise-t-il $n^5-n$ pour tout entier impair $n$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Synthèse sur n puissance 5 moins n`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n$, $n^5-n$ est divisible par $2$, par $3$ et par $5$.`, r`Pour tout entier $n$, on a $30\mid(n^5-n)$.`, r`Pour tout entier $n$, on a $60\mid(n^5-n)$.`, r`Pour tout entier $n$, on a $n^5\equiv n\pmod{30}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s0": [
    { title: r`Écriture de la division euclidienne`, prompt: r`Pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, la division euclidienne de $a$ par $b$ s'écrit :`, type: "qcm", options: [r`$a=bq+r$ avec $0\le r<b$`, r`$a=bq+r$ avec $0<r\le b$`, r`$a=bq-r$ avec $0\le r<b$`, r`$a=qb+r$ avec $-b<r<b$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de la division de $47$ par $5$`, prompt: r`Quel est le reste de la division euclidienne de $47$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Reste de la division de $-17$ par $5$`, prompt: r`Le reste de la division euclidienne de $-17$ par $5$ est-il égal à $-2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Quotient de la division de $-17$ par $5$`, prompt: r`Dans la division euclidienne de $-17$ par $5$, quel est le quotient ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 1 },
    { title: r`Caractérisation de la divisibilité`, prompt: r`Pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, on a $b\mid a$ si et seulement si :`, type: "qcm", options: [r`$a$ est un entier pair`, r`le quotient de la division euclidienne de $a$ par $b$ est nul`, r`le reste de la division euclidienne de $a$ par $b$ est nul`, r`le reste de la division euclidienne de $a$ par $b$ est égal à $b$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Reste de la division de $2024$ par $7$`, prompt: r`Quel est le reste de la division euclidienne de $2024$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Division euclidienne de $-23$ par $6$`, prompt: r`Laquelle de ces écritures est la division euclidienne de $-23$ par $6$ ?`, type: "qcm", options: [r`$-23=6\times(-4)+1$`, r`$-23=6\times(-4)-1$`, r`$-23=6\times(-3)-5$`, r`$-23=6\times(-5)+7$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Quotient de la division de $-23$ par $6$`, prompt: r`Dans la division euclidienne de $-23$ par $6$, quel est le quotient ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Reste de la division de $100$ par $12$`, prompt: r`Le reste de la division euclidienne de $100$ par $12$ est-il égal à $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Reste de la division de $1000$ par $13$`, prompt: r`Quel est le reste de la division euclidienne de $1000$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Division euclidienne de quotient $-5$ et de reste $4$`, prompt: r`Soit $a$ l'entier dont la division euclidienne par $7$ a pour quotient $-5$ et pour reste $4$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$a=-31$`, r`$a=7\times(-5)+4$`, r`$a=-39$`, r`Le reste $4$ vérifie bien $0\le4<7$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Écriture de $-31$ par $7$`, prompt: r`Laquelle de ces égalités est la division euclidienne de $-31$ par $7$ ?`, type: "qcm", options: [r`$-31=7\times(-4)-3$`, r`$-31=7\times(-4)+3$`, r`$-31=7\times(-5)-4$`, r`$-31=7\times(-5)+4$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reste de $10^6$ par $7$`, prompt: r`Quel est le reste de la division euclidienne de $10^6$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reste de la division de $-7$ par $7$`, prompt: r`Le reste de la division euclidienne de $-7$ par $7$ est-il nul ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reste d'un nombre écrit $9q+5$`, prompt: r`Un entier $a$ s'écrit $a=9q+5$ avec $q\in\mathbb{Z}$. Quel est le reste de la division euclidienne de $a$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Condition pour que $b$ divise $a$`, prompt: r`Soit $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, avec $a=bq+r$ et $0\le r<b$. On a $b\mid a$ si et seulement si :`, type: "qcm", options: [r`$r=0$`, r`$r=b$`, r`$q=0$`, r`$a<0$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Reste de la division de $-100$ par $13$`, prompt: r`Quel est le reste de la division euclidienne de $-100$ par $13$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Reste de la division de $-58$ par $11$`, prompt: r`Quel est le reste de la division euclidienne de $-58$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Restes égaux à $2$ dans la division de $50$`, prompt: r`Combien y a-t-il d'entiers $n\in\mathbb{N}^*$ tels que le reste de la division euclidienne de $50$ par $n$ soit $2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Propriétés de la division euclidienne`, prompt: r`Lesquelles de ces affirmations sur la division euclidienne sont vraies ?`, type: "multi", options: [r`Pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, le reste vérifie $0\le r<b$.`, r`Le quotient de la division euclidienne de $-17$ par $5$ vaut $-4$.`, r`Le reste de la division euclidienne de $-17$ par $5$ vaut $-2$.`, r`On a $b\mid a$ si et seulement si le reste de la division euclidienne de $a$ par $b$ est nul.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s1": [
    { title: r`Définition de la divisibilité`, prompt: r`Pour $a\in\mathbb{Z}\setminus\{0\}$ et $b\in\mathbb{Z}$, on a $a\mid b$ si et seulement si :`, type: "qcm", options: [r`il existe $k\in\mathbb{Z}$ tel que $b=ak$`, r`il existe $k\in\mathbb{Z}$ tel que $a=bk$`, r`$b=0$ et $a\neq0$`, r`il existe $k\in\mathbb{N}^*$ tel que $b=ak$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Quotient de $56$ par $8$`, prompt: r`Quel est l'entier $k$ tel que $56=8k$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Divisibilité de $-12$ par $3$`, prompt: r`Le nombre $3$ divise-t-il $-12$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Quotient de $35$ par $-7$`, prompt: r`Quel entier $k$ vérifie $35=(-7)k$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 1 },
    { title: r`Reconnaître une divisibilité`, prompt: r`Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$5\mid12$`, r`$0\mid7$`, r`$4\mid(-8)$`, r`$-3\mid(-10)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Combinaison linéaire de $21$ et $35$`, prompt: r`Sachant que $7\mid21$ et $7\mid35$, que vaut $21\times2+35\times(-1)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Stabilité par combinaison linéaire`, prompt: r`Si $a\mid b$ et $a\mid c$, alors pour tous $u,v\in\mathbb{Z}$ :`, type: "qcm", options: [r`$a\mid(b+uv)$`, r`$a\mid(bu+cv)$`, r`$a\mid(bu-cv)$ seulement lorsque $u>v$`, r`$a\mid(u+v)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Divisibilités lorsque $4\mid x$ et $4\mid y$`, prompt: r`On suppose $4\mid x$ et $4\mid y$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$4\mid(x+y)$`, r`$4\mid(3x-5y)$`, r`$4\mid(xy)$`, r`$4\mid(x+1)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Transitivité avec $6$, $18$ et $180$`, prompt: r`On a $6\mid18$ et $18\mid180$. Quel entier $k$ vérifie $180=6k$ ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Divisibilité dans les deux sens`, prompt: r`Soient $a,b$ des entiers non nuls tels que $a\mid b$ et $b\mid a$. Si $a=9$ et $b<0$, que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 3 },
    { title: r`Reste de $x+15$ modulo $5$`, prompt: r`On suppose que $5\mid x$. Quel est le reste de la division euclidienne de $x+15$ par $5$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 3 },
    { title: r`Transitivité de la divisibilité`, prompt: r`Si $a\mid b$ et $b\mid c$, laquelle de ces affirmations est toujours vraie ?`, type: "qcm", options: [r`$c\mid a$`, r`$b\mid a$`, r`$a\mid c$ uniquement lorsque $a>0$`, r`$a\mid c$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Nombre de diviseurs positifs de $12$`, prompt: r`Combien d'entiers $k>0$ vérifient $k\mid12$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Réciproque de la divisibilité`, prompt: r`Si $a\mid b$, a-t-on toujours $b\mid a$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Combinaison linéaire de $21$ et $14$`, prompt: r`Sachant que $7\mid21$ et $7\mid14$, que vaut $21\times3+14\times(-2)$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 4 },
    { title: r`Repérer l'affirmation fausse`, prompt: r`Laquelle de ces affirmations sur la divisibilité est fausse ?`, type: "qcm", options: [r`Si $a\mid b$ et $b\mid c$, alors $a\mid c$.`, r`Si $a\mid b$ et $a\mid c$, alors $a\mid(bu+cv)$ pour tous $u,v\in\mathbb{Z}$.`, r`Si $a\mid b$, alors $b\mid a$.`, r`Si $a\mid b$ et $b\mid c$, alors $a\mid(b+c)$.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Valeurs possibles de $b$`, prompt: r`Soient $a,b\in\mathbb{Z}$ non nuls tels que $a\mid b$ et $b\mid a$. Combien y a-t-il de valeurs possibles pour $b$ lorsque $a=2024$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Plus grand diviseur commun à $6$ et $10$`, prompt: r`Un entier $n$ vérifie $n\mid6$ et $n\mid10$. Quelle est la plus grande valeur positive possible de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Divisibilité de $b-c$`, prompt: r`Si $a\mid b$ et $a\mid c$, alors $a\mid(b-c)$. Cette affirmation est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
    { title: r`Propriétés de la divisibilité`, prompt: r`Lesquelles de ces affirmations sur la divisibilité sont vraies ?`, type: "multi", options: [r`Si $a\mid b$ et $b\mid c$, alors $a\mid c$.`, r`Si $a\mid b$ et $a\mid c$, alors $a\mid(2b-3c)$.`, r`Tout entier $a$ non nul divise $0$.`, r`Pour tout $a\in\mathbb{Z}^*$, on a $a\mid1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s2": [
    { title: r`Définition des congruences`, prompt: r`Pour $n\in\mathbb{N}^*$ et $a,b\in\mathbb{Z}$, on a $a\equiv b\pmod n$ si et seulement si :`, type: "qcm", options: [r`$n\mid(a-b)$`, r`$n\mid(a+b)$`, r`$a-b=n$`, r`$ab\equiv0\pmod n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de $37$ modulo $5$`, prompt: r`Quel est l'entier $r$ avec $0\le r<5$ tel que $37\equiv r\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier $17\equiv2\pmod5$`, prompt: r`A-t-on $17\equiv2\pmod5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $-3$ modulo $7$`, prompt: r`Quel est l'entier $r$ avec $0\le r<7$ tel que $-3\equiv r\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Reconnaître une congruence vraie`, prompt: r`Laquelle de ces congruences est vraie ?`, type: "qcm", options: [r`$10\equiv1\pmod4$`, r`$8\equiv2\pmod5$`, r`$15\equiv1\pmod6$`, r`$17\equiv2\pmod3$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Somme de congruences modulo $7$`, prompt: r`Si $a\equiv3\pmod7$ et $b\equiv5\pmod7$, quel entier $r$ avec $0\le r<7$ vérifie $a+b\equiv r\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Compatibilité avec la somme`, prompt: r`Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, laquelle de ces congruences est toujours vraie ?`, type: "qcm", options: [r`$a+c\equiv b-d\pmod n$`, r`$a+c\equiv b+d\pmod n$`, r`$a-c\equiv b+d\pmod n$`, r`$ac\equiv b+d\pmod n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit de congruences modulo $9$`, prompt: r`Si $a\equiv4\pmod9$ et $b\equiv7\pmod9$, quel entier $r$ avec $0\le r<9$ vérifie $ab\equiv r\pmod9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Passage modulo $4$`, prompt: r`Si $a\equiv b\pmod{12}$, a-t-on $a\equiv b\pmod4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Carré modulo $5$`, prompt: r`Si $a\equiv2\pmod5$, quel entier $r$ avec $0\le r<5$ vérifie $a^2\equiv r\pmod5$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Écriture $a=b+kn$`, prompt: r`Quel entier $k$ vérifie $43=3+8k$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Réduction du module`, prompt: r`Si $m\mid n$ et $a\equiv b\pmod n$, alors :`, type: "qcm", options: [r`$a\equiv b\pmod m$`, r`$a\equiv b\pmod{nm}$`, r`$m\equiv n\pmod a$`, r`$a\equiv-b\pmod m$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Puissance modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Division par $2$ modulo $6$`, prompt: r`Si $2x\equiv2y\pmod6$, a-t-on nécessairement $x\equiv y\pmod6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Polynôme modulo $10$`, prompt: r`Si $a\equiv3\pmod{10}$, quel entier $r$ avec $0\le r<10$ vérifie $a^2+1\equiv r\pmod{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Condition pour diviser une congruence`, prompt: r`Si $ac\equiv bc\pmod n$, laquelle de ces conditions permet de conclure $a\equiv b\pmod n$ ?`, type: "qcm", options: [r`$c=0$`, r`$\operatorname{PGCD}(c,n)=n$`, r`$\operatorname{PGCD}(c,n)=1$`, r`$n$ est pair`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Congruences modulo $5$ lorsque $a\equiv2$`, prompt: r`Un entier $a$ vérifie $a\equiv2\pmod5$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$a^2\equiv4\pmod5$`, r`$a^3\equiv3\pmod5$`, r`$a^3+3a\equiv4\pmod5$`, r`$a^3+3a\equiv0\pmod5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Polynôme $x^2+2x+3$ modulo $7$`, prompt: r`Soit $P(x)=x^2+2x+3$. Si $a\equiv1\pmod7$, quel entier $r$ avec $0\le r<7$ vérifie $P(a)\equiv r\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Petit multiple de $2$ nul modulo $6$`, prompt: r`Quel est le plus petit entier $k\ge1$ tel que $2k\equiv0\pmod6$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Propriétés des congruences`, prompt: r`Lesquelles de ces affirmations sur les congruences sont vraies ?`, type: "multi", options: [r`Si $a\equiv b\pmod n$, alors $a^k\equiv b^k\pmod n$ pour tout $k\in\mathbb{N}^*$.`, r`Si $a\equiv b\pmod n$, alors $P(a)\equiv P(b)\pmod n$ pour tout $P\in\mathbb{Z}[X]$.`, r`Si $ac\equiv bc\pmod n$, alors $a\equiv b\pmod n$ dans tous les cas.`, r`Si $m\mid n$ et $a\equiv b\pmod n$, alors $a\equiv b\pmod m$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s3": [
    { title: r`Réduction de l'exposant si $a^k\equiv1$`, prompt: r`Si $a^k\equiv1\pmod n$, alors pour $q\in\mathbb{N}$ et $0\le s<k$, on a $a^{qk+s}\equiv$ :`, type: "qcm", options: [r`$a^s\pmod n$`, r`$a^q\pmod n$`, r`$a^{q+s}\pmod n$`, r`$0\pmod n$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de $2^{10}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Période de $2^m$ modulo $7$`, prompt: r`La suite des restes de $2^m$ modulo $7$ est-elle périodique de période $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $2^{10}$ modulo $10$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Cycle de $3^m$ modulo $10$`, prompt: r`Quel est le cycle des restes de $3^m$ modulo $10$ pour $m\ge1$ ?`, type: "qcm", options: [r`$3,9,1$`, r`$3,1$`, r`$3,6,9,2$`, r`$3,9,7,1$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reste de $3^{10}$ modulo $10$`, prompt: r`Quel est le reste de la division euclidienne de $3^{10}$ par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Réduction de l'exposant si $a^k\equiv-1$`, prompt: r`Si $a^k\equiv-1\pmod n$, alors pour $q\in\mathbb{N}$ et $0\le s<k$, on a $a^{qk+s}\equiv$ :`, type: "qcm", options: [r`$a^s\pmod n$`, r`$(-1)^q a^s\pmod n$`, r`$(-1)^s a^q\pmod n$`, r`$-a^s\pmod n$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste de $2^{2024}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2024}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Réduire l'exposant modulo $n$`, prompt: r`Pour calculer $2^{100}\pmod{10}$, peut-on remplacer l'exposant $100$ par $0$ au motif que $100\equiv0\pmod{10}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Reste de $3^{20}$ modulo $10$`, prompt: r`Quel est le reste de la division euclidienne de $3^{20}$ par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Affirmations sur $2^{30}$ modulo $7$`, prompt: r`Lesquelles de ces affirmations concernant $2^{30}$ sont vraies ?`, type: "multi", options: [r`$2^3\equiv1\pmod7$`, r`$30\equiv0\pmod3$`, r`$2^{30}\equiv1\pmod7$`, r`$2^{30}\equiv2\pmod7$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Que réduit-on dans l'exposant ?`, prompt: r`Lorsqu'on sait $a^k\equiv1\pmod n$, pour calculer $a^m\pmod n$, on réduit :`, type: "qcm", options: [r`l'exposant modulo $n$`, r`la base modulo $k$`, r`l'exposant modulo $k$`, r`le reste modulo $q$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Reste de $2^{17}$ modulo $7$`, prompt: r`On sait que $2^3\equiv1\pmod7$. Quel est le reste de la division euclidienne de $2^{17}$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Période de $2^m$ modulo $10$`, prompt: r`La suite des restes de $2^m$ modulo $10$ pour $m\ge1$ est-elle périodique de période $4$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Puissance $a^{10}$ modulo $11$`, prompt: r`Si $a^5\equiv-1\pmod{11}$, quel entier $r$ avec $0\le r<11$ vérifie $a^{10}\equiv r\pmod{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Reste de $2^{2023}$ modulo $7$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2023}$ par $7$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$4$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Chiffre des unités de $3^{2024}$`, prompt: r`Quel est le chiffre des unités du nombre $3^{2024}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Reste de $7^{2023}$ modulo $10$`, prompt: r`Quel est le reste de la division euclidienne de $7^{2023}$ par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Reste de $4^{10}$ modulo $13$`, prompt: r`Sachant que $4^3\equiv-1\pmod{13}$, quel entier $r$ avec $0\le r<13$ vérifie $4^{10}\equiv r\pmod{13}$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
    { title: r`Propriétés des puissances modulaires`, prompt: r`Lesquelles de ces affirmations sur les puissances et les congruences sont vraies ?`, type: "multi", options: [r`Si $a^k\equiv1\pmod n$, alors $a^{qk+s}\equiv a^s\pmod n$ pour $0\le s<k$.`, r`Si $a^k\equiv-1\pmod n$, alors $a^{qk+s}\equiv(-1)^q a^s\pmod n$ pour $0\le s<k$.`, r`Pour réduire $a^m\pmod n$, on peut toujours remplacer $m$ par son reste modulo $n$.`, r`Le cycle de $2^m$ modulo $7$ est $2,4,1$, de période $3$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s4": [
    { title: r`Critère de divisibilité par $4$`, prompt: r`Un entier naturel est divisible par $4$ si et seulement si :`, type: "qcm", options: [r`son dernier chiffre est pair`, r`la somme de ses chiffres est divisible par $4$`, r`le nombre formé par ses deux derniers chiffres est divisible par $4$`, r`son dernier chiffre est $0$, $4$ ou $8$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Chiffre des unités d'un multiple de $5$ non multiple de $10$`, prompt: r`Un entier est divisible par $5$ mais pas par $10$. Quel est nécessairement son chiffre des unités ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Divisibilité de $471$ par $3$`, prompt: r`Le nombre $471$ est-il divisible par $3$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Terminaisons possibles pour la divisibilité par $25$`, prompt: r`Combien y a-t-il de terminaisons à deux chiffres qui rendent un entier divisible par $25$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Divisibilité par $10$ et facteurs $2$ et $5$`, prompt: r`Tout entier divisible par $10$ est-il divisible par $2$ et par $5$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Divisibilité de $2\,340$ par $3$, $4$, $9$ et $25$`, prompt: r`Que peut-on affirmer au sujet de l'entier $2\,340$ ?`, type: "qcm", options: [r`Il est divisible par $4$ mais pas par $3$`, r`Il est divisible par $3$ et par $4$`, r`Il est divisible par $9$ mais pas par $4$`, r`Il est divisible par $25$ mais pas par $3$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reste de $1\,234$ modulo $9$`, prompt: r`En utilisant le critère de la somme des chiffres, quel est le reste de la division euclidienne de $1\,234$ par $9$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Divisibilité de $1\,122$ par $6$`, prompt: r`Le nombre $1\,122$ est-il divisible par $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Plus petit nombre à trois chiffres divisible par $12$`, prompt: r`Quel est le plus petit entier à trois chiffres divisible par $12$ ?`, type: "numeric", answer: { type: "numeric", value: 108 }, difficulty: 3 },
    { title: r`Produits de facteurs premiers entre eux`, prompt: r`Lesquelles de ces affirmations sur les critères de divisibilité sont vraies ?`, type: "multi", options: [r`Un entier est divisible par $6$ si et seulement s'il est divisible par $2$ et par $3$`, r`Un entier est divisible par $12$ si et seulement s'il est divisible par $3$ et par $4$`, r`Un entier est divisible par $15$ si et seulement s'il est divisible par $3$ et par $5$`, r`Un entier est divisible par $8$ si et seulement s'il est divisible par $2$ et par $4$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Origine du critère de divisibilité par $11$`, prompt: r`Pour tester la divisibilité d'un entier par $11$, on calcule la somme alternée de ses chiffres en partant des unités avec le signe $+$. Cette règle vient de :`, type: "qcm", options: [r`$10\equiv1\pmod{11}$`, r`$10\equiv-1\pmod{11}$`, r`$10\equiv-1\pmod9$`, r`$11\equiv-1\pmod{10}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Reste de $5\,282$ modulo $11$`, prompt: r`En utilisant la somme alternée des chiffres à partir des unités, quel est le reste de la division euclidienne de $5\,282$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Divisibilité de $70\,070$ par $7$, $11$ et $13$`, prompt: r`En regroupant les chiffres par blocs de trois, déterminer si $70\,070$ est divisible par $7$, par $11$ et par $13$. Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reste de $123\,456$ modulo $7$`, prompt: r`En regroupant les chiffres par blocs de trois, quel est le reste de la division euclidienne de $123\,456$ par $7$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Propriétés des blocs de trois chiffres`, prompt: r`Lesquelles de ces affirmations sur les critères de divisibilité sont vraies ?`, type: "multi", options: [r`$1\,001=7\times11\times13$`, r`Pour tester la divisibilité par $7$, on peut utiliser la somme des chiffres modulo $7$`, r`Un entier et la somme alternée de ses blocs de trois chiffres ont le même reste modulo $7$, modulo $11$ et modulo $13$`, r`La somme alternée des chiffres, en partant des unités, permet de tester la divisibilité par $7$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Congruence modulo $7$ d'un nombre en blocs`, prompt: r`Un entier $N$ s'écrit $N=1000a+b$, où $b$ est le nombre formé par les trois derniers chiffres de $N$. Laquelle de ces congruences est vraie modulo $7$ ?`, type: "qcm", options: [r`$N\equiv a+b\pmod7$`, r`$N\equiv a-b\pmod7$`, r`$N\equiv b-a\pmod7$`, r`$N\equiv 1000(a+b)\pmod7$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Entier entre $100$ et $200$ divisible par $9$ et $11$`, prompt: r`Quel est l'entier compris entre $100$ et $200$ qui est divisible à la fois par $9$ et par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 198 }, difficulty: 5 },
    { title: r`Erreur dans un critère de divisibilité par $12$`, prompt: r`Un élève affirme : « Pour savoir si un entier est divisible par $12$, il suffit de vérifier qu'il est divisible par $6$ et par $2$. » Quelle est la raison qui rend ce critère incorrect ?`, type: "qcm", options: [r`$6$ et $2$ ne sont pas premiers entre eux`, r`$6$ et $2$ sont premiers entre eux`, r`$12$ n'est pas divisible par $6$`, r`tout multiple de $6$ est un multiple de $12$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Reste de $10^{2026}+1$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $10^{2026}+1$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
    { title: r`Synthèse sur les critères de divisibilité`, prompt: r`Lesquelles de ces affirmations sur les critères de divisibilité sont vraies ?`, type: "multi", options: [r`Tout multiple de $11$ est un multiple de $1\,001$`, r`La somme alternée des chiffres d'un multiple de $11$ est toujours nulle`, r`Un entier est divisible par $11$ si et seulement si sa somme alternée de chiffres, prise à partir des unités avec le signe $+$, est divisible par $11$`, r`Un entier est divisible par $7$, $11$ et $13$ si et seulement si la somme alternée de ses blocs de trois chiffres est divisible par $1\,001$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s5": [
    { title: r`Condition d'inversibilité modulo $n$`, prompt: r`Soit $n\ge2$ un entier. Un entier $a$ est inversible modulo $n$ si et seulement si :`, type: "qcm", options: [r`$\operatorname{PGCD}(a,n)=n$`, r`$\operatorname{PGCD}(a,n)=1$`, r`$a$ est un nombre premier`, r`$a$ divise $n$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Inverse de $3$ modulo $7$`, prompt: r`Quel est l'inverse de $3$ modulo $7$, c'est-à-dire l'entier $r$ avec $0\le r<7$ tel que $3r\equiv1\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Inversibilité de $4$ modulo $6$`, prompt: r`L'entier $4$ est-il inversible modulo $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Nombre de solutions de $2x\equiv1\pmod4$`, prompt: r`Combien l'équation $2x\equiv1\pmod4$ admet-elle de solutions modulo $4$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Existence de solutions de $2x\equiv4\pmod6$`, prompt: r`L'équation $2x\equiv4\pmod6$ admet-elle au moins une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Nombre de solutions de $4x\equiv2\pmod6$`, prompt: r`Combien l'équation $4x\equiv2\pmod6$ admet-elle de solutions modulo $6$ ?`, type: "qcm", options: [r`aucune solution`, r`une seule solution modulo $6$`, r`exactement deux solutions modulo $6$`, r`exactement quatre solutions modulo $6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inverse de $5$ modulo $12$`, prompt: r`Quel est l'inverse de $5$ modulo $12$, c'est-à-dire l'entier $r$ avec $0\le r<12$ tel que $5r\equiv1\pmod{12}$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Solution de $3x\equiv1\pmod{10}$`, prompt: r`Quel est l'unique entier $r$ avec $0\le r<10$ tel que $3r\equiv1\pmod{10}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Existence de solutions de $6x\equiv9\pmod{12}$`, prompt: r`L'équation $6x\equiv9\pmod{12}$ admet-elle au moins une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Équations linéaires ayant des solutions`, prompt: r`Lesquelles de ces équations de congruence admettent au moins une solution ?`, type: "multi", options: [r`$4x\equiv6\pmod{10}$`, r`$6x\equiv4\pmod9$`, r`$8x\equiv6\pmod{14}$`, r`$9x\equiv6\pmod{15}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Solutions de $6x\equiv4\pmod{10}$`, prompt: r`Combien l'équation $6x\equiv4\pmod{10}$ admet-elle de solutions modulo $10$ ?`, type: "qcm", options: [r`aucune solution`, r`une seule solution modulo $10$`, r`cinq solutions modulo $10$`, r`deux solutions modulo $10$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Solution de $5x\equiv2\pmod7$`, prompt: r`Quel est l'unique entier $r$ avec $0\le r<7$ tel que $5r\equiv2\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Nombre de solutions de $12x\equiv6\pmod{18}$`, prompt: r`Combien l'équation $12x\equiv6\pmod{18}$ admet-elle de solutions modulo $18$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Existence d'une solution d'un système compatible`, prompt: r`Le système $x\equiv1\pmod3$ et $x\equiv2\pmod5$ admet-il une solution ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Nombre de solutions de $ax\equiv b\pmod n$`, prompt: r`Lesquelles de ces affirmations sur l'équation $ax\equiv b\pmod n$ sont vraies ?`, type: "multi", options: [r`Si $\operatorname{PGCD}(a,n)=1$, alors elle a une unique solution modulo $n$`, r`Si $d=\operatorname{PGCD}(a,n)$ divise $b$, alors elle a exactement $d$ solutions modulo $n$`, r`Si $d=\operatorname{PGCD}(a,n)$ ne divise pas $b$, alors elle a exactement une solution modulo $n$`, r`Après division par $d=\operatorname{PGCD}(a,n)$, l'équation devient une équation dont l'inconnue est unique modulo $n/d$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Modulo du système $x\equiv2\pmod5$ et $x\equiv1\pmod3$`, prompt: r`Le système $x\equiv2\pmod5$ et $x\equiv1\pmod3$ admet une unique solution modulo :`, type: "qcm", options: [r`$3$`, r`$5$`, r`$15$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Solution du système $x\equiv2\pmod5$ et $x\equiv1\pmod3$`, prompt: r`Quel est l'entier $r$ avec $0\le r<15$ tel que $r\equiv2\pmod5$ et $r\equiv1\pmod3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Théorème des restes chinois pour deux modules`, prompt: r`Soit $n_1$ et $n_2$ deux entiers tels que $\operatorname{PGCD}(n_1,n_2)=1$. Le système $x\equiv a_1\pmod{n_1}$ et $x\equiv a_2\pmod{n_2}$ :`, type: "qcm", options: [r`admet une unique solution modulo $n_1n_2$`, r`admet exactement deux solutions modulo $n_1n_2$`, r`n'admet aucune solution`, r`admet une unique solution modulo $n_1+n_2$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Solution modulo $20$ de deux congruences`, prompt: r`Un entier $x$ vérifie $x\equiv3\pmod4$ et $x\equiv2\pmod5$. Quel est le reste de la division euclidienne de $x$ par $20$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Synthèse sur les équations de congruence`, prompt: r`Lesquelles de ces affirmations sur les équations de congruence sont vraies ?`, type: "multi", options: [r`Si $\operatorname{PGCD}(a,n)=1$, l'inverse de $a$ modulo $n$ est unique modulo $n$`, r`L'équation $6x\equiv0\pmod{12}$ a exactement $2$ solutions modulo $12$`, r`Le système $x\equiv0\pmod4$ et $x\equiv1\pmod6$ a une unique solution modulo $24$ car $\operatorname{PGCD}(4,6)=2$`, r`Si $\operatorname{PGCD}(n_1,n_2)=1$, on peut résoudre le système en posant $x=a_1+n_1k$ et en cherchant $k$ modulo $n_2$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
  ],
  "exp-arithmetique-congruences-p11-s6": [
    { title: r`Petit théorème de Fermat avec $p\nmid a$`, prompt: r`Soit $p$ un nombre premier et $a$ un entier tel que $p\nmid a$. Alors :`, type: "qcm", options: [r`$a^{p}\equiv1\pmod p$`, r`$a^{p-1}\equiv1\pmod p$`, r`$a^{p-1}\equiv0\pmod p$`, r`$a^{p}\equiv0\pmod p$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Reste de $2^{10}$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $2^{10}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Parité du produit de deux entiers consécutifs`, prompt: r`Le produit $n(n+1)$ de deux entiers consécutifs est-il toujours pair ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Reste de $n^3-n$ modulo $6$`, prompt: r`Pour tout entier $n$, quel est le reste de la division euclidienne de $n^3-n$ par $6$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Résultats universels de divisibilité`, prompt: r`Lesquelles de ces affirmations sont vraies pour tout entier $n$ ?`, type: "multi", options: [r`$n(n+1)$ est pair`, r`$6$ divise $n(n+1)(n+2)$`, r`$24$ divise $n(n+1)(n+2)$`, r`$6$ divise $n^3-n$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Reste de $3^{14}$ modulo $13$`, prompt: r`Quel est le reste de la division euclidienne de $3^{14}$ par $13$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$9$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Inverse de $3$ modulo $7$ par $a^{p-2}$`, prompt: r`En utilisant la formule $a^{-1}\equiv a^{p-2}\pmod p$ avec $p=7$ et $a=3$, quel entier de $0$ à $6$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Unicité modulo $6$ d'un système`, prompt: r`Le système $x\equiv1\pmod2$ et $x\equiv2\pmod3$ admet-il une unique solution modulo $6$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Reste de $7^{18}$ modulo $17$`, prompt: r`Quel est le reste de la division euclidienne de $7^{18}$ par $17$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Divisibilité universelle par $24$ et par $30$`, prompt: r`Lesquelles de ces affirmations sont vraies pour tout entier $n$ ?`, type: "multi", options: [r`$24$ divise $n(n+1)(n+2)$`, r`$24$ divise $n(n+1)(n+2)(n+3)$`, r`$30$ divise $n^5-n$`, r`$30$ divise $n^3-n$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Formule de l'inverse modulo un nombre premier`, prompt: r`Soit $p$ un nombre premier et $a$ un entier non divisible par $p$. Quelle expression est congruente à l'inverse de $a$ modulo $p$ ?`, type: "qcm", options: [r`$a^{p}\pmod p$`, r`$a^{p-1}\pmod p$`, r`$a^{p+1}\pmod p$`, r`$a^{p-2}\pmod p$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reste de $2^{103}$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $2^{103}$ par $11$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Solution de $x\equiv2\pmod5$ et $x\equiv3\pmod7$`, prompt: r`Quel est l'entier $r$ avec $0\le r<35$ tel que $r\equiv2\pmod5$ et $r\equiv3\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 4 },
    { title: r`Fermat ne s'applique pas à $15$`, prompt: r`L'entier $15$ n'est pas premier. A-t-on néanmoins $2^{14}\equiv1\pmod{15}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Hypothèses du petit théorème de Fermat`, prompt: r`Lesquelles de ces affirmations sur le petit théorème de Fermat sont vraies ?`, type: "multi", options: [r`Si $p$ est premier, alors $a^p\equiv a\pmod p$ pour tout entier $a$`, r`Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$`, r`Si $p$ est premier et $p\mid a$, alors $a^{p-1}\equiv1\pmod p$`, r`La congruence $a^{p-1}\equiv1\pmod p$ reste vraie pour tout entier $p\ge2$, même non premier`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Reste de $2^{2026}$ modulo $11$`, prompt: r`Quel est le reste de la division euclidienne de $2^{2026}$ par $11$ ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$9$`, r`$10$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Système de trois congruences modulo $105$`, prompt: r`Quel est l'entier $r$ avec $0\le r<105$ tel que $r\equiv1\pmod3$, $r\equiv2\pmod5$ et $r\equiv3\pmod7$ ?`, type: "numeric", answer: { type: "numeric", value: 52 }, difficulty: 5 },
    { title: r`Calcul de l'inverse de $3$ modulo $7$ par Fermat`, prompt: r`Pour $p=7$, l'inverse de $3$ modulo $7$ donné par la formule $a^{p-2}$ vérifie :`, type: "qcm", options: [r`$3^5\equiv5\pmod7$`, r`$3^5\equiv4\pmod7$`, r`$3^6\equiv6\pmod7$`, r`$3^7\equiv2\pmod7$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Factorisation de $n^3-n$`, prompt: r`Donner une expression factorisée de $n^3-n$, en variable $n$, qui met en évidence que $6$ divise $n^3-n$ pour tout entier $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)*(n+1)", variable: "n" }, difficulty: 6 },
    { title: r`Synthèse sur les résultats d'approfondissement`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout entier $n$, $30$ divise $n^5-n$`, r`Si $p$ est premier et $p\nmid a$, alors l'inverse de $a$ modulo $p$ est $a^{p-2}$ modulo $p$`, r`Si $n_1$ et $n_2$ sont premiers entre eux, le système $x\equiv a_1\pmod{n_1}$ et $x\equiv a_2\pmod{n_2}$ a une unique solution modulo $n_1n_2$`, r`Le système $x\equiv1\pmod4$ et $x\equiv2\pmod6$ a une unique solution modulo $24$ car $4$ et $6$ ne sont pas premiers entre eux`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "exp-arithmetique-congruences-p3-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour $a,b\in\mathbb Z$ et $n\in\mathbb N^*$, on dit que $a$ et $b$ sont congrus modulo $n$ si $n$ divise leur différence $a-b$. On note alors $a\equiv b\pmod n$.

**Étape 2 — Choisir la proposition.**
La définition donne directement $a\equiv b\pmod n\iff n\mid(a-b)$, ce qui correspond à la proposition A.

**Étape 3 — Écarter les autres propositions.**
La proposition B utilise la somme $a+b$ : par exemple $5\equiv 1\pmod 4$ car $4\mid 4$, mais $4$ ne divise pas $5+1=6$. La proposition C exige que la différence soit exactement $n$, ce qui est trop restrictif. La proposition D est l'erreur classique qui remplace la différence par la somme.

> **Conclusion.** La bonne réponse est la proposition A : « $n\mid(a-b)$ ».`,
    r`**Étape 1 — Isoler $k$.**
On cherche $k\in\mathbb Z$ tel que $45=3+7k$. En retranchant $3$ aux deux membres, on obtient $42=7k$.

**Étape 2 — Calculer $k$.**
En divisant par $7$, on trouve $k=\frac{42}{7}=6$. La division tombe juste, donc $k$ est bien un entier relatif.

**Étape 3 — Vérifier.**
On a $3+7\times 6=3+42=45$. L'égalité est donc satisfaite pour $k=6$, et l'unicité de $k$ découle de celle du quotient dans une division par $7$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $a=38$ et $b=3$, on a $a-b=38-3=35$.

**Étape 2 — Tester la divisibilité par $5$.**
Or $35=5\times 7$, donc $5$ divise $38-3$. Par définition de la congruence, cela signifie que $38\equiv 3\pmod 5$.

**Étape 3 — Vérifier par les restes.**
On a $38=5\times 7+3$ et $3=5\times 0+3$ : les deux entiers ont le même reste $3$ dans la division euclidienne par $5$. L'équivalence des trois lectures confirme le résultat.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
On calcule $17-2=15$, et $15=5\times 3$, donc $5\mid(17-2)$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
L'égalité $17=2+5\times 3$ montre que $17=2+5k$ avec $k=3\in\mathbb Z$ : la proposition B est vraie. De plus, $17=5\times 3+2$ et $2=5\times 0+2$ ont le même reste $2$ par $5$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $17+2=19$, qui n'est pas divisible par $5$ puisque $19=5\times 3+4$. La proposition D est fausse : la congruence concerne la différence $a-b$ et non la somme $a+b$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $5\mid(17-2)$ », la proposition B : « $17=2+5k$ pour un certain $k\in\mathbb Z$ » et la proposition C : « $17$ et $2$ ont le même reste dans la division euclidienne par $5$ ».`,
    r`**Étape 1 — Isoler $k$.**
On cherche $k\in\mathbb Z$ tel que $52=4+6k$. En retranchant $4$ aux deux membres, on obtient $48=6k$.

**Étape 2 — Calculer $k$.**
En divisant par $6$, on trouve $k=\frac{48}{6}=8$. Le résultat est un entier relatif, donc convient.

**Étape 3 — Vérifier.**
On a $4+6\times 8=4+48=52$. L'égalité est donc vérifiée pour $k=8$, ce qui signifie aussi que $52\equiv 4\pmod 6$.

> **Conclusion.** La valeur cherchée est $\boxed{8}$.`,
    r`**Étape 1 — Rappeler les trois lectures équivalentes.**
Pour $a,b\in\mathbb Z$ et $n\in\mathbb N^*$, les assertions $a\equiv b\pmod n$, $n\mid(a-b)$ et l'existence de $k\in\mathbb Z$ tel que $a=b+kn$ sont équivalentes. Elles équivalent aussi à l'égalité des restes dans la division euclidienne par $n$.

**Étape 2 — Choisir l'assertion non équivalente.**
La proposition D remplace $a-b$ par $a+b$. Elle n'est pas équivalente : avec $a=5$, $b=1$ et $n=4$, on a $5\equiv 1\pmod 4$ car $4\mid 4$, mais $4$ ne divise pas $5+1=6$. La proposition D est donc celle qui n'est pas équivalente aux trois autres.

**Étape 3 — Écarter les autres propositions.**
Les propositions A, B et C sont exactement les trois lectures du cours : $a\equiv b\pmod n$, $n\mid(a-b)$ et $a=b+kn$ avec $k\in\mathbb Z$. Elles sont bien équivalentes entre elles.

> **Conclusion.** La bonne réponse est la proposition D : « $n\mid(a+b)$, car la somme $a+b$ doit être un multiple de $n$ pour que $a$ et $b$ soient congrus ».`,
    r`**Étape 1 — Isoler $k$.**
On cherche $k\in\mathbb Z$ tel que $-17=4+7k$. En retranchant $4$ aux deux membres, on obtient $-21=7k$.

**Étape 2 — Calculer $k$.**
En divisant par $7$, on trouve $k=\frac{-21}{7}=-3$. C'est bien un entier relatif.

**Étape 3 — Vérifier.**
On a $4+7\times(-3)=4-21=-17$. L'égalité est satisfaite pour $k=-3$, ce qui montre aussi que $-17\equiv 4\pmod 7$.

> **Conclusion.** La valeur cherchée est $\boxed{-3}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $a=-3$ et $b=4$, on a $a-b=-3-4=-7$.

**Étape 2 — Tester la divisibilité par $7$.**
Or $-7=7\times(-1)$, donc $7$ divise $-3-4$. Par définition, cela signifie que $-3\equiv 4\pmod 7$.

**Étape 3 — Vérifier par les restes.**
Dans la division euclidienne par $7$, on a $-3=7\times(-1)+4$ et $4=7\times 0+4$. Les deux entiers ont donc le même reste $4$, ce qui confirme la congruence.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
On calcule $29-8=21$, et $21=7\times 3$, donc $7$ divise $29-8$. Ainsi $29\equiv 8\pmod 7$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B affirme $7\mid 21$, ce qui est vrai. La proposition C affirme l'existence de $k\in\mathbb Z$ tel que $29=8+7k$ ; en prenant $k=3$, on a $8+7\times 3=29$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $29+8=37$. Or $37=7\times 5+2$, donc $7$ ne divise pas $37$. La proposition D est fausse : la congruence se lit sur la différence et non sur la somme.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $29\equiv 8\pmod 7$ », la proposition B : « $7\mid 21$ » et la proposition C : « Il existe $k\in\mathbb Z$ tel que $29=8+7k$ ».`,
    r`**Étape 1 — Diviser $100$ par $9$.**
On a $9\times 11=99$, donc $100=9\times 11+1$, avec $0\le 1<9$. Le reste de $100$ par $9$ est donc $1$.

**Étape 2 — Diviser $37$ par $9$.**
On a $37=9\times 4+1$, avec $0\le 1<9$. Le reste de $37$ par $9$ est donc également $1$.

**Étape 3 — Conclure.**
Les deux entiers ont le même reste $1$ dans la division euclidienne par $9$. Ils sont donc congrus modulo $9$, et le reste commun demandé vaut $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Isoler $k$.**
On cherche $k\in\mathbb Z$ tel que $-39=5+11k$. En retranchant $5$ aux deux membres, on obtient $-44=11k$.

**Étape 2 — Calculer $k$.**
En divisant par $11$, on trouve $k=\frac{-44}{11}=-4$. C'est bien un entier relatif.

**Étape 3 — Vérifier.**
On a $5+11\times(-4)=5-44=-39$. L'égalité est satisfaite, et elle montre que $-39\equiv 5\pmod{11}$.

> **Conclusion.** La valeur cherchée est $\boxed{-4}$.`,
    r`**Étape 1 — Écrire les divisions euclidiennes.**
Si $a$ et $b$ ont le même reste $r$ dans la division euclidienne par $n$, il existe $q,q'\in\mathbb Z$ tels que $a=nq+r$ et $b=nq'+r$, avec $0\le r<n$.

**Étape 2 — Calculer la différence.**
On obtient $a-b=(nq+r)-(nq'+r)=n(q-q')$. La différence $a-b$ est donc un multiple de $n$ : c'est la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse en général : $a-b$ peut être un multiple quelconque de $n$, pas seulement $n$. La proposition B est fausse : $17$ et $2$ ont le même reste modulo $5$ sans être égaux. La proposition D est fausse : $a+b=n(q+q')+2r$, qui n'est pas toujours divisible par $n$.

> **Conclusion.** La bonne réponse est la proposition C : « $a-b$ est un multiple de $n$ ».`,
    r`**Étape 1 — Utiliser la somme des chiffres.**
Un entier est congru modulo $9$ à la somme de ses chiffres. Pour $2026$, cette somme vaut $2+0+2+6=10$.

**Étape 2 — Réduire modulo $9$.**
Comme $10=9+1$, on a $10\equiv 1\pmod 9$. Ainsi $2026\equiv 10\equiv 1\pmod 9$. On peut aussi écrire $2026=9\times 225+1$.

**Étape 3 — Conclure.**
La congruence $2026\equiv 1\pmod 9$ est donc vraie. Les deux entiers ont le même reste $1$ dans la division euclidienne par $9$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La première lecture de la congruence est $a\equiv b\pmod n\iff n\mid(a-b)$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B est la deuxième lecture : $a\equiv b\pmod n$ si et seulement s'il existe $k\in\mathbb Z$ tel que $a-b=kn$, soit $a=b+kn$. La proposition C est la troisième lecture : $a$ et $b$ ont le même reste dans la division euclidienne par $n$. Ces deux propositions sont vraies.

**Étape 3 — Réfuter la proposition D.**
La condition $n\mid(a+b)$ n'est pas équivalente à $a\equiv b\pmod n$. Par exemple, avec $a=5$, $b=1$ et $n=4$, on a $5\equiv 1\pmod 4$ mais $4$ ne divise pas $6$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n\mid(a-b)$ », la proposition B : « Il existe $k\in\mathbb Z$ tel que $a=b+kn$ » et la proposition C : « $a$ et $b$ ont le même reste dans la division euclidienne par $n$ ».`,
    r`**Étape 1 — Écrire $a$ et $b$.**
Comme $a$ et $b$ ont le même reste $6$ dans la division euclidienne par $13$, il existe $q,q'\in\mathbb Z$ tels que $a=13q+6$ et $b=13q'+6$, avec $0\le 6<13$.

**Étape 2 — Calculer la différence.**
On obtient $a-b=(13q+6)-(13q'+6)=13(q-q')$. Ainsi $a-b$ est un multiple de $13$, autrement dit $13\mid(a-b)$.

**Étape 3 — Lire le reste.**
Comme $a-b=13(q-q')+0$ avec $0\le 0<13$, l'unicité de la division euclidienne montre que le reste de $a-b$ par $13$ est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Rappeler les équivalences.**
Pour $a,b\in\mathbb Z$ et $n\in\mathbb N^*$, on a $a\equiv b\pmod n$ si et seulement si $n\mid(a-b)$, si et seulement s'il existe $k\in\mathbb Z$ tel que $a=b+kn$, si et seulement si $a$ et $b$ ont le même reste dans la division euclidienne par $n$.

**Étape 2 — Identifier l'affirmation fausse.**
La proposition B remplace la différence $a-b$ par la somme $a+b$. Elle est fausse en général : $5\equiv 1\pmod 4$ car $4\mid(5-1)$, mais $4$ ne divise pas $5+1=6$. La proposition B est donc l'affirmation fausse.

**Étape 3 — Vérifier les autres propositions.**
Les propositions A, C et D reprennent exactement les trois lectures équivalentes de la congruence. Elles sont toutes vraies, ce qui confirme que la seule affirmation fausse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a\equiv b\pmod n$ si et seulement si $n\mid(a+b)$ ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On a $17-2=15=5\times 3$, donc $5\mid(17-2)$ et $17\equiv 2\pmod 5$ : la proposition A est vraie. L'égalité $17=2+5\times 3$ montre que la proposition B est vraie. La proposition C est la définition même de $17\equiv 2\pmod 5$, donc elle est vraie.

**Étape 2 — Tester la proposition D.**
On calcule $17+2=19$. Or $19=5\times 3+4$, donc $5$ ne divise pas $19$. La proposition D est fausse.

**Étape 3 — Conclure.**
La seule assertion fausse parmi les quatre est donc $5\mid(17+2)$. On retient que la congruence se lit sur la différence $a-b$ et jamais sur la somme $a+b$.

> **Conclusion.** La bonne réponse est la proposition D : « $5\mid(17+2)$ ».`,
    r`**Étape 1 — Calculer la différence.**
On a $123-(-3)=123+3=126$.

**Étape 2 — Tester la divisibilité par $7$.**
Or $126=7\times 18$, donc $7$ divise $123-(-3)$. Par définition, cela signifie que $123\equiv -3\pmod 7$.

**Étape 3 — Vérifier par les restes.**
On a $123=7\times 17+4$ et $-3=7\times(-1)+4$ : les deux entiers ont le même reste $4$ dans la division euclidienne par $7$. La congruence annoncée est donc vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
On a $50-14=36$ et $36=12\times 3$, donc $12\mid 36$. Ainsi $50\equiv 14\pmod{12}$ : la proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B affirme $12\mid 36$, ce qui est vrai. Pour la proposition C, on écrit $50=12\times 4+2$ et $14=12\times 1+2$ : les deux restes valent $2$, donc $50$ et $14$ ont bien le même reste par $12$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On calcule $14+12\times 4=14+48=62$, et $62$ n'est pas égal à $50$. La proposition D est fausse. La bonne écriture est $50=14+12\times 3$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $50\equiv 14\pmod{12}$ », la proposition B : « $12\mid 36$ » et la proposition C : « $50$ et $14$ ont le même reste dans la division euclidienne par $12$ ».`,
    r`**Étape 1 — Traduire la congruence.**
Comme $a\equiv b\pmod{15}$, la différence $a-b$ est un multiple de $15$. Il existe donc $k\in\mathbb Z$ tel que $a-b=15k$.

**Étape 2 — Encadrer les multiples de $15$.**
Les multiples de $15$ strictement compris entre $-20$ et $0$ sont $-15$ et lui seul, car $15\times(-2)=-30<-20$ et $15\times 0=0$. Ainsi $-20<15k<0$ impose $k=-1$.

**Étape 3 — Conclure.**
On obtient donc $a-b=15\times(-1)=-15$. Cette valeur est bien un multiple de $15$ et vérifie l'encadrement demandé.

> **Conclusion.** La valeur cherchée est $\boxed{-15}$.`,
  ],
  "exp-arithmetique-congruences-p3-s1": [
    r`**Étape 1 — Écrire la division euclidienne de $-1$ par $6$.**
On cherche le multiple de $6$ immédiatement inférieur à $-1$ : c'est $-6=6\times(-1)$. On a donc $-1=6\times(-1)+5$.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste obtenu est $5$, et l'on vérifie bien $0\le 5<6$. Par unicité de la division euclidienne, $-1\equiv 5\pmod 6$ et le reste normalisé est $5$. La proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B, $1$, donnerait $-1-1=-2$, qui n'est pas divisible par $6$. La proposition C et la proposition D proposent le reste $-1$, négatif, donc interdit par la normalisation $0\le r<6$.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $17$ par $6$.**
On a $17=6\times 2+5$, car $6\times 2=12$ et $17-12=5$.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste $5$ vérifie $0\le 5<6$. C'est donc l'unique entier $r\in\{0,1,\dots,5\}$ tel que $17\equiv r\pmod 6$.

**Étape 3 — Conclure.**
La réduction modulo $6$ de $17$ est donc $5$. On peut le vérifier par la différence : $17-5=12=6\times 2$ est bien divisible par $6$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $-7$ et $2$, on a $-7-2=-9$.

**Étape 2 — Tester la divisibilité par $3$.**
Or $-9=3\times(-3)$, donc $3$ divise $-7-2$. Par définition, $-7\equiv 2\pmod 3$. On peut aussi écrire $-7=3\times(-3)+2$, avec un reste $2$ compris entre $0$ et $3$ exclus.

**Étape 3 — Conclure.**
La congruence annoncée est vraie. Le reste normalisé de $-7$ modulo $3$ est bien $2$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $17=6\times 2+5$, donc $17\equiv 5\pmod 6$ : la proposition A est vraie. De même, $-1=6\times(-1)+5$, donc $-1\equiv 5\pmod 6$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $-7=3\times(-3)+2$, avec $0\le 2<3$, donc $-7\equiv 2\pmod 3$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On a $10=5\times 2+0$, donc $10\equiv 0\pmod 5$ et non $10\equiv 1\pmod 5$, puisque $10-1=9$ n'est pas divisible par $5$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $17\equiv 5\pmod 6$ », la proposition B : « $-1\equiv 5\pmod 6$ » et la proposition C : « $-7\equiv 2\pmod 3$ ».`,
    r`**Étape 1 — Diviser $2026$ par $9$.**
On calcule $9\times 225=2025$, donc $2026=9\times 225+1$. Le reste est $1$ et vérifie $0\le 1<9$.

**Étape 2 — Lire la réduction.**
Par la conséquence de la division euclidienne, $2026\equiv 1\pmod 9$, et $1$ est l'unique entier de $\{0,1,\dots,8\}$ qui convient. On peut aussi utiliser la somme des chiffres : $2+0+2+6=10\equiv 1\pmod 9$.

**Étape 3 — Conclure.**
La réduction de $2026$ modulo $9$ est donc $1$. On vérifie que $2026-1=2025=9\times 225$ est divisible par $9$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Diviser $-20$ par $7$.**
Le multiple de $7$ immédiatement inférieur à $-20$ est $-21=7\times(-3)$. On a donc $-20=7\times(-3)+1$.

**Étape 2 — Vérifier et conclure.**
Le reste $1$ vérifie $0\le 1<7$. Par unicité de la division euclidienne, le reste normalisé de $-20$ modulo $7$ est $1$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $-6$, est négative donc interdite. La proposition B, $6$, donnerait $-20-6=-26$, qui n'est pas divisible par $7$. La proposition D, $0$, est fausse car $-20$ n'est pas un multiple de $7$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Diviser $-37$ par $8$.**
Le multiple de $8$ immédiatement inférieur à $-37$ est $-40=8\times(-5)$. On a donc $-37=8\times(-5)+3$.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste $3$ vérifie bien $0\le 3<8$. C'est donc l'unique entier $r\in\{0,1,\dots,7\}$ tel que $-37\equiv r\pmod 8$.

**Étape 3 — Conclure.**
La réduction de $-37$ modulo $8$ est donc $3$. On vérifie que $-37-3=-40=8\times(-5)$ est divisible par $8$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Écrire la division euclidienne de $10$ par $5$.**
On a $10=5\times 2+0$. Le reste est nul et vérifie $0\le 0<5$.

**Étape 2 — Lire la congruence.**
Par la réduction modulo $n$, tout entier est congru à son reste dans la division par $n$. Ici $10\equiv 0\pmod 5$, et $0$ est bien l'unique entier de $\{0,1,2,3,4\}$ qui convient.

**Étape 3 — Conclure.**
La congruence $10\equiv 0\pmod 5$ est vraie. On vérifie que $10-0=10=5\times 2$ est divisible par $5$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On a $10=5\times 2+0$, donc $10\equiv 0\pmod 5$ : la proposition A est vraie. On a $10=3\times 3+1$, donc $10\equiv 1\pmod 3$ : la proposition B est vraie. Enfin $10=4\times 2+2$, donc $10\equiv 2\pmod 4$ : la proposition C est vraie.

**Étape 2 — Tester la proposition D.**
On a $10=5\times 2+0$, donc le reste de $10$ par $5$ est $0$ et non $2$. De plus, $10-2=8$ n'est pas divisible par $5$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les trois premières congruences sont vraies, la quatrième est fausse. Cela illustre le fait que la réduction modulo $n$ dépend du module $n$ choisi.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $10\equiv 0\pmod 5$ », la proposition B : « $10\equiv 1\pmod 3$ » et la proposition C : « $10\equiv 2\pmod 4$ ».`,
    r`**Étape 1 — Diviser $100$ par $13$.**
On calcule $13\times 7=91$ et $13\times 8=104>100$. Donc $100=13\times 7+9$.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste $9$ vérifie $0\le 9<13$. C'est donc l'unique entier $r\in\{0,1,\dots,12\}$ tel que $100\equiv r\pmod{13}$.

**Étape 3 — Conclure.**
La réduction de $100$ modulo $13$ est $9$. On vérifie que $100-9=91=13\times 7$ est divisible par $13$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Diviser $-100$ par $13$.**
Le multiple de $13$ immédiatement inférieur à $-100$ est $-104=13\times(-8)$. On a donc $-100=13\times(-8)+4$.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste $4$ vérifie bien $0\le 4<13$. C'est donc l'unique entier $r\in\{0,1,\dots,12\}$ tel que $-100\equiv r\pmod{13}$.

**Étape 3 — Conclure.**
La réduction de $-100$ modulo $13$ est donc $4$. On vérifie que $-100-4=-104=13\times(-8)$ est divisible par $13$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la réduction modulo $n$.**
Pour tout entier $a$, si $r$ est le reste de la division euclidienne de $a$ par $n$, alors $a\equiv r\pmod n$ et $r$ est l'unique entier de $\{0,1,\dots,n-1\}$ vérifiant cette congruence.

**Étape 2 — Choisir la proposition.**
Le reste normalisé vérifie donc $r\in\{0,1,\dots,n-1\}$ et $a\equiv r\pmod n$, ce qui correspond à la proposition B.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $r=n-a$, ne donne pas le bon reste en général. La proposition C autorise des restes négatifs, interdits. La proposition D exclut le reste $0$, qui est pourtant possible lorsque $n\mid a$, et autorise $r=n$, interdit par l'inégalité stricte $r<n$.

> **Conclusion.** La bonne réponse est la proposition B : « $r\in\{0,1,\dots,n-1\}$ et $a\equiv r\pmod n$ ».`,
    r`**Étape 1 — Calculer la différence.**
On a $-100-4=-104$.

**Étape 2 — Tester la divisibilité par $13$.**
Or $-104=13\times(-8)$, donc $13$ divise $-100-4$. Par définition, $-100\equiv 4\pmod{13}$.

**Étape 3 — Vérifier le reste normalisé.**
On a $-100=13\times(-8)+4$, avec $0\le 4<13$. Le reste normalisé de $-100$ modulo $13$ est donc bien $4$. La congruence annoncée est vraie.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Le reste normalisé de $a$ modulo $11$ est $7$, donc $a\equiv 7\pmod{11}$ par définition. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Puisque $7$ est le reste de la division euclidienne de $a$ par $11$, il existe $q\in\mathbb Z$ tel que $a=11q+7$. La proposition B est vraie. On en déduit $a-7=11q$, donc $a-7$ est un multiple de $11$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
Comme $7$ et $-7$ ne sont pas congrus modulo $11$ (leur différence vaut $14$, qui n'est pas divisible par $11$), on a $a\equiv 7\pmod{11}$ et non $a\equiv -7\pmod{11}$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\equiv 7\pmod{11}$ », la proposition B : « Il existe $q\in\mathbb Z$ tel que $a=11q+7$ » et la proposition C : « $a-7$ est un multiple de $11$ ».`,
    r`**Étape 1 — Diviser $2026$ par $7$.**
On calcule $7\times 289=2023$ et $7\times 290=2030>2026$. Donc $2026=7\times 289+3$.

**Étape 2 — Vérifier la condition sur le reste.**
Le reste $3$ vérifie $0\le 3<7$. C'est donc l'unique entier $r\in\{0,1,\dots,6\}$ tel que $2026\equiv r\pmod 7$.

**Étape 3 — Conclure.**
La réduction de $2026$ modulo $7$ est $3$. On vérifie que $2026-3=2023=7\times 289$ est divisible par $7$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Diviser $2026$ par $7$.**
On a $2026=7\times 289+3$, avec $0\le 3<7$. Pour $-2026$, le multiple de $7$ immédiatement inférieur est $-2027=7\times(-290)$, donc $-2026=7\times(-290)+4$.

**Étape 2 — Vérifier et conclure.**
Le reste $4$ vérifie $0\le 4<7$. Par unicité, le reste normalisé de $-2026$ modulo $7$ est $4$, ce qui correspond à la proposition D.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $3$, revient à ignorer le signe de $-2026$ : elle est fausse. La proposition B, $-3$, et la proposition C, $-4$, proposent des restes négatifs, interdits par la condition $0\le r<7$. Seul le reste $4$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Diviser $1000$ par $13$.**
On a $1000=13\times 76+12$, avec $0\le 12<13$. Pour $-1000$, le multiple de $13$ immédiatement inférieur est $-1001=13\times(-77)$, donc $-1000=13\times(-77)+1$.

**Étape 2 — Vérifier et conclure.**
Le reste $1$ vérifie $0\le 1<13$. Par unicité, le reste normalisé de $-1000$ modulo $13$ est $1$, ce qui correspond à la proposition C.

**Étape 3 — Écarter les autres propositions.**
La proposition A, $12$, est le reste de $1000$ et non de $-1000$ ; de plus, un reste n'a jamais à garder le signe du dividende. La proposition B, $-12$, est négative donc interdite. La proposition D, $0$, est fausse car $-1000$ n'est pas divisible par $13$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer le reste de $-2026$ par $7$.**
On a vu que $2026=7\times 289+3$, donc $-2026=7\times(-290)+4$. Le reste normalisé de $-2026$ modulo $7$ est donc $4$.

**Étape 2 — Comparer avec $3$.**
On a $-2026\equiv 4\pmod 7$ et $4$ n'est pas congru à $3$ modulo $7$, car $4-3=1$ n'est pas divisible par $7$. Ainsi $-2026$ n'est pas congru à $3$ modulo $7$.

**Étape 3 — Conclure.**
La congruence annoncée est fausse. On peut aussi vérifier directement que $-2026-3=-2029$ n'est pas divisible par $7$, puisque $-2029=7\times(-290)+1$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Réduire $-1$ modulo $7$.**
On a $-1=7\times(-1)+6$, avec $0\le 6<7$. Ainsi $-1\equiv 6\pmod 7$, et le reste normalisé de $-1$ modulo $7$ est $6$.

**Étape 2 — Vérifier les propositions A et B.**
Comme $a\equiv -1\pmod 7$ et $-1\equiv 6\pmod 7$, la transitivité donne $a\equiv 6\pmod 7$. Le reste normalisé de $a$ modulo $7$ est donc $6$. Les propositions A et B sont vraies.

**Étape 3 — Vérifier C et réfuter D.**
Puisque le reste de $a$ par $7$ est $6$, il existe $q\in\mathbb Z$ tel que $a=7q+6$ : la proposition C est vraie. En revanche, un reste normalisé appartient à $\{0,1,\dots,6\}$ : il ne peut pas valoir $-1$, donc la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le reste normalisé de $a$ modulo $7$ est $6$ », la proposition B : « $a\equiv 6\pmod 7$ » et la proposition C : « Il existe $q\in\mathbb Z$ tel que $a=7q+6$ ».`,
    r`**Étape 1 — Diviser $12345$ par $17$.**
On a $17\times 726=12342$ et $17\times 727=12359>12345$, donc $12345=17\times 726+3$, avec $0\le 3<17$.

**Étape 2 — Passer à $-12345$.**
On écrit $-12345=-17\times 726-3=17\times(-727)+14$, car $-3=17\times(-1)+14$. Le reste $14$ vérifie $0\le 14<17$.

**Étape 3 — Conclure.**
Par unicité de la division euclidienne, le reste de $-12345$ par $17$ est $14$. On vérifie que $17\times(-727)+14=-12359+14=-12345$.

> **Conclusion.** La valeur cherchée est $\boxed{14}$.`,
  ],
  "exp-arithmetique-congruences-p3-s2": [
    r`**Étape 1 — Vérifier la réflexivité et la symétrie.**
Pour tout $a\in\mathbb Z$, on a $a-a=0$, qui est divisible par $n$. Donc $a\equiv a\pmod n$ : la relation est réflexive. Si $a\equiv b\pmod n$, alors $n\mid(a-b)$. Comme $b-a=-(a-b)$, $n$ divise aussi $b-a$, donc $b\equiv a\pmod n$ : la relation est symétrique.

**Étape 2 — Vérifier la transitivité.**
Si $a\equiv b\pmod n$ et $b\equiv c\pmod n$, alors $n\mid(a-b)$ et $n\mid(b-c)$. Par somme, $n$ divise $(a-b)+(b-c)=a-c$, donc $a\equiv c\pmod n$. La relation est transitive.

**Étape 3 — Écarter les autres propositions.**
La congruence est donc réflexive, symétrique et transitive : c'est une relation d'équivalence, ce qui correspond à la proposition C. Les propositions A et B sont fausses car les trois propriétés sont bien vérifiées. La proposition D est fausse car la congruence n'est pas antisymétrique : $8\equiv 2\pmod 6$ sans avoir $8=2$.

> **Conclusion.** La bonne réponse est la proposition C : « réflexive, symétrique et transitive ».`,
    r`**Étape 1 — Rappeler la définition d'une relation d'équivalence.**
Une relation sur un ensemble est une relation d'équivalence si elle est à la fois réflexive, symétrique et transitive. Il faut donc vérifier chacune de ces trois propriétés.

**Étape 2 — Compter les propriétés.**
Il y a exactement trois propriétés à vérifier : la réflexivité, la symétrie et la transitivité. Pour la congruence modulo $n$, ces trois propriétés sont démontrées par la proposition du cours : $n\mid 0$ donne la réflexivité, $n\mid(a-b)$ équivaut à $n\mid(b-a)$ et $n$ divise la somme de deux multiples de $n$.

**Étape 3 — Conclure.**
Le nombre de propriétés à vérifier est donc $3$. On ne confondra pas avec l'antisymétrie, qui intervient dans la définition d'une relation d'ordre et qui n'est pas vérifiée ici.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $a-a$.**
Pour tout entier $a$, on a $a-a=0$, et ce résultat ne dépend pas de $a$.

**Étape 2 — Tester la divisibilité par $5$.**
Or $0=5\times 0$, donc $5$ divise $a-a$ pour tout $a\in\mathbb Z$. Par définition de la congruence, cela signifie que $a\equiv a\pmod 5$ pour tout entier $a$.

**Étape 3 — Conclure.**
La relation de congruence modulo $5$ vérifie donc la propriété réflexive. On peut aussi le lire avec les restes : $a$ et $a$ ont évidemment le même reste dans la division par $5$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la réflexivité.**
Pour tout $a\in\mathbb Z$, $a-a=0$ est divisible par $n$, donc $a\equiv a\pmod n$. La proposition A est vraie.

**Étape 2 — Vérifier la symétrie et la transitivité.**
Si $a\equiv b\pmod n$, alors $n\mid(a-b)$, donc $n\mid(b-a)$ et $b\equiv a\pmod n$ : la proposition B est vraie. Si $a\equiv b\pmod n$ et $b\equiv c\pmod n$, alors $n$ divise $(a-b)+(b-c)=a-c$, donc $a\equiv c\pmod n$ : la proposition C est vraie.

**Étape 3 — Réfuter l'antisymétrie.**
La proposition D est fausse : $8\equiv 2\pmod 6$ et $2\equiv 8\pmod 6$, pourtant $8$ et $2$ ne sont pas égaux. La congruence modulo $n$ n'est donc pas antisymétrique.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle est réflexive », la proposition B : « Elle est symétrique » et la proposition C : « Elle est transitive ».`,
    r`**Étape 1 — Isoler $k$.**
On cherche $k\in\mathbb Z$ tel que $17=5+6k$. En retranchant $5$ aux deux membres, on obtient $12=6k$.

**Étape 2 — Calculer $k$.**
En divisant par $6$, on trouve $k=\frac{12}{6}=2$, qui est bien un entier relatif.

**Étape 3 — Vérifier.**
On a $5+6\times 2=5+12=17$. L'égalité est satisfaite, ce qui montre aussi que $17\equiv 5\pmod 6$ puisque $17-5=12=6\times 2$. L'entier $k=2$ est bien un entier relatif, et c'est le seul qui convienne.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Traduire la congruence.**
Si $a\equiv b\pmod n$, alors $n\mid(a-b)$. Il existe donc $k\in\mathbb Z$ tel que $a-b=kn$.

**Étape 2 — Changer de signe.**
On a alors $b-a=-kn=(-k)n$, avec $-k\in\mathbb Z$, donc $n\mid(b-a)$. Par définition, cela signifie que $b\equiv a\pmod n$. La proposition A est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition B est fausse : $a\equiv -b\pmod n$ signifierait $n\mid(a+b)$, ce qui n'a aucune raison d'être vrai. Contre-exemple : $a=5$, $b=1$, $n=4$, on a $5\equiv 1\pmod 4$ mais $5+1=6$ n'est pas divisible par $4$. La proposition C est la même erreur. La proposition D est fausse : ajouter $1$ à $b$ modifie la différence en $a-b-1$, qui n'est plus un multiple de $n$.

> **Conclusion.** La bonne réponse est la proposition A : « $b\equiv a\pmod n$ ».`,
    r`**Étape 1 — Utiliser la transitivité.**
On a $a\equiv b\pmod 7$ et $b\equiv c\pmod 7$. Par transitivité de la congruence, on obtient $a\equiv c\pmod 7$.

**Étape 2 — Traduire en divisibilité.**
La congruence $a\equiv c\pmod 7$ signifie que $7\mid(a-c)$. Il existe donc $k\in\mathbb Z$ tel que $a-c=7k$.

**Étape 3 — Lire le reste.**
On a $a-c=7k+0$ avec $0\le 0<7$. Par unicité de la division euclidienne, le reste de $a-c$ par $7$ est $0$. On peut aussi vérifier directement : $7$ divise $a-b$ et $b-c$, donc $7$ divise leur somme $a-c$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Utiliser la définition.**
On sait que $a\equiv b\pmod 9$, donc $9\mid(a-b)$. Il existe $k\in\mathbb Z$ tel que $a-b=9k$.

**Étape 2 — Changer le signe de la différence.**
Comme $b-a=-(a-b)=-9k=9(-k)$, le nombre $9$ divise aussi $b-a$. Par définition de la congruence, $b\equiv a\pmod 9$.

**Étape 3 — Conclure.**
La congruence modulo $9$ est symétrique : la réponse est affirmative. On peut aussi dire que $a$ et $b$ ont le même reste dans la division par $9$, ce qui est une propriété symétrique.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Si $a\equiv b\pmod n$, la symétrie donne $b\equiv a\pmod n$ : la proposition A est vraie. La définition donne $n\mid(a-b)$ : la proposition B est vraie. Comme $b-a=-(a-b)$, on a aussi $n\mid(b-a)$ : la proposition C est vraie.

**Étape 2 — Réfuter la proposition D.**
La congruence n'implique pas l'égalité dans $\mathbb Z$. Par exemple, avec $a=11$, $b=3$ et $n=4$, on a $11\equiv 3\pmod 4$ puisque $11-3=8$ est divisible par $4$, mais $11\ne 3$. La proposition D est fausse.

**Étape 3 — Conclure.**
Les trois premières affirmations sont vraies, la quatrième est fausse. La congruence modulo $n$ est une relation d'équivalence, plus souple que l'égalité.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $b\equiv a\pmod n$ », la proposition B : « $n\mid(a-b)$ » et la proposition C : « $n\mid(b-a)$ ».`,
    r`**Étape 1 — Identifier les restes.**
Le reste de $a$ par $12$ vaut $5$, donc $a\equiv 5\pmod{12}$. On sait aussi que $b\equiv a\pmod{12}$.

**Étape 2 — Utiliser la transitivité.**
De $b\equiv a\pmod{12}$ et $a\equiv 5\pmod{12}$, la transitivité donne $b\equiv 5\pmod{12}$.

**Étape 3 — Lire le reste.**
L'entier $5$ appartient à $\{0,1,\dots,11\}$ et c'est l'unique entier de cet ensemble congru à $b$ modulo $12$. Le reste de la division euclidienne de $b$ par $12$ est donc $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Enchaîner les congruences.**
On a $a\equiv b\pmod{13}$ et $b\equiv c\pmod{13}$, donc par transitivité $a\equiv c\pmod{13}$. On sait aussi que $c\equiv 4\pmod{13}$.

**Étape 2 — Appliquer à nouveau la transitivité.**
De $a\equiv c\pmod{13}$ et $c\equiv 4\pmod{13}$, on déduit $a\equiv 4\pmod{13}$.

**Étape 3 — Lire le reste normalisé.**
L'entier $4$ appartient à $\{0,1,\dots,12\}$ et c'est l'unique entier de cet ensemble congru à $a$ modulo $13$. Le reste normalisé de $a$ modulo $13$ est donc $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Identifier la situation.**
On sait que $a$ est congru à $b$ modulo $7$ et que $b$ est congru à $c$ modulo $7$. On souhaite relier directement $a$ et $c$.

**Étape 2 — Reconnaître la propriété.**
La propriété qui permet de passer de $a\equiv b$ et $b\equiv c$ à $a\equiv c$ est la transitivité. En effet, $7$ divise $a-b$ et $b-c$, donc $7$ divise leur somme $(a-b)+(b-c)=a-c$.

**Étape 3 — Écarter les autres propriétés.**
La réflexivité concerne le lien d'un entier avec lui-même, la symétrie l'échange de deux termes, et l'antisymétrie n'est pas vérifiée par la congruence. La proposition B est donc correcte. La proposition D est fausse : on a $8\equiv 1\pmod 7$ et $8\ne 1$.

> **Conclusion.** La bonne réponse est la proposition B : « La transitivité ».`,
    r`**Étape 1 — Traduire les hypothèses.**
On a $a\equiv b\pmod 6$ et $b\equiv c\pmod 6$. Donc $6\mid(a-b)$ et $6\mid(b-c)$.

**Étape 2 — Additionner.**
Par somme, $6$ divise $(a-b)+(b-c)=a-c$, puisque la somme de deux multiples de $6$ est encore un multiple de $6$. Par définition, cela signifie que $a\equiv c\pmod 6$.

**Étape 3 — Conclure.**
La transitivité de la congruence modulo $6$ permet donc de conclure que $a\equiv c\pmod 6$. La réponse est affirmative.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la réflexivité.**
Pour tout $a\in\mathbb Z$, $a-a=0=n\times 0$, donc $a\equiv a\pmod n$ : la proposition A est vraie.

**Étape 2 — Vérifier la symétrie et la transitivité.**
Si $a\equiv b\pmod n$, alors $n\mid(a-b)$ et donc $n\mid(b-a)$, d'où $b\equiv a\pmod n$ : la proposition B est vraie. Si de plus $b\equiv c\pmod n$, alors $n$ divise $(a-b)+(b-c)=a-c$, donc $a\equiv c\pmod n$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La congruence n'entraîne pas l'égalité : par exemple, $10\equiv 2\pmod 4$ puisque $10-2=8$ est divisible par $4$, mais $10\ne 2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\equiv a\pmod n$ », la proposition B : « Si $a\equiv b\pmod n$, alors $b\equiv a\pmod n$ » et la proposition C : « Si $a\equiv b\pmod n$ et $b\equiv c\pmod n$, alors $a\equiv c\pmod n$ ».`,
    r`**Étape 1 — Identifier les restes.**
Le reste de $a$ par $8$ vaut $3$, donc $a\equiv 3\pmod 8$. On sait aussi que $b\equiv a\pmod 8$.

**Étape 2 — Utiliser la transitivité.**
De $b\equiv a\pmod 8$ et $a\equiv 3\pmod 8$, la transitivité donne $b\equiv 3\pmod 8$.

**Étape 3 — Lire le reste.**
Comme $3$ est l'unique entier de $\{0,1,\dots,7\}$ congru à $b$ modulo $8$, le reste de la division euclidienne de $b$ par $8$ est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Tester le couple $(14\,;\,2)$.**
On a $14-2=12=6\times 2$, donc $6$ divise $14-2$ : $14\equiv 2\pmod 6$. Ce couple est formé de deux entiers congrus modulo $6$.

**Étape 2 — Tester les autres couples.**
Pour $(10\,;\,2)$, on a $10-2=8$, et $8$ n'est pas divisible par $6$ (il reste $2$ dans la division par $6$). Donc $10\not\equiv 2\pmod 6$. Pour $(-1\,;\,5)$, on a $-1-5=-6=6\times(-1)$, donc $-1\equiv 5\pmod 6$. Pour $(7\,;\,1)$, on a $7-1=6=6\times 1$, donc $7\equiv 1\pmod 6$.

**Étape 3 — Conclure.**
Seul le couple $(10\,;\,2)$ n'est pas formé de deux entiers congrus modulo $6$ : c'est la proposition B. Les trois autres couples donnent bien des différences multiples de $6$.

> **Conclusion.** La bonne réponse est la proposition B : « $(10\,;\,2)$ ».`,
    r`**Étape 1 — Reconnaître la congruence modulo $n$.**
La relation $a\equiv b\pmod n$ est réflexive, symétrique et transitive : c'est une relation d'équivalence. De même, $3\mid(a-b)$ est exactement la définition de $a\equiv b\pmod 3$, et « avoir le même reste modulo $4$ » est la troisième lecture de la congruence modulo $4$. Les propositions A, B et C sont donc des relations d'équivalence.

**Étape 2 — Étudier la relation $a\le b$.**
La relation $\le$ est réflexive ($a\le a$) et transitive, mais elle n'est pas symétrique : $2\le 3$ est vrai alors que $3\le 2$ est faux. Ce n'est donc pas une relation d'équivalence.

**Étape 3 — Conclure.**
La relation qui n'est pas une relation d'équivalence est $a\le b$, c'est-à-dire la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $a\le b$ ».`,
    r`**Étape 1 — Rappeler la définition de l'antisymétrie.**
Une relation est antisymétrique si $a\equiv b\pmod 7$ et $b\equiv a\pmod 7$ entraînent $a=b$. Il suffit donc de trouver deux entiers distincts congrus modulo $7$ pour montrer que ce n'est pas le cas.

**Étape 2 — Chercher un contre-exemple.**
Prenons $a=8$ et $b=1$. On a $8-1=7$, divisible par $7$, donc $8\equiv 1\pmod 7$. La relation est symétrique, donc $1\equiv 8\pmod 7$ également. Pourtant $8\ne 1$.

**Étape 3 — Conclure.**
La congruence modulo $7$ n'est pas antisymétrique : deux entiers congrus modulo $7$ ne sont pas nécessairement égaux. La réponse est négative. On dit qu'une congruence modulo $7$ n'est pas une relation d'ordre.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser la transitivité.**
On a $a\equiv b\pmod{12}$ et $b\equiv c\pmod{12}$. Par transitivité, $a\equiv c\pmod{12}$ : la proposition A est vraie.

**Étape 2 — Traduire en divisibilité.**
La congruence $a\equiv c\pmod{12}$ signifie que $12\mid(a-c)$ : la proposition B est vraie. Comme la congruence est symétrique, $a\equiv c\pmod{12}$ entraîne $c\equiv a\pmod{12}$ : la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
On sait seulement que $a-c$ est un multiple de $12$, pas qu'il vaut exactement $12$. Par exemple, avec $a=b=c=0$, la congruence est vérifiée mais $a-c=0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\equiv c\pmod{12}$ », la proposition B : « $12\mid(a-c)$ » et la proposition C : « $c\equiv a\pmod{12}$ ».`,
    r`**Étape 1 — Enchaîner les trois premières congruences.**
On a $a\equiv b\pmod 5$ et $b\equiv c\pmod 5$, donc par transitivité $a\equiv c\pmod 5$. Puis $c\equiv d\pmod 5$ et $d\equiv 3\pmod 5$ donnent, toujours par transitivité, $c\equiv 3\pmod 5$.

**Étape 2 — Conclure pour $a$.**
De $a\equiv c\pmod 5$ et $c\equiv 3\pmod 5$, on déduit $a\equiv 3\pmod 5$.

**Étape 3 — Lire le reste normalisé.**
Comme $3\in\{0,1,2,3,4\}$ et que deux entiers congrus modulo $5$ ont le même reste, le reste normalisé de $a$ modulo $5$ est $3$. On peut vérifier avec un exemple : $a=3$ convient, et tous les entiers de sa classe ont le reste $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "exp-arithmetique-congruences-p3-s3": [
    r`**Étape 1 — Appliquer la définition.**
La classe de $0$ modulo $4$ est l'ensemble $0+4\mathbb Z=\{0+4k\mid k\in\mathbb Z\}=\{4k\mid k\in\mathbb Z\}$. C'est exactement l'ensemble des multiples de $4$, noté $4\mathbb Z$. La proposition A est donc correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition B, $4\mathbb Z+1$, est la classe de $1$ : elle contient $1$ et non $0$. La proposition C, $\{0\}$, oublie tous les autres multiples de $4$ comme $4$, $8$ ou $-4$. La proposition D ne garde que les multiples positifs et oublie $-4$, $-8$, etc. ; elle ne donne pas l'ensemble complet.

**Étape 3 — Vérifier.**
On a bien $0=4\times 0$, donc $0\in 4\mathbb Z$, et tout $4k$ vérifie $4k\equiv 0\pmod 4$.

> **Conclusion.** La bonne réponse est la proposition A : « $4\mathbb Z$ ».`,
    r`**Étape 1 — Lister les représentants.**
Modulo $5$, les restes possibles dans la division euclidienne sont $0,1,2,3,4$. Les classes sont donc $0+5\mathbb Z$, $1+5\mathbb Z$, $2+5\mathbb Z$, $3+5\mathbb Z$ et $4+5\mathbb Z$.

**Étape 2 — Vérifier qu'il n'y en a pas d'autres.**
Tout entier $a$ s'écrit $a=5q+r$ avec $0\le r<5$, donc $a\equiv r\pmod 5$ et $a$ appartient à la classe $r+5\mathbb Z$. Il n'y a donc aucune autre classe, et ces cinq classes sont distinctes car deux restes différents ne sont pas congrus modulo $5$.

**Étape 3 — Conclure.**
Le nombre de classes de congruence modulo $5$ est donc $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Traduire l'appartenance.**
Dire que $12\in 2+5\mathbb Z$ signifie qu'il existe $k\in\mathbb Z$ tel que $12=2+5k$.

**Étape 2 — Résoudre.**
L'équation $12=2+5k$ donne $5k=10$, donc $k=2$, qui est bien un entier relatif. On peut aussi calculer la différence : $12-2=10=5\times 2$ est divisible par $5$.

**Étape 3 — Conclure.**
Ainsi $12=2+5\times 2$ appartient à la classe $2+5\mathbb Z$. De façon équivalente, $12\equiv 2\pmod 5$ et le reste de $12$ par $5$ est $2$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Par définition, la classe de $1$ modulo $3$ est $1+3\mathbb Z$ : la proposition A est vraie. Comme $4=1+3\times 1$, on a $4\equiv 1\pmod 3$, donc $4+3\mathbb Z=1+3\mathbb Z$ : la proposition C est vraie.

**Étape 2 — Vérifier la proposition B.**
Les nombres $-5,-2,1,4,7$ s'écrivent respectivement $1+3\times(-2)$, $1+3\times(-1)$, $1+3\times 0$, $1+3\times 1$ et $1+3\times 2$. Tous appartiennent à $1+3\mathbb Z$, et la liste se poursuit de $3$ en $3$ dans les deux sens : la proposition B est vraie.

**Étape 3 — Réfuter la proposition D.**
La classe $3\mathbb Z$ est celle de $0$, elle contient $0$ et $3$ mais pas $1$ (car $3$ ne divise pas $1$). Donc $3\mathbb Z\ne 1+3\mathbb Z$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1+3\mathbb Z$ », la proposition B : « $\dots\,;\,-5\,;\,-2\,;\,1\,;\,4\,;\,7\,;\,\dots$ » et la proposition C : « $4+3\mathbb Z$ ».`,
    r`**Étape 1 — Réduire $17$ modulo $5$.**
On a $17=5\times 3+2$, donc $17\equiv 2\pmod 5$. Les entiers de la classe $17+5\mathbb Z$ sont ceux de la classe $2+5\mathbb Z$.

**Étape 2 — Choisir le représentant normalisé.**
Or $2\in\{0,1,2,3,4\}$. C'est l'unique entier de cet ensemble congru à $17$ modulo $5$, par unicité du reste dans la division euclidienne.

**Étape 3 — Conclure.**
L'unique entier de $\{0,1,2,3,4\}$ appartenant à $17+5\mathbb Z$ est donc $2$. On vérifie que $17-2=15$ est divisible par $5$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Caractériser l'appartenance.**
Un entier $x$ appartient à $3+7\mathbb Z$ si et seulement si $x-3$ est divisible par $7$, c'est-à-dire $x\equiv 3\pmod 7$.

**Étape 2 — Tester chaque proposition.**
Pour A, $-3-3=-6$ n'est pas divisible par $7$ : $-3$ n'appartient pas à la classe. Pour B, $-4=3+7\times(-1)$, donc $-4\in 3+7\mathbb Z$. Pour C, $13-3=10$ n'est pas divisible par $7$. Pour D, $22-3=19$ n'est pas un multiple de $7$.

**Étape 3 — Conclure.**
Seul l'entier $-4$ appartient à la classe $3+7\mathbb Z$, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $-4$ ».`,
    r`**Étape 1 — Réduire $12$ modulo $4$.**
On a $12=4\times 3+0$, donc $12\equiv 0\pmod 4$. Les entiers de $12+4\mathbb Z$ sont donc exactement ceux de $0+4\mathbb Z$.

**Étape 2 — Identifier $r$.**
L'entier $r=0$ appartient bien à $\{0,1,2,3\}$ et vérifie $12+4\mathbb Z=0+4\mathbb Z$. Par unicité du reste de $12$ par $4$, c'est le seul entier de cet ensemble qui convient.

**Étape 3 — Vérifier.**
La classe $0+4\mathbb Z$ contient $0,4,-4,12$ ; on vérifie que $12=0+4\times 3$. La réponse est bien $r=0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Comparer $5$ et $2$ modulo $3$.**
Calculons la différence : $5-2=3$, qui est divisible par $3$. Donc $5\equiv 2\pmod 3$.

**Étape 2 — Utiliser la caractérisation des classes.**
Deux entiers congrus modulo $n$ ont la même classe modulo $n$. Ici, $5$ et $2$ étant congrus modulo $3$, on a l'égalité d'ensembles $5+3\mathbb Z=2+3\mathbb Z$.

**Étape 3 — Vérifier sur un élément.**
Par exemple, $5=2+3\times 1$ appartient à $2+3\mathbb Z$ ; inversement, tout $2+3k$ s'écrit $5+3(k-1)$ et appartient à $5+3\mathbb Z$. Les deux classes coïncident.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La classe de $a$ modulo $n$ est $a+n\mathbb Z$. Deux entiers ont la même classe si et seulement si $a+kn=b+k'n$ pour certains entiers $k,k'$, ce qui équivaut à $a-b=(k'-k)n$, c'est-à-dire $a\equiv b\pmod n$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Deux classes distinctes $r+n\mathbb Z$ et $r'+n\mathbb Z$ avec $0\le r<r'<n$ sont disjointes : un élément commun donnerait $r\equiv r'\pmod n$, donc $n\mid(r'-r)$, impossible car $0<r'-r<n$. La proposition B est vraie. Tout entier $a$ s'écrit $a=nq+r$ avec $0\le r<n$, donc appartient à $r+n\mathbb Z$ : la réunion est $\mathbb Z$, la proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La classe $0+n\mathbb Z$ contient $0=0+n\times 0$, elle n'est pas vide. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux entiers ont la même classe modulo $n$ si et seulement s'ils sont congrus modulo $n$ », la proposition B : « Les classes $0+n\mathbb Z, 1+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ sont deux à deux disjointes » et la proposition C : « La réunion des classes $0+n\mathbb Z, 1+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ est $\mathbb Z$ ».`,
    r`**Étape 1 — Réduire $-7$ modulo $5$.**
On cherche le multiple de $5$ immédiatement inférieur à $-7$ : c'est $-10=5\times(-2)$. On a donc $-7=5\times(-2)+3$, avec $0\le 3<5$.

**Étape 2 — Reconnaître la classe.**
Ainsi $-7\equiv 3\pmod 5$, donc les classes $-7+5\mathbb Z$ et $3+5\mathbb Z$ sont égales. L'entier $r=3$ appartient bien à $\{0,1,2,3,4\}$.

**Étape 3 — Conclure.**
Le représentant normalisé de la classe $-7+5\mathbb Z$ est donc $3$. On vérifie que $-7-3=-10$ est divisible par $5$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Réduire $-1$ modulo $4$.**
Le multiple de $4$ immédiatement inférieur à $-1$ est $-4=4\times(-1)$. On a donc $-1=4\times(-1)+3$, avec $0\le 3<4$. Ainsi $-1\equiv 3\pmod 4$.

**Étape 2 — Identifier la classe.**
Puisque $-1$ et $3$ sont congrus modulo $4$, ils ont la même classe : $-1+4\mathbb Z=3+4\mathbb Z$. La classe qui contient $-1$ est donc $3+4\mathbb Z$.

**Étape 3 — Écarter les autres propositions.**
La classe $0+4\mathbb Z$ contient les multiples de $4$, pas $-1$. La classe $1+4\mathbb Z$ contient $1$ et $-3$, mais $-1-1=-2$ n'est pas divisible par $4$. La classe $2+4\mathbb Z$ contient $2$ et $-2$, pas $-1$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $3+4\mathbb Z$ ».`,
    r`**Étape 1 — Diviser $2026$ par $9$.**
On calcule $9\times 225=2025$, donc $2026=9\times 225+1$, avec $0\le 1<9$. Ainsi $2026\equiv 1\pmod 9$.

**Étape 2 — En déduire l'égalité des classes.**
La congruence $2026\equiv 1\pmod 9$ signifie que $2026$ et $1$ ont la même classe modulo $9$, donc $2026+9\mathbb Z=1+9\mathbb Z$.

**Étape 3 — Lire le représentant.**
L'entier $r=1$ appartient à $\{0,1,\dots,8\}$ et c'est l'unique entier de cet ensemble congru à $2026$ modulo $9$. On vérifie que $2026-1=2025=9\times 225$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Traduire l'hypothèse d'intersection.**
Supposons qu'un entier $x$ appartienne à la fois à $1+4\mathbb Z$ et à $3+4\mathbb Z$. Alors $x\equiv 1\pmod 4$ et $x\equiv 3\pmod 4$.

**Étape 2 — Utiliser la transitivité.**
Par transitivité, on aurait $1\equiv 3\pmod 4$, c'est-à-dire $4\mid(1-3)=-2$. Or $-2$ n'est pas divisible par $4$, ce qui est absurde.

**Étape 3 — Conclure.**
Aucun entier ne peut appartenir aux deux classes : elles sont disjointes. On peut aussi dire que $1$ et $3$ sont deux restes distincts modulo $4$, et les classes de restes distincts sont disjointes.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Les classes $r+n\mathbb Z$ pour $r=0,1,\dots,n-1$ sont deux à deux disjointes : si $x\in r+n\mathbb Z\cap s+n\mathbb Z$ avec $0\le r,s<n$, alors $x\equiv r\equiv s\pmod n$, donc $n\mid(r-s)$. Comme $\lvert r-s\rvert<n$, cela impose $r=s$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et D.**
Par division euclidienne, tout entier $a$ s'écrit $a=nq+r$ avec $0\le r<n$, donc $a\in r+n\mathbb Z$ : la proposition B est vraie. Et il y a exactement les $n$ classes $0+n\mathbb Z,\dots,(n-1)+n\mathbb Z$, distinctes et exhaustives : la proposition D est vraie.

**Étape 3 — Réfuter la proposition C.**
Si deux classes distinctes avaient un élément commun, elles seraient égales d'après le cours, contrairement à l'hypothèse. La proposition C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les classes $0+n\mathbb Z, 1+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ sont deux à deux disjointes », la proposition B : « Tout entier appartient à l'une des classes $0+n\mathbb Z, \dots, (n-1)+n\mathbb Z$ » et la proposition D : « Il y a exactement $n$ classes de congruence modulo $n$ ».`,
    r`**Étape 1 — Décrire les éléments de la classe.**
La classe $-3+5\mathbb Z$ est l'ensemble des entiers de la forme $-3+5k$ avec $k\in\mathbb Z$. Pour $k=0$, on obtient $-3$ ; pour $k=1$, on obtient $2$ ; pour $k=2$, on obtient $7$ ; en sens inverse, pour $k=-1$, on obtient $-8$.

**Étape 2 — Chercher le plus petit entier strictement positif.**
La liste ordonnée est $\dots\,;\,-8\,;\,-3\,;\,2\,;\,7\,;\,12\,;\,\dots$. Les entiers négatifs ou nuls ne conviennent pas ; le premier entier strictement positif rencontré est $2$.

**Étape 3 — Vérifier.**
On a bien $2\in -3+5\mathbb Z$ car $2=-3+5\times 1$, et il n'existe aucun entier strictement positif plus petit que $2$. La réponse est donc $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le nombre de classes.**
Modulo $n$, les restes possibles de la division euclidienne sont $0,1,\dots,n-1$. Chaque reste $r$ définit une classe $r+n\mathbb Z$, et toute classe est de cette forme.

**Étape 2 — Compter les classes.**
Il y a donc exactement $n$ classes de congruence modulo $n$ : $0+n\mathbb Z$, $1+n\mathbb Z$, jusqu'à $(n-1)+n\mathbb Z$. Ces classes sont deux à deux disjointes et leur réunion est $\mathbb Z$.

**Étape 3 — Choisir la proposition.**
Le nombre de classes est $n$, ce qui correspond à la proposition B. Les propositions A et C se trompent d'une unité : exclure $0$ ferait perdre les multiples de $n$, et ajouter $n$ redonnerait la classe de $0$. La proposition D est fausse car il n'y a qu'un nombre fini de classes.

> **Conclusion.** La bonne réponse est la proposition B : « $n$ ».`,
    r`**Étape 1 — Rappeler la caractérisation.**
Par le cours, deux entiers ont la même classe de congruence modulo $n$ si et seulement s'ils sont congrus modulo $n$, c'est-à-dire si $n\mid(a-b)$. La proposition C est donc correcte.

**Étape 2 — Écarter la proposition D.**
La proposition D est l'inverse de la vérité : deux entiers sont dans la même classe modulo $n$ si et seulement s'ils ont le même reste dans la division par $n$, pas des restes différents.

**Étape 3 — Écarter les propositions A et B.**
La proposition A est fausse : $5$ et $1$ ont la même classe modulo $4$ car $5\equiv 1\pmod 4$, pourtant $5\ne 1$. La proposition B est fausse : $1$ et $3$ vérifient $1+3=4$ divisible par $4$, mais $1-3=-2$ n'est pas divisible par $4$, donc ils ne sont pas dans la même classe modulo $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $a\equiv b\pmod n$ ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour tout $a\in\mathbb Z$, on a $a=a+n\times 0$, donc $a\in a+n\mathbb Z$ : la proposition A est vraie. La proposition B n'est que la définition de la classe $a+n\mathbb Z=\{a+kn\mid k\in\mathbb Z\}$ : elle est vraie.

**Étape 2 — Vérifier la proposition C.**
Si $b\equiv a\pmod n$, alors $b=a+kn$ pour un certain $k\in\mathbb Z$. Pour tout $j\in\mathbb Z$, on a $b+jn=a+(k+j)n\in a+n\mathbb Z$, donc $b+n\mathbb Z\subset a+n\mathbb Z$. En remplaçant $b$ par $a$ et $k$ par $-k$, on obtient l'inclusion réciproque ; ainsi $b+n\mathbb Z=a+n\mathbb Z$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La classe $a+n\mathbb Z$ est infinie : les entiers $a+kn$ pour $k\in\mathbb Z$ sont tous distincts puisque $n\ne 0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\in a+n\mathbb Z$ », la proposition B : « $a+n\mathbb Z=\{a+kn\mid k\in\mathbb Z\}$ » et la proposition C : « Si $b\equiv a\pmod n$, alors $b+n\mathbb Z=a+n\mathbb Z$ ».`,
    r`**Étape 1 — Paramétrer les entiers congrus à $2$ modulo $7$.**
Les entiers $k$ tels que $k\equiv 2\pmod 7$ sont exactement les entiers de la forme $k=2+7q$ avec $q\in\mathbb Z$. Cette écriture est unique puisque le reste $2$ est normalisé.

**Étape 2 — Encadrer $q$.**
On impose $0\le 2+7q<70$. En retranchant $2$, on obtient $-2\le 7q<68$, puis en divisant par $7$ : $-\frac{2}{7}\le q<\frac{68}{7}$. Comme $q$ est entier, cela donne $0\le q\le 9$.

**Étape 3 — Compter les valeurs.**
Il y a donc $10$ valeurs de $q$, de $0$ à $9$, soit les entiers $2,9,16,23,30,37,44,51,58,65$. Leur nombre est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer la définition.**
La classe de congruence de $3$ modulo $7$ est l'ensemble $3+7\mathbb Z=\{3+7k\mid k\in\mathbb Z\}$.

**Étape 2 — Identifier l'élément générique.**
Un élément quelconque de cette classe s'écrit donc $3+7k$, où $k$ décrit $\mathbb Z$. On vérifie que $3+7k\equiv 3\pmod 7$ puisque la différence vaut $7k$, divisible par $7$.

**Étape 3 — Vérifier sur des exemples.**
Pour $k=0$ on obtient $3$ ; pour $k=1$ on obtient $10$ ; pour $k=-1$ on obtient $-4$. Tous ces nombres appartiennent bien à la classe $3+7\mathbb Z$.

> **Conclusion.** Un élément quelconque de la classe $3+7\mathbb Z$ s'écrit $\boxed{3+7k}$.`,
  ],
  "exp-arithmetique-congruences-p3-s4": [
    r`**Étape 1 — Appliquer la propriété de réduction du module.**
Si $m\mid n$ et $a\equiv b\pmod n$, alors $a\equiv b\pmod m$. Ici $6\mid 12$, donc $a\equiv b\pmod{12}$ entraîne $a\equiv b\pmod 6$. La proposition A est correcte.

**Étape 2 — Écarter les autres propositions.**
Les nombres $8$, $24$ et $5$ ne divisent pas $12$. Pour $8$ et $5$, prenons $a=12$ et $b=0$ : on a bien $12\equiv 0\pmod{12}$, mais $12-0=12$ n'est divisible ni par $8$ ni par $5$. Pour $24$, $12-0=12$ n'est pas divisible par $24$. Les propositions B, C et D ne sont donc pas certaines.

**Étape 3 — Conclure.**
Seule la congruence modulo $6$ est garantie.

> **Conclusion.** La bonne réponse est la proposition A : « $a\equiv b\pmod 6$ ».`,
    r`**Étape 1 — Utiliser la divisibilité.**
L'hypothèse $a\equiv b\pmod{18}$ signifie que $18\mid(a-b)$. Or, si $m$ divise $18$, alors $m$ divise aussi $a-b$ par transitivité de la divisibilité. Ainsi $a\equiv b\pmod m$ pour tout diviseur $m$ de $18$.

**Étape 2 — Chercher le plus grand diviseur propre.**
Les diviseurs de $18$ sont $1,2,3,6,9,18$. Le plus grand d'entre eux strictement inférieur à $18$ est $9$.

**Étape 3 — Vérifier.**
On a $18=9\times 2$, donc $9\mid 18$, et l'implication $a\equiv b\pmod{18}\Rightarrow a\equiv b\pmod 9$ est vraie. On ne peut pas descendre plus bas avec un diviseur plus grand que $9$ autre que $18$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Calculer la différence.**
Pour $3$ et $1$, on a $3-1=2$.

**Étape 2 — Tester la divisibilité par $2$.**
Or $2=2\times 1$, donc $2$ divise $3-1$. Par définition de la congruence, $3\equiv 1\pmod 2$.

**Étape 3 — Vérifier avec les restes.**
Dans la division par $2$, $3=2\times 1+1$ a pour reste $1$, et $1=2\times 0+1$ a aussi pour reste $1$. Les deux nombres ont le même reste, ce qui confirme la congruence.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Repérer les diviseurs de $24$.**
Si $a\equiv b\pmod{24}$, alors $a\equiv b\pmod m$ pour tout diviseur $m$ de $24$. Or $2$, $3$ et $6$ divisent tous $24$ : les propositions A, B et C sont vraies.

**Étape 2 — Réfuter la proposition D.**
Le nombre $5$ ne divise pas $24$. Prenons $a=24$ et $b=0$ : on a $24\equiv 0\pmod{24}$, mais $24-0=24$ n'est pas divisible par $5$. Donc $a\equiv b\pmod 5$ n'est pas une conséquence de $a\equiv b\pmod{24}$. La proposition D est fausse.

**Étape 3 — Conclure.**
Une congruence modulo $24$ se réduit aux modules $2$, $3$ et $6$, mais pas au module $5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\equiv b\pmod 2$ », la proposition B : « $a\equiv b\pmod 3$ » et la proposition C : « $a\equiv b\pmod 6$ ».`,
    r`**Étape 1 — Diviser $17$ par $4$.**
On a $17=4\times 4+1$, car $4\times 4=16$ et $17-16=1$.

**Étape 2 — Vérifier le reste.**
Le reste obtenu est $1$, qui vérifie $0\le 1<4$. C'est donc l'unique entier $r\in\{0,1,2,3\}$ tel que $17\equiv r\pmod 4$.

**Étape 3 — Conclure.**
La réduction de $17$ modulo $4$ est donc $1$. On peut vérifier que $17-1=16=4\times 4$ est divisible par $4$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer la réduction du module.**
Si $a\equiv b\pmod 6$, alors $a\equiv b\pmod m$ pour tout diviseur $m$ de $6$. Les diviseurs de $6$ sont $1,2,3,6$, donc seul $3$ parmi les propositions divisent $6$ : la proposition C est vraie.

**Étape 2 — Écarter les autres propositions.**
Les nombres $12$, $4$ et $5$ ne divisent pas $6$. Prenons $a=6$ et $b=0$ : on a $6\equiv 0\pmod 6$, mais $6-0=6$ n'est divisible ni par $12$, ni par $4$, ni par $5$. Les propositions A, B et D sont donc fausses.

**Étape 3 — Conclure.**
La seule congruence certaine est $a\equiv b\pmod 3$.

> **Conclusion.** La bonne réponse est la proposition C : « $a\equiv b\pmod 3$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
La réciproque affirmée est : si $a\equiv b\pmod 2$, alors $a\equiv b\pmod 4$. Prenons $a=3$ et $b=1$.

**Étape 2 — Vérifier l'hypothèse.**
On a $3-1=2$, divisible par $2$, donc $3\equiv 1\pmod 2$. L'hypothèse est vérifiée.

**Étape 3 — Vérifier que la conclusion est fausse.**
En revanche, $3-1=2$ n'est pas divisible par $4$, donc $3\not\equiv 1\pmod 4$. La réciproque est donc fausse : une congruence modulo $2$ n'entraîne pas une congruence modulo $4$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Utiliser la divisibilité.**
L'hypothèse $a\equiv b\pmod{20}$ signifie que $20\mid(a-b)$. Comme $4\mid 20$, la transitivité de la divisibilité donne $4\mid(a-b)$.

**Étape 2 — Traduire en reste.**
Dire que $4\mid(a-b)$ signifie que le reste de la division euclidienne de $a-b$ par $4$ est $0$. Autrement dit, $a-b\equiv 0\pmod 4$.

**Étape 3 — Vérifier.**
On peut prendre un exemple : $a=25$ et $b=5$ vérifient $25\equiv 5\pmod{20}$, et $a-b=20=4\times 5$ a bien pour reste $0$ dans la division par $4$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Démontrer la proposition A.**
On sait que $m\mid n$ et $a\equiv b\pmod n$, donc $n\mid(a-b)$. Par transitivité de la divisibilité, $m\mid(a-b)$, ce qui signifie exactement $a\equiv b\pmod m$. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
La proposition B est la traduction de $a\equiv b\pmod m$ : elle est vraie. La proposition C est l'hypothèse $a\equiv b\pmod n$ elle-même : elle est vraie.

**Étape 3 — Réfuter la proposition D.**
La congruence n'implique pas l'égalité. Par exemple, avec $a=5$, $b=1$, $m=2$ et $n=4$ : on a $2\mid 4$ et $5\equiv 1\pmod 4$ car $5-1=4$, pourtant $5\ne 1$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\equiv b\pmod m$ », la proposition B : « $m\mid(a-b)$ » et la proposition C : « $n\mid(a-b)$ ».`,
    r`**Étape 1 — Réduire le module.**
On sait que $2026\equiv 1\pmod 9$, c'est-à-dire $9\mid(2026-1)$. Or $3\mid 9$, donc par transitivité $3\mid(2026-1)$ : on a $2026\equiv 1\pmod 3$.

**Étape 2 — Lire le reste.**
L'entier $1$ appartient à $\{0,1,2\}$. C'est l'unique entier de cet ensemble congru à $2026$ modulo $3$, par unicité du reste dans la division euclidienne.

**Étape 3 — Vérifier.**
On peut contrôler directement : $2026=3\times 675+1$, donc le reste de $2026$ par $3$ est bien $1$. La congruence modulo $9$ est plus forte que la congruence modulo $3$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Comparer les modules.**
Une congruence modulo $12$ implique une congruence modulo $m$ dès que $m\mid 12$. Or $2\mid 12$, $3\mid 12$ et $4\mid 12$. La congruence modulo $12$ implique donc les congruences modulo $2$, modulo $3$ et modulo $4$. La proposition D est la plus forte.

**Étape 2 — Montrer que les autres ne suffisent pas.**
Modulo $2$ n'implique pas modulo $3$ : $2\equiv 0\pmod 2$ mais $2\not\equiv 0\pmod 3$. Modulo $3$ n'implique pas modulo $4$ : $3\equiv 0\pmod 3$ mais $3\not\equiv 0\pmod 4$. Modulo $4$ n'implique pas modulo $3$ : $4\equiv 0\pmod 4$ mais $4\not\equiv 0\pmod 3$.

**Étape 3 — Conclure.**
La congruence modulo $12$ est celle qui donne le plus d'informations : elle entraîne les trois autres, et non l'inverse.

> **Conclusion.** La bonne réponse est la proposition D : « $a\equiv b\pmod{12}$ ».`,
    r`**Étape 1 — Rappeler la règle.**
Si $m\mid 16$ et $a\equiv b\pmod{16}$, alors $a\equiv b\pmod m$. Les diviseurs de $16$ sont $1,2,4,8,16$, donc on peut conclure pour $m=2$, $m=4$ et $m=8$.

**Étape 2 — Étudier le cas $m=3$.**
Le nombre $3$ ne divise pas $16$. Pour le montrer, prenons $a=16$ et $b=0$ : on a $16\equiv 0\pmod{16}$, mais $16-0=16$ n'est pas divisible par $3$ (car $16=3\times 5+1$). Donc $a\equiv b\pmod{16}$ n'entraîne pas $a\equiv b\pmod 3$.

**Étape 3 — Conclure.**
La valeur de $m$ pour laquelle on ne peut pas conclure est $m=3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
L'hypothèse $a\equiv b\pmod{10}$ signifie que $10\mid(a-b)$.

**Étape 2 — Réduire le module.**
Comme $5\mid 10$, la transitivité de la divisibilité donne $5\mid(a-b)$, ce qui signifie exactement $a\equiv b\pmod 5$. L'implication est donc vraie.

**Étape 3 — Illustrer.**
Par exemple, $17\equiv 7\pmod{10}$ car $17-7=10$, et $17\equiv 7\pmod 5$ car $17-7=10$ est aussi divisible par $5$. La congruence modulo $10$ est plus forte que la congruence modulo $5$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Vérifier les implications A, C et D.**
Comme $7\mid 14$, la congruence modulo $14$ entraîne la congruence modulo $7$ : A est vraie. Comme $5\mid 15$ et $3\mid 15$, la congruence modulo $15$ entraîne les congruences modulo $5$ et modulo $3$ : C et D sont vraies.

**Étape 2 — Réfuter l'implication B.**
L'implication B affirme que la congruence modulo $7$ entraîne la congruence modulo $14$. C'est faux : avec $a=7$ et $b=0$, on a $7\equiv 0\pmod 7$ puisque $7-0=7$, mais $7-0=7$ n'est pas divisible par $14$, donc $7\not\equiv 0\pmod{14}$.

**Étape 3 — Conclure.**
Les implications vraies sont A, C et D ; la réciproque B de la réduction du module est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(a\equiv b\pmod{14})\Rightarrow(a\equiv b\pmod 7)$ », la proposition C : « $(a\equiv b\pmod{15})\Rightarrow(a\equiv b\pmod 5)$ » et la proposition D : « $(a\equiv b\pmod{15})\Rightarrow(a\equiv b\pmod 3)$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne.**
On divise $3$ par $4$. Comme $3<4$, le quotient est $0$ et l'on a $3=4\times 0+3$.

**Étape 2 — Vérifier le reste.**
Le reste est $3$, et l'on a bien $0\le 3<4$. C'est donc le reste de la division euclidienne de $3$ par $4$.

**Étape 3 — Interpréter.**
On a donc $3\equiv 3\pmod 4$. En particulier $3\not\equiv 1\pmod 4$, car $3-1=2$ n'est pas divisible par $4$, même si $3\equiv 1\pmod 2$. Cela illustre que la congruence modulo $2$ n'entraîne pas la congruence modulo $4$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Caractériser l'implication.**
L'implication « $a\equiv b\pmod n$ entraîne $a\equiv b\pmod{12}$ pour tous $a,b$ » est vraie si et seulement si $12\mid n$. En effet, si $12\mid n$, alors $n\mid(a-b)$ entraîne $12\mid(a-b)$ par transitivité. Réciproquement, si $12\nmid n$, le choix $a=n$ et $b=0$ donne $a\equiv b\pmod n$ sans que $a\equiv b\pmod{12}$.

**Étape 2 — Tester les quatre entiers.**
Parmi $6$, $8$, $18$ et $24$, seul $24$ est divisible par $12$ : on a $24=12\times 2$. Les nombres $6$, $8$ et $18$ ne sont pas multiples de $12$.

**Étape 3 — Vérifier sur l'entier $24$.**
Si $a\equiv b\pmod{24}$, alors $24\mid(a-b)$, donc $12\mid(a-b)$ et $a\equiv b\pmod{12}$. La proposition D convient. Pour $18$, par exemple, $18\equiv 0\pmod{18}$ mais $18\not\equiv 0\pmod{12}$.

> **Conclusion.** La bonne réponse est la proposition D : « $24$ ».`,
    r`**Étape 1 — Vérifier les implications A, B et D.**
Pour A : si $4\mid n$ et $n\mid(a-b)$, alors $4\mid(a-b)$, donc $a\equiv b\pmod 4$ : A est vraie. Pour B : $6\mid 12$, donc la congruence modulo $12$ entraîne la congruence modulo $6$ : B est vraie. Pour D : $2\mid 8$, donc la congruence modulo $8$ entraîne la congruence modulo $2$ : D est vraie.

**Étape 2 — Réfuter l'implication C.**
L'implication C affirme que $a\equiv b\pmod 6$ entraîne $a\equiv b\pmod{12}$. Prenons $a=6$ et $b=0$ : on a $6\equiv 0\pmod 6$, mais $6-0=6$ n'est pas divisible par $12$, donc $6\not\equiv 0\pmod{12}$. L'implication C est fausse.

**Étape 3 — Conclure.**
La seule implication fausse est la proposition C : on ne peut pas passer d'un module à un module multiple, seulement à un diviseur.

> **Conclusion.** La bonne réponse est la proposition C : « Si $a\equiv b\pmod 6$, alors $a\equiv b\pmod{12}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour réfuter l'implication, il suffit de trouver $a$ et $b$ tels que $a\equiv b\pmod{15}$ sans avoir $a\equiv b\pmod{10}$. Prenons $a=15$ et $b=0$.

**Étape 2 — Vérifier l'hypothèse.**
On a $15-0=15$, qui est divisible par $15$, donc $15\equiv 0\pmod{15}$. L'hypothèse est bien vérifiée.

**Étape 3 — Vérifier que la conclusion est fausse.**
En revanche, $15-0=15$ n'est pas divisible par $10$. Donc $15\not\equiv 0\pmod{10}$. L'implication « congruence modulo $15$ entraîne congruence modulo $10$ » est fausse, ce qui est cohérent avec le fait que $10$ ne divise pas $15$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Réduire le module $36$ à $9$.**
On sait que $a\equiv b\pmod{36}$. Comme $9\mid 36$, la réduction du module donne $a\equiv b\pmod 9$.

**Étape 2 — Utiliser la seconde hypothèse.**
On sait aussi que $b\equiv 5\pmod 9$. Par transitivité, de $a\equiv b\pmod 9$ et $b\equiv 5\pmod 9$, on déduit $a\equiv 5\pmod 9$.

**Étape 3 — Lire le reste.**
L'entier $5$ appartient à $\{0,1,\dots,8\}$ et c'est l'unique entier de cet ensemble congru à $a$ modulo $9$. Le reste de la division euclidienne de $a$ par $9$ est donc $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Démontrer l'implication A.**
On suppose $m\mid n$ et $a\equiv b\pmod n$, donc $n\mid(a-b)$. Par transitivité, $m\mid(a-b)$, ce qui signifie $a\equiv b\pmod m$. L'implication A est vraie.

**Étape 2 — Vérifier les implications C et D.**
Si $m=n$, les deux implications de l'énoncé s'écrivent toutes deux $(a\equiv b\pmod m)\Rightarrow(a\equiv b\pmod m)$ : elles sont donc équivalentes, C est vraie. Pour D, on a $4\mid 12$, donc l'implication est un cas particulier de A : D est vraie.

**Étape 3 — Réfuter l'implication B.**
La réciproque est fausse. Prenons $m=2$, $n=4$, $a=2$ et $b=0$ : on a $2\equiv 0\pmod 2$, mais $2-0=2$ n'est pas divisible par $4$, donc $2\not\equiv 0\pmod 4$. La proposition B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(a\equiv b\pmod n)\Rightarrow(a\equiv b\pmod m)$ », la proposition C : « Si $m=n$, ces deux implications sont équivalentes » et la proposition D : « $(a\equiv b\pmod{12})\Rightarrow(a\equiv b\pmod 4)$ ».`,
  ],
  "exp-arithmetique-congruences-p3-s5": [
    r`**Étape 1 — Appliquer la définition.**
La congruence $7\equiv 1\pmod 3$ signifie que $3$ divise la différence $7-1$. Or $7-1=6=3\times 2$, donc $7-1$ est bien divisible par $3$. La proposition A est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition B est fausse : $7$ et $1$ sont deux entiers distincts, la congruence n'est pas l'égalité. La proposition C est fausse : $7+1=8$ n'est pas divisible par $3$. La proposition D est fausse : $7=3\times 2+1$ a pour quotient $2$, tandis que $1=3\times 0+1$ a pour quotient $0$ ; les quotients diffèrent.

**Étape 3 — Conclure.**
La congruence donne une information sur la différence, pas sur l'égalité ni sur le quotient.

> **Conclusion.** La bonne réponse est la proposition A : « $7-1$ est divisible par $3$ ».`,
    r`**Étape 1 — Vérifier la congruence.**
On a $7-1=6=3\times 2$. Donc $3$ divise $7-1$ et $7\equiv 1\pmod 3$ est vraie.

**Étape 2 — Comparer les deux entiers.**
Les entiers $7$ et $1$ sont pourtant différents : $7\ne 1$. La congruence modulo $3$ ne dit rien de tel que l'égalité dans $\mathbb Z$ ; elle dit seulement que $7$ et $1$ ont le même reste, ici $1$, dans la division par $3$.

**Étape 3 — Conclure.**
De $7\equiv 1\pmod 3$ on ne peut pas déduire $7=1$. La réponse est négative : c'est le contre-exemple classique de la distinction entre congruence et égalité.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Diviser $5$ par $4$.**
On écrit $5=4\times 1+1$, car $4\times 1=4$ et $5-4=1$.

**Étape 2 — Vérifier le reste.**
Le reste obtenu est $1$, et il vérifie bien $0\le 1<4$. C'est donc le reste de la division euclidienne de $5$ par $4$.

**Étape 3 — Interpréter.**
On en déduit $5\equiv 1\pmod 4$, puisque $5-1=4$ est divisible par $4$. Attention : cela ne signifie pas que $5=1$, seulement que $5$ et $1$ ont le même reste modulo $4$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
On a $7-1=6=3\times 2$, donc $3\mid(7-1)$ et $7\equiv 1\pmod 3$ : la proposition A est vraie et la proposition C aussi. Les entiers $7$ et $1$ sont distincts : $7\ne 1$, la proposition B est vraie.

**Étape 2 — Réfuter la proposition D.**
La proposition $7=1$ est fausse dans $\mathbb Z$. Une congruence modulo $3$ n'est pas une égalité : $7$ et $1$ ont seulement le même reste $1$ dans la division par $3$.

**Étape 3 — Conclure.**
Les trois premières affirmations sont vraies, la quatrième est fausse. On retient que $a\equiv b\pmod n$ n'implique jamais $a=b$ en général.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $7\equiv 1\pmod 3$ », la proposition B : « $7\ne 1$ » et la proposition C : « $3\mid(7-1)$ ».`,
    r`**Étape 1 — Calculer la différence.**
Pour $5$ et $1$, la différence vaut $5-1=4$.

**Étape 2 — Tester la divisibilité par $4$.**
Or $4=4\times 1$, donc $4$ divise $5-1$. La réponse est affirmative. On peut aussi écrire $5=4\times 1+1$ : le reste de $5$ par $4$ est $1$.

**Étape 3 — Interpréter.**
C'est bien la différence $5-1$ qui est divisible par $4$, et non la somme $5+1=6$, qui n'est pas divisible par $4$. Cela justifie la congruence $5\equiv 1\pmod 4$ par la définition $n\mid(a-b)$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la définition.**
La congruence $5\equiv 1\pmod 4$ signifie que $4$ divise la différence $5-1$. En effet, $5-1=4=4\times 1$. La proposition C est correcte.

**Étape 2 — Écarter les autres propositions.**
La proposition A est fausse : $5+1=6$ n'est pas divisible par $4$, et de toute façon la définition utilise la différence $a-b$, pas la somme $a+b$. La proposition B est fausse : la parité de $5+1$ n'a aucun rapport avec la divisibilité par $4$ de $5-1$. La proposition D est fausse : $5$ et $1$ sont impairs tous les deux, mais cela ne caractérise pas la congruence modulo $4$ (par exemple $3$ et $1$ sont impairs et $3\not\equiv 1\pmod 4$).

**Étape 3 — Conclure.**
La seule raison correcte est la divisibilité de la différence par $4$.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que $4\mid(5-1)$ ».`,
    r`**Étape 1 — Remplacer $k$ par sa valeur.**
On considère $a=3+5k$ avec $k=4$. En remplaçant $k$ par $4$, on obtient $a=3+5\times 4$.

**Étape 2 — Calculer.**
On a $5\times 4=20$, donc $a=3+20=23$.

**Étape 3 — Interpréter.**
Ainsi $23=3+5\times 4$ est bien congru à $3$ modulo $5$, puisque $23-3=20$ est divisible par $5$. Pourtant $23\ne 3$ : la congruence autorise un décalage d'un multiple de $5$ sans donner l'égalité.

> **Conclusion.** La valeur cherchée est $\boxed{23}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'affirmation « $a\equiv b\pmod n$ implique $a=b$ dans $\mathbb Z$ » est fausse en général. Il suffit de trouver deux entiers distincts congrus modulo $n$.

**Étape 2 — Vérifier le contre-exemple.**
Prenons $a=8$, $b=3$ et $n=5$. On a $8-3=5$, divisible par $5$, donc $8\equiv 3\pmod 5$. Pourtant $8\ne 3$ dans $\mathbb Z$.

**Étape 3 — Conclure.**
Une congruence modulo $n$ n'est pas une égalité : elle signifie seulement que la différence est un multiple de $n$. On ne peut donc pas écrire $a=b$ dans $\mathbb Z$ à partir de $a\equiv b\pmod n$. La réponse est négative.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
La définition de $a\equiv b\pmod n$ est $n\mid(a-b)$ : la proposition A est vraie. Par la troisième lecture de la congruence, $a$ et $b$ ont le même reste dans la division par $n$ : la proposition B est vraie.

**Étape 2 — Réfuter la proposition C.**
La congruence n'implique pas l'égalité. Par exemple, $7\equiv 1\pmod 3$ car $3\mid 6$, mais $7\ne 1$. La proposition C est fausse.

**Étape 3 — Réfuter la proposition D.**
Deux entiers congrus n'ont pas forcément le même quotient. Avec $7=3\times 2+1$ et $1=3\times 0+1$, les quotients par $3$ valent $2$ et $0$ : ils sont différents. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $n\mid(a-b)$ » et la proposition B : « $a$ et $b$ ont le même reste dans la division par $n$ ».`,
    r`**Étape 1 — Diviser $20$ par $6$.**
On calcule $6\times 3=18$ et $6\times 4=24>20$. Donc $20=6\times 3+2$.

**Étape 2 — Vérifier le reste.**
Le reste obtenu est $2$, qui vérifie $0\le 2<6$. C'est donc le reste de la division euclidienne de $20$ par $6$.

**Étape 3 — Interpréter.**
On en déduit $20\equiv 2\pmod 6$, puisque $20-2=18=6\times 3$. La congruence est vraie même si $20\ne 2$ : les deux nombres ont seulement le même reste modulo $6$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Vérifier la congruence.**
On a $5-1=4=4\times 1$, donc $4$ divise $5-1$ et $5\equiv 1\pmod 4$ est vraie. La proposition A est donc fausse.

**Étape 2 — Identifier l'erreur.**
La définition de $a\equiv b\pmod n$ utilise la différence $a-b$ : ici $4\mid(5-1)$. L'élève, lui, utilise la somme $5+1=6$ et écrit $4\mid(5+1)$, ce qui est faux puisque $6=4\times 1+2$. Il confond donc $n\mid(a-b)$ et $n\mid(a+b)$. La proposition B est correcte.

**Étape 3 — Écarter les autres propositions.**
La proposition C est fausse : la congruence n'autorise pas à écrire $5=1$ dans $\mathbb Z$. La proposition D est fausse : l'élève n'a pas parlé de quotient, mais a remplacé la différence par la somme.

> **Conclusion.** La bonne réponse est la proposition B : « Il confond $n\mid(a-b)$ et $n\mid(a+b)$ ».`,
    r`**Étape 1 — Traduire la condition.**
La congruence $11\equiv 5\pmod n$ signifie que $n\mid(11-5)$, c'est-à-dire $n\mid 6$.

**Étape 2 — Chercher le plus grand $n>1$.**
Les diviseurs de $6$ supérieurs à $1$ sont $2$, $3$ et $6$. Le plus grand est $6$.

**Étape 3 — Vérifier.**
On a $11-5=6$, divisible par $6$, donc $11\equiv 5\pmod 6$. De plus $11$ et $5$ sont distincts : c'est encore un exemple de congruence vraie sans égalité.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Traduire la congruence.**
La congruence $a\equiv b\pmod n$ signifie que $n$ divise $a-b$ : il existe donc $k\in\mathbb Z$ tel que $a-b=kn$.

**Étape 2 — Montrer que $a-b$ n'est pas forcément nul.**
Rien n'oblige $k$ à être nul. Par exemple, avec $a=8$, $b=3$ et $n=5$, on a $a-b=5=5\times 1\ne 0$, et pourtant $8\equiv 3\pmod 5$.

**Étape 3 — Conclure.**
Une congruence donne seulement que $a-b$ est un multiple de $n$, pas que $a-b=0$. La réponse est donc négative : on ne peut pas affirmer que $a-b=0$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $12-2=10$, divisible par $5$, donc $12\equiv 2\pmod 5$. Or $12$ et $2$ sont distincts : $12\ne 2$. La proposition A est vraie. De plus $10=5\times 2$, donc $5\mid(12-2)$ : la proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
On a $12=5\times 2+2$ et $2=5\times 0+2$ : les deux restes valent $2$. Donc $12\equiv 2\pmod 5$ signifie bien que $12$ et $2$ ont le même reste modulo $5$. La proposition C est vraie.

**Étape 3 — Réfuter la proposition D.**
La congruence n'est pas l'égalité : $12\equiv 2\pmod 5$ n'entraîne pas $12=2$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $12\equiv 2\pmod 5$ et pourtant $12\ne 2$ », la proposition B : « $5\mid(12-2)$ » et la proposition C : « $12\equiv 2\pmod 5$ signifie que $12$ et $2$ ont le même reste dans la division par $5$ ».`,
    r`**Étape 1 — Paramétrer les entiers congrus à $1$ modulo $3$.**
Les entiers $a$ tels que $a\equiv 1\pmod 3$ sont ceux de la forme $a=1+3k$ avec $k\in\mathbb Z$. Cette écriture est unique car $1$ est le reste normalisé.

**Étape 2 — Encadrer $k$.**
On impose $1\le 1+3k\le 30$. En retranchant $1$ : $0\le 3k\le 29$. En divisant par $3$ : $0\le k\le \frac{29}{3}$. Comme $k$ est entier, cela donne $0\le k\le 9$.

**Étape 3 — Compter les valeurs.**
Il y a donc $10$ valeurs de $k$, de $0$ à $9$, soit les entiers $1,4,7,10,13,16,19,22,25,28$. Leur nombre est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier la proposition C.**
Par définition, $a\equiv b\pmod n$ signifie que $n$ divise $a-b$. La proposition C est donc vraie pour tous entiers $a,b$ et tout $n\ge 2$.

**Étape 2 — Réfuter les propositions A et D.**
La proposition A est fausse : $7\equiv 1\pmod 3$ car $7-1=6$ est divisible par $3$, mais $7\ne 1$. La proposition D est fausse : $4$ et $1$ sont congrus modulo $3$ car $4-1=3$, mais leurs quotients par $3$ valent respectivement $1$ et $0$ (car $4=3\times 1+1$ et $1=3\times 0+1$).

**Étape 3 — Réfuter la proposition B.**
La proposition B utilise la somme $a+b$ au lieu de la différence $a-b$. Contre-exemple : $1$ et $3$ vérifient $1+3=4$, divisible par $4$, mais $1-3=-2$ n'est pas divisible par $4$, donc $1\not\equiv 3\pmod 4$.

> **Conclusion.** La bonne réponse est la proposition C : « $a\equiv b\pmod n$ implique $n\mid(a-b)$ ».`,
    r`**Étape 1 — Calculer la différence $8-2$.**
On a $8-2=6$. Une congruence $8\equiv 2\pmod n$ est vraie si et seulement si $n$ divise $6$.

**Étape 2 — Tester chaque proposition.**
Pour A, $4$ ne divise pas $6$ : faux. Pour B, $5$ ne divise pas $6$ : faux. Pour C, $7$ ne divise pas $6$ : faux. Pour D, $6$ divise $6$ : $8\equiv 2\pmod 6$ est vraie, et $8=6\times 1+2$ confirme que le reste est $2$.

**Étape 3 — Conclure.**
Seule la congruence modulo $6$ est vraie, ce qui correspond à la proposition D. On remarque encore que $8\equiv 2\pmod 6$ sans que $8=2$.

> **Conclusion.** La bonne réponse est la proposition D : « $8\equiv 2\pmod 6$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
L'affirmation prétend que deux entiers congrus modulo $n$ ont le même quotient dans la division euclidienne par $n$. Prenons $a=8$, $b=2$ et $n=6$.

**Étape 2 — Vérifier la congruence.**
On a $8-2=6$, divisible par $6$, donc $8\equiv 2\pmod 6$. Les deux entiers sont bien congrus modulo $6$.

**Étape 3 — Comparer les quotients.**
Or $8=6\times 1+2$ a pour quotient $1$, tandis que $2=6\times 0+2$ a pour quotient $0$. Les quotients sont différents. Ce que partagent $8$ et $2$, c'est le reste $2$, pas le quotient. L'affirmation est donc fausse.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer la différence $13-1$.**
On a $13-1=12$. La congruence $13\equiv 1\pmod n$ est vraie si et seulement si $n$ divise $12$.

**Étape 2 — Tester chaque proposition.**
Pour A, $12=6\times 2$, donc $6\mid 12$ : vrai. Pour B, $12=4\times 3$, donc $4\mid 12$ : vrai. Pour C, $12=3\times 4$, donc $3\mid 12$ : vrai. Pour D, $12=5\times 2+2$ n'est pas divisible par $5$ : faux.

**Étape 3 — Conclure.**
Les congruences modulo $6$, $4$ et $3$ sont vraies, celle modulo $5$ est fausse. On peut vérifier directement : $13=6\times 2+1=4\times 3+1=3\times 4+1$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $13\equiv 1\pmod 6$ », la proposition B : « $13\equiv 1\pmod 4$ » et la proposition C : « $13\equiv 1\pmod 3$ ».`,
    r`**Étape 1 — Paramétrer les entiers congrus à $3$ modulo $8$.**
Les entiers $a$ tels que $a\equiv 3\pmod 8$ s'écrivent $a=3+8k$ avec $k\in\mathbb Z$.

**Étape 2 — Imposer $a>3$.**
On veut $3+8k>3$, ce qui équivaut à $8k>0$, donc $k>0$. Comme $k$ est entier, la plus petite valeur possible est $k=1$.

**Étape 3 — Calculer et vérifier.**
Pour $k=1$, on obtient $a=3+8\times 1=11$. On vérifie que $11>3$ et que $11-3=8$ est divisible par $8$, donc $11\equiv 3\pmod 8$. L'entier $11$ est le plus petit qui convient.

> **Conclusion.** La valeur cherchée est $\boxed{11}$.`,
  ],
  "exp-arithmetique-congruences-p4-s0": [
    r`**Étape 1 — Réduire chaque terme modulo $5$.**
On a $14\equiv4\pmod5$ et $19\equiv4\pmod5$.

**Étape 2 — Utiliser la compatibilité avec l'addition.**
Ainsi $14+19\equiv4+4=8\equiv3\pmod5$. On peut vérifier directement : $14+19=33=5\times6+3$, donc le reste est bien $3$. En utilisant les représentants négatifs, on obtient aussi $14\equiv-1\pmod5$ et $19\equiv-1\pmod5$, d'où $14+19\equiv-2\equiv3\pmod5$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème de compatibilité.**
Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, alors $a+c\equiv b+d\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition B. La proposition A mélange addition et soustraction, la proposition C remplace $d$ par $bd$ et la proposition D mélange soustraction et addition. Seule B traduit correctement la compatibilité avec l'addition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a+c\equiv b+d\pmod n$ ».`,
    r`**Étape 1 — Appliquer la compatibilité avec l'addition.**
Si $a\equiv3\pmod7$ et $c\equiv4\pmod7$, alors $a+c\equiv3+4\pmod7$.

**Étape 2 — Simplifier.**
On obtient $a+c\equiv7\equiv0\pmod7$, car $7$ est divisible par $7$. L'affirmation est donc vraie. On peut vérifier avec $a=10$ et $c=11$ : $a+c=21$ est bien divisible par $7$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $a+c\equiv3+4=7\equiv0\pmod7$.`,
    r`**Étape 1 — Réduire les facteurs modulo $5$.**
On a $23\equiv3\pmod5$ et $14\equiv4\pmod5$.

**Étape 2 — Utiliser la compatibilité avec le produit.**
Ainsi $23\times14\equiv3\times4=12\equiv2\pmod5$. On vérifie directement : $23\times14=322=5\times64+2$. Le reste doit être compris entre $0$ et $4$, et $12\equiv2\pmod5$ car $12-2=10$ est divisible par $5$.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le cas particulier de la compatibilité.**
Si $a\equiv b\pmod n$, alors pour tout entier $c$, on a $a-c\equiv b-c\pmod n$.

**Étape 2 — Identifier la proposition.**
La congruence $a-c\equiv b-c\pmod n$ correspond à la proposition A. La proposition B ajoute $c$ au lieu de le retrancher, la proposition C multiplie par $c$ et la proposition D donne une expression sans rapport avec la soustraction de $c$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $b-c$ ».`,
    r`**Étape 1 — Réduire les facteurs modulo $9$.**
On a $38=9\times4+2$, donc $38\equiv2\pmod9$, et $47=9\times5+2$, donc $47\equiv2\pmod9$.

**Étape 2 — Utiliser la compatibilité avec le produit.**
Ainsi $38\times47\equiv2\times2=4\pmod9$. Vérification directe : $38\times47=1786=9\times198+4$. On pouvait aussi écrire $47\equiv-7\pmod9$, mais les restes $2$ et $2$ sont les plus simples à multiplier.

**Étape 3 — Conclure.**
Le reste cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Énoncer la compatibilité avec le produit.**
Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, alors $ac\equiv bd\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition C. La proposition A mélange soustraction et addition, la proposition B mélange addition et produit et la proposition D mélange addition et soustraction. Seule C est une conséquence correcte du théorème.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $ac\equiv bd\pmod n$ ».`,
    r`**Étape 1 — Appliquer la compatibilité avec le produit.**
Si $a\equiv2\pmod5$ et $c\equiv3\pmod5$, alors $ac\equiv2\times3\pmod5$.

**Étape 2 — Simplifier.**
On obtient $ac\equiv6\equiv1\pmod5$, car $6=5+1$. L'affirmation est donc vraie. On peut vérifier avec $a=7$ et $c=8$ : $ac=56=5\times11+1$.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $ac\equiv2\times3=6\equiv1\pmod5$.`,
    r`**Étape 1 — Calculer la somme et la différence.**
Avec $a\equiv4\pmod7$ et $c\equiv5\pmod7$, on a $a+c\equiv4+5=9\equiv2\pmod7$ : A est vraie. De plus $a-c\equiv4-5=-1\equiv6\pmod7$ : B est vraie.

**Étape 2 — Calculer le produit et vérifier D.**
On a $ac\equiv4\times5=20\equiv6\pmod7$ : C est vraie. Enfin $a-c\equiv6\pmod7$ et non $1\pmod7$, donc D est fausse.

**Étape 3 — Conclure.**
Les congruences A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+c\equiv2\pmod7$ », la proposition B : « $a-c\equiv6\pmod7$ » et la proposition C : « $ac\equiv6\pmod7$ ».`,
    r`**Étape 1 — Développer l'expression proposée.**
On a $a(c-d)+d(a-b)=ac-ad+da-db=ac-bd$, car $-ad+da=0$.

**Étape 2 — Reconnaître la démonstration du cours.**
Cette identité est celle utilisée pour prouver la compatibilité avec le produit : $a(c-d)$ et $d(a-b)$ sont divisibles par $n$, donc leur somme $ac-bd$ l'est aussi. Elle correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $a(c-d)+d(a-b)$ ».`,
    r`**Étape 1 — Réduire les facteurs modulo $11$.**
On a $123=11\times11+2$, donc $123\equiv2\pmod{11}$. Et $456=11\times41+5$, donc $456\equiv5\pmod{11}$.

**Étape 2 — Utiliser la compatibilité avec le produit.**
Ainsi $123\times456\equiv2\times5=10\pmod{11}$. Vérification directe : $123\times456=56088=11\times5098+10$.

**Étape 3 — Conclure.**
Le reste cherché est $10$.

> **Conclusion.** La valeur cherchée est $\boxed{10}$.`,
    r`**Étape 1 — Réduire la base modulo $10$.**
On a $37\equiv7\pmod{10}$, donc $37^2\equiv7^2\pmod{10}$ par compatibilité avec le produit.

**Étape 2 — Calculer le reste.**
Or $7^2=49=10\times4+9$, donc $37^2\equiv9\pmod{10}$. Cela correspond à la proposition D. On peut vérifier que $37^2=1369=10\times136+9$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $9$ ».`,
    r`**Étape 1 — Réduire les facteurs modulo $7$.**
On a $41=7\times5+6$, donc $41\equiv6\pmod7$, et $53=7\times7+4$, donc $53\equiv4\pmod7$.

**Étape 2 — Utiliser la compatibilité avec le produit.**
Ainsi $41\times53\equiv6\times4=24\equiv3\pmod7$, car $24=7\times3+3$. L'affirmation est donc vraie.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $41\times53\equiv6\times4=24\equiv3\pmod7$.`,
    r`**Étape 1 — Calculer la somme et la différence.**
Avec $a\equiv5\pmod8$ et $c\equiv7\pmod8$, on a $a+c\equiv5+7=12\equiv4\pmod8$ : A est vraie. De plus $a-c\equiv5-7=-2\equiv6\pmod8$ : B est vraie.

**Étape 2 — Calculer le produit et vérifier D.**
On a $ac\equiv5\times7=35\equiv3\pmod8$ : C est vraie. Comme $3$ et $5$ sont différents modulo $8$, D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+c\equiv4\pmod8$ », la proposition B : « $a-c\equiv6\pmod8$ » et la proposition C : « $ac\equiv3\pmod8$ ».`,
    r`**Étape 1 — Réduire modulo $9$.**
On a $87=9\times9+6$, donc $87\equiv6\pmod9$, et $65=9\times7+2$, donc $65\equiv2\pmod9$. Ainsi $87\times65\equiv6\times2=12\equiv3\pmod9$. Enfin $41=9\times4+5$, donc $41\equiv5\pmod9$.

**Étape 2 — Soustraire.**
On obtient $87\times65-41\equiv3-5=-2\equiv7\pmod9$, en ajoutant $9$. Vérification : $87\times65-41=5614=9\times623+7$.

**Étape 3 — Conclure.**
Le reste cherché est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Réduire les facteurs modulo $7$.**
On a $2026=7\times289+3$, donc $2026\equiv3\pmod7$, et $2027\equiv4\pmod7$. Ainsi $2026\times2027\equiv3\times4=12\equiv5\pmod7$.

**Étape 2 — Ajouter $2028$.**
Or $2028=2023+5=7\times289+5$, donc $2028\equiv5\pmod7$. Au total, $2026\times2027+2028\equiv5+5=10\equiv3\pmod7$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler ce que dit le théorème.**
La compatibilité avec le produit permet de multiplier membre à membre deux congruences, mais elle ne permet pas de diviser par un entier $c$.

**Étape 2 — Donner un contre-exemple.**
Modulo $6$, on a $2\times3=6\equiv0\equiv2\times0\pmod6$, pourtant $3\not\equiv0\pmod6$. L'affirmation de l'élève est donc fausse en général : la simplification par $c$ n'est pas toujours licite. Cela correspond à la proposition A.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « car la compatibilité n'est pas vraie pour la division ».`,
    r`**Étape 1 — Vérifier l'égalité des carrés.**
Modulo $8$, on a $3^2=9\equiv1\pmod8$ et $1^2=1\equiv1\pmod8$. Donc $3^2\equiv1^2\pmod8$.

**Étape 2 — Vérifier la non-congruence des bases.**
En revanche, $3-1=2$ n'est pas divisible par $8$, donc $3\not\equiv1\pmod8$. L'implication réciproque « $a^2\equiv b^2$ implique $a\equiv b$ » est donc fausse.

**Étape 3 — Répondre.**
La réponse est positive.

> **Conclusion.** La réponse est « oui » : $3^2\equiv1^2\pmod8$ mais $3\not\equiv1\pmod8$.`,
    r`**Étape 1 — Vérifier A et D.**
A est vraie : c'est le théorème de compatibilité avec le produit. D est vraie : c'est le cas particulier de la compatibilité avec la soustraction en prenant $c=d$.

**Étape 2 — Réfuter B et vérifier C.**
B est fausse : modulo $6$, $2\times3\equiv2\times0\pmod6$ mais $3\not\equiv0\pmod6$. C est vraie : c'est précisément ce contre-exemple qui montre que la division par $2$ n'est pas licite modulo $6$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, alors $ac\equiv bd\pmod n$ », la proposition C : « modulo $6$, $2\times3\equiv2\times0$ mais $3\not\equiv0\pmod6$ » et la proposition D : « si $a\equiv b\pmod n$, alors $a-c\equiv b-c\pmod n$ ».`,
    r`**Étape 1 — Réduire chaque nombre modulo $13$.**
On a $315=13\times24+3$, donc $315\equiv3\pmod{13}$. On a $412=13\times31+9$, donc $412\equiv9\pmod{13}$. Enfin $271=13\times20+11$, donc $271\equiv11\pmod{13}$.

**Étape 2 — Calculer le produit puis la différence.**
Ainsi $315\times412\equiv3\times9=27\equiv1\pmod{13}$. Donc $315\times412-271\equiv1-11=-10\equiv3\pmod{13}$, en ajoutant $13$. Vérification : $315\times412-271=129509=13\times9962+3$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
  ],
  "exp-arithmetique-congruences-p4-s1": [
    r`**Étape 1 — Utiliser la compatibilité avec l'addition.**
Si $a\equiv3\pmod7$, alors en ajoutant $5$ aux deux membres on obtient $a+5\equiv3+5\pmod7$.

**Étape 2 — Simplifier la congruence.**
Ainsi $a+5\equiv8\equiv1\pmod7$, car $8=7\times1+1$. Le reste obtenu est bien compris entre $0$ et $6$. On peut aussi remplacer $3$ par $-4$ : $a+5\equiv-4+5=1\pmod7$.

**Étape 3 — Conclure.**
Le reste cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Énoncer le cas particulier utile.**
Si $a\equiv b\pmod n$, alors pour tout entier $c$, on a $a+c\equiv b+c\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition C. La proposition A oublie $c$ dans le second membre, la proposition B utilise $b-c$ et la proposition D remplace l'addition par une multiplication.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $a+c\equiv b+c\pmod n$ ».`,
    r`**Étape 1 — Appliquer le cas particulier avec $c=7$.**
Si $a\equiv4\pmod9$, alors $a+7\equiv4+7\pmod9$.

**Étape 2 — Réduire le second membre.**
On obtient $a+7\equiv11\equiv2\pmod9$, car $11=9\times1+2$. On peut vérifier avec $a=4$ : $a+7=11$ a bien pour reste $2$ dans la division par $9$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $a+7\equiv4+7=11\equiv2\pmod9$.`,
    r`**Étape 1 — Utiliser la multiplication par $c=3$.**
Si $a\equiv5\pmod8$, alors en multipliant les deux membres par $3$ on obtient $3a\equiv3\times5\pmod8$.

**Étape 2 — Calculer le reste.**
Ainsi $3a\equiv15\equiv7\pmod8$, car $15=8\times1+7$. Le reste est bien compris entre $0$ et $7$. On peut aussi écrire $a\equiv-3\pmod8$, d'où $3a\equiv-9\equiv7\pmod8$.

**Étape 3 — Conclure.**
Le reste cherché est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Multiplier la congruence par $4$.**
Si $a\equiv2\pmod5$, alors $4a\equiv4\times2\pmod5$.

**Étape 2 — Simplifier.**
On obtient $4a\equiv8\equiv3\pmod5$, car $8=5\times1+3$. Cela correspond à la proposition A. Les valeurs $1$, $2$ et $4$ proposées par B, C et D ne sont pas congrus à $8$ modulo $5$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Retrancher $15$ aux deux membres.**
Si $a\equiv6\pmod{11}$, alors $a-15\equiv6-15\pmod{11}$.

**Étape 2 — Simplifier.**
On obtient $a-15\equiv-9\equiv2\pmod{11}$, car $-9+11=2$. On peut vérifier avec $a=6$ : $a-15=-9=11\times(-1)+2$, donc le reste est bien $2$. On pouvait aussi remplacer $6$ par $-5$ : $-5-15=-20\equiv2\pmod{11}$.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le cas particulier multiplicatif.**
Si $a\equiv b\pmod n$, alors pour tout entier $c$, on a $ac\equiv bc\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition D. La proposition A mélange soustraction et addition de $c$, la proposition B oublie $c$ au second membre et la proposition C échange les signes de $c$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $ac\equiv bc\pmod n$ ».`,
    r`**Étape 1 — Ajouter $4$ aux deux membres.**
Si $a\equiv2\pmod7$, alors $a+4\equiv2+4\pmod7$.

**Étape 2 — Comparer le résultat à $0$.**
On obtient $a+4\equiv6\pmod7$. Or $6$ n'est pas congru à $0$ modulo $7$, car $7$ ne divise pas $6$. Par exemple, pour $a=2$, on a $a+4=6$, qui n'est pas divisible par $7$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $a+4\equiv6\not\equiv0\pmod7$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $a+5\equiv4+5=9\equiv0\pmod9$ : A est vraie. De plus $a-6\equiv4-6=-2\equiv7\pmod9$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
On a $3a\equiv3\times4=12\equiv3\pmod9$ : C est vraie. Enfin $a+2\equiv4+2=6$, qui n'est pas congru à $5$ modulo $9$ : D est fausse.

**Étape 3 — Conclure.**
Les congruences A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+5\equiv0\pmod9$ », la proposition B : « $a-6\equiv7\pmod9$ » et la proposition C : « $3a\equiv3\pmod9$ ».`,
    r`**Étape 1 — Ajouter $8$ aux deux membres.**
Si $a\equiv3\pmod{10}$, alors $a+8\equiv3+8\pmod{10}$.

**Étape 2 — Simplifier.**
On obtient $a+8\equiv11\equiv1\pmod{10}$, car $11=10\times1+1$. Cela correspond à la proposition B. Les propositions A, C et D donnent respectivement $0$, $2$ et $9$, qui ne sont pas congrus à $11$ modulo $10$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Ajouter $33$ aux deux membres.**
Si $a\equiv9\pmod{14}$, alors $a+33\equiv9+33\pmod{14}$.

**Étape 2 — Calculer le reste.**
On obtient $a+33\equiv42\pmod{14}$. Or $42=14\times3+0$, donc $a+33\equiv0\pmod{14}$. On peut vérifier avec $a=9$ : $9+33=42$ est bien divisible par $14$. On peut aussi réduire $33$ modulo $14$ : $33\equiv5$, d'où $a+33\equiv9+5=14\equiv0\pmod{14}$.

**Étape 3 — Conclure.**
Le reste cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer la multiplication par $c=5$.**
Si $a\equiv b\pmod{12}$, alors en multipliant les deux membres par $5$ on obtient $5a\equiv5b\pmod{12}$.

**Étape 2 — Identifier la proposition et écarter les autres.**
La proposition C est donc vraie pour tout $c$. La proposition A est fausse en général : avec $a=b=0$ et $c=1$, on a $a-c=-1\equiv11$ et $b+c=1$, qui ne sont pas congrus modulo $12$. Les propositions B et D oublient ou changent le signe de $c$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $5a\equiv5b\pmod{12}$ ».`,
    r`**Étape 1 — Retrancher $17$ aux deux membres.**
Si $a\equiv5\pmod{12}$, alors $a-17\equiv5-17\pmod{12}$.

**Étape 2 — Simplifier.**
On obtient $a-17\equiv-12\pmod{12}$. Or $-12=12\times(-1)+0$, donc $-12\equiv0\pmod{12}$. Pour vérifier, avec $a=5$ on a $a-17=-12$, bien divisible par $12$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $a-17\equiv5-17=-12\equiv0\pmod{12}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $a\equiv b\pmod{10}$, alors $a+c\equiv b+c\pmod{10}$ pour tout entier $c$ : A est vraie. De même, $ac\equiv bc\pmod{10}$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
En multipliant par $2$ puis en retranchant $3$, on obtient $2a-3\equiv2b-3\pmod{10}$ : C est vraie. En revanche, $ac\equiv b\pmod{10}$ n'est pas une conséquence du cas particulier : avec $a=b=1$ et $c=2$, $ac=2$ n'est pas congru à $b=1$ modulo $10$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+c\equiv b+c\pmod{10}$ », la proposition B : « $ac\equiv bc\pmod{10}$ » et la proposition C : « $2a-3\equiv2b-3\pmod{10}$ ».`,
    r`**Étape 1 — Multiplier puis ajouter.**
Si $a\equiv7\pmod{15}$, alors $4a\equiv4\times7=28\pmod{15}$, puis $4a+5\equiv28+5=33\pmod{15}$.

**Étape 2 — Réduire le résultat.**
Or $33=15\times2+3$, donc $4a+5\equiv3\pmod{15}$. On peut vérifier avec $a=7$ : $4\times7+5=33$ a bien pour reste $3$ dans la division par $15$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Montrer que $3(a-b)$ est divisible par $20$.**
L'hypothèse $a\equiv b\pmod{20}$ signifie que $20$ divise $a-b$. Donc $20$ divise aussi $3(a-b)=3a-3b$, et $3a-3b\equiv0\pmod{20}$.

**Étape 2 — Ajouter $41$.**
Ainsi $3a-3b+41\equiv0+41\equiv1\pmod{20}$, car $41=20\times2+1$. On peut vérifier avec $a=b=0$ : l'expression vaut $41$, de reste $1$.

**Étape 3 — Conclure.**
Le reste cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les congruences A, B et C.**
Si $a\equiv b\pmod{18}$, alors $a+7\equiv b+7\pmod{18}$ : A est vraie. De même $4a\equiv4b\pmod{18}$ : B est vraie, et $a-7\equiv b-7\pmod{18}$ : C est vraie.

**Étape 2 — Réfuter la proposition D.**
La congruence $a+7\equiv b\pmod{18}$ équivaudrait à $a-b\equiv-7\equiv11\pmod{18}$, et non à $a-b\equiv0\pmod{18}$. Avec $a=b=0$, on a $a+7=7$, qui n'est pas congru à $b=0$ modulo $18$. Donc D n'est pas toujours vraie.

**Étape 3 — Conclure.**
La proposition D est la seule qui n'est pas toujours vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $a+7\equiv b\pmod{18}$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $a=b=0$, qui vérifient bien $a\equiv b\pmod{12}$. Alors $a+5=5$ et $b-5=-5\equiv7\pmod{12}$.

**Étape 2 — Comparer.**
Or $5$ et $7$ ne sont pas congrus modulo $12$, car $5-7=-2$ n'est pas divisible par $12$. L'égalité $a+5\equiv b-5\pmod{12}$ n'est donc pas toujours vraie.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : avec $a=b=0$, $a+5=5$ et $b-5=-5\equiv7\pmod{12}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Si $a\equiv b\pmod{12}$, alors pour tout entier $c$, $a+c\equiv b+c\pmod{12}$ : A est vraie. En multipliant par $c$, on obtient aussi $ac\equiv bc\pmod{12}$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
La proposition C est fausse en général : avec $a=b=0$ et $c=1$, $a+c=1$ tandis que $b-c=-1\equiv11\pmod{12}$. Enfin, $a-c\equiv b-c\pmod{12}$ est vraie pour tout $c$, car on retranche le même entier $c$ aux deux membres : D est vraie.

**Étape 3 — Conclure.**
Les congruences A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+c\equiv b+c\pmod{12}$ », la proposition B : « $ac\equiv bc\pmod{12}$ » et la proposition D : « $a-c\equiv b-c\pmod{12}$ ».`,
    r`**Étape 1 — Calculer le produit.**
On a $a\equiv3\pmod{11}$ et $b\equiv8\pmod{11}$, donc $ab\equiv3\times8=24\equiv2\pmod{11}$.

**Étape 2 — Ajouter $a$ et $b$.**
De plus $a+b\equiv3+8=11\equiv0\pmod{11}$. Ainsi $ab+a+b\equiv2+0=2\pmod{11}$. On peut vérifier avec $(a+1)(b+1)-1=4\times9-1=35=11\times3+2$. Cette factorisation redonne bien l'expression $ab+a+b$.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
  ],
  "exp-arithmetique-congruences-p4-s2": [
    r`**Étape 1 — Réduire la base modulo $5$.**
On a $7\equiv2\pmod5$.

**Étape 2 — Appliquer le théorème des puissances.**
En élevant à la puissance $3$, on obtient $7^3\equiv2^3\pmod5$. Or $2^3=8\equiv3\pmod5$, donc $7^3\equiv3\pmod5$. On peut vérifier directement : $7^3=343=5\times68+3$. On pouvait aussi remplacer $7$ par $2$ avant d'élever au cube, ce qui donne le même calcul.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Énoncer le théorème des puissances.**
Si $a\equiv b\pmod n$ et $k\in\mathbb N^*$, alors $a^k\equiv b^k\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition C. La proposition A oublie l'exposant sur $b$, la proposition B multiplie $b$ par $k$ et la proposition D ajoute $k$ à $b$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $a^k\equiv b^k\pmod n$ ».`,
    r`**Étape 1 — Réduire la base modulo $3$.**
On a $4\equiv1\pmod3$.

**Étape 2 — Appliquer le théorème des puissances.**
En élevant à la puissance $5$, on obtient $4^5\equiv1^5\equiv1\pmod3$. On peut vérifier : $4^5=1024$ et $1024=3\times341+1$. De plus, $4=3+1$, donc $4$ est bien congru à $1$ modulo $3$, et toute puissance de $4$ est donc congrue à $1$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $4^5\equiv1^5=1\pmod3$.`,
    r`**Étape 1 — Réduire la base modulo $5$.**
On a $12\equiv2\pmod5$.

**Étape 2 — Appliquer le théorème des puissances.**
En élevant au carré, on obtient $12^2\equiv2^2=4\pmod5$. On peut vérifier directement : $12^2=144=5\times28+4$. On pouvait aussi écrire $12=2\times5+2$, donc $12\equiv2\pmod5$, et le carré $2^2=4$ donne directement le reste sans calcul supplémentaire.

**Étape 3 — Conclure.**
Le reste cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Réduire la base modulo $5$.**
On a $6\equiv1\pmod5$.

**Étape 2 — Appliquer le théorème des puissances.**
Ainsi $6^4\equiv1^4\equiv1\pmod5$. Cela correspond à la proposition A. Les valeurs $0$, $4$ et $2$ proposées par B, C et D ne sont pas congrus à $1$ modulo $5$. On peut vérifier que $6^4=1296$ et que $1296=5\times259+1$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Réduire la base modulo $7$.**
On a $10\equiv3\pmod7$.

**Étape 2 — Appliquer le théorème des puissances.**
En élevant au cube, on obtient $10^3\equiv3^3=27\equiv6\pmod7$, car $27=7\times3+6$. On peut vérifier directement : $10^3=1000=7\times142+6$. On pouvait aussi écrire $10=7+3$, donc $10\equiv3\pmod7$, et élever $3$ au cube donne bien $27\equiv6\pmod7$.

**Étape 3 — Conclure.**
Le reste cherché est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler le théorème des puissances.**
Si $a\equiv b\pmod n$ et $k\in\mathbb N^*$, alors $a^k\equiv b^k\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition D. La proposition A oublie l'exposant sur $b$, la proposition B multiplie $b$ par $k$ et la proposition C ajoute $k$ à $b$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $a^k\equiv b^k\pmod n$ ».`,
    r`**Étape 1 — Utiliser le représentant négatif.**
On a $2\equiv-1\pmod3$.

**Étape 2 — Appliquer le théorème des puissances.**
Ainsi $2^5\equiv(-1)^5=-1\equiv2\pmod3$, et non $1$. On peut vérifier directement : $2^5=32=3\times10+2$. On peut aussi écrire $2^5=2^4\times2\equiv1\times2=2\pmod3$, car $2^2\equiv1\pmod3$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $2^5\equiv(-1)^5=-1\equiv2\pmod3$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Par le théorème des puissances avec $k=2$ puis $k=3$, on a $a^2\equiv b^2\pmod5$ et $a^3\equiv b^3\pmod5$ : A et B sont vraies.

**Étape 2 — Réfuter C et vérifier D.**
La proposition C est fausse : avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $5$. La proposition D est vraie par le théorème des puissances avec $k=4$.

**Étape 3 — Conclure.**
Les congruences A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2\equiv b^2\pmod5$ », la proposition B : « $a^3\equiv b^3\pmod5$ » et la proposition D : « $a^4\equiv b^4\pmod5$ ».`,
    r`**Étape 1 — Calculer la puissance.**
On a $2^5=32$.

**Étape 2 — Effectuer la division par $7$.**
Or $32=7\times4+4$, donc $2^5\equiv4\pmod7$. Cela correspond à la proposition B. Les valeurs $1$, $2$ et $3$ des autres propositions ne sont pas le reste de $32$ par $7$. On peut aussi écrire $2^5=2^3\times2^2\equiv1\times4=4\pmod7$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Calculer $5^2$ modulo $9$.**
On a $5^2=25=9\times2+7$, donc $5^2\equiv7\pmod9$.

**Étape 2 — Élever au carré.**
Ainsi $5^4=(5^2)^2\equiv7^2=49\equiv4\pmod9$, car $49=9\times5+4$. On peut vérifier directement : $5^4=625=9\times69+4$. On pouvait aussi remarquer que $5\equiv-4\pmod9$ et calculer $(-4)^4=256\equiv4\pmod9$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
Le reste cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $3^2$ modulo $7$.**
On a $3^2=9\equiv2\pmod7$.

**Étape 2 — Calculer $3^5$ modulo $7$.**
On en déduit $3^4=(3^2)^2\equiv2^2=4\pmod7$, puis $3^5=3^4\times3\equiv4\times3=12\equiv5\pmod7$. Cela correspond à la proposition A. Les valeurs $2$, $3$ et $6$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Utiliser le représentant négatif.**
On a $5\equiv-1\pmod6$.

**Étape 2 — Appliquer le théorème des puissances.**
Ainsi $5^7\equiv(-1)^7=-1\equiv5\pmod6$, et non $1$. On peut vérifier en remarquant que $5^2=25\equiv1\pmod6$, donc $5^7=(5^2)^3\times5\equiv1^3\times5=5\pmod6$. Ainsi $5^7$ est congru à $5$, et non à $1$, modulo $6$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $5^7\equiv(-1)^7=-1\equiv5\pmod6$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Par le théorème des puissances avec $k=2$ puis $k=5$, on a $a^2\equiv b^2\pmod7$ et $a^5\equiv b^5\pmod7$ : A et B sont vraies.

**Étape 2 — Vérifier C et réfuter D.**
En ajoutant $b$ aux deux membres de $a^2\equiv b^2\pmod7$, on obtient $a^2+b\equiv b^2+b\pmod7$ : C est vraie. En revanche, avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $7$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2\equiv b^2\pmod7$ », la proposition B : « $a^5\equiv b^5\pmod7$ » et la proposition C : « $a^2+b\equiv b^2+b\pmod7$ ».`,
    r`**Étape 1 — Calculer $2^5$ modulo $11$.**
On a $2^5=32=11\times3-1$, donc $2^5\equiv-1\pmod{11}$.

**Étape 2 — Élever au carré.**
Ainsi $2^{10}=(2^5)^2\equiv(-1)^2=1\pmod{11}$. On peut vérifier directement : $2^{10}=1024=11\times93+1$. On pouvait aussi calculer $2^{10}=1024$ et remarquer que $1024-1=1023=11\times93$ est divisible par $11$.

**Étape 3 — Conclure.**
Le reste cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Réduire la base modulo $10$.**
On a $17\equiv7\pmod{10}$.

**Étape 2 — Appliquer le théorème des puissances.**
En élevant au cube, on obtient $17^3\equiv7^3\pmod{10}$. Or $7^3=343\equiv3\pmod{10}$, donc le reste est $3$. On peut vérifier que $17^3=4913$, dont le chiffre des unités est bien $3$. On pouvait aussi écrire $17\equiv-3\pmod{10}$, d'où $17^3\equiv(-3)^3=-27\equiv3\pmod{10}$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
La proposition A est le théorème des puissances. Les propositions B et C en sont les cas particuliers $k=2$ et $k=3$.

**Étape 2 — Réfuter la proposition D.**
La congruence $a^k\equiv kb\pmod n$ n'est pas une conséquence du théorème. Avec $a=b=1$, $n=5$ et $k=2$, on a $a^k=1$ et $kb=2$, qui ne sont pas congrus modulo $5$. Donc D n'est pas toujours vraie.

**Étape 3 — Conclure.**
La proposition D est celle qui n'est pas toujours vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $a^k\equiv kb\pmod n$ ».`,
    r`**Étape 1 — Utiliser le représentant négatif.**
On a $3\equiv-1\pmod4$.

**Étape 2 — Appliquer le théorème des puissances.**
Ainsi $3^8\equiv(-1)^8=1\pmod4$. On peut vérifier directement : $3^8=6561=4\times1640+1$. On pouvait aussi écrire $3^2=9\equiv1\pmod4$, donc $3^8=(3^2)^4\equiv1^4=1\pmod4$, ce qui confirme le résultat.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $3^8\equiv(-1)^8=1\pmod4$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Par le théorème des puissances avec $k=2$ puis $k=5$, on a $a^2\equiv b^2\pmod9$ et $a^5\equiv b^5\pmod9$ : A et B sont vraies.

**Étape 2 — Réfuter C et vérifier D.**
La proposition C est fausse : avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $9$. La proposition D est vraie : en ajoutant la congruence $a\equiv b\pmod9$ à $a^2\equiv b^2\pmod9$, on obtient $a^2+a\equiv b^2+b\pmod9$.

**Étape 3 — Conclure.**
Les congruences A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2\equiv b^2\pmod9$ », la proposition B : « $a^5\equiv b^5\pmod9$ » et la proposition D : « $a^2+a\equiv b^2+b\pmod9$ ».`,
    r`**Étape 1 — Trouver une congruence simple pour $2^3$.**
On a $2^3=8\equiv1\pmod7$.

**Étape 2 — Réduire l'exposant.**
Or $20=3\times6+2$, donc $2^{20}=(2^3)^6\times2^2\equiv1^6\times4=4\pmod7$. On peut vérifier : $2^{20}=1\,048\,576=7\times149\,796+4$. On pouvait aussi écrire $2^{20}=(2^3)^6\times2^2$, ce qui redonne $1^6\times4=4$ modulo $7$.

**Étape 3 — Conclure.**
Le reste cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "exp-arithmetique-congruences-p4-s3": [
    r`**Étape 1 — Réduire $a$ modulo $5$.**
On a $a\equiv2\pmod5$. Le polynôme $P(x)=x^2+1$ est à coefficients entiers, donc $P(a)\equiv P(2)\pmod5$.

**Étape 2 — Calculer $P(2)$.**
On obtient $P(a)\equiv2^2+1=5\equiv0\pmod5$. On peut vérifier avec $a=2$ : $a^2+1=5$ a pour reste $0$ ; avec $a=7$ : $7^2+1=50=5\times10$.

**Étape 3 — Conclure.**
Le reste cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Énoncer la conséquence du cours.**
Si $a\equiv b\pmod n$ et si $P$ est un polynôme à coefficients entiers, alors $P(a)\equiv P(b)\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition C. La proposition A ajoute $1$ à $P(b)$, la proposition B remplace $P(b)$ par $b$ et la proposition D multiplie $P(b)$ par $a$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $P(a)\equiv P(b)\pmod n$ ».`,
    r`**Étape 1 — Appliquer le résultat aux polynômes.**
Le polynôme $P(x)=x^2+1$ est à coefficients entiers. Comme $a\equiv3\pmod4$, on a $P(a)\equiv P(3)\pmod4$.

**Étape 2 — Calculer.**
On obtient $a^2+1\equiv3^2+1=10\equiv2\pmod4$, car $10=4\times2+2$. On peut vérifier avec $a=3$ : $3^2+1=10$ a bien pour reste $2$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $a^2+1\equiv3^2+1=10\equiv2\pmod4$.`,
    r`**Étape 1 — Utiliser le théorème des puissances.**
Le polynôme $P(x)=x^3$ est à coefficients entiers. Comme $a\equiv2\pmod7$, on a $a^3\equiv2^3\pmod7$.

**Étape 2 — Calculer le reste.**
Ainsi $a^3\equiv8\equiv1\pmod7$, car $8=7\times1+1$. On peut vérifier avec $a=2$ : $a^3=8$ a pour reste $1$ dans la division par $7$.

**Étape 3 — Conclure.**
Le reste cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Remplacer $5$ par son reste modulo $4$.**
On a $5\equiv1\pmod4$. Le polynôme $P(x)=x^2+2x$ est à coefficients entiers, donc $P(5)\equiv P(1)\pmod4$.

**Étape 2 — Calculer.**
Ainsi $5^2+2\times5\equiv1^2+2\times1=3\pmod4$. Cela correspond à la proposition A. Les valeurs $1$, $2$ et $0$ proposées par B, C et D ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
On a $P(x)=x^2-3x+1$. Comme $a\equiv4\pmod9$, on obtient $P(a)\equiv P(4)\pmod9$.

**Étape 2 — Calculer $P(4)$.**
On a $P(4)=4^2-3\times4+1=16-12+1=5$. Donc $P(a)\equiv5\pmod9$. Avec $a=4$, on retrouve directement $P(a)=5$, dont le reste est $5$. On peut aussi vérifier avec $a=13$ : $13^2-3\times13+1=169-39+1=131=9\times14+5$.

**Étape 3 — Conclure.**
Le reste cherché est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Utiliser $P(a)\equiv P(b)\pmod n$.**
Le polynôme $P(x)=2x^2+3x-1$ est à coefficients entiers. Comme $a\equiv b\pmod n$, la conséquence du cours donne $P(a)\equiv P(b)\pmod n$.

**Étape 2 — En déduire la divisibilité.**
Cela signifie que $n$ divise $P(a)-P(b)$. La bonne réponse est donc la proposition D. Les nombres $a$, $2$ et $P(a)$ ne divisent pas $P(a)-P(b)$ en général.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $n$ ».`,
    r`**Étape 1 — Appliquer le résultat aux polynômes.**
Le polynôme $P(x)=x^3+x$ est à coefficients entiers. Comme $a\equiv2\pmod5$, on a $P(a)\equiv P(2)\pmod5$.

**Étape 2 — Calculer.**
On obtient $a^3+a\equiv2^3+2=8+2=10\equiv0\pmod5$, car $10=5\times2$. On peut vérifier avec $a=2$ : $a^3+a=10$ est bien divisible par $5$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $a^3+a\equiv2^3+2=10\equiv0\pmod5$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le polynôme $x^2+1$ est à coefficients entiers, donc $a^2+1\equiv b^2+1\pmod6$ : A est vraie. De même, $2x^3-x$ est à coefficients entiers, donc $2a^3-a\equiv2b^3-b\pmod6$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
La proposition C est fausse : avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $6$. La proposition D est vraie car $x^2+x$ est à coefficients entiers.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2+1\equiv b^2+1\pmod6$ », la proposition B : « $2a^3-a\equiv2b^3-b\pmod6$ » et la proposition D : « $a^2+a\equiv b^2+b\pmod6$ ».`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=x^2+3x$ est à coefficients entiers. Comme $a\equiv2\pmod7$, on a $P(a)\equiv P(2)\pmod7$.

**Étape 2 — Calculer.**
On obtient $a^2+3a\equiv2^2+3\times2=4+6=10\equiv3\pmod7$, car $10=7\times1+3$. Cela correspond à la proposition B. Les valeurs $1$, $4$ et $6$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Réduire les puissances modulo $8$.**
On a $a\equiv5\pmod8$. Or $5^2=25\equiv1\pmod8$ et $5^3=125\equiv5\pmod8$.

**Étape 2 — Additionner.**
Le polynôme $P(x)=x^3+x^2+x$ est à coefficients entiers, donc $P(a)\equiv5^3+5^2+5\equiv5+1+5=11\equiv3\pmod8$. On peut vérifier avec $a=5$ : $125+25+5=155=8\times19+3$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=x^3-2x$ est à coefficients entiers. Comme $a\equiv3\pmod{10}$, on obtient $P(a)\equiv P(3)\pmod{10}$.

**Étape 2 — Calculer.**
Ainsi $a^3-2a\equiv3^3-2\times3=27-6=21\equiv1\pmod{10}$, car $21=10\times2+1$. Cela correspond à la proposition A. Les valeurs $3$, $7$ et $9$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1$ ».`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=x^2+x+1$ est à coefficients entiers. Comme $a\equiv2\pmod5$, on a $P(a)\equiv P(2)\pmod5$.

**Étape 2 — Calculer.**
On obtient $a^2+a+1\equiv2^2+2+1=4+2+1=7\equiv2\pmod5$, et non $0$. On peut vérifier avec $a=2$ : $P(2)=7$ a pour reste $2$ dans la division par $5$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $P(a)\equiv2^2+2+1=7\equiv2\pmod5$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Le polynôme $x^2+3x$ est à coefficients entiers, donc $a^2+3a\equiv b^2+3b\pmod8$ : A est vraie.

**Étape 2 — Réfuter B et vérifier C et D.**
La proposition B est fausse : avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $8$. Les polynômes $x^3-1$ et $x^3+x+5$ sont à coefficients entiers, donc les congruences C et D sont vraies.

**Étape 3 — Conclure.**
Les congruences A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^2+3a\equiv b^2+3b\pmod8$ », la proposition C : « $a^3-1\equiv b^3-1\pmod8$ » et la proposition D : « $a^3+a+5\equiv b^3+b+5\pmod8$ ».`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=2x^3-x+4$ est à coefficients entiers. Comme $a\equiv3\pmod{11}$, on a $P(a)\equiv P(3)\pmod{11}$.

**Étape 2 — Calculer.**
On obtient $P(3)=2\times3^3-3+4=2\times27+1=54+1=55$. Or $55=11\times5$, donc $P(a)\equiv0\pmod{11}$. Avec $a=3$, on retrouve $P(a)=55$, divisible par $11$.

**Étape 3 — Conclure.**
Le reste cherché est $0$.

> **Conclusion.** La valeur cherchée est $\boxed{0}$.`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=x^3-2x+1$ est à coefficients entiers. Comme $a\equiv4\pmod{13}$, on a $P(a)\equiv P(4)\pmod{13}$.

**Étape 2 — Calculer.**
On obtient $P(4)=4^3-2\times4+1=64-8+1=57$. Or $57=13\times4+5$, donc $P(a)\equiv5\pmod{13}$. Avec $a=4$, on retrouve le même reste.

**Étape 3 — Conclure.**
Le reste cherché est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les propositions A, B et C.**
Les polynômes $x^2$, $x^5-3x$ et $4x^3+x$ sont à coefficients entiers. La conséquence du cours montre donc que les congruences A, B et C sont vraies.

**Étape 2 — Réfuter la proposition D.**
La congruence $a^2\equiv b\pmod{12}$ n'est pas une conséquence de $a\equiv b\pmod{12}$. Avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $12$. Donc D n'est pas toujours vraie.

**Étape 3 — Conclure.**
La proposition D est celle qui n'est pas toujours vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $a^2\equiv b\pmod{12}$ ».`,
    r`**Étape 1 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=x^2+2x$ est à coefficients entiers. Comme $a\equiv2\pmod6$, on a $P(a)\equiv P(2)\pmod6$.

**Étape 2 — Calculer.**
On obtient $a^2+2a\equiv2^2+2\times2=4+4=8\equiv2\pmod6$, et non $0$. On peut vérifier avec $a=2$ : $P(2)=8=6\times1+2$, donc le reste est $2$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $P(a)\equiv2^2+2\times2=8\equiv2\pmod6$.`,
    r`**Étape 1 — Vérifier la proposition A.**
La proposition A est exactement la conséquence du cours sur les polynômes à coefficients entiers : A est vraie.

**Étape 2 — Vérifier B et C, réfuter D.**
Les polynômes $x^4+2x^2$ et $x^3-2x$ sont à coefficients entiers, donc B et C sont vraies. La proposition D est fausse : avec $a=b=2$, on a $a^2=4$ et $b=2$, qui ne sont pas congrus modulo $5$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $P(a)\equiv P(b)\pmod5$ pour tout $P\in\mathbb Z[X]$ », la proposition B : « $a^4+2a^2\equiv b^4+2b^2\pmod5$ » et la proposition C : « $a^3-2a\equiv b^3-2b\pmod5$ ».`,
    r`**Étape 1 — Réduire $2026$ modulo $7$.**
On a $2026=7\times289+3$, donc $2026\equiv3\pmod7$.

**Étape 2 — Appliquer la conséquence aux polynômes.**
Le polynôme $P(x)=x^2+x+1$ est à coefficients entiers, donc $2026^2+2026+1\equiv3^2+3+1=13\equiv6\pmod7$. Vérification directe : $2026^2+2026+1=4\,106\,703=7\times586\,671+6$.

**Étape 3 — Conclure.**
Le reste cherché est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
  ],
  "exp-arithmetique-congruences-p5-s0": [
    r`**Étape 1 — Décomposer l'exposant.**
On a $10=3\times3+1$. En utilisant $2^3\equiv1\pmod7$, on peut donc écrire $2^{10}=(2^3)^3\times2$.

**Étape 2 — Appliquer le théorème de réduction.**
Ainsi $2^{10}\equiv1^3\times2=2\pmod7$. On peut vérifier directement : $2^{10}=1024=7\times146+2$. On pouvait aussi écrire $2^{10}=2^9\times2=(2^3)^3\times2$, ce qui donne le même résultat.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Énoncer le théorème de réduction de l'exposant.**
Si $a^k\equiv1\pmod n$, alors pour tous entiers $q\ge0$ et $s$ tels que $0\le s<k$, on a $a^{qk+s}\equiv a^s\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette congruence correspond à la proposition C. La proposition A réduit l'exposant à $q$, la proposition B à $k$ et la proposition D à $s+q$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $a^s$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $9=4\times2+1$. Comme $3^4\equiv1\pmod5$, on peut écrire $3^9=(3^4)^2\times3$.

**Étape 2 — Appliquer le théorème.**
Ainsi $3^9\equiv1^2\times3=3\pmod5$. On peut vérifier directement : $3^9=19\,683$, dont le reste dans la division par $5$ est bien $3$. On pouvait aussi écrire $9=8+1$, donc $3^9=(3^4)^2\times3$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $3^9\equiv3\pmod5$.`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $6=2\times3$. Comme $7^2\equiv-1\pmod{10}$, on peut écrire $7^6=(7^2)^3$.

**Étape 2 — Appliquer le théorème.**
Ainsi $7^6\equiv(-1)^3=-1\equiv9\pmod{10}$. On peut vérifier que $7^6=117\,649$, dont le chiffre des unités est bien $9$. On pouvait aussi écrire $6=2\times3$, donc $7^6=(7^2)^3\equiv(-1)^3=-1$.

**Étape 3 — Conclure.**
Le reste cherché est $9$.

> **Conclusion.** La valeur cherchée est $\boxed{9}$.`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $8=6\times1+2$. Comme $2^6\equiv1\pmod9$, on peut écrire $2^8=(2^6)^1\times2^2$.

**Étape 2 — Appliquer le théorème.**
Ainsi $2^8\equiv1\times4=4\pmod9$. Cela correspond à la proposition A. Les valeurs $2$, $8$ et $7$ proposées par B, C et D ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $7=3\times2+1$. Comme $5^3\equiv-1\pmod7$, on peut écrire $5^7=(5^3)^2\times5$.

**Étape 2 — Appliquer le théorème généralisé.**
Ainsi $5^7\equiv(-1)^2\times5=5\pmod7$. On peut vérifier directement : $5^7=78\,125=7\times11\,160+5$. On pouvait aussi écrire $5^7=5^6\times5=(5^3)^2\times5$, ce qui redonne $(-1)^2\times5=5$.

**Étape 3 — Conclure.**
Le reste cherché est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Énoncer le théorème généralisé.**
Si $a^k\equiv-1\pmod n$, alors pour $q\ge0$ et $0\le s<k$, on a $a^{qk+s}\equiv(-1)^q a^s\pmod n$.

**Étape 2 — Identifier la proposition.**
Cette formule correspond à la proposition D. La proposition A oublie le facteur $(-1)^q$, la proposition B place mal les exposants et la proposition C donne le signe $-1$ pour tout $q$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $(-1)^q a^s$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $11=4\times2+3$. Comme $2^4\equiv1\pmod5$, on peut écrire $2^{11}=(2^4)^2\times2^3$.

**Étape 2 — Appliquer le théorème.**
Ainsi $2^{11}\equiv1^2\times8\equiv3\pmod5$, et non $4$. On peut vérifier directement : $2^{11}=2048=5\times409+3$. On pouvait aussi écrire $11=8+3$, donc $2^{11}=(2^4)^2\times2^3$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $2^{11}\equiv2^3=8\equiv3\pmod5$.`,
    r`**Étape 1 — Vérifier les affirmations A, C et D.**
Avec $a^3\equiv1\pmod n$, on a $a^6=(a^3)^2\equiv1$ : A est vraie. On a $a^7=(a^3)^2\times a\equiv a$ : C est vraie. Enfin $a^{10}=(a^3)^3\times a\equiv a$ : D est vraie.

**Étape 2 — Réfuter B.**
La congruence $a^4=(a^3)\times a\equiv a\pmod n$ n'entraîne pas $a^4\equiv1$ en général. Par exemple, avec $a=2$ et $n=7$, on a $2^3\equiv1$ mais $2^4=16\equiv2\not\equiv1\pmod7$.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^6\equiv1\pmod n$ », la proposition C : « $a^7\equiv a\pmod n$ » et la proposition D : « $a^{10}\equiv a\pmod n$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $7=2\times3+1$. Comme $3^2\equiv-1\pmod{10}$, on peut écrire $3^7=(3^2)^3\times3$.

**Étape 2 — Appliquer le théorème généralisé.**
Ainsi $3^7\equiv(-1)^3\times3=-3\equiv7\pmod{10}$. Cela correspond à la proposition C. On peut vérifier que $3^7=2187$, dont le chiffre des unités est $7$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $22=4\times5+2$. Comme $5^4\equiv1\pmod{13}$, on peut écrire $5^{22}=(5^4)^5\times5^2$.

**Étape 2 — Appliquer le théorème.**
Ainsi $5^{22}\equiv1^5\times25\equiv12\pmod{13}$, car $25=13\times1+12$. Le reste est bien compris entre $0$ et $12$. On pouvait aussi écrire $22=20+2$, donc $5^{22}=(5^4)^5\times5^2$.

**Étape 3 — Conclure.**
Le reste cherché est $12$.

> **Conclusion.** La valeur cherchée est $\boxed{12}$.`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $20=6\times3+2$. Comme $2^6\equiv1\pmod9$, on peut écrire $2^{20}=(2^6)^3\times2^2$.

**Étape 2 — Appliquer le théorème.**
Ainsi $2^{20}\equiv1^3\times4=4\pmod9$. Cela correspond à la proposition B. On peut vérifier que la somme des chiffres de $2^{20}=1\,048\,576$ vaut $31$, et $31\equiv4\pmod9$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $7=2\times3+1$. Comme $4^2\equiv1\pmod5$, on peut écrire $4^7=(4^2)^3\times4$.

**Étape 2 — Appliquer le théorème.**
Ainsi $4^7\equiv1^3\times4=4\pmod5$, et non $1$. On peut vérifier directement que $4^7=16\,384$ a pour reste $4$ dans la division par $5$. On pouvait aussi écrire $7=6+1$, donc $4^7=(4^2)^3\times4$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $4^7\equiv4\pmod5$.`,
    r`**Étape 1 — Vérifier les congruences A et B.**
Avec $a^4\equiv-1\pmod n$, on a $a^8=(a^4)^2\equiv(-1)^2=1$ : A est vraie. De même, $a^{12}=(a^4)^3\equiv(-1)^3=-1$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
On a $a^9=(a^4)^2\times a\equiv1\times a=a\pmod n$, donc $a^9\equiv-a$ est faux en général : C est fausse. Enfin $a^{13}=(a^4)^3\times a\equiv(-1)^3a=-a$ : D est vraie.

**Étape 3 — Conclure.**
Les congruences A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^8\equiv1\pmod n$ », la proposition B : « $a^{12}\equiv-1\pmod n$ » et la proposition D : « $a^{13}\equiv-a\pmod n$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $10=3\times3+1$. Comme $2^3\equiv-1\pmod9$, on peut écrire $2^{10}=(2^3)^3\times2$.

**Étape 2 — Appliquer le théorème généralisé.**
Ainsi $2^{10}\equiv(-1)^3\times2=-2\equiv7\pmod9$. On peut vérifier directement : $2^{10}=1024$ et la somme de ses chiffres vaut $1+0+2+4=7$.

**Étape 3 — Conclure.**
Le reste cherché est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier la congruence de départ.**
On a $2^{10}=1024=11\times93+1$, donc $2^{10}\equiv1\pmod{11}$.

**Étape 2 — Réduire l'exposant.**
Comme $100=10\times10+0$, on obtient $2^{100}=(2^{10})^{10}\equiv1^{10}=1\pmod{11}$. Le reste est bien compris entre $0$ et $10$. On pouvait aussi écrire $100=10\times10$, donc $2^{100}=(2^{10})^{10}\equiv1^{10}=1$.

**Étape 3 — Conclure.**
Le reste cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Expliquer pourquoi les restes se répètent.**
Chaque reste $r_m$ appartient à l'ensemble fini $\{0,1,\dots,n-1\}$. De plus, $r_{m+1}$ est le reste de la division de $a\,r_m$ par $n$, donc il ne dépend que de $r_m$.

**Étape 2 — En déduire la périodicité.**
Comme il n'y a que $n$ valeurs possibles, deux restes sont égaux : $r_i=r_j$ avec $i<j$. À partir de là, la suite se répète de $j-i$ en $j-i$, donc elle finit par être périodique. Cela correspond à la proposition B.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « prend un nombre fini de valeurs donc finit par être périodique ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $10=3\times3+1$. Comme $2^3\equiv-1\pmod9$, on peut écrire $2^{10}=(2^3)^3\times2$.

**Étape 2 — Appliquer le théorème généralisé.**
Ainsi $2^{10}\equiv(-1)^3\times2=-2\equiv7\pmod9$. On peut vérifier directement : $2^{10}=1024=9\times113+7$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $2^{10}\equiv(-1)^3\times2=-2\equiv7\pmod9$.`,
    r`**Étape 1 — Vérifier les affirmations A, B et C.**
Avec $a^5\equiv1\pmod n$, on a $a^{15}=(a^5)^3\equiv1$ : A est vraie. On a $a^{17}=(a^5)^3\times a^2\equiv a^2$ : B est vraie. Enfin $a^{23}=(a^5)^4\times a^3\equiv a^3$ : C est vraie.

**Étape 2 — Réfuter D.**
On a $a^6=a^5\times a\equiv a\pmod n$, qui n'est pas toujours congru à $1$. Par exemple, avec $n=11$ et $a=3$, on a $3^5=243\equiv1\pmod{11}$, mais $3^6\equiv3\not\equiv1\pmod{11}$.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a^{15}\equiv1\pmod n$ », la proposition B : « $a^{17}\equiv a^2\pmod n$ » et la proposition C : « $a^{23}\equiv a^3\pmod n$ ».`,
    r`**Étape 1 — Décomposer l'exposant.**
On a $17=5\times3+2$. Comme $2^5\equiv-1\pmod{11}$, on peut écrire $2^{17}=(2^5)^3\times2^2$.

**Étape 2 — Appliquer le théorème généralisé.**
Ainsi $2^{17}\equiv(-1)^3\times4=-4\equiv7\pmod{11}$. On peut vérifier directement : $2^{17}=131\,072=11\times11\,915+7$. On pouvait aussi écrire $17=15+2$, donc $2^{17}=(2^5)^3\times2^2$.

**Étape 3 — Conclure.**
Le reste cherché est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
  ],
  "exp-arithmetique-congruences-p5-s1": [
    r`**Étape 1 — Calculer les puissances successives de $2$ modulo $7$.**
On a $2^1=2$, $2^2=4$ et $2^3=8\equiv1\pmod7$.

**Étape 2 — Repérer le plus petit exposant.**
Pour $k=1$ et $k=2$, les restes ne valent pas $1$. Le plus petit entier $k\ge1$ tel que $2^k\equiv1\pmod7$ est donc $k=3$. On peut aussi écrire $2^3=8=7+1$, ce qui confirme la congruence.

**Étape 3 — Conclure.**
L'ordre cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Écrire la division de l'exposant par la période.**
On a $m=qk+s$ avec $0\le s<k$, donc $a^m=a^{qk+s}=(a^k)^q\times a^s$.

**Étape 2 — Réduire la congruence.**
Comme $a^k\equiv1\pmod n$, on obtient $a^m\equiv1^q\times a^s=a^s\pmod n$. Cela correspond à la proposition B. Les propositions A, C et D ne correspondent pas à cette réduction.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $a^s$ ».`,
    r`**Étape 1 — Calculer les puissances de $3$ modulo $5$.**
On a $3^1=3$, $3^2=9\equiv4$, $3^3\equiv4\times3=12\equiv2$ et $3^4\equiv2\times3=6\equiv1\pmod5$.

**Étape 2 — Vérifier la minimalité.**
Aucune puissance $3^1$, $3^2$ ou $3^3$ n'est congrue à $1$ modulo $5$. Le plus petit exposant convenable est donc bien $4$ : l'ordre de $3$ modulo $5$ vaut $4$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $3^4=81\equiv1\pmod5$.`,
    r`**Étape 1 — Diviser l'exposant par la période.**
On sait que $2^3\equiv1\pmod7$. Or $100=3\times33+1$.

**Étape 2 — Appliquer la réduction de l'exposant.**
Ainsi $2^{100}=(2^3)^{33}\times2\equiv1^{33}\times2=2\pmod7$. Le reste est bien compris entre $0$ et $6$. On pouvait aussi écrire $2^{100}=2^{99}\times2=(2^3)^{33}\times2$, ce qui redonne $2$ modulo $7$.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Calculer les premières puissances de $4$ modulo $5$.**
On a $4^1=4$, qui n'est pas congru à $1$. Ensuite $4^2=16\equiv1\pmod5$.

**Étape 2 — Identifier l'ordre.**
Le plus petit entier $k\ge1$ tel que $4^k\equiv1\pmod5$ est donc $k=2$. Cela correspond à la proposition C. Les valeurs $4$, $3$ et $1$ ne sont pas l'ordre de $4$ modulo $5$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Calculer les puissances successives de $3$ modulo $7$.**
On a $3^1=3$, $3^2=9\equiv2$, $3^3\equiv2\times3=6$, $3^4\equiv6\times3=18\equiv4$, $3^5\equiv4\times3=12\equiv5$ et $3^6\equiv5\times3=15\equiv1\pmod7$.

**Étape 2 — Repérer le plus petit exposant.**
Aucune puissance d'exposant $1$ à $5$ ne vaut $1$ modulo $7$. Le plus petit exposant convenable est donc $6$.

**Étape 3 — Conclure.**
L'ordre cherché est $6$.

> **Conclusion.** La valeur cherchée est $\boxed{6}$.`,
    r`**Étape 1 — Calculer les puissances de $2$ modulo $9$.**
On a $2^1=2$, $2^2=4$, $2^3=8$, $2^4=16\equiv7$, $2^5\equiv7\times2=14\equiv5$ et $2^6\equiv5\times2=10\equiv1\pmod9$.

**Étape 2 — Identifier l'ordre.**
Le plus petit exposant $k\ge1$ tel que $2^k\equiv1\pmod9$ est $k=6$. Cela correspond à la proposition B. Les valeurs $3$, $9$ et $2$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $6$ ».`,
    r`**Étape 1 — Calculer les puissances de $2$ modulo $5$.**
On a $2^1=2$, $2^2=4$, $2^3=8\equiv3$ et $2^4\equiv3\times2=6\equiv1\pmod5$.

**Étape 2 — Comparer à l'ordre annoncé.**
L'ordre de $2$ modulo $5$ est donc $4$, et non $3$. On peut vérifier directement que $2^3=8\equiv3\not\equiv1\pmod5$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $2^3\equiv3\not\equiv1\pmod5$, l'ordre est $4$.`,
    r`**Étape 1 — Vérifier l'ordre de $2$ modulo $7$.**
On a $2^1=2$, $2^2=4$ et $2^3=8\equiv1\pmod7$, donc l'ordre vaut bien $3$ : A est vraie.

**Étape 2 — Réduire les autres exposants.**
On a $2^{30}=(2^3)^{10}\equiv1\pmod7$ : B est vraie. Ensuite $2^{31}=2^{30}\times2\equiv2\pmod7$ : C est vraie. Enfin $2^{32}=2^{30}\times2^2\equiv4\not\equiv1\pmod7$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'ordre de $2$ modulo $7$ est $3$ », la proposition B : « $2^{30}\equiv1\pmod7$ » et la proposition C : « $2^{31}\equiv2\pmod7$ ».`,
    r`**Étape 1 — Déterminer la période modulo $10$.**
On a $3^1=3$, $3^2=9$, $3^3=27\equiv7$ et $3^4=81\equiv1\pmod{10}$. La période est donc $4$.

**Étape 2 — Réduire l'exposant.**
Or $2025=4\times506+1$, donc $3^{2025}=(3^4)^{506}\times3\equiv1\times3=3\pmod{10}$. Cela correspond à la proposition B. Le chiffre des unités est bien $3$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Trouver une période modulo $5$.**
On a $3^2=9\equiv4$, donc $3^4\equiv4^2=16\equiv1\pmod5$. La période $4$ convient.

**Étape 2 — Réduire l'exposant.**
Or $2026=4\times506+2$, donc $3^{2026}=(3^4)^{506}\times3^2\equiv1\times9\equiv4\pmod5$. On peut vérifier que $2026=2024+2$ et que $2024=4\times506$ est bien divisible par $4$, donc la réduction de l'exposant est licite.

**Étape 3 — Conclure.**
Le reste cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les puissances de $7$ modulo $10$.**
On a $7^1=7$, $7^2=49\equiv9$, $7^3\equiv9\times7=63\equiv3$ et $7^4\equiv3\times7=21\equiv1\pmod{10}$.

**Étape 2 — Identifier l'ordre.**
Aucune puissance d'exposant $1$, $2$ ou $3$ ne vaut $1$ modulo $10$, et $7^4\equiv1$. L'ordre est donc $4$, ce qui correspond à la proposition C. Les valeurs $2$, $3$ et $6$ ne conviennent pas.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Diviser l'exposant par la période $6$.**
On a $2026=6\times337+4$. Comme $2^6\equiv1\pmod9$, on peut écrire $2^{2026}=(2^6)^{337}\times2^4$.

**Étape 2 — Réduire la congruence.**
Ainsi $2^{2026}\equiv1^{337}\times16\equiv7\pmod9$, car $16=9+7$. On peut vérifier que $2026=2022+4$ et que $2022$ est bien divisible par $6$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $2^{2026}\equiv2^4=16\equiv7\pmod9$.`,
    r`**Étape 1 — Vérifier l'ordre de $7$ modulo $10$.**
On a $7^1=7$, $7^2=49\equiv9\equiv-1$, $7^3\equiv-7\equiv3$ et $7^4\equiv(-1)^2=1\pmod{10}$. Le plus petit exposant convenable est $4$ : A est vraie. Par ailleurs $7^4\equiv1$ : B est vraie.

**Étape 2 — Réduire l'exposant $2026$.**
On a $2026=4\times506+2$, donc $7^{2026}=(7^4)^{506}\times7^2\equiv1\times(-1)\equiv9\pmod{10}$. Le chiffre des unités est donc $9$ et non $1$ : C est fausse et D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « l'ordre de $7$ modulo $10$ est $4$ », la proposition B : « $7^4\equiv1\pmod{10}$ » et la proposition D : « $7^{2026}\equiv9\pmod{10}$ ».`,
    r`**Étape 1 — Reconnaître une somme géométrique.**
On a $S=1+2+\cdots+2^{2026}$. En multipliant par $2-1=1$, on obtient $S=2^{2027}-1$.

**Étape 2 — Réduire l'exposant modulo $3$.**
Comme $2^3\equiv1\pmod7$ et $2027=3\times675+2$, on a $2^{2027}\equiv2^2=4\pmod7$. Donc $S\equiv4-1=3\pmod7$. On peut vérifier que $2027=2025+2$ et que $2025=3\times675$ est divisible par $3$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Chercher une période de $5$ modulo $11$.**
On a $5^1=5$, $5^2=25\equiv3$, $5^3\equiv3\times5=15\equiv4$, $5^4\equiv4\times5=20\equiv9$ et $5^5\equiv9\times5=45\equiv1\pmod{11}$.

**Étape 2 — Réduire l'exposant.**
La période $5$ convient. Or $2026=5\times405+1$, donc $5^{2026}=(5^5)^{405}\times5\equiv1\times5=5\pmod{11}$.

**Étape 3 — Conclure.**
Le reste cherché est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Relire la définition du cours.**
Si $a$ et $n$ sont premiers entre eux, il existe un entier $k\ge1$ tel que $a^k\equiv1\pmod n$. L'ordre de $a$ modulo $n$ est le plus petit de ces entiers $k$.

**Étape 2 — Identifier la proposition.**
Cette définition correspond à la proposition D. Les propositions A et C donnent des valeurs fixes qui ne sont pas toujours correctes. La proposition B est fausse car si $a^k\equiv1$, alors tous les multiples de $k$ donnent aussi $1$, donc il n'y a pas de plus grand $k$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « le plus petit entier $k\ge1$ tel que $a^k\equiv1\pmod n$ ».`,
    r`**Étape 1 — Utiliser la congruence $7^2\equiv-1\pmod{10}$.**
On a $7^{2026}=(7^2)^{1013}$, car $2026=2\times1013$.

**Étape 2 — Calculer le reste.**
Ainsi $7^{2026}\equiv(-1)^{1013}=-1\equiv9\pmod{10}$, et non $1$. Le chiffre des unités de $7^{2026}$ est donc $9$. On peut aussi écrire $2026=4\times506+2$, donc $7^{2026}\equiv7^2\equiv9\pmod{10}$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $7^{2026}\equiv(-1)^{1013}=-1\equiv9\pmod{10}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $2024=4\times506$, donc $3^{2024}=(3^4)^{506}\equiv1\pmod{10}$ : A est vraie. Or $2025=4\times506+1$, donc $3^{2025}\equiv3\pmod{10}$ : le chiffre des unités est $3$ et non $1$, B est fausse.

**Étape 2 — Vérifier les propositions C et D.**
On a $2026=4\times506+2$, donc $3^{2026}\equiv3^2=9\pmod{10}$ : C est vraie. Enfin $2027=4\times506+3$, donc $3^{2027}\equiv3^3=27\equiv7\pmod{10}$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « le chiffre des unités de $3^{2024}$ est $1$ », la proposition C : « $3^{2026}\equiv9\pmod{10}$ » et la proposition D : « $3^{2027}\equiv7\pmod{10}$ ».`,
    r`**Étape 1 — Déterminer la période de $3$ modulo $7$.**
On a $3^1=3$, $3^2=9\equiv2$, $3^3\equiv6$, $3^4\equiv4$, $3^5\equiv5$ et $3^6=729=7\times104+1\equiv1\pmod7$. La période $6$ convient.

**Étape 2 — Réduire l'exposant.**
Or $2026=6\times337+4$, donc $3^{2026}=(3^6)^{337}\times3^4\equiv1\times81\equiv4\pmod7$.

**Étape 3 — Conclure.**
Le reste cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
  ],
  "exp-arithmetique-congruences-p5-s2": [
    r`**Étape 1 — Rappeler le cycle de $2$ modulo $7$.**
On a $2^1\equiv2$, $2^2\equiv4$ et $2^3\equiv1\pmod7$. La période est donc $3$.

**Étape 2 — Réduire l'exposant modulo $3$.**
Comme $10=3\times3+1$, on a $2^{10}=(2^3)^3\times2\equiv1\times2=2\pmod7$. On peut vérifier directement : $2^{10}=1024=7\times146+2$. On pouvait aussi écrire $10=9+1$, donc $2^{10}=(2^3)^3\times2$.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le cycle des unités de $2^m$.**
Modulo $10$, les puissances de $2$ se terminent par $2,4,8,6$ lorsque $m\equiv1,2,3,0\pmod4$. La période est $4$.

**Étape 2 — Réduire l'exposant.**
Ici $5\equiv1\pmod4$, donc $2^5\equiv2\pmod{10}$. Cela correspond à la proposition A. Les chiffres $4$, $8$ et $6$ correspondent aux autres restes de l'exposant modulo $4$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ ».`,
    r`**Étape 1 — Rappeler le cycle des unités de $3^m$.**
Modulo $10$, les puissances de $3$ se terminent par $3,9,7,1$ pour $m\equiv1,2,3,0\pmod4$.

**Étape 2 — Appliquer avec $m=6$.**
Comme $6\equiv2\pmod4$, on a $3^6\equiv3^2=9\pmod{10}$. On peut vérifier directement : $3^6=729$, dont le chiffre des unités est bien $9$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $3^6=729\equiv9\pmod{10}$.`,
    r`**Étape 1 — Utiliser $3^2\equiv1\pmod8$.**
On a $3^2=9\equiv1\pmod8$. Ainsi, pour tout entier $q$, $3^{2q}\equiv1\pmod8$ et $3^{2q+1}\equiv3\pmod8$.

**Étape 2 — Appliquer avec $5=2\times2+1$.**
On obtient $3^5=3^{2\times2+1}\equiv3\pmod8$. On peut vérifier directement : $3^5=243=8\times30+3$. On pouvait aussi écrire $5=4+1$, donc $3^5=(3^2)^2\times3$.

**Étape 3 — Conclure.**
Le reste cherché est $3$.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Factoriser par $2^3$.**
Pour $m\ge3$, on peut écrire $2^m=2^3\times2^{m-3}=8\times2^{m-3}$. Ce produit est donc un multiple de $8$.

**Étape 2 — En déduire le reste.**
Ainsi $2^m\equiv0\pmod8$ pour tout $m\ge3$. Par exemple, $2^3=8\equiv0$ et $2^4=16\equiv0$. Cela correspond à la proposition C.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Rappeler le cycle des unités de $2^m$.**
Modulo $10$, les chiffres des unités de $2^m$ sont $2,4,8,6$ selon $m\equiv1,2,3,0\pmod4$.

**Étape 2 — Appliquer avec $m=10$.**
Comme $10\equiv2\pmod4$, on a $2^{10}\equiv2^2=4\pmod{10}$. On peut vérifier directement : $2^{10}=1024$, dont le chiffre des unités est $4$.

**Étape 3 — Conclure.**
Le chiffre des unités cherché est $4$.

> **Conclusion.** La valeur cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le cycle de $2$ modulo $7$.**
On a $2^1\equiv2$, $2^2\equiv4$ et $2^3\equiv1\pmod7$. Le cycle est donc $2,4,1$ selon que l'exposant est congru à $1,2,0$ modulo $3$.

**Étape 2 — Appliquer avec $m\equiv2\pmod3$.**
Si $m\equiv2\pmod3$, alors $2^m\equiv2^2=4\pmod7$. Cela correspond à la proposition C. Les valeurs $1$ et $2$ correspondent aux autres restes possibles de l'exposant.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Calculer $2^4$.**
On a $2^4=16$.

**Étape 2 — Effectuer la division par $8$.**
Or $16=8\times2+0$, donc $2^4\equiv0\pmod8$. On peut aussi utiliser le cycle $2^m\pmod8$, qui vaut $0$ pour $m\ge3$. Plus généralement, pour tout $m\ge3$, $2^m=8\times2^{m-3}$ est un multiple de $8$, donc son reste est nul. Ici $m=4$ donne bien $16=8\times2$.

**Étape 3 — Répondre.**
L'affirmation est vérifiée.

> **Conclusion.** La réponse est « oui » : $2^4=16\equiv0\pmod8$.`,
    r`**Étape 1 — Vérifier A et B.**
Comme $12\equiv0\pmod3$, on a $2^{12}\equiv1\pmod7$ : A est vraie. Comme $8\equiv0\pmod4$, on a $3^8\equiv1\pmod{10}$ : B est vraie.

**Étape 2 — Vérifier C et réfuter D.**
Comme $6\ge3$, on a $2^6\equiv0\pmod8$ : C est vraie. Enfin $4$ est pair, donc $3^4\equiv1\pmod8$ et non $3$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^{12}\equiv1\pmod7$ », la proposition B : « $3^8\equiv1\pmod{10}$ » et la proposition C : « $2^6\equiv0\pmod8$ ».`,
    r`**Étape 1 — Rappeler le cycle des unités de $3^m$.**
Modulo $10$, les chiffres des unités de $3^m$ sont $3,9,7,1$ selon $m\equiv1,2,3,0\pmod4$.

**Étape 2 — Appliquer avec $m=10$.**
Comme $10\equiv2\pmod4$, on a $3^{10}\equiv3^2=9\pmod{10}$. Cela correspond à la proposition D. On peut vérifier que $3^{10}=59\,049$, dont le chiffre des unités est $9$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $9$ ».`,
    r`**Étape 1 — Rappeler le cycle de $2$ modulo $7$.**
On a $2^3\equiv1\pmod7$, donc la période est $3$ : le reste vaut $1,2,4$ selon que l'exposant est congru à $0,1,2$ modulo $3$.

**Étape 2 — Réduire l'exposant.**
Or $2026=3\times675+1$, donc $2026\equiv1\pmod3$. Ainsi $2^{2026}\equiv2^1=2\pmod7$. On peut vérifier que $2026=2025+1$ et que $2025=3\times675$ est divisible par $3$.

**Étape 3 — Conclure.**
Le reste cherché est $2$.

> **Conclusion.** La valeur cherchée est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le cycle des unités de $2^m$.**
Modulo $10$, les chiffres des unités de $2^m$ sont $2,4,8,6$ pour $m\equiv1,2,3,0\pmod4$.

**Étape 2 — Réduire l'exposant $2026$.**
Comme $2026=4\times506+2$, on a $2^{2026}\equiv2^2=4\pmod{10}$. Cela correspond à la proposition B. Les chiffres $6$, $8$ et $2$ correspondent aux autres restes de $2026$ modulo $4$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $4$ ».`,
    r`**Étape 1 — Rappeler le cycle des unités de $3^m$.**
Modulo $10$, les chiffres des unités de $3^m$ sont $3,9,7,1$ pour $m\equiv1,2,3,0\pmod4$.

**Étape 2 — Appliquer avec $m=2025$.**
Comme $2025=4\times506+1$, on a $3^{2025}\equiv3^1=3\pmod{10}$, et non $9$. Le chiffre des unités est donc $3$. On peut vérifier que $2025=4\times506+1$.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $3^{2025}\equiv3\pmod{10}$.`,
    r`**Étape 1 — Vérifier A et B.**
Comme $3^2\equiv1\pmod8$, on a $3^{2026}=(3^2)^{1013}\equiv1\pmod8$ : A est vraie. De même, $3^{2027}=3^{2026}\times3\equiv3\pmod8$ : B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Or $2026=3\times675+1$, donc $2^{2026}\equiv2\pmod7$ et non $1$ : C est fausse. Enfin, comme $2026\ge3$, $2^{2026}\equiv0\pmod8$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, B et D sont vraies, C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3^{2026}\equiv1\pmod8$ », la proposition B : « $3^{2027}\equiv3\pmod8$ » et la proposition D : « $2^{2026}\equiv0\pmod8$ ».`,
    r`**Étape 1 — Utiliser le cycle de $3$ modulo $8$.**
On a $3^2=9\equiv1\pmod8$. Ainsi $3^m\equiv1\pmod8$ lorsque $m$ est pair et $3^m\equiv3\pmod8$ lorsque $m$ est impair.

**Étape 2 — Appliquer avec $m=2026$.**
Comme $2026$ est pair, on peut écrire $3^{2026}=(3^2)^{1013}\equiv1^{1013}=1\pmod8$. Le reste est donc $1$.

**Étape 3 — Conclure.**
Le reste cherché est $1$.

> **Conclusion.** La valeur cherchée est $\boxed{1}$.`,
    r`**Étape 1 — Trouver la période de $2$ modulo $9$.**
On a $2^6=64=9\times7+1$, donc $2^6\equiv1\pmod9$. La période $6$ convient.

**Étape 2 — Réduire l'exposant modulo $6$.**
Or $2026=6\times337+4$, donc $2^{2026}=(2^6)^{337}\times2^4\equiv1\times16\equiv7\pmod9$. Il ne faut pas réduire $2026$ modulo $9$, ce qui donnerait un résultat faux.

**Étape 3 — Conclure.**
Le reste cherché est $7$.

> **Conclusion.** La valeur cherchée est $\boxed{7}$.`,
    r`**Étape 1 — Identifier la bonne période.**
On a $2^6=64\equiv1\pmod9$, donc la période des puissances de $2$ modulo $9$ divise $6$. Il faut réduire l'exposant modulo $6$, et non modulo $9$.

**Étape 2 — Appliquer la réduction.**
Comme $2026=6\times337+4$, on obtient $2^{2026}\equiv2^4=16\equiv7\pmod9$. Cela correspond à la proposition B. Les autres propositions utilisent $9$, $4$ ou $3$, qui ne sont pas des périodes : par exemple $2^3=8\not\equiv1\pmod9$.

**Étape 3 — Conclure.**
La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « réduire $2026$ modulo $6$, car $2^6\equiv1\pmod9$ ».`,
    r`**Étape 1 — Utiliser le cycle de $3$ modulo $8$.**
On a $3^2=9\equiv1\pmod8$. Comme $2026$ est pair, on peut écrire $3^{2026}=(3^2)^{1013}$.

**Étape 2 — Calculer le reste.**
Ainsi $3^{2026}\equiv1^{1013}=1\pmod8$, et non $3$. Le reste est $1$. On peut vérifier que $2026=2\times1013$ et que $1013$ est entier, donc l'exposant est bien pair.

**Étape 3 — Répondre.**
L'affirmation est fausse.

> **Conclusion.** La réponse est « non » : $3^{2026}=(3^2)^{1013}\equiv1\pmod8$.`,
    r`**Étape 1 — Vérifier A.**
Comme $2025=3\times675$, on a $2^{2025}=(2^3)^{675}\equiv1\pmod7$ : A est vraie.

**Étape 2 — Vérifier B, C et D.**
Comme $2026\equiv2\pmod4$, on a $3^{2026}\equiv3^2=9\pmod{10}$, donc B est fausse. Comme $2026=3\times675+1$, on a $2^{2026}\equiv2\pmod7$ : C est vraie. Enfin $2026\equiv2\pmod4$, donc $2^{2026}\equiv2^2=4\pmod{10}$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations A, C et D sont vraies, B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2^{2025}\equiv1\pmod7$ », la proposition C : « $2^{2026}\equiv2\pmod7$ » et la proposition D : « $2^{2026}\equiv4\pmod{10}$ ».`,
    r`**Étape 1 — Regrouper les termes par paires.**
On a $3^{2j}\equiv1\pmod8$ et $3^{2j+1}\equiv3\pmod8$, donc chaque paire $3^{2j}+3^{2j+1}$ est congrue à $1+3=4\pmod8$.

**Étape 2 — Compter les termes.**
De $k=0$ à $2025$, il y a $2026$ termes, soit $1013$ paires, puis il reste le terme $3^{2026}\equiv1\pmod8$. Ainsi la somme est congrue à $1013\times4+1\pmod8$. Comme $1013$ est impair, $1013\times4\equiv4\pmod8$, donc la somme est congrue à $4+1=5\pmod8$.

**Étape 3 — Conclure.**
Le reste cherché est $5$.

> **Conclusion.** La valeur cherchée est $\boxed{5}$.`,
  ],
  "exp-arithmetique-congruences-p6-s0": [
    r`**Étape 1 — Écrire $N$ en base $10$.**
On a $N=a_m10^m+\cdots+a_210^2+a_110+a_0$. Comme $100=4\times25$, on a $100\equiv0\pmod4$, donc $10^2\equiv0\pmod4$ et $10^i\equiv0\pmod4$ pour tout $i\ge2$.

**Étape 2 — Réduire modulo $4$.**
Ainsi $N\equiv10a_1+a_0\pmod4$. Or $10a_1+a_0$ est exactement le nombre formé par les deux derniers chiffres de $N$. Donc $4\mid N$ si et seulement si ce nombre à deux chiffres est divisible par $4$.

**Étape 3 — Éliminer les distracteurs.**
A est le critère pour $2$, pas pour $4$. B est le critère pour $3$ ou $9$. D est insuffisant : le nombre $14$ se termine par deux chiffres divisibles par $2$, mais $14$ n'est pas divisible par $4$. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « Le nombre formé par ses deux derniers chiffres est divisible par $4$. ».`,
    r`**Étape 1 — Utiliser le chiffre des unités.**
Pour la division par $5$, on a $10\equiv0\pmod5$, donc $N\equiv a_0\pmod5$ où $a_0$ est le chiffre des unités. Le nombre $3\,478$ a pour chiffre des unités $8$.

**Étape 2 — Réduire modulo $5$.**
On a $8\equiv3\pmod5$, donc $3\,478\equiv3\pmod5$.

**Étape 3 — Vérifier par division euclidienne.**
En effet $3\,478=5\times695+3$, avec $0\le3<5$. Le reste est bien $3$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{3}$.`,
    r`**Étape 1 — Appliquer le critère pour $4$.**
Un nombre est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$. Pour $2\,026$, les deux derniers chiffres forment le nombre $26$.

**Étape 2 — Tester $26$.**
On a $26=4\times6+2$, donc $26\equiv2\pmod4$ : $26$ n'est pas divisible par $4$.

**Étape 3 — Conclure.**
Par conséquent $2\,026$ n'est pas divisible par $4$. On peut vérifier que $2\,026=4\times506+2$. La réponse est « non ».

> **Conclusion.** Puisque $26\equiv2\pmod4$, le nombre $2\,026$ n'est pas divisible par $4$ : la réponse est « non ».`,
    r`**Étape 1 — Rappeler le critère pour $2$.**
Un entier est divisible par $2$ si et seulement si son chiffre des unités est pair, c'est-à-dire appartenir à $\{0\,;\,2\,;\,4\,;\,6\,;\,8\}$.

**Étape 2 — Examiner chaque nombre.**
$14$ se termine par $4$, qui est pair : $14$ est divisible par $2$. $27$ se termine par $7$, impair : $27$ n'est pas divisible par $2$. $30$ se termine par $0$, pair : $30$ est divisible par $2$. $51$ se termine par $1$, impair : $51$ n'est pas divisible par $2$.

**Étape 3 — Conclure.**
Les nombres divisibles par $2$ sont $14$ et $30$, c'est-à-dire les propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $14$ » et C : « $30$ ».`,
    r`**Étape 1 — Caractériser les multiples de $5$.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$. Entre $1$ et $100$, les multiples de $5$ sont donc $5,10,15,\ldots,100$.

**Étape 2 — Compter ces multiples.**
Ils s'écrivent $5k$ avec $1\le k\le20$ puisque $5\times20=100$. Il y en a donc $20$.

**Étape 3 — Vérifier.**
Parmi les nombres de $1$ à $100$, il y a $10$ nombres se terminant par $5$ (de $5$ à $95$) et $10$ nombres se terminant par $0$ (de $10$ à $100$), soit $10+10=20$. Le compte est cohérent.

> **Conclusion.** Il y a $\boxed{20}$ entiers divisibles par $5$ entre $1$ et $100$ inclus.`,
    r`**Étape 1 — Rappeler le critère pour $25$.**
Un entier est divisible par $25$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $25$. Les nombres à deux chiffres divisibles par $25$ sont $00$, $25$, $50$ et $75$.

**Étape 2 — Examiner les deux derniers chiffres.**
$2\,024$ se termine par $24$ : $24$ n'est pas divisible par $25$. $2\,075$ se termine par $75$ : $75=25\times3$, donc $2\,075$ est divisible par $25$. $2\,030$ se termine par $30$ et $2\,090$ par $90$ : ni l'un ni l'autre n'est divisible par $25$.

**Étape 3 — Vérifier et conclure.**
On a $2\,075=25\times83$. Seul le nombre $2\,075$ convient, ce qui correspond à la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $2\,075$ ».`,
    r`**Étape 1 — Utiliser les deux derniers chiffres.**
Modulo $4$, on a $100\equiv0$, donc $123\,457\equiv57\pmod4$, où $57$ est le nombre formé par les deux derniers chiffres.

**Étape 2 — Calculer le reste de $57$ modulo $4$.**
On a $57=4\times14+1$, donc $57\equiv1\pmod4$.

**Étape 3 — Conclure.**
Ainsi $123\,457\equiv1\pmod4$. Le reste de la division euclidienne par $4$ est donc $1$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{1}$.`,
    r`**Étape 1 — Rappeler le critère pour $25$.**
Un entier est divisible par $25$ si et seulement si ses deux derniers chiffres forment un nombre divisible par $25$, c'est-à-dire $00$, $25$, $50$ ou $75$.

**Étape 2 — Examiner $12\,345$.**
Les deux derniers chiffres de $12\,345$ sont $4$ et $5$, qui forment le nombre $45$. Or $45=25\times1+20$, donc $45$ n'est pas divisible par $25$.

**Étape 3 — Conclure.**
Par conséquent $12\,345$ n'est pas divisible par $25$. On peut vérifier que $12\,345=25\times493+20$. La réponse est « non ».

> **Conclusion.** Puisque $45\equiv20\pmod{25}$, le nombre $12\,345$ n'est pas divisible par $25$ : la réponse est « non ».`,
    r`**Étape 1 — Rappeler le critère pour $4$.**
Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$.

**Étape 2 — Tester chaque nombre.**
$312$ se termine par $12$, et $12=4\times3$ : $312$ est divisible par $4$. $418$ se termine par $18$, or $18=4\times4+2$ : $418$ n'est pas divisible par $4$. $724$ se termine par $24=4\times6$ : $724$ est divisible par $4$. $1\,030$ se termine par $30$, or $30=4\times7+2$ : $1\,030$ n'est pas divisible par $4$.

**Étape 3 — Conclure.**
Les nombres divisibles par $4$ sont $312$ et $724$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $312$ » et C : « $724$ ».`,
    r`**Étape 1 — Caractériser les multiples de $25$.**
Un multiple de $25$ se termine par $00$, $25$, $50$ ou $75$. En partant de $2\,000$, les multiples successifs de $25$ sont $2\,000$, $2\,025$, $2\,050$, $2\,075$, etc.

**Étape 2 — Comparer à $2\,026$.**
Le nombre $2\,025$ est inférieur à $2\,026$. Le multiple suivant est $2\,050$, qui est bien strictement supérieur à $2\,026$.

**Étape 3 — Vérifier.**
On a $2\,050=25\times82$ et $2\,050>2\,026$. C'est le plus petit multiple de $25$ répondant à la condition.

> **Conclusion.** Le plus petit entier cherché est $\boxed{2050}$.`,
    r`**Étape 1 — Écrire la condition sur les deux derniers chiffres.**
Le nombre $N=5\,74a$ se termine par les chiffres $4$ et $a$, qui forment le nombre $40+a$. Il est divisible par $4$ si et seulement si $40+a$ est divisible par $4$.

**Étape 2 — Simplifier la condition.**
Comme $40=4\times10$, on a $40+a\equiv a\pmod4$. La condition équivaut donc à $a\equiv0\pmod4$.

**Étape 3 — Tester les valeurs proposées.**
Parmi $1$, $2$, $6$ et $8$, seul $8$ est divisible par $4$. On vérifie que $5\,748=4\times1\,437$. La proposition D est donc la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Encadrer les multiples de $25$ à trois chiffres.**
Un nombre à trois chiffres est compris entre $100$ et $999$. Les multiples de $25$ s'écrivent $25k$. On a $25\times4=100$ et $25\times39=975$, tandis que $25\times40=1\,000$.

**Étape 2 — Compter les valeurs de $k$.**
Les entiers $k$ convenables vont de $4$ à $39$ inclus. Leur nombre est $39-4+1=36$.

**Étape 3 — Vérifier.**
La liste commence à $100,125,150$ et se termine par $925,950,975$. Il y a bien $36$ multiples de $25$ entre $100$ et $999$.

> **Conclusion.** Il y a $\boxed{36}$ nombres à trois chiffres divisibles par $25$.`,
    r`**Étape 1 — Justifier A.**
Si $4\mid N$, alors $N=4k=2(2k)$ pour un certain entier $k$, donc $2\mid N$. A est vraie.

**Étape 2 — Justifier B et C.**
Si $2\mid N$ et $5\mid N$, le chiffre des unités de $N$ est pair et vaut $0$ ou $5$ : il vaut donc $0$, ce qui signifie que $10\mid N$. B est vraie. Si $25\mid N$, alors $N=25k=5(5k)$, donc $5\mid N$. C est vraie.

**Étape 3 — Réfuter D.**
$4$ est divisible par $4$ mais $4=8\times0+4$ n'est pas divisible par $8$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $N$ est divisible par $4$, alors $N$ est divisible par $2$. », B : « Si $N$ est divisible par $2$ et par $5$, alors $N$ est divisible par $10$. » et C : « Si $N$ est divisible par $25$, alors $N$ est divisible par $5$. ».`,
    r`**Étape 1 — Traduire la terminaison par $50$.**
Un entier dont l'écriture décimale se termine par $50$ s'écrit $N=100q+50$ pour un certain entier naturel $q$.

**Étape 2 — Factoriser par $25$.**
On a $N=25(4q+2)$, donc $N$ est divisible par $25$. Le critère des deux derniers chiffres donne le même résultat : $50=2\times25$.

**Étape 3 — Conclure.**
Un tel entier est donc toujours divisible par $25$ : la réponse est « oui ». En revanche, il n'est pas nécessairement divisible par $4$, comme le montre $50$.

> **Conclusion.** Puisque $100q+50=25(4q+2)$, un entier se terminant par $50$ est divisible par $25$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire la condition de divisibilité par $4$.**
Le nombre $N=2\,02a$ a pour deux derniers chiffres $2$ et $a$, qui forment le nombre $20+a$. Donc $4\mid N$ si et seulement si $20+a\equiv0\pmod4$.

**Étape 2 — Résoudre la congruence.**
Comme $20\equiv0\pmod4$, la condition devient $a\equiv0\pmod4$. Le chiffre $a$ appartient à $\{0\,;\,1\,;\,\ldots\,;\,9\}$, donc les valeurs possibles sont $a=0$, $a=4$ et $a=8$.

**Étape 3 — Calculer la somme.**
On vérifie que $2\,020$, $2\,024$ et $2\,028$ sont divisibles par $4$. La somme des valeurs possibles est $0+4+8=12$.

> **Conclusion.** La somme des valeurs possibles de $a$ vaut $\boxed{12}$.`,
    r`**Étape 1 — Utiliser le critère pour $25$.**
Un nombre divisible par $25$ se termine par $00$, $25$, $50$ ou $75$. Comme tous ses chiffres doivent être impairs, le chiffre des unités doit être impair : parmi les terminaisons possibles, seule $75$ convient (les autres contiennent un chiffre pair $0$ ou $2$).

**Étape 2 — Compter les possibilités.**
Le nombre s'écrit donc sous la forme $abcd$ avec $a,b$ impairs et les deux derniers chiffres égaux à $75$. Le chiffre des milliers $a$ peut être $1,3,5,7$ ou $9$ : $5$ choix. Le chiffre des centaines $b$ peut aussi être $1,3,5,7$ ou $9$ : $5$ choix.

**Étape 3 — Multiplier et conclure.**
Il y a donc $5\times5=25$ nombres convenables. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $25$ ».`,
    r`**Étape 1 — Réduire la base modulo $25$.**
On a $2\,027=25\times81+2$, donc $2\,027\equiv2\pmod{25}$. Ainsi $2\,027^{2\,027}\equiv2^{2\,027}\pmod{25}$.

**Étape 2 — Trouver la période des puissances de $2$ modulo $25$.**
On a $2^{10}=1\,024=25\times40+24\equiv-1\pmod{25}$. Donc $2^{20}\equiv(-1)^2\equiv1\pmod{25}$.

**Étape 3 — Réduire l'exposant.**
La division euclidienne de $2\,027$ par $20$ donne $2\,027=20\times101+7$. Donc $2^{2\,027}=(2^{20})^{101}\times2^7\equiv1\times128\equiv3\pmod{25}$ puisque $128=25\times5+3$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{3}$.`,
    r`**Étape 1 — Justifier A.**
Le cours établit que $N\equiv10a_1+a_0\pmod4$, où $10a_1+a_0$ est le nombre formé par les deux derniers chiffres. Donc $4\mid N$ si et seulement si ce nombre est divisible par $4$ : A est vraie.

**Étape 2 — Réfuter B.**
Le critère énoncé (« chiffre des unités égal à $0$ ou $5$ ») caractérise la divisibilité par $5$, pas par $25$. Par exemple $15$ se termine par $5$ mais $15$ n'est pas divisible par $25$. B est fausse.

**Étape 3 — Justifier C et réfuter D.**
On a $N\equiv a_0\pmod2$, donc $2\mid N$ si et seulement si $a_0$ est pair : C est vraie. Enfin $4$ est divisible par $4$ mais pas par $25$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $N$ est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$. » et C : « $N$ est divisible par $2$ si et seulement si son chiffre des unités est pair. ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour qu'un entier divisible par $25$ soit aussi divisible par $4$, il devrait être divisible par $4\times25=100$ (car $4$ et $25$ sont premiers entre eux), donc se terminer par $00$.

**Étape 2 — Vérifier le contre-exemple $25$.**
Le nombre $25$ est divisible par $25$, mais $25=4\times6+1$, donc $25$ n'est pas divisible par $4$.

**Étape 3 — Conclure.**
Il existe au moins un entier divisible par $25$ qui n'est pas divisible par $4$ : la réponse est « non ». L'affirmation est donc fausse en général.

> **Conclusion.** Le nombre $25$ est divisible par $25$ mais $25\equiv1\pmod4$ : la réponse est « non ».`,
    r`**Étape 1 — Analyser les deux derniers chiffres.**
Un nombre à quatre chiffres se terminant par $2$ s'écrit avec un chiffre des dizaines $b\in\{0\,;\,1\,;\,\ldots\,;\,9\}$ et pour deux derniers chiffres le nombre $10b+2$.

**Étape 2 — Imposer la divisibilité par $4$.**
On veut $10b+2\equiv0\pmod4$. Or $10b+2\equiv2b+2\equiv2(b+1)\pmod4$. Cette quantité est divisible par $4$ si et seulement si $b+1$ est pair, c'est-à-dire si $b$ est impair. Ainsi $b\in\{1\,;\,3\,;\,5\,;\,7\,;\,9\}$ : $5$ choix.

**Étape 3 — Compter les nombres.**
Le chiffre des milliers a $9$ choix ($1$ à $9$) et le chiffre des centaines a $10$ choix ($0$ à $9$). Il y a donc $9\times10\times5=450$ nombres convenables. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $450$ ».`,
  ],
  "exp-arithmetique-congruences-p6-s1": [
    r`**Étape 1 — Utiliser $10\equiv1\pmod3$.**
Si $N=a_m10^m+\cdots+a_110+a_0$, alors $10^i\equiv1\pmod3$ pour tout $i\ge0$. Donc $N\equiv a_m+\cdots+a_1+a_0\pmod3$, où le membre de droite est la somme des chiffres de $N$.

**Étape 2 — Traduire la divisibilité.**
Ainsi $3\mid N$ si et seulement si la somme des chiffres de $N$ est congrue à $0$ modulo $3$, c'est-à-dire divisible par $3$. La proposition B est donc exacte.

**Étape 3 — Éliminer les distracteurs.**
A est faux : $13$ se termine par $3$ mais n'est pas divisible par $3$. C est faux : $112$ se termine par $12$, divisible par $3$, mais $1+1+2=4$ n'est pas divisible par $3$. D est faux : pour $13$, le produit des chiffres vaut $3$, divisible par $3$, alors que $13$ ne l'est pas.

> **Conclusion.** La bonne réponse est la proposition B : « La somme de ses chiffres est divisible par $3$. ».`,
    r`**Étape 1 — Calculer la somme des chiffres.**
Pour $2\,026$, la somme des chiffres vaut $2+0+2+6=10$. Comme $10\equiv1\pmod9$, on a $2\,026\equiv10\equiv1\pmod9$.

**Étape 2 — Lire le reste.**
Le reste de la division euclidienne par $9$ est l'entier compris entre $0$ et $8$ congru à $2\,026$ modulo $9$. C'est donc $1$.

**Étape 3 — Vérifier.**
On a $2\,026=9\times225+1$, ce qui confirme que le reste est $1$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer la somme des chiffres.**
Pour $45\,123$, la somme des chiffres est $4+5+1+2+3=15$.

**Étape 2 — Tester la divisibilité par $3$.**
On a $15=3\times5$, donc $15\equiv0\pmod3$. Par le critère de divisibilité par $3$, le nombre $45\,123$ est divisible par $3$.

**Étape 3 — Conclure et vérifier.**
La réponse est « oui ». On peut vérifier que $45\,123=3\times15\,041$. En revanche, $15$ n'est pas divisible par $9$, donc $45\,123$ n'est pas divisible par $9$.

> **Conclusion.** Puisque la somme des chiffres vaut $15\equiv0\pmod3$, le nombre est divisible par $3$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler le critère pour $9$.**
Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.

**Étape 2 — Calculer chaque somme.**
Pour $108$ : $1+0+8=9$, divisible par $9$. Pour $124$ : $1+2+4=7$, non divisible par $9$. Pour $207$ : $2+0+7=9$, divisible par $9$. Pour $319$ : $3+1+9=13$, non divisible par $9$.

**Étape 3 — Conclure.**
Les nombres divisibles par $9$ sont $108$ et $207$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $108$ » et C : « $207$ ».`,
    r`**Étape 1 — Additionner les chiffres.**
Le nombre $5\,804$ a pour chiffres $5$, $8$, $0$ et $4$. Leur somme vaut $5+8+0+4=17$.

**Étape 2 — Interpréter cette somme.**
Cette somme sert à tester la divisibilité par $3$ et par $9$ : comme $17\equiv2\pmod3$ et $17\equiv8\pmod9$, le nombre $5\,804$ n'est divisible ni par $3$ ni par $9$.

**Étape 3 — Conclure.**
La somme des chiffres demandée est $17$.

> **Conclusion.** La somme des chiffres vaut $\boxed{17}$.`,
    r`**Étape 1 — Rappeler le critère pour $9$.**
Un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$.

**Étape 2 — Calculer les sommes.**
$126$ : $1+2+6=9$, divisible par $9$. $234$ : $2+3+4=9$, divisible par $9$. $342$ : $3+4+2=9$, divisible par $9$. $451$ : $4+5+1=10$, et $10=9\times1+1$, donc $10$ n'est pas divisible par $9$.

**Étape 3 — Conclure.**
Le seul nombre qui n'est pas divisible par $9$ est $451$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $451$ ».`,
    r`**Étape 1 — Écrire la somme des chiffres.**
Le nombre $N=3\,12a$ a pour somme des chiffres $3+1+2+a=6+a$. Il est divisible par $9$ si et seulement si $6+a$ est divisible par $9$.

**Étape 2 — Tenir compte du chiffre $a$.**
Comme $a\in\{0\,;\,1\,;\,\ldots\,;\,9\}$, on a $6\le6+a\le15$. Le seul multiple de $9$ compris entre $6$ et $15$ est $9$. On doit donc avoir $6+a=9$, soit $a=3$.

**Étape 3 — Vérifier.**
Le nombre obtenu est $3\,123$, dont la somme des chiffres vaut $9$. On a $3\,123=9\times347$, donc $N$ est bien divisible par $9$.

> **Conclusion.** La valeur du chiffre des unités est $a=\boxed{3}$.`,
    r`**Étape 1 — Calculer la somme des chiffres.**
Pour $987$, la somme des chiffres vaut $9+8+7=24$.

**Étape 2 — Tester la divisibilité par $9$.**
On a $24=9\times2+6$, donc $24\equiv6\pmod9$. La somme des chiffres n'est pas divisible par $9$.

**Étape 3 — Conclure et vérifier.**
Le nombre $987$ n'est pas divisible par $9$ : la réponse est « non ». On peut vérifier que $987=9\times109+6$. En revanche, $24$ est divisible par $3$, donc $987$ est divisible par $3$.

> **Conclusion.** Puisque $987\equiv24\equiv6\pmod9$, le nombre n'est pas divisible par $9$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Si $9\mid N$, alors $N=9k=3(3k)$ pour un entier $k$, donc $3\mid N$ : A est vraie.

**Étape 2 — Réfuter B.**
La réciproque est fausse : $3$ est divisible par $3$ mais $3=9\times0+3$ n'est pas divisible par $9$. B est fausse.

**Étape 3 — Justifier C et D.**
On sait que $N$ et la somme $S$ de ses chiffres vérifient $N\equiv S\pmod9$ : ils ont donc le même reste modulo $9$, C est vraie. Comme $9$ est un multiple de $3$, $N-S$ est divisible par $9$, donc par $3$, et $N\equiv S\pmod3$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $N$ est divisible par $9$, alors $N$ est divisible par $3$. », C : « $N$ et la somme de ses chiffres ont le même reste modulo $9$. » et D : « $N$ et la somme de ses chiffres ont le même reste modulo $3$. ».`,
    r`**Étape 1 — Calculer la somme des chiffres.**
Pour $12\,345$, la somme des chiffres vaut $1+2+3+4+5=15$.

**Étape 2 — Réduire modulo $9$.**
On a $15=9\times1+6$, donc $15\equiv6\pmod9$. Par conséquent $12\,345\equiv6\pmod9$.

**Étape 3 — Vérifier.**
On a $12\,345=9\times1\,371+6$, ce qui confirme que le reste de la division euclidienne par $9$ est $6$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{6}$.`,
    r`**Étape 1 — Écrire la somme des chiffres.**
Le nombre $N=2\,02a$ a pour somme des chiffres $2+0+2+a=4+a$. Il est divisible par $9$ si et seulement si $4+a$ est divisible par $9$.

**Étape 2 — Tester les valeurs proposées.**
Pour $a=3$, la somme vaut $7$ : non divisible par $9$. Pour $a=4$, elle vaut $8$ : non. Pour $a=5$, elle vaut $9$ : divisible par $9$. Pour $a=6$, elle vaut $10$ : non divisible par $9$.

**Étape 3 — Vérifier et conclure.**
Avec $a=5$, on obtient $2\,025$, et $2\,025=9\times225$. La seule valeur qui convient est $a=5$, proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Encadrer les multiples de $9$ à deux chiffres.**
Un nombre à deux chiffres est compris entre $10$ et $99$. Les multiples de $9$ s'écrivent $9k$. On a $9\times1=9$ (un chiffre), $9\times2=18$ (deux chiffres) et $9\times11=99$, tandis que $9\times12=108$ a trois chiffres.

**Étape 2 — Compter les valeurs de $k$.**
Les entiers $k$ convenables vont de $2$ à $11$ inclus. Leur nombre est $11-2+1=10$.

**Étape 3 — Vérifier.**
La liste est $18,27,36,45,54,63,72,81,90,99$, soit bien $10$ nombres.

> **Conclusion.** Il y a $\boxed{10}$ nombres à deux chiffres divisibles par $9$.`,
    r`**Étape 1 — Rappeler les critères.**
Un entier est divisible par $3$ si la somme de ses chiffres est divisible par $3$, et divisible par $9$ si cette somme est divisible par $9$.

**Étape 2 — Calculer les sommes.**
$123$ : $1+2+3=6$, divisible par $3$ mais pas par $9$. $459$ : $4+5+9=18$, divisible par $9$ (donc aussi par $3$). $624$ : $6+2+4=12$, divisible par $3$ mais pas par $9$. $711$ : $7+1+1=9$, divisible par $9$.

**Étape 3 — Conclure.**
Les nombres divisibles par $3$ mais pas par $9$ sont $123$ et $624$, propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $123$ » et C : « $624$ ».`,
    r`**Étape 1 — Appliquer le critère pour $9$.**
Un entier $N$ est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$. Ici, cette somme vaut $27$.

**Étape 2 — Tester $27$.**
On a $27=9\times3$, donc $27\equiv0\pmod9$. La condition du critère est remplie.

**Étape 3 — Conclure.**
Tout entier dont la somme des chiffres vaut $27$ est donc divisible par $9$ : la réponse est « oui ». Il est aussi divisible par $3$ puisque $27$ est divisible par $3$.

> **Conclusion.** Puisque $27\equiv0\pmod9$, un entier dont la somme des chiffres vaut $27$ est divisible par $9$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer le reste de $2\,026$ modulo $9$.**
La somme des chiffres de $2\,026$ vaut $2+0+2+6=10$, donc $2\,026\equiv10\equiv1\pmod9$.

**Étape 2 — Chercher le multiple suivant.**
Les entiers strictement supérieurs à $2\,026$ ont pour restes successifs modulo $9$ : $2,3,4,5,6,7,8,0$. Le premier multiple de $9$ est donc obtenu en ajoutant $8$ : $2\,026+8=2\,034$.

**Étape 3 — Vérifier.**
La somme des chiffres de $2\,034$ vaut $2+0+3+4=9$, divisible par $9$. Donc $2\,034$ est bien divisible par $9$, et c'est le plus petit possible.

> **Conclusion.** Le plus petit entier cherché est $\boxed{2034}$.`,
    r`**Étape 1 — Écrire un nombre à trois chiffres.**
Un nombre à trois chiffres s'écrit $N=100a+10b+c$ avec $a\in\{1\,;\,\ldots\,;\,9\}$ et $b,c\in\{0\,;\,\ldots\,;\,9\}$. On impose $a+b+c=9$.

**Étape 2 — Se ramener à des entiers naturels.**
Posons $a'=a-1$. Alors $a'\ge0$ et l'équation devient $a'+b+c=8$. Comme $a'+b+c=8$, les inégalités $a'\le8$, $b\le8$ et $c\le8$ sont automatiquement vérifiées, donc les limites $a'\le8$, $b\le9$, $c\le9$ ne retirent aucune solution.

**Étape 3 — Compter les solutions.**
Le nombre de triplets d'entiers naturels $(a'\,;\,b\,;\,c)$ tels que $a'+b+c=8$ est $\binom{8+3-1}{3-1}=\binom{10}{2}=45$. La proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $45$ ».`,
    r`**Étape 1 — Calculer les premières puissances de $2$ modulo $9$.**
On a $2^1\equiv2$, $2^2\equiv4$, $2^3\equiv8\equiv-1$, $2^4\equiv-2\equiv7$, $2^5\equiv14\equiv5$ et $2^6\equiv10\equiv1\pmod9$. Les restes se répètent donc avec la période $6$.

**Étape 2 — Réduire l'exposant modulo $6$.**
On a $2\,026=6\times337+4$, donc $2^{2\,026}=(2^6)^{337}\times2^4\equiv1^{337}\times2^4\equiv16\equiv7\pmod9$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $2^{2\,026}$ par $9$ est donc $7$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{7}$.`,
    r`**Étape 1 — Justifier A et B.**
Le cours donne $N\equiv a_m+\cdots+a_0\pmod9$, donc $9\mid N$ si et seulement si la somme des chiffres est divisible par $9$ : A est vraie. De même $N\equiv a_m+\cdots+a_0\pmod3$, donc $3\mid N$ si et seulement si la somme des chiffres est divisible par $3$ : B est vraie.

**Étape 2 — Justifier C.**
Si la somme des chiffres vaut $18$, alors $18\equiv0\pmod9$, donc $N\equiv18\equiv0\pmod9$ : $N$ est divisible par $9$. C est vraie.

**Étape 3 — Réfuter D.**
La somme des chiffres d'un multiple de $9$ peut être un multiple de $9$ supérieur à $9$. Par exemple $99$ est divisible par $9$ et la somme de ses chiffres vaut $18$, pas $9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $N$ est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$. », B : « $N$ est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$. » et C : « Si la somme des chiffres de $N$ vaut $18$, alors $N$ est divisible par $9$. ».`,
    r`**Étape 1 — Utiliser le critère pour $9$.**
Un entier $N$ est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$. Ici, cette somme vaut $12$.

**Étape 2 — Tester $12$.**
On a $12=9\times1+3$, donc $12\equiv3\pmod9$ : $12$ n'est pas divisible par $9$. Ainsi $N\equiv12\equiv3\pmod9$.

**Étape 3 — Conclure.**
Un tel entier n'est pas divisible par $9$ : la réponse est « non ». En revanche, comme $12$ est divisible par $3$, cet entier est divisible par $3$.

> **Conclusion.** Puisque $12\equiv3\pmod9$, l'entier n'est pas divisible par $9$ : la réponse est « non ».`,
    r`**Étape 1 — Compter les nombres à deux chiffres divisibles par $3$.**
Les multiples de $3$ à deux chiffres vont de $12=3\times4$ à $99=3\times33$. Il y en a $33-4+1=30$.

**Étape 2 — Compter ceux qui sont aussi divisibles par $9$.**
Un nombre divisible par $3$ et par $9$ est simplement divisible par $9$ (car $9$ est un multiple de $3$). Les multiples de $9$ à deux chiffres vont de $18=9\times2$ à $99=9\times11$, soit $11-2+1=10$ nombres.

**Étape 3 — Soustraire.**
Les nombres divisibles par $3$ mais pas par $9$ sont au nombre de $30-10=20$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « $20$ ».`,
  ],
  "exp-arithmetique-congruences-p6-s2": [
    r`**Étape 1 — Utiliser $10\equiv-1\pmod{11}$.**
Si $N=a_m10^m+\cdots+a_110+a_0$, alors $10^i\equiv(-1)^i\pmod{11}$, donc
$$N\equiv a_0-a_1+a_2-\cdots+(-1)^ma_m\pmod{11}.$$
Le second membre est la somme alternée des chiffres, calculée à partir du chiffre des unités avec le signe $+$.

**Étape 2 — Traduire la divisibilité.**
Ainsi $11\mid N$ si et seulement si cette somme alternée est congrue à $0$ modulo $11$, c'est-à-dire divisible par $11$. C'est exactement la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B est faux : $121$ est divisible par $11$ mais la somme de ses chiffres vaut $1+2+1=4$, non divisible par $11$. C est faux : $110$ est divisible par $11$ alors que ses deux derniers chiffres forment $10$, non divisible par $11$. D est faux : pour $110$, la différence $0-1=-1$ n'est pas divisible par $11$.

> **Conclusion.** La bonne réponse est la proposition A : « La somme alternée de ses chiffres, en partant du chiffre des unités avec le signe $+$, est divisible par $11$. ».`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $2\,026$, on part du chiffre des unités $6$ avec le signe $+$ : la somme alternée vaut $6-2+0-2=2$.

**Étape 2 — Lire le reste.**
On a donc $2\,026\equiv2\pmod{11}$. Comme $2$ est compris entre $0$ et $10$, c'est le reste de la division euclidienne de $2\,026$ par $11$.

**Étape 3 — Vérifier.**
On a $2\,026=11\times184+2$, ce qui confirme que le reste est bien $2$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $1\,232$, en partant du chiffre des unités avec le signe $+$, on obtient $2-3+2-1=0$.

**Étape 2 — Appliquer le critère pour $11$.**
La somme alternée vaut $0$, qui est divisible par $11$. Donc $1\,232$ est divisible par $11$.

**Étape 3 — Vérifier et conclure.**
On a en effet $1\,232=11\times112$. La réponse est donc « oui ».

> **Conclusion.** Puisque la somme alternée $2-3+2-1=0$ est divisible par $11$, le nombre $1\,232$ est divisible par $11$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler le critère pour $11$.**
Un entier est divisible par $11$ si et seulement si sa somme alternée, en partant des unités avec le signe $+$, est divisible par $11$.

**Étape 2 — Calculer chaque somme alternée.**
Pour $121$ : $1-2+1=0$, divisible par $11$. Pour $314$ : $4-1+3=6$, non divisible par $11$. Pour $209$ : $9-0+2=11$, divisible par $11$. Pour $156$ : $6-5+1=2$, non divisible par $11$.

**Étape 3 — Conclure.**
Les nombres divisibles par $11$ sont $121$ et $209$, soit les propositions A et C. On peut vérifier que $121=11\times11$ et $209=11\times19$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $121$ » et C : « $209$ ».`,
    r`**Étape 1 — Appliquer le critère pour $11$.**
Pour $5\,804$, on part du chiffre des unités $4$ avec le signe $+$, puis on alterne les signes : $4-0+8-5$.

**Étape 2 — Calculer.**
On obtient $4-0+8-5=12-5=7$. La somme alternée vaut donc $7$.

**Étape 3 — Interpréter.**
Comme $7$ n'est pas divisible par $11$, le nombre $5\,804$ n'est pas divisible par $11$. En effet $5\,804=11\times527+7$.

> **Conclusion.** La somme alternée vaut $\boxed{7}$.`,
    r`**Étape 1 — Rappeler le critère pour $11$.**
Un entier est divisible par $11$ si et seulement si sa somme alternée est divisible par $11$.

**Étape 2 — Tester chaque nombre.**
$506$ : $6-0+5=11$, divisible par $11$. $715$ : $5-1+7=11$, divisible par $11$. $867$ : $7-6+8=9$, non divisible par $11$. $913$ : $3-1+9=11$, divisible par $11$.

**Étape 3 — Conclure.**
Le seul nombre qui n'est pas divisible par $11$ est $867$, proposition C. En effet $867=11\times78+9$.

> **Conclusion.** La bonne réponse est la proposition C : « $867$ ».`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $12\,345$, en partant du chiffre des unités avec le signe $+$, on obtient $5-4+3-2+1$.

**Étape 2 — Réduire modulo $11$.**
On a $5-4+3-2+1=1+3-2+1=3$. Donc $12\,345\equiv3\pmod{11}$.

**Étape 3 — Vérifier.**
On a $12\,345=11\times1\,122+3$, donc le reste de la division euclidienne par $11$ est bien $3$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{3}$.`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $45\,672$, on part du chiffre des unités $2$ avec le signe $+$ et on alterne : $2-7+6-5+4$.

**Étape 2 — Effectuer le calcul.**
On a $2-7=-5$, puis $-5+6=1$, puis $1-5=-4$, puis $-4+4=0$. La somme alternée est nulle.

**Étape 3 — Conclure et vérifier.**
Comme $0$ est divisible par $11$, le nombre $45\,672$ est divisible par $11$. En effet $45\,672=11\times4\,152$. La réponse est « oui ».

> **Conclusion.** Puisque la somme alternée $2-7+6-5+4=0$ est divisible par $11$, le nombre $45\,672$ est divisible par $11$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler le critère pour $11$.**
Un entier est divisible par $11$ si et seulement si sa somme alternée est divisible par $11$.

**Étape 2 — Calculer les sommes alternées.**
$2\,024$ : $4-2+0-2=0$, divisible par $11$. $2\,026$ : $6-2+0-2=2$, non divisible par $11$. $3\,311$ : $1-1+3-3=0$, divisible par $11$. $2\,025$ : $5-2+0-2=1$, non divisible par $11$.

**Étape 3 — Conclure.**
Les nombres divisibles par $11$ sont $2\,024$ et $3\,311$, soit les propositions A et C. On vérifie que $2\,024=11\times184$ et $3\,311=11\times301$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $2\,024$ » et C : « $3\,311$ ».`,
    r`**Étape 1 — Calculer le reste de $2\,026$ modulo $11$.**
La somme alternée de $2\,026$ vaut $6-2+0-2=2$, donc $2\,026\equiv2\pmod{11}$.

**Étape 2 — Chercher le multiple suivant.**
Les entiers strictement supérieurs à $2\,026$ ont pour restes successifs modulo $11$ : $3,4,\ldots,10,0$. Le premier multiple de $11$ est donc obtenu en ajoutant $9$ : $2\,026+9=2\,035$.

**Étape 3 — Vérifier.**
On a $2\,035=11\times185$, donc $2\,035$ est divisible par $11$. C'est bien le plus petit entier strictement supérieur à $2\,026$ ayant cette propriété.

> **Conclusion.** Le plus petit entier cherché est $\boxed{2035}$.`,
    r`**Étape 1 — Encadrer les multiples de $11$ à trois chiffres.**
Un nombre à trois chiffres est compris entre $100$ et $999$. Les multiples de $11$ s'écrivent $11k$. On a $11\times9=99$ (deux chiffres), $11\times10=110$ et $11\times90=990$, tandis que $11\times91=1\,001$.

**Étape 2 — Compter les valeurs de $k$.**
Les entiers $k$ convenables vont de $10$ à $90$ inclus. Leur nombre est $90-10+1=81$.

**Étape 3 — Conclure.**
Il y a $81$ nombres à trois chiffres divisibles par $11$. La proposition B est la bonne : $80$ oublie une borne, $82$ et $90$ sont inexacts.

> **Conclusion.** La bonne réponse est la proposition B : « $81$ ».`,
    r`**Étape 1 — Écrire la somme alternée de $N$.**
Le nombre $N=3\,4a6$ a pour chiffres, des unités vers les milliers, $6$, $a$, $4$, $3$. Sa somme alternée vaut donc $S=6-a+4-3=7-a$.

**Étape 2 — Imposer la divisibilité par $11$.**
On veut $7-a\equiv0\pmod{11}$. Or $a$ est un chiffre, donc $0\le a\le9$, ce qui donne $-2\le7-a\le7$. Le seul multiple de $11$ dans cet intervalle est $0$, d'où $7-a=0$ et $a=7$.

**Étape 3 — Vérifier.**
Avec $a=7$, on obtient $N=3\,476$, et $3\,476=11\times316$. La valeur cherchée est bien $7$.

> **Conclusion.** La valeur du chiffre est $a=\boxed{7}$.`,
    r`**Étape 1 — Justifier A et B.**
Le cours donne $N\equiv a_0-a_1+a_2-\cdots=S\pmod{11}$. Donc $11\mid N$ si et seulement si $S\equiv0\pmod{11}$, c'est-à-dire si $S$ est divisible par $11$ : A est vraie. Pour $N=abcd$, les chiffres des unités, dizaines, centaines et milliers sont $d$, $c$, $b$, $a$, donc $S=d-c+b-a$ : B est vraie.

**Étape 2 — Justifier C.**
Si $S=-11$, alors $S\equiv0\pmod{11}$, donc $N\equiv S\equiv0\pmod{11}$ : $N$ est divisible par $11$. C est vraie.

**Étape 3 — Réfuter D.**
Si $S=11$, alors $S\equiv0\pmod{11}$, donc $N\equiv0\pmod{11}$ : $N$ est divisible par $11$, contrairement à ce qu'affirme D. Par exemple $209$ a pour somme alternée $9-0+2=11$ et $209=11\times19$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $N$ est divisible par $11$ si et seulement si $S$ est divisible par $11$. », B : « Pour $N$ à quatre chiffres s'écrivant $abcd$ avec $a\ne0$, on a $S=d-c+b-a$. » et C : « Si $S=-11$, alors $N$ est divisible par $11$. ».`,
    r`**Étape 1 — Utiliser le critère pour $11$.**
Un entier $N$ est divisible par $11$ si et seulement si sa somme alternée $S$ est divisible par $11$.

**Étape 2 — Appliquer avec $S=0$.**
Ici $S=0$. Or $0=11\times0$ est divisible par $11$. La condition du critère est donc remplie.

**Étape 3 — Conclure.**
Tout entier dont la somme alternée est nulle est divisible par $11$ : la réponse est « oui ». Par exemple $1\,232$ a pour somme alternée $0$ et $1\,232=11\times112$.

> **Conclusion.** Puisque $S=0\equiv0\pmod{11}$, l'entier est divisible par $11$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $1\,234\,567$, en partant du chiffre des unités avec le signe $+$, on obtient $7-6+5-4+3-2+1$.

**Étape 2 — Effectuer le calcul.**
On a $7-6=1$, puis $1+5=6$, puis $6-4=2$, puis $2+3=5$, puis $5-2=3$, puis $3+1=4$. Donc $1\,234\,567\equiv4\pmod{11}$.

**Étape 3 — Vérifier.**
On a $1\,234\,567=11\times112\,233+4$. Le reste de la division euclidienne par $11$ est donc bien $4$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{4}$.`,
    r`**Étape 1 — Traduire la terminaison par $3$.**
Un multiple de $11$ s'écrit $N=11k$. La condition « $N$ se termine par le chiffre $3$ » signifie $N\equiv3\pmod{10}$. Comme $11\equiv1\pmod{10}$, cela équivaut à $k\equiv3\pmod{10}$.

**Étape 2 — Encadrer $k$.**
On veut $1\,000\le11k\le9\,999$. Or $11\times90=990<1\,000$, $11\times91=1\,001$ et $11\times909=9\,999<11\times910$. Donc $91\le k\le909$.

**Étape 3 — Compter les entiers $k\equiv3\pmod{10}$.**
Ces entiers s'écrivent $k=10m+3$. Le plus petit de la liste est $93=10\times9+3$ et le plus grand est $903=10\times90+3$. Il y en a $90-9+1=82$. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $82$ ».`,
    r`**Étape 1 — Réduire la base modulo $11$.**
On a $10\equiv-1\pmod{11}$. En élevant à la puissance $2\,026$, qui est un entier pair, on obtient $10^{2\,026}\equiv(-1)^{2\,026}\pmod{11}$.

**Étape 2 — Calculer la puissance de $-1$.**
Comme $2\,026$ est pair, $(-1)^{2\,026}=1$. Ainsi $10^{2\,026}\equiv1\pmod{11}$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $10^{2\,026}$ par $11$ est donc $1$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{1}$.`,
    r`**Étape 1 — Justifier A.**
Le cours établit $N\equiv a_0-a_1+a_2-\cdots=S\pmod{11}$ : les entiers $N$ et $S$ sont donc congrus modulo $11$. A est vraie.

**Étape 2 — Justifier B et D.**
Si $S=22$, alors $S\equiv0\pmod{11}$ (car $22=11\times2$), donc $N\equiv S\equiv0\pmod{11}$ : $N$ est divisible par $11$. B est vraie. De même, si $S=-11$, alors $S\equiv0\pmod{11}$ (car $-11=11\times(-1)$), donc $N$ est divisible par $11$. D est vraie.

**Étape 3 — Réfuter C.**
Un nombre divisible par $11$ peut avoir une somme alternée non nulle. Par exemple $209=11\times19$ et sa somme alternée vaut $9-0+2=11\ne0$. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $N \equiv S \pmod{11}$. », B : « Si $S=22$, alors $N$ est divisible par $11$. » et D : « Si $S=-11$, alors $N$ est divisible par $11$. ».`,
    r`**Étape 1 — Traduire la condition.**
Un entier $N$ est divisible par $11$ si et seulement si sa somme alternée $S$ est divisible par $11$. On demande donc s'il existe un entier $N$ tel que $11\mid N$ et $S=11$.

**Étape 2 — Chercher un exemple.**
Prenons $N=209$. Sa somme alternée vaut $S=9-0+2=11$. Par ailleurs $209=11\times19$, donc $209$ est divisible par $11$.

**Étape 3 — Conclure.**
Un tel entier existe : la réponse est « oui ». Plus généralement, toute somme alternée multiple de $11$ (comme $0$, $11$, $22$ ou $-11$) donne un nombre divisible par $11$.

> **Conclusion.** Puisque $209=11\times19$ et que sa somme alternée vaut $9-0+2=11$, la réponse est « oui ».`,
    r`**Étape 1 — Écrire la condition.**
Un nombre à trois chiffres s'écrit $N=100a+10b+c$ avec $a\in\{1\,;\,\ldots\,;\,9\}$ et $b,c\in\{0\,;\,\ldots\,;\,9\}$. Sa somme alternée vaut $S=c-b+a$. On impose $S=0$, soit $b=a+c$.

**Étape 2 — Compter pour chaque valeur de $a$.**
Pour $a$ fixé, le chiffre $c$ peut prendre les valeurs $0,1,\ldots,9-a$ pour que $b=a+c$ reste un chiffre (donc $b\le9$). Cela fait $10-a$ possibilités.

**Étape 3 — Sommer.**
Le nombre total de nombres convenables est $9+8+7+6+5+4+3+2+1=45$. La proposition B est la bonne. On peut vérifier que $a=1$ donne $b=1+c$, soit les nombres $110,121,132,\ldots,198$ (il y en a $9$).

> **Conclusion.** La bonne réponse est la proposition B : « $45$ ».`,
  ],
  "exp-arithmetique-congruences-p6-s3": [
    r`**Étape 1 — Décomposer $6$ en facteurs premiers entre eux.**
On a $6=2\times3$. Les entiers $2$ et $3$ sont premiers entre eux, donc un entier est divisible par $6$ si et seulement s'il est divisible par $2$ et par $3$.

**Étape 2 — Conclure pour la bonne proposition.**
Un nombre est divisible par $2$ et par $3$ si et seulement si $6\mid N$ : la proposition A est exacte.

**Étape 3 — Éliminer les distracteurs.**
B est faux : $12$ est divisible par $6$ mais la somme de ses chiffres vaut $3$, non divisible par $9$. C est faux : $8$ est divisible par $2$ et par $4$ mais pas par $6$. D est faux : $16$ se termine par $6$ mais $16$ n'est pas divisible par $6$.

> **Conclusion.** La bonne réponse est la proposition A : « $N$ est divisible par $2$ et par $3$. ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $365$ par $7$.**
On a $7\times52=364$, donc $365=7\times52+1$, avec $0\le1<7$.

**Étape 2 — Lire le reste.**
Le reste de la division euclidienne de $365$ par $7$ est donc $1$. Cela signifie qu'une année ordinaire décale le jour de la semaine de $1$ jour : $365\equiv1\pmod7$.

**Étape 3 — Vérifier.**
En ajoutant $1$ à $364$ on retrouve bien $365$, et $1<7$. Le reste est $1$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{1}$.`,
    r`**Étape 1 — Tester la divisibilité par $2$.**
Le nombre $123\,456$ se termine par le chiffre $6$, qui est pair : il est donc divisible par $2$.

**Étape 2 — Tester la divisibilité par $3$.**
La somme des chiffres vaut $1+2+3+4+5+6=21$. Or $21=3\times7$, donc $21$ est divisible par $3$ : le nombre $123\,456$ est divisible par $3$.

**Étape 3 — Conclure et vérifier.**
Comme $2$ et $3$ sont premiers entre eux, un nombre divisible par $2$ et par $3$ est divisible par $6$. On vérifie que $123\,456=6\times20\,576$. La réponse est « oui ».

> **Conclusion.** Puisque $123\,456$ est divisible par $2$ et par $3$, il est divisible par $6$ : la réponse est « oui ».`,
    r`**Étape 1 — Rappeler le critère pour $15$.**
On a $15=3\times5$, avec $3$ et $5$ premiers entre eux. Un entier est divisible par $15$ si et seulement s'il est divisible par $3$ et par $5$.

**Étape 2 — Examiner chaque nombre.**
$105$ : se termine par $5$ et $1+0+5=6$ est divisible par $3$, donc $105$ est divisible par $15$. $250$ : $2+5+0=7$ n'est pas divisible par $3$. $315$ : se termine par $5$ et $3+1+5=9$ est divisible par $3$, donc $315$ est divisible par $15$. $410$ : $4+1+0=5$ n'est pas divisible par $3$.

**Étape 3 — Conclure.**
Les nombres divisibles par $15$ sont $105$ et $315$, soit les propositions A et C. On vérifie que $105=15\times7$ et $315=15\times21$.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $105$ » et C : « $315$ ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $366$ par $7$.**
On a $7\times52=364$, donc $366=7\times52+2$, avec $0\le2<7$.

**Étape 2 — Lire le reste.**
Le reste de la division euclidienne de $366$ par $7$ est donc $2$. Une année bissextile décale ainsi le jour de la semaine de $2$ jours : $366\equiv2\pmod7$.

**Étape 3 — Vérifier.**
On a bien $364+2=366$, et $2<7$. Le reste est $2$.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{2}$.`,
    r`**Étape 1 — Rappeler le critère pour $12$.**
On a $12=3\times4$, avec $3$ et $4$ premiers entre eux : un entier est divisible par $12$ si et seulement s'il est divisible par $3$ et par $4$.

**Étape 2 — Tester chaque nombre.**
$132$ : $1+3+2=6$ divisible par $3$ et $32$ divisible par $4$ : divisible par $12$. $156$ : $1+5+6=12$ divisible par $3$ et $56$ divisible par $4$ : divisible par $12$. $204$ : $2+0+4=6$ divisible par $3$ et $04$ divisible par $4$ : divisible par $12$. $246$ : $2+4+6=12$ divisible par $3$, mais $46=4\times11+2$ n'est pas divisible par $4$.

**Étape 3 — Conclure.**
Le seul nombre non divisible par $12$ est $246$, proposition D. En effet $246=12\times20+6$.

> **Conclusion.** La bonne réponse est la proposition D : « $246$ ».`,
    r`**Étape 1 — Calculer la somme des chiffres de $391$.**
On a $3+9+1=13$. Comme $10\equiv1\pmod9$, le nombre $391$ est congru à la somme de ses chiffres modulo $9$, donc $391\equiv13\pmod9$.

**Étape 2 — Réduire modulo $9$.**
Or $13=9\times1+4$, donc $13\equiv4\pmod9$. Le reste de la division euclidienne de $391$ par $9$ est donc $4$.

**Étape 3 — Vérifier la cohérence avec la preuve par $9$.**
Côté facteurs : $17\equiv8$ et $23\equiv5\pmod9$, donc $17\times23\equiv8\times5=40\equiv4\pmod9$. On retrouve bien le même reste $4$ : le contrôle est positif.

> **Conclusion.** Le reste de la division euclidienne vaut $\boxed{4}$.`,
    r`**Étape 1 — Tester la divisibilité par $4$.**
Le nombre $2\,028$ se termine par $28$. Or $28=4\times7$, donc $2\,028$ est divisible par $4$ (en effet $2\,028=4\times507$).

**Étape 2 — Tester la règle des années séculaires.**
Le nombre $2\,028$ n'est pas divisible par $100$ (il ne se termine pas par $00$). La règle « divisible par $4$, sauf si divisible par $100$ sans l'être par $400$ » s'applique donc directement : l'année $2\,028$ est bissextile.

**Étape 3 — Conclure.**
L'année $2\,028$ compte $366$ jours et le mois de février $2\,028$ compte $29$ jours. La réponse est « oui ».

> **Conclusion.** Puisque $2\,028$ est divisible par $4$ sans être divisible par $100$, l'année $2\,028$ est bissextile : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
On a $6=2\times3$ avec $2$ et $3$ premiers entre eux. Si $N=2k$ et $3\mid N$, alors $3\mid2k$ ; comme $3$ ne divise pas $2$, $3\mid k$, donc $N=6k'$. A est vraie.

**Étape 2 — Justifier B et D.**
$12=3\times4$ avec $3$ et $4$ premiers entre eux : tester la divisibilité par $3$ et par $4$ équivaut à tester la divisibilité par $12$. B est vraie. De même $15=3\times5$ avec $3$ et $5$ premiers entre eux : D est vraie.

**Étape 3 — Réfuter C.**
Les entiers $2$ et $4$ ne sont pas premiers entre eux. Le nombre $4$ est divisible par $2$ et par $4$, mais $4$ n'est pas divisible par $8$ : C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Pour tester la divisibilité par $6$, on peut tester la divisibilité par $2$ et par $3$ car ces entiers sont premiers entre eux. », B : « Pour tester la divisibilité par $12$, on peut tester la divisibilité par $3$ et par $4$. » et D : « Pour tester la divisibilité par $15$, on peut tester la divisibilité par $3$ et par $5$. ».`,
    r`**Étape 1 — Compter les jours écoulés.**
Le $1^{\text{er}}$ janvier est le premier jour de l'année : il s'est écoulé $0$ jour pour l'atteindre. Le $360^{\text{e}}$ jour de l'année est donc atteint après $360-1=359$ jours écoulés depuis le $1^{\text{er}}$ janvier.

**Étape 2 — Réduire modulo $7$.**
On a $359=7\times51+2$, donc $359\equiv2\pmod7$. Le jour de la semaine avance donc de $2$ jours par rapport au jeudi $1^{\text{er}}$ janvier.

**Étape 3 — Conclure.**
Deux jours après un jeudi vient un samedi : le $26$ décembre $2\,026$ est un samedi. Le nombre de jours écoulés demandé est $359$.

> **Conclusion.** Il s'est écoulé $\boxed{359}$ jours depuis le $1^{\text{er}}$ janvier $2\,026$.`,
    r`**Étape 1 — Appliquer la règle de divisibilité par $4$.**
$2\,024=4\times506$ est divisible par $4$ et n'est pas divisible par $100$ : l'année $2\,024$ est bissextile.

**Étape 2 — Tester les années séculaires.**
$1\,900=100\times19$, $2\,100=100\times21$ et $2\,300=100\times23$ sont divisibles par $100$. Aucune n'est divisible par $400$ : en effet $400\times4=1\,600$, $400\times5=2\,000$ et $400\times6=2\,400$, donc $1\,900$, $2\,100$ et $2\,300$ sont strictement compris entre deux multiples consécutifs de $400$. Elles ne sont donc pas bissextiles.

**Étape 3 — Conclure.**
La seule année bissextile proposée est $2\,024$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2\,024$ ».`,
    r`**Étape 1 — Compter les jours de janvier.**
De janvier au $1^{\text{er}}$ février, il s'écoule la totalité du mois de janvier, soit $31$ jours.

**Étape 2 — Compter les jours de février.**
L'année $2\,026$ est ordinaire, donc février compte $28$ jours. Du $1^{\text{er}}$ février au $1^{\text{er}}$ mars, il s'écoule donc $28$ jours.

**Étape 3 — Additionner.**
Au total, du $1^{\text{er}}$ janvier au $1^{\text{er}}$ mars $2\,026$, il s'écoule $31+28=59$ jours. On vérifie que le $1^{\text{er}}$ mars est bien le $60^{\text{e}}$ jour de l'année, donc atteint après $59$ jours écoulés.

> **Conclusion.** Il s'est écoulé $\boxed{59}$ jours du $1^{\text{er}}$ janvier au $1^{\text{er}}$ mars $2\,026$.`,
    r`**Étape 1 — Justifier A.**
$2$ et $3$ sont premiers entre eux. Si $2\mid N$ et $3\mid N$, alors $N$ est divisible par leur produit $6$. A est vraie.

**Étape 2 — Réfuter B et C.**
$4$ et $6$ ne sont pas premiers entre eux : $12$ est divisible par $4$ et par $6$, mais $12$ n'est pas divisible par $24$ (car $24=12\times2$). B est fausse. De même, $1\,900$ est divisible par $4$ ($1\,900=4\times475$) et par $100$, mais pas par $400$ : ce n'est pas une année bissextile. C est fausse.

**Étape 3 — Justifier D.**
Si une année est divisible par $400$, elle est en particulier divisible par $4$, et l'exception des années séculaires ne s'applique pas puisqu'elle est justement divisible par $400$ : elle est bissextile. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Un nombre divisible par $2$ et par $3$ est divisible par $6$. » et D : « Une année divisible par $400$ est bissextile. ».`,
    r`**Étape 1 — Chercher la règle exacte.**
Pour tester la divisibilité par $8$, il faudrait décomposer $8$ en produit de facteurs premiers entre eux. Or la seule décomposition $8=2\times4$ fait intervenir deux entiers qui ne sont pas premiers entre eux : elle ne peut pas fournir de critère équivalent.

**Étape 2 — Trouver un contre-exemple.**
Le nombre $4$ est divisible par $2$ et par $4$. Pourtant $4=8\times0+4$ n'est pas divisible par $8$.

**Étape 3 — Conclure.**
Il existe un entier divisible par $2$ et par $4$ qui n'est pas divisible par $8$ : la réponse est « non ». L'affirmation est donc fausse en général.

> **Conclusion.** Le nombre $4$ est divisible par $2$ et par $4$ mais $4\equiv4\pmod8$ : la réponse est « non ».`,
    r`**Étape 1 — Calculer les restes modulo $9$ des facteurs.**
Pour $34$, la somme des chiffres vaut $3+4=7$, donc $34\equiv7\pmod9$. Pour $12$, la somme des chiffres vaut $1+2=3$, donc $12\equiv3\pmod9$.

**Étape 2 — Multiplier les restes.**
On obtient $7\times3=21$, et $21=9\times2+3$, donc $21\equiv3\pmod9$.

**Étape 3 — Comparer au résultat annoncé.**
La somme des chiffres de $408$ vaut $4+0+8=12$, donc $408\equiv12\equiv3\pmod9$. Les deux restes coïncident : la preuve par $9$ est positive. Le reste modulo $9$ obtenu est $3$.

> **Conclusion.** Le reste modulo $9$ obtenu est $\boxed{3}$.`,
    r`**Étape 1 — Décaler du $1^{\text{er}}$ janvier $2\,026$ au $1^{\text{er}}$ janvier $2\,027$.**
L'année $2\,026$ n'est pas divisible par $4$ : elle est ordinaire et compte $365$ jours. Or $365\equiv1\pmod7$. Un jour après un jeudi vient un vendredi : le $1^{\text{er}}$ janvier $2\,027$ est un vendredi.

**Étape 2 — Décaler jusqu'au $1^{\text{er}}$ janvier $2\,028$.**
L'année $2\,027$ est ordinaire elle aussi : $365\equiv1\pmod7$. Le $1^{\text{er}}$ janvier $2\,028$ est donc un samedi.

**Étape 3 — Décaler jusqu'au $1^{\text{er}}$ janvier $2\,029$.**
L'année $2\,028$ est divisible par $4$ et pas par $100$ : elle est bissextile et compte $366$ jours. Or $366\equiv2\pmod7$. Deux jours après un samedi vient un lundi : le $1^{\text{er}}$ janvier $2\,029$ est un lundi, proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Lundi ».`,
    r`**Étape 1 — Tester la divisibilité par $4$.**
On a $1\,900=4\times475$, donc $1\,900$ est divisible par $4$.

**Étape 2 — Appliquer la règle des années séculaires.**
Comme $1\,900=100\times19$, l'année $1\,900$ est divisible par $100$. Elle n'est pas divisible par $400$ : en effet $400\times4=1\,600$ et $400\times5=2\,000$, donc $1\,600<1\,900<2\,000$. L'exception s'applique : $1\,900$ n'est pas bissextile.

**Étape 3 — Conclure.**
L'année $1\,900$ est une année ordinaire : elle compte $365$ jours, et son mois de février compte $28$ jours.

> **Conclusion.** L'année $1\,900$ compte $\boxed{365}$ jours.`,
    r`**Étape 1 — Justifier A.**
$2\,000=400\times5$ est divisible par $400$. La règle des années bissextiles (divisible par $4$, sauf si divisible par $100$ sans l'être par $400$) s'applique : $2\,000$ est bissextile. A est vraie.

**Étape 2 — Réfuter B et D.**
$2\,100=100\times21$ est divisible par $100$, mais $2\,100=400\times5+100$ n'est pas divisible par $400$ : $2\,100$ n'est pas bissextile. B est fausse. L'année $2\,026$ n'est pas divisible par $4$ (car $2\,026=4\times506+2$) : elle est ordinaire et compte $365$ jours, pas $366$. D est fausse.

**Étape 3 — Justifier C.**
Une année ordinaire compte $365$ jours et $365=7\times52+1$, donc $365\equiv1\pmod7$ : le jour de la semaine est décalé de $1$ modulo $7$. C est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « L'année $2\,000$ est bissextile. » et C : « Une année ordinaire décale le jour de la semaine de $1$ modulo $7$. ».`,
    r`**Étape 1 — Tester la divisibilité par $4$.**
On a $2\,100=4\times525$, donc $2\,100$ est divisible par $4$.

**Étape 2 — Appliquer la règle des années séculaires.**
Comme $2\,100=100\times21$, l'année $2\,100$ est divisible par $100$. Elle n'est pas divisible par $400$ : en effet $400\times5=2\,000$ et $400\times6=2\,400$, donc $2\,000<2\,100<2\,400$. L'exception s'applique : $2\,100$ n'est pas bissextile.

**Étape 3 — Conclure.**
L'année $2\,100$ compte $365$ jours et son mois de février compte $28$ jours. La réponse est « non ».

> **Conclusion.** Puisque $2\,100$ est divisible par $100$ mais pas par $400$, l'année $2\,100$ n'est pas bissextile : la réponse est « non ».`,
    r`**Étape 1 — Rappeler le principe de la preuve par $9$.**
Un entier est congru à la somme de ses chiffres modulo $9$. Pour un produit $a\times b=c$, le reste modulo $9$ de $a\times b$ doit être égal à celui de $c$. Sinon, l'égalité est rejetée.

**Étape 2 — Tester les trois premières égalités.**
$23\times14=322$ : $23\equiv5$, $14\equiv5$, donc $23\times14\equiv25\equiv7\pmod9$, et $322\equiv3+2+2=7$ : acceptée. $17\times23=391$ : $17\equiv8$, $23\equiv5$, donc $17\times23\equiv40\equiv4\pmod9$, et $391\equiv3+9+1=13\equiv4$ : acceptée. $34\times12=408$ : $34\equiv7$, $12\equiv3$, donc $34\times12\equiv21\equiv3\pmod9$, et $408\equiv4+0+8=12\equiv3$ : acceptée.

**Étape 3 — Tester la dernière égalité.**
$24\times13=302$ : $24\equiv6$ et $13\equiv4$, donc $24\times13\equiv6\times4=24\equiv6\pmod9$. Or $302\equiv3+0+2=5\pmod9$. Comme $6\ne5$, l'égalité est rejetée (le vrai produit est $312$). La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $24\times13=302$ ».`,
  ],
  "exp-arithmetique-congruences-p7-s0": [
    r`**Étape 1 — Relire la définition.**
Soit $n\ge2$. Un entier $u$ est un inverse de $a$ modulo $n$ si $au\equiv1\pmod n$, c'est-à-dire si $n$ divise $au-1$.

**Étape 2 — Comparer aux propositions.**
C est exactement la définition : $au\equiv1\pmod n$. A et B sont fausses : l'inverse concerne le produit $au$, pas la somme ou la différence. D est fausse : $au\equiv0\pmod n$ signifie que $n$ divise $au$, ce qui est le contraire de la définition.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $au\equiv1\pmod n$ ».`,
    r`**Étape 1 — Chercher un entier $u$ tel que $3u\equiv1\pmod7$.**
On calcule les produits $3u$ modulo $7$ pour $u=1,2,\ldots$ : $3\times1=3$, $3\times2=6$, $3\times3=9\equiv2$, $3\times4=12\equiv5$, $3\times5=15\equiv1\pmod7$.

**Étape 2 — Lire la solution.**
Le premier entier naturel qui convient est donc $u=5$. On a $3\times5=15=2\times7+1$.

**Étape 3 — Vérifier l'unicité modulo $7$.**
Les entiers congrus à $5$ modulo $7$ sont les seuls inverses de $3$ modulo $7$. Le plus petit entier naturel est bien $5$.

> **Conclusion.** L'inverse de $3$ modulo $7$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le produit $au$.**
Ici $a=3$ et $u=5$. On a $3\times5=15$.

**Étape 2 — Réduire modulo $7$.**
On a $15=2\times7+1$, donc $3\times5\equiv1\pmod7$. La condition de la définition est remplie.

**Étape 3 — Conclure.**
L'entier $5$ est donc un inverse de $3$ modulo $7$ : la réponse est « oui ».

> **Conclusion.** Puisque $3\times5=15\equiv1\pmod7$, l'entier $5$ est un inverse de $3$ modulo $7$ : la réponse est « oui ».`,
    r`**Étape 1 — Tester $u=5$.**
On calcule $2\times5=10$. Or $10=9+1$, donc $2\times5\equiv1\pmod9$ : $5$ est un inverse de $2$ modulo $9$.

**Étape 2 — Tester les autres nombres.**
Pour $u=4$ : $2\times4=8\equiv8\pmod9$, différent de $1$. Pour $u=7$ : $2\times7=14\equiv5\pmod9$, différent de $1$. Pour $u=14$ : $2\times14=28=3\times9+1$, donc $2\times14\equiv1\pmod9$ : $14$ est aussi un inverse de $2$ modulo $9$ (il est congru à $5$ modulo $9$).

**Étape 3 — Conclure.**
Les nombres qui conviennent sont $5$ et $14$, soit les propositions A et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $5$ » et D : « $14$ ».`,
    r`**Étape 1 — Chercher $u$ tel que $4u\equiv1\pmod9$.**
On calcule $4u$ modulo $9$ : $4\times1=4$, $4\times2=8$, $4\times3=12\equiv3$, $4\times4=16\equiv7$, $4\times5=20\equiv2$, $4\times6=24\equiv6$, $4\times7=28\equiv1\pmod9$.

**Étape 2 — Lire la solution.**
Le premier entier naturel qui convient est $u=7$. En effet $4\times7=28=3\times9+1$.

**Étape 3 — Vérifier.**
Comme $4\times7\equiv1\pmod9$, l'entier $7$ est l'inverse de $4$ modulo $9$. Les autres solutions sont $7+9k$, donc $7$ est bien le plus petit entier naturel.

> **Conclusion.** L'inverse de $4$ modulo $9$ est $\boxed{7}$.`,
    r`**Étape 1 — Tester la proposition A.**
On a $3\times3=9\equiv9\pmod{10}$, ce qui n'est pas congru à $1$ : $3$ n'est pas son propre inverse modulo $10$.

**Étape 2 — Tester la proposition B.**
On a $3\times7=21=2\times10+1$, donc $3\times7\equiv1\pmod{10}$ : $7$ est un inverse de $3$ modulo $10$.

**Étape 3 — Éliminer C et D.**
Pour $9$ : $3\times9=27\equiv7\pmod{10}$, différent de $1$. Pour $4$ : $3\times4=12\equiv2\pmod{10}$, différent de $1$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Calculer $5\times5$.**
On a $5\times5=25$.

**Étape 2 — Réduire modulo $12$.**
On a $25=2\times12+1$, donc $5\times5\equiv1\pmod{12}$. Ainsi $5$ est un inverse de $5$ modulo $12$ (il est son propre inverse).

**Étape 3 — Vérifier la minimalité.**
Les entiers $1,2,3,4$ ne conviennent pas : $5\times1=5$, $5\times2=10$, $5\times3=15\equiv3$, $5\times4=20\equiv8$, aucun n'est congru à $1$ modulo $12$. Le plus petit entier naturel solution est donc $5$.

> **Conclusion.** L'inverse de $5$ modulo $12$ est $\boxed{5}$.`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons que $4$ possède un inverse $u$ modulo $6$. Alors $4u\equiv1\pmod6$, donc $6$ divise $4u-1$.

**Étape 2 — Utiliser la parité.**
Or $4u$ est pair, donc $4u-1$ est impair. D'autre part $6$ est pair, donc tout multiple de $6$ est pair. Un nombre pair ne peut pas diviser un nombre impair : c'est une contradiction. On peut aussi réduire modulo $2$ : $4u\equiv0\pmod2$ alors que $1\equiv1\pmod2$.

**Étape 3 — Conclure.**
L'entier $4$ ne possède aucun inverse modulo $6$ : la réponse est « non ».

> **Conclusion.** Puisque $4u$ est pair et ne peut donc être congru à $1$ modulo $6$, l'entier $4$ n'admet pas d'inverse modulo $6$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A.**
Si $au\equiv1\pmod n$, alors $a(u+n)=au+an\equiv1+0\equiv1\pmod n$ car $an$ est un multiple de $n$. Donc $u+n$ est aussi un inverse de $a$ modulo $n$ : A est vraie.

**Étape 2 — Justifier B et D.**
La multiplication étant commutative, $au\equiv1\pmod n$ équivaut à $ua\equiv1\pmod n$ : $a$ est un inverse de $u$ modulo $n$. B est vraie. D est la définition même de l'inverse : D est vraie.

**Étape 3 — Réfuter C.**
Pour tout entier $u$, $0\times u=0$. Comme $n\ge2$, $0$ n'est pas congru à $1$ modulo $n$ : $0$ ne possède pas d'inverse modulo $n$. C est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $u$ est un inverse de $a$ modulo $n$, alors $u+n$ est aussi un inverse de $a$ modulo $n$. », B : « Si $u$ est un inverse de $a$ modulo $n$, alors $a$ est un inverse de $u$ modulo $n$. » et D : « Si $au\equiv1\pmod n$, alors $u$ est un inverse de $a$ modulo $n$. ».`,
    r`**Étape 1 — Chercher $u$ tel que $7u\equiv1\pmod{15}$.**
On calcule $7u$ modulo $15$ : $7\times1=7$, $7\times2=14$, $7\times3=21\equiv6$, $7\times4=28\equiv13$, $7\times5=35\equiv5$, $7\times6=42\equiv12$, $7\times7=49\equiv4$, $7\times8=56\equiv11$, $7\times9=63\equiv3$, $7\times10=70\equiv10$, $7\times11=77\equiv2$, $7\times12=84\equiv9$, $7\times13=91\equiv1\pmod{15}$.

**Étape 2 — Lire la solution.**
Le premier entier naturel qui convient est $u=13$. En effet $7\times13=91=6\times15+1$.

**Étape 3 — Vérifier.**
Ainsi $7\times13\equiv1\pmod{15}$ : $13$ est l'inverse de $7$ modulo $15$, et c'est le plus petit entier naturel ayant cette propriété.

> **Conclusion.** L'inverse de $7$ modulo $15$ est $\boxed{13}$.`,
    r`**Étape 1 — Utiliser les deux hypothèses.**
On suppose $au\equiv1\pmod n$ et $au'\equiv1\pmod n$.

**Étape 2 — Écrire la chaîne d'égalités de la démonstration.**
Comme $1\times u=u$, on a
$$u\equiv u\times1\equiv u(au')\equiv(au)u'\equiv1\times u'\equiv u'\pmod n.$$
On a utilisé $au'\equiv1$, l'associativité et la commutativité du produit, puis $au\equiv1$.

**Étape 3 — Conclure et éliminer.**
On obtient $u\equiv u'\pmod n$, proposition C. La proposition A correspondrait à une somme nulle, B à une différence égale à $1$, D à un produit nul : aucune ne traduit l'unicité de l'inverse.

> **Conclusion.** La bonne réponse est la proposition C : « $u\equiv u'\pmod n$ ».`,
    r`**Étape 1 — Chercher $u$ tel que $3u\equiv1\pmod{17}$.**
On calcule $3u$ modulo $17$ : $3\times1=3$, $3\times2=6$, $3\times3=9$, $3\times4=12$, $3\times5=15$, $3\times6=18\equiv1\pmod{17}$.

**Étape 2 — Lire la solution.**
Le premier entier naturel qui convient est $u=6$. En effet $3\times6=18=17+1$.

**Étape 3 — Vérifier.**
On a bien $3\times6\equiv1\pmod{17}$, donc $6$ est l'inverse de $3$ modulo $17$. Les autres inverses sont les entiers congrus à $6$ modulo $17$.

> **Conclusion.** L'inverse de $3$ modulo $17$ est $\boxed{6}$.`,
    r`**Étape 1 — Justifier A.**
Si $u$ et $u'$ sont deux inverses de $a$ modulo $n$, la démonstration du cours donne $u\equiv u\times1\equiv u(au')\equiv(au)u'\equiv u'\pmod n$. Il y a donc une unique classe d'inverses modulo $n$ : A est vraie.

**Étape 2 — Justifier B et C.**
On a $ua=au\equiv1\pmod n$, donc $a$ est un inverse de $u$ modulo $n$ : B est vraie. Pour tout entier $k$, $a(u+kn)=au+akn\equiv1+0\equiv1\pmod n$ : C est vraie.

**Étape 3 — Réfuter D.**
On utilise un contre-exemple : modulo $5$, $3\times2=6\equiv1$, donc $u=2$ est l'inverse de $a=3$. Or $u^2=4$ et $3\times4=12\equiv2\ne1\pmod5$ : $u^2$ n'est pas un inverse de $a$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u$ est unique modulo $n$. », B : « $a$ est un inverse de $u$ modulo $n$. » et C : « Pour tout entier $k$, $u+kn$ est un inverse de $a$ modulo $n$. ».`,
    r`**Étape 1 — Écrire l'hypothèse.**
On suppose que $u$ est un inverse de $a$ modulo $n$, c'est-à-dire $au\equiv1\pmod n$.

**Étape 2 — Utiliser la commutativité.**
La multiplication des entiers est commutative, donc $ua=au$. Ainsi $ua\equiv au\equiv1\pmod n$.

**Étape 3 — Conclure.**
La condition $ua\equiv1\pmod n$ signifie exactement que $a$ est un inverse de $u$ modulo $n$ : la réponse est « oui ».

> **Conclusion.** Puisque $au\equiv1\pmod n$ équivaut à $ua\equiv1\pmod n$, $a$ est un inverse de $u$ modulo $n$ : la réponse est « oui ».`,
    r`**Étape 1 — Chercher $u$ tel que $5u\equiv1\pmod{13}$.**
On calcule $5u$ modulo $13$ : $5\times1=5$, $5\times2=10$, $5\times3=15\equiv2$, $5\times4=20\equiv7$, $5\times5=25\equiv12$, $5\times6=30\equiv4$, $5\times7=35\equiv9$, $5\times8=40\equiv1\pmod{13}$.

**Étape 2 — Lire la solution.**
Le premier entier naturel qui convient est $u=8$. En effet $5\times8=40=3\times13+1$.

**Étape 3 — Vérifier.**
Ainsi $5\times8\equiv1\pmod{13}$ : $8$ est l'inverse de $5$ modulo $13$, et c'est le plus petit entier naturel solution.

> **Conclusion.** L'inverse de $5$ modulo $13$ est $\boxed{8}$.`,
    r`**Étape 1 — Analyser la question.**
La démonstration du cours montre que si $u$ et $u'$ sont deux inverses de $a$ modulo $n$, alors $u\equiv u'\pmod n$. Il existe donc au plus une classe d'inverses modulo $n$.

**Étape 2 — Justifier la proposition A et éliminer C.**
Un entier $a$ peut ne pas posséder d'inverse : par exemple $2$ modulo $4$, car $2u$ est pair et ne peut être congru à $1$ modulo $4$. Lorsqu'il en possède un, la classe est unique. La proposition A est donc exacte, tandis que C (« toujours exactement une ») est fausse.

**Étape 3 — Éliminer B et D.**
B est faux puisqu'il ne peut pas y avoir deux classes distinctes, et D est faux pour la même raison dès que $n\ge2$ (deux classes distinctes ne peuvent exister).

> **Conclusion.** La bonne réponse est la proposition A : « Aucune ou exactement une. ».`,
    r`**Étape 1 — Chercher $u$ tel que $7u\equiv1\pmod{20}$.**
On calcule $7u$ modulo $20$ : $7\times1=7$, $7\times2=14$, $7\times3=21\equiv1\pmod{20}$.

**Étape 2 — Lire la solution.**
Le premier entier naturel qui convient est $u=3$. En effet $7\times3=21=20+1$.

**Étape 3 — Vérifier.**
On a $7\times3\equiv1\pmod{20}$, donc $3$ est un inverse de $7$ modulo $20$. Comme $u=1$ et $u=2$ ne conviennent pas, $3$ est bien le plus petit entier naturel solution.

> **Conclusion.** L'inverse de $7$ modulo $20$ est $\boxed{3}$.`,
    r`**Étape 1 — Justifier A.**
On reprend la démonstration d'unicité : $u\equiv u\times1\equiv u(au')\equiv(au)u'\equiv1\times u'\equiv u'\pmod n$. Donc $u\equiv u'\pmod n$ : A est vraie.

**Étape 2 — Justifier B et C.**
Dire que $u\equiv u'\pmod n$ signifie que $n$ divise $u-u'$ : B est vraie. De plus $u(au')=(ua)u'\equiv1\times u'\equiv u'\pmod n$, puisque $ua\equiv au\equiv1$ : C est vraie.

**Étape 3 — Réfuter D.**
On a $auu'=(au)u'\equiv1\times u'\equiv u'\pmod n$. Or $au'\equiv1\pmod n$ interdit $u'\equiv0\pmod n$ (sinon $au'\equiv0$, et $0\not\equiv1$ car $n\ge2$). Donc $auu'\not\equiv0\pmod n$. Exemple : $n=7$, $a=3$, $u=u'=5$ : $auu'=75\equiv5\ne0\pmod7$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $u\equiv u'\pmod n$. », B : « $u-u'$ est divisible par $n$. » et C : « $u(au')\equiv u'\pmod n$. ».`,
    r`**Étape 1 — Utiliser la démonstration d'unicité.**
Si $u$ et $u'$ sont deux inverses de $a$ modulo $n$, alors $au\equiv1\pmod n$ et $au'\equiv1\pmod n$.

**Étape 2 — Refaire le calcul.**
On a
$$u\equiv u\times1\equiv u(au')\equiv(au)u'\equiv1\times u'\equiv u'\pmod n.$$
Donc $u$ et $u'$ sont congrus modulo $n$.

**Étape 3 — Conclure.**
Deux inverses d'un même entier $a$ modulo $n$ sont donc toujours congrus modulo $n$ : la réponse est « oui ».

> **Conclusion.** Puisque $u\equiv u(au')\equiv(au)u'\equiv u'\pmod n$, deux inverses de $a$ modulo $n$ sont congrus modulo $n$ : la réponse est « oui ».`,
    r`**Étape 1 — Tester $a=2$ et $a=4$.**
Si $2u\equiv1\pmod{10}$, alors en réduisant modulo $2$ on obtient $0\equiv1\pmod2$, ce qui est impossible : $2$ n'a pas d'inverse modulo $10$. De même, $4u$ est pair, donc $4u\equiv0\pmod2$ et $4u\equiv1\pmod{10}$ est impossible : $4$ n'a pas d'inverse modulo $10$.

**Étape 2 — Tester $a=5$.**
Modulo $10$, $5u$ se termine par $0$ (si $u$ est pair) ou par $5$ (si $u$ est impair) : $5u\equiv1\pmod{10}$ est donc impossible. $5$ n'a pas d'inverse modulo $10$.

**Étape 3 — Tester $a=7$.**
On a $7\times3=21=2\times10+1$, donc $7\times3\equiv1\pmod{10}$ : $7$ possède un inverse modulo $10$ (c'est $3$). La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
  ],
  "exp-arithmetique-congruences-p7-s1": [
    r`**Étape 1 — Rappeler le théorème du cours.**
Soit $a\in\mathbb{Z}$ et $n\ge2$. L'entier $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$. C'est la proposition B.

**Étape 2 — Éliminer A et D.**
A est faux : $9$ n'est pas premier, pourtant $\operatorname{PGCD}(9,10)=1$ et $9\times9=81\equiv1\pmod{10}$, donc $9$ possède un inverse modulo $10$. D est faux : $n=10$ n'est pas premier et $3$ possède un inverse modulo $10$ (c'est $7$).

**Étape 3 — Éliminer C.**
Si $\operatorname{PGCD}(a,n)=n$, alors $n\mid a$, donc $au\equiv0\pmod n$ pour tout entier $u$ : comme $n\ge2$, $au$ n'est jamais congru à $1$ modulo $n$. Ainsi $a$ ne possède pas d'inverse.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{PGCD}(a,n)=1$. ».`,
    r`**Étape 1 — Lister les diviseurs de $8$.**
Les diviseurs positifs de $8$ sont $1$, $2$, $4$ et $8$.

**Étape 2 — Lister les diviseurs de $15$.**
Les diviseurs positifs de $15$ sont $1$, $3$, $5$ et $15$.

**Étape 3 — Chercher le plus grand diviseur commun.**
Le seul diviseur positif commun à $8$ et $15$ est $1$. Donc $\operatorname{PGCD}(8,15)=1$ : les entiers $8$ et $15$ sont premiers entre eux, et $8$ possède un inverse modulo $15$.

> **Conclusion.** Le PGCD de $8$ et de $15$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Calculer le PGCD de $4$ et $9$.**
Les diviseurs positifs de $4$ sont $1$, $2$, $4$ ; ceux de $9$ sont $1$, $3$, $9$. Leur seul diviseur commun est $1$, donc $\operatorname{PGCD}(4,9)=1$.

**Étape 2 — Appliquer le théorème d'existence.**
Comme $\operatorname{PGCD}(4,9)=1$, l'entier $4$ possède un inverse modulo $9$.

**Étape 3 — Vérifier en trouvant l'inverse.**
On a $4\times7=28=3\times9+1$, donc $4\times7\equiv1\pmod9$ : $7$ est un inverse de $4$ modulo $9$. La réponse est « oui ».

> **Conclusion.** Puisque $\operatorname{PGCD}(4,9)=1$ (et que $4\times7\equiv1\pmod9$), l'entier $4$ possède un inverse modulo $9$ : la réponse est « oui ».`,
    r`**Étape 1 — Appliquer le critère d'existence.**
Un entier $a$ possède un inverse modulo $10$ si et seulement si $\operatorname{PGCD}(a,10)=1$, c'est-à-dire si $a$ n'est divisible ni par $2$ ni par $5$.

**Étape 2 — Examiner chaque entier.**
$3$ : ni pair ni multiple de $5$, donc $\operatorname{PGCD}(3,10)=1$ ; en effet $3\times7=21\equiv1\pmod{10}$. $5$ : $\operatorname{PGCD}(5,10)=5\ne1$, pas d'inverse. $7$ : $\operatorname{PGCD}(7,10)=1$ ; en effet $7\times3=21\equiv1\pmod{10}$. $9$ : $\operatorname{PGCD}(9,10)=1$ ; en effet $9\times9=81\equiv1\pmod{10}$.

**Étape 3 — Conclure.**
Les entiers qui possèdent un inverse modulo $10$ sont $3$, $7$ et $9$, soit les propositions A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $3$ », C : « $7$ » et D : « $9$ ».`,
    r`**Étape 1 — Vérifier l'existence de l'inverse.**
On a $\operatorname{PGCD}(2,5)=1$, donc $2$ possède un inverse modulo $5$.

**Étape 2 — Trouver cet inverse.**
On calcule $2u$ modulo $5$ : $2\times1=2$, $2\times2=4$, $2\times3=6\equiv1\pmod5$. Le premier entier naturel qui convient est donc $u=3$.

**Étape 3 — Vérifier.**
On a $2\times3=6=5+1$, donc $2\times3\equiv1\pmod5$. Les solutions sont les entiers congrus à $3$ modulo $5$, et $3$ est le plus petit d'entre eux.

> **Conclusion.** L'inverse de $2$ modulo $5$ est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer le critère d'existence.**
Un entier $a$ possède un inverse modulo $12$ si et seulement si $\operatorname{PGCD}(a,12)=1$.

**Étape 2 — Calculer les PGCD.**
$\operatorname{PGCD}(5,12)=1$ : $5$ possède un inverse ($5\times5=25\equiv1$). $\operatorname{PGCD}(7,12)=1$ : $7$ possède un inverse ($7\times7=49\equiv1$). $\operatorname{PGCD}(11,12)=1$ : $11$ possède un inverse ($11\times11=121\equiv1$). Enfin $\operatorname{PGCD}(8,12)=4\ne1$ : $8$ ne possède pas d'inverse modulo $12$, car $8u$ est toujours divisible par $4$ et ne peut donc être congru à $1$ modulo $12$.

**Étape 3 — Conclure.**
Le seul entier sans inverse modulo $12$ est $8$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $8$ ».`,
    r`**Étape 1 — Vérifier l'existence.**
On a $\operatorname{PGCD}(7,9)=1$, donc $7$ possède un inverse modulo $9$.

**Étape 2 — Chercher l'inverse.**
On calcule $7u$ modulo $9$ : $7\times1=7$, $7\times2=14\equiv5$, $7\times3=21\equiv3$, $7\times4=28\equiv1\pmod9$.

**Étape 3 — Vérifier et conclure.**
On a $7\times4=28=3\times9+1$, donc $7\times4\equiv1\pmod9$. Le plus petit entier naturel solution est $u=4$.

> **Conclusion.** L'inverse de $7$ modulo $9$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer le PGCD de $9$ et $15$.**
Les diviseurs positifs de $9$ sont $1$, $3$, $9$ ; ceux de $15$ sont $1$, $3$, $5$, $15$. Le plus grand diviseur commun est $3$, donc $\operatorname{PGCD}(9,15)=3\ne1$.

**Étape 2 — Appliquer le théorème.**
Comme $\operatorname{PGCD}(9,15)\ne1$, l'entier $9$ ne possède pas d'inverse modulo $15$. On peut aussi le voir directement : si $9u\equiv1\pmod{15}$, alors $3$ diviserait $9u-1$ ; or $3\mid9u$, donc $3\mid1$, ce qui est absurde.

**Étape 3 — Conclure.**
L'entier $9$ ne possède aucun inverse modulo $15$ : la réponse est « non ».

> **Conclusion.** Puisque $\operatorname{PGCD}(9,15)=3\ne1$, l'entier $9$ n'admet pas d'inverse modulo $15$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
Le théorème du cours énonce l'équivalence : $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$. La proposition A est donc vraie, et B, qui en est la réciproque, est également vraie.

**Étape 2 — Justifier C.**
Si $n$ est premier, ses seuls diviseurs positifs sont $1$ et $n$. Si $a$ n'est pas divisible par $n$, alors $n$ n'est pas un diviseur commun de $a$ et $n$, donc $\operatorname{PGCD}(a,n)=1$ : $a$ possède un inverse modulo $n$. C est vraie.

**Étape 3 — Réfuter D.**
La primalité de $a$ n'est pas nécessaire : modulo $9$, l'entier $4$ n'est pas premier et pourtant $4\times7=28\equiv1\pmod9$, donc $4$ possède un inverse modulo $9$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $\operatorname{PGCD}(a,n)=1$, alors $a$ possède un inverse modulo $n$. », B : « Si $a$ possède un inverse modulo $n$, alors $\operatorname{PGCD}(a,n)=1$. » et C : « Si $n$ est premier et $a$ n'est pas divisible par $n$, alors $a$ possède un inverse modulo $n$. ».`,
    r`**Étape 1 — Vérifier l'existence.**
On a $\operatorname{PGCD}(8,11)=1$ (les diviseurs de $11$ sont $1$ et $11$, et $11\nmid8$), donc $8$ possède un inverse modulo $11$.

**Étape 2 — Chercher l'inverse.**
On calcule $8u$ modulo $11$ : $8\times1=8$, $8\times2=16\equiv5$, $8\times3=24\equiv2$, $8\times4=32\equiv10$, $8\times5=40\equiv7$, $8\times6=48\equiv4$, $8\times7=56\equiv1\pmod{11}$.

**Étape 3 — Vérifier et conclure.**
On a $8\times7=56=5\times11+1$, donc $8\times7\equiv1\pmod{11}$. Le plus petit entier naturel solution est $7$.

> **Conclusion.** L'inverse de $8$ modulo $11$ est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer le critère d'existence.**
Un entier possède un inverse modulo $14$ si et seulement si son PGCD avec $14$ vaut $1$.

**Étape 2 — Calculer les PGCD.**
$\operatorname{PGCD}(4,14)=2\ne1$ : $4$ n'a pas d'inverse modulo $14$. $\operatorname{PGCD}(6,14)=2\ne1$ : $6$ n'a pas d'inverse. $\operatorname{PGCD}(21,14)=7\ne1$ : $21$ n'a pas d'inverse. $\operatorname{PGCD}(9,14)=1$ (les diviseurs de $14$ sont $1$, $2$, $7$, $14$, aucun ne divise $9$) : $9$ possède un inverse modulo $14$.

**Étape 3 — Vérifier et conclure.**
On a $9\times11=99=7\times14+1$, donc $11$ est un inverse de $9$ modulo $14$. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $9$ ».`,
    r`**Étape 1 — Vérifier l'existence.**
On a $\operatorname{PGCD}(6,13)=1$, donc $6$ possède un inverse modulo $13$.

**Étape 2 — Chercher l'inverse.**
On calcule $6u$ modulo $13$ : $6\times1=6$, $6\times2=12$, $6\times3=18\equiv5$, $6\times4=24\equiv11$, $6\times5=30\equiv4$, $6\times6=36\equiv10$, $6\times7=42\equiv3$, $6\times8=48\equiv9$, $6\times9=54\equiv2$, $6\times10=60\equiv8$, $6\times11=66\equiv1\pmod{13}$.

**Étape 3 — Vérifier et conclure.**
On a $6\times11=66=5\times13+1$, donc $6\times11\equiv1\pmod{13}$. Le plus petit entier naturel solution est $11$.

> **Conclusion.** L'inverse de $6$ modulo $13$ est $\boxed{11}$.`,
    r`**Étape 1 — Justifier A et B.**
A est le théorème d'existence du cours : $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$. B est vraie : si $n$ est premier et $a\not\equiv0\pmod n$, alors $n\nmid a$, donc le seul diviseur commun positif de $a$ et $n$ est $1$, d'où $\operatorname{PGCD}(a,n)=1$, et $a$ possède un inverse.

**Étape 2 — Réfuter C.**
Pour tout entier $u$, $nu$ est un multiple de $n$, donc $nu\equiv0\pmod n$. Comme $n\ge2$, $0\not\equiv1\pmod n$ : $n$ ne possède pas d'inverse modulo $n$. C est fausse.

**Étape 3 — Justifier D.**
Si $a\equiv b\pmod n$, alors $n\mid a-b$. Tout diviseur commun de $a$ et $n$ divise $b=a-(a-b)$ et $n$, et inversement : $a$ et $b$ ont les mêmes diviseurs communs avec $n$, donc $\operatorname{PGCD}(a,n)=\operatorname{PGCD}(b,n)$. D'après A, $a$ possède un inverse modulo $n$ si et seulement si $b$ en possède un. D est vraie.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$. », B : « Si $n$ est premier et $a\not\equiv0\pmod n$, alors $a$ possède un inverse modulo $n$. » et D : « Si $a\equiv b\pmod n$, alors $a$ possède un inverse modulo $n$ si et seulement si $b$ en possède un. ».`,
    r`**Étape 1 — Utiliser la primalité de $n$.**
Comme $n$ est premier, ses seuls diviseurs positifs sont $1$ et $n$.

**Étape 2 — Calculer le PGCD.**
L'entier $a$ vérifie $2\le a<n$, donc $n$ ne divise pas $a$. Le seul diviseur commun positif de $a$ et $n$ est donc $1$ : $\operatorname{PGCD}(a,n)=1$.

**Étape 3 — Conclure.**
D'après le théorème d'existence, $a$ possède un inverse modulo $n$ : la réponse est « oui ». Par exemple, modulo $7$, $3$ possède l'inverse $5$ car $3\times5=15\equiv1\pmod7$.

> **Conclusion.** Puisque $n$ est premier et $n\nmid a$, on a $\operatorname{PGCD}(a,n)=1$, donc $a$ possède un inverse modulo $n$ : la réponse est « oui ».`,
    r`**Étape 1 — Vérifier l'existence.**
On a $\operatorname{PGCD}(10,21)=1$ (les diviseurs de $21$ sont $1$, $3$, $7$, $21$, aucun ne divise $10$), donc $10$ possède un inverse modulo $21$.

**Étape 2 — Utiliser l'algorithme d'Euclide.**
On a $21=2\times10+1$. En isolant le reste $1$, on obtient $1=21-2\times10=10\times(-2)+21$. Donc $10\times(-2)\equiv1\pmod{21}$.

**Étape 3 — Revenir à un inverse positif.**
Comme $-2\equiv19\pmod{21}$, l'inverse de $10$ modulo $21$ est $19$. On vérifie : $10\times19=190=9\times21+1$. Le plus petit entier naturel solution est $19$.

> **Conclusion.** L'inverse de $10$ modulo $21$ est $\boxed{19}$.`,
    r`**Étape 1 — Traduire la condition.**
Un entier $a$ possède un inverse modulo $12$ si et seulement si $\operatorname{PGCD}(a,12)=1$. Comme $12=2^2\times3$, cela signifie que $a$ n'est divisible ni par $2$ ni par $3$.

**Étape 2 — Lister les entiers de $1$ à $12$ qui conviennent.**
Parmi $1,2,\ldots,12$, les entiers premiers avec $12$ sont $1$, $5$, $7$ et $11$. En effet $2,4,6,8,10,12$ sont pairs et $3,9$ sont divisibles par $3$.

**Étape 3 — Conclure.**
Il y a donc $4$ entiers qui possèdent un inverse modulo $12$ : la proposition A est la bonne. On peut vérifier que $5\times5\equiv1$, $7\times7\equiv1$ et $11\times11\equiv1\pmod{12}$.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Traduire la condition.**
Un entier $a$ possède un inverse modulo $10$ si et seulement si $\operatorname{PGCD}(a,10)=1$, c'est-à-dire si $a$ n'est divisible ni par $2$ ni par $5$.

**Étape 2 — Lister les entiers convenables.**
Parmi $1,2,\ldots,10$, les entiers premiers avec $10$ sont $1$, $3$, $7$ et $9$. En effet $2,4,6,8,10$ sont pairs et $5$ est multiple de $5$.

**Étape 3 — Calculer la somme.**
On obtient $1+3+7+9=20$. La somme demandée est donc $20$.

> **Conclusion.** La somme des entiers inversibles modulo $10$ est $\boxed{20}$.`,
    r`**Étape 1 — Justifier A et B.**
A est le théorème d'existence : $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$. B est vraie : le cours a démontré que, s'il existe, l'inverse est unique modulo $n$.

**Étape 2 — Justifier C.**
Si $au\equiv1\pmod n$, alors $a^2u^2=(au)^2\equiv1^2=1\pmod n$ : ainsi $u^2$ est un inverse de $a^2$ modulo $n$, donc $a^2$ possède un inverse modulo $n$. C est vraie.

**Étape 3 — Réfuter D.**
On a $(n-1)^2=n^2-2n+1=n(n-2)+1\equiv1\pmod n$. Donc $n-1$ est son propre inverse modulo $n$ : il possède toujours un inverse. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $a$ possède un inverse modulo $n$ si et seulement si $\operatorname{PGCD}(a,n)=1$. », B : « Si $\operatorname{PGCD}(a,n)=1$, l'inverse de $a$ modulo $n$ est unique modulo $n$. » et C : « Si $a$ possède un inverse modulo $n$, alors $a^2$ possède aussi un inverse modulo $n$. ».`,
    r`**Étape 1 — Calculer le carré de $n-1$.**
On développe : $(n-1)^2=n^2-2n+1$.

**Étape 2 — Réduire modulo $n$.**
Comme $n^2=n\times n$ et $2n$ sont des multiples de $n$, on a $(n-1)^2\equiv1\pmod n$. Ainsi $(n-1)(n-1)\equiv1\pmod n$.

**Étape 3 — Conclure.**
L'entier $n-1$ est son propre inverse modulo $n$ : il possède donc toujours un inverse modulo $n$. La réponse est « oui ». Par exemple, modulo $10$, $9\times9=81\equiv1$.

> **Conclusion.** Puisque $(n-1)^2\equiv1\pmod n$, l'entier $n-1$ est son propre inverse modulo $n$ : la réponse est « oui ».`,
    r`**Étape 1 — Appliquer l'algorithme d'Euclide.**
On effectue les divisions successives :
$$100=5\times17+15,\qquad 17=1\times15+2,\qquad 15=7\times2+1.$$
Le dernier reste non nul est $1$, donc $\operatorname{PGCD}(17,100)=1$ : l'inverse cherché existe.

**Étape 2 — Remonter pour obtenir une relation de Bézout.**
On exprime $1$ en fonction de $15$ et $2$, puis on remplace :
$$1=15-7\times2=15-7(17-15)=8\times15-7\times17.$$
Puis $15=100-5\times17$ donne
$$1=8(100-5\times17)-7\times17=8\times100-47\times17.$$

**Étape 3 — Lire l'inverse modulo $100$.**
La relation $1=8\times100-47\times17$ donne $17\times(-47)\equiv1\pmod{100}$. Or $-47\equiv53\pmod{100}$. On vérifie : $17\times53=901=9\times100+1$. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $53$ ».`,
  ],
  "exp-arithmetique-congruences-p7-s2": [
    r`**Étape 1 — Calculer $d=\operatorname{PGCD}(a,n)$.**
Ici $a=3$, $b=5$ et $n=7$. Comme $7$ est premier et ne divise pas $3$, $\operatorname{PGCD}(3,7)=1$ : l'équation admet une unique solution modulo $7$.

**Étape 2 — Inverser $3$ modulo $7$.**
On a $3\times5=15=2\times7+1$, donc l'inverse de $3$ modulo $7$ est $5$. En multipliant par $5$ : $x\equiv5\times5=25\equiv4\pmod7$.

**Étape 3 — Vérifier et éliminer.**
On a $3\times4=12\equiv5\pmod7$. Pour A : $3\times2=6\ne5$ ; pour C : $3\times5=15\equiv1\ne5$ ; pour D : $3\times6=18\equiv4\ne5$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x\equiv4\pmod7$ ».`,
    r`**Étape 1 — Calculer $d=\operatorname{PGCD}(5,12)$.**
Les diviseurs de $5$ sont $1$ et $5$ ; $5$ ne divise pas $12$, donc $\operatorname{PGCD}(5,12)=1$ : il y a une unique solution modulo $12$.

**Étape 2 — Inverser $5$ modulo $12$.**
On a $5\times5=25=2\times12+1$, donc $5$ est son propre inverse modulo $12$. Ainsi $x\equiv5\times7=35\equiv11\pmod{12}$.

**Étape 3 — Vérifier.**
On a $5\times11=55=4\times12+7$, donc $5\times11\equiv7\pmod{12}$. La solution modulo $12$ est $11$, qui est le plus petit entier naturel solution.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{11}$.`,
    r`**Étape 1 — Calculer $d=\operatorname{PGCD}(a,n)$.**
Ici $a=4$, $b=3$ et $n=6$. Les diviseurs communs de $4$ et $6$ sont $1$ et $2$, donc $d=\operatorname{PGCD}(4,6)=2$.

**Étape 2 — Tester la condition $d\mid b$.**
On a $2\nmid3$ : la condition nécessaire $d\mid b$ n'est pas vérifiée. D'après le théorème, l'équation n'a aucune solution.

**Étape 3 — Vérifier directement.**
Si $4x\equiv3\pmod6$, alors $6$ diviserait $4x-3$. Or $4x$ est pair, donc $4x-3$ est impair, tandis que $6$ est pair : c'est impossible. La réponse est « non ».

> **Conclusion.** Puisque $\operatorname{PGCD}(4,6)=2$ ne divise pas $3$, l'équation n'a aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Résoudre l'équation.**
Ici $d=\operatorname{PGCD}(6,10)=2$, qui divise $4$. En divisant par $2$ : $3x\equiv2\pmod5$. L'inverse de $3$ modulo $5$ est $2$ (car $3\times2=6\equiv1$), donc $x\equiv4\pmod5$. Les solutions modulo $10$ sont $x\equiv4\pmod{10}$ et $x\equiv9\pmod{10}$.

**Étape 2 — Tester chaque nombre.**
$4$ : $6\times4=24\equiv4\pmod{10}$ : solution. $6$ : $6\times6=36\equiv6\pmod{10}$ : non. $9$ : $6\times9=54\equiv4\pmod{10}$ : solution. $3$ : $6\times3=18\equiv8\pmod{10}$ : non.

**Étape 3 — Conclure.**
Les solutions proposées sont $4$ et $9$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $4$ » et C : « $9$ ».`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=8$, $b=4$ et $n=12$. On a $\operatorname{PGCD}(8,12)=4$. Comme $4\mid4$, l'équation admet exactement $d=4$ solutions modulo $12$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant $8$, $4$ et $12$ par $4$ : $2x\equiv1\pmod3$. L'inverse de $2$ modulo $3$ est $2$, donc $x\equiv2\pmod3$.

**Étape 3 — Lister les solutions modulo $12$.**
Les entiers congrus à $2$ modulo $3$ donnent modulo $12$ : $x\equiv2$, $x\equiv5$, $x\equiv8$ et $x\equiv11\pmod{12}$. On vérifie par exemple $8\times5=40\equiv4\pmod{12}$. Il y a bien $4$ solutions.

> **Conclusion.** L'équation possède $\boxed{4}$ solutions modulo $12$.`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=8$, $b=6$ et $n=14$. On a $\operatorname{PGCD}(8,14)=2$. Comme $2\mid6$, l'équation admet exactement $d=2$ solutions modulo $14$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $2$ : $4x\equiv3\pmod7$. L'inverse de $4$ modulo $7$ est $2$ (car $4\times2=8\equiv1$), donc $x\equiv2\times3=6\pmod7$.

**Étape 3 — Conclure et éliminer.**
Les solutions modulo $14$ sont $x\equiv6\pmod{14}$ et $x\equiv13\pmod{14}$ : il y en a $2$. Les propositions A, B et D sont donc fausses ($0$, $1$ et $7$ solutions).

> **Conclusion.** La bonne réponse est la proposition C : « $2$ solutions ».`,
    r`**Étape 1 — Calculer $d$ et diviser.**
Ici $a=6$, $b=9$ et $n=15$. On a $d=\operatorname{PGCD}(6,15)=3$, qui divise $9$. En divisant par $3$ : $2x\equiv3\pmod5$.

**Étape 2 — Résoudre l'équation réduite.**
L'inverse de $2$ modulo $5$ est $3$ (car $2\times3=6\equiv1$). Donc $x\equiv3\times3=9\equiv4\pmod5$.

**Étape 3 — Lister les solutions modulo $15$ et conclure.**
Les solutions modulo $15$ sont $x\equiv4$, $x\equiv9$ et $x\equiv14\pmod{15}$. La plus petite est $4$. On vérifie : $6\times4=24=15+9\equiv9\pmod{15}$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{4}$.`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=6$, $b=3$ et $n=9$. On a $\operatorname{PGCD}(6,9)=3$, et $3\mid3$ : la condition d'existence est vérifiée, l'équation admet $3$ solutions modulo $9$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $3$ : $2x\equiv1\pmod3$. L'inverse de $2$ modulo $3$ est $2$, donc $x\equiv2\pmod3$.

**Étape 3 — Conclure et vérifier.**
Les solutions modulo $9$ sont $x\equiv2$, $x\equiv5$ et $x\equiv8\pmod9$. On vérifie que $6\times2=12\equiv3\pmod9$. L'équation possède donc des solutions : la réponse est « oui ».

> **Conclusion.** Puisque $\operatorname{PGCD}(6,9)=3$ divise $3$, l'équation admet des solutions (par exemple $x=2$) : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Le cours démontre que si $ax\equiv b\pmod n$, alors $d=\operatorname{PGCD}(a,n)$ divise $b$. Donc si $d\nmid b$, il n'existe aucune solution : A est vraie.

**Étape 2 — Justifier B et C.**
En écrivant $a=da'$, $b=db'$ et $n=dn'$, on a $ax\equiv b\pmod n$ si et seulement si $n'\mid(a'x-b')$, c'est-à-dire $a'x\equiv b'\pmod{n'}$ : c'est la proposition B. Comme $\operatorname{PGCD}(a',n')=1$, cette équation réduite a une unique solution $x_0$ modulo $n'=\frac{n}{d}$. Les $d$ entiers $x_0$, $x_0+n'$, $\ldots$, $x_0+(d-1)n'$ donnent les $d$ solutions modulo $n$ : C est vraie.

**Étape 3 — Réfuter D.**
Modulo $\frac{n}{d}$, l'équation réduite possède une unique solution, et non $d$ : D est fausse. Par exemple $6x\equiv4\pmod{10}$ a $2$ solutions modulo $10$ mais une seule modulo $5$ ($x\equiv4$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $d\nmid b$, l'équation $ax\equiv b\pmod n$ n'a aucune solution. », B : « Si $d\mid b$, l'équation est équivalente à $\frac{a}{d}x\equiv\frac{b}{d}\pmod{\frac{n}{d}}$. » et C : « Si $d\mid b$, l'équation possède exactement $d$ solutions modulo $n$. ».`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=9$, $b=6$ et $n=12$. On a $\operatorname{PGCD}(9,12)=3$, et $3\mid6$ : l'équation admet exactement $d=3$ solutions modulo $12$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $3$ : $3x\equiv2\pmod4$. L'inverse de $3$ modulo $4$ est $3$ (car $3\times3=9\equiv1$), donc $x\equiv3\times2=6\equiv2\pmod4$.

**Étape 3 — Lister les solutions modulo $12$.**
Les entiers congrus à $2$ modulo $4$ donnent modulo $12$ : $x\equiv2$, $x\equiv6$ et $x\equiv10\pmod{12}$. On vérifie $9\times6=54\equiv6\pmod{12}$. Il y a bien $3$ solutions.

> **Conclusion.** L'équation possède $\boxed{3}$ solutions modulo $12$.`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=12$, $b=6$ et $n=18$. On a $\operatorname{PGCD}(12,18)=6$, et $6\mid6$. L'équation admet donc exactement $d=6$ solutions modulo $18$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $6$ : $2x\equiv1\pmod3$. L'inverse de $2$ modulo $3$ est $2$, donc $x\equiv2\pmod3$.

**Étape 3 — Lister les solutions et conclure.**
Les solutions modulo $18$ sont $2$, $5$, $8$, $11$, $14$ et $17$. Il y en a $6$, ce qui correspond à la proposition C. Les propositions A, B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ solutions ».`,
    r`**Étape 1 — Calculer $d$ et diviser.**
Ici $a=14$, $b=4$ et $n=20$. On a $d=\operatorname{PGCD}(14,20)=2$, qui divise $4$. En divisant par $2$ : $7x\equiv2\pmod{10}$.

**Étape 2 — Résoudre l'équation réduite.**
L'inverse de $7$ modulo $10$ est $3$ (car $7\times3=21\equiv1$). Donc $x\equiv3\times2=6\pmod{10}$.

**Étape 3 — Lister les solutions modulo $20$.**
Les solutions modulo $20$ sont $x\equiv6\pmod{20}$ et $x\equiv16\pmod{20}$. La plus petite est $6$. On vérifie : $14\times6=84=4\times20+4\equiv4\pmod{20}$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{6}$.`,
    r`**Étape 1 — Résoudre l'équation.**
Ici $d=\operatorname{PGCD}(10,14)=2$, qui divise $2$. En divisant par $2$ : $5x\equiv1\pmod7$. L'inverse de $5$ modulo $7$ est $3$ (car $5\times3=15\equiv1$), donc $x\equiv3\pmod7$. Les solutions modulo $14$ sont $x\equiv3\pmod{14}$ et $x\equiv10\pmod{14}$.

**Étape 2 — Tester chaque nombre.**
$3$ : $10\times3=30\equiv2\pmod{14}$ : solution. $4$ : $10\times4=40\equiv12\pmod{14}$ : non. $10$ : $10\times10=100\equiv2\pmod{14}$ : solution. $12$ : $10\times12=120\equiv8\pmod{14}$ : non.

**Étape 3 — Conclure.**
Les solutions proposées sont $3$ et $10$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $3$ » et C : « $10$ ».`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=10$, $b=4$ et $n=15$. Les diviseurs communs de $10$ et $15$ sont $1$ et $5$, donc $d=\operatorname{PGCD}(10,15)=5$.

**Étape 2 — Tester la condition $d\mid b$.**
On a $5\nmid4$. D'après le théorème, l'équation $10x\equiv4\pmod{15}$ n'a aucune solution.

**Étape 3 — Vérifier directement.**
Si $10x\equiv4\pmod{15}$, alors $5$ diviserait $10x-15k=4$ pour un certain entier $k$ (car $5\mid10x$ et $5\mid15k$). Or $5$ ne divise pas $4$ : c'est absurde. La réponse est « non ».

> **Conclusion.** Puisque $\operatorname{PGCD}(10,15)=5$ ne divise pas $4$, l'équation n'a aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Calculer $d$ et diviser.**
Ici $a=15$, $b=9$ et $n=24$. On a $d=\operatorname{PGCD}(15,24)=3$, qui divise $9$. En divisant par $3$ : $5x\equiv3\pmod8$.

**Étape 2 — Résoudre l'équation réduite.**
L'inverse de $5$ modulo $8$ est $5$ (car $5\times5=25\equiv1$). Donc $x\equiv5\times3=15\equiv7\pmod8$.

**Étape 3 — Lister les solutions modulo $24$ et conclure.**
Les solutions modulo $24$ sont $x\equiv7$, $x\equiv15$ et $x\equiv23\pmod{24}$. La plus petite est $7$. On vérifie : $15\times7=105=4\times24+9\equiv9\pmod{24}$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{7}$.`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=18$, $b=12$ et $n=30$. On a $\operatorname{PGCD}(18,30)=6$, et $6\mid12$. L'équation admet donc $6$ solutions modulo $30$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $6$ : $3x\equiv2\pmod5$. L'inverse de $3$ modulo $5$ est $2$ (car $3\times2=6\equiv1$), donc $x\equiv4\pmod5$.

**Étape 3 — Lister les solutions et conclure.**
Les solutions modulo $30$ sont $4$, $9$, $14$, $19$, $24$ et $29$. La plus petite est $4$, ce qui correspond à la proposition D. On vérifie : $18\times4=72=2\times30+12\equiv12\pmod{30}$.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=24$, $b=36$ et $n=60$. On a $\operatorname{PGCD}(24,60)=12$, et $12\mid36$. L'équation admet donc exactement $d=12$ solutions modulo $60$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $12$ : $2x\equiv3\pmod5$. L'inverse de $2$ modulo $5$ est $3$, donc $x\equiv3\times3=9\equiv4\pmod5$.

**Étape 3 — Compter les solutions modulo $60$.**
Les entiers congrus à $4$ modulo $5$ compris entre $0$ et $59$ sont $4$, $9$, $14$, $\ldots$, $59$ : il y en a $12$. On vérifie par exemple $24\times4=96=60+36\equiv36\pmod{60}$.

> **Conclusion.** L'équation possède $\boxed{12}$ solutions modulo $60$.`,
    r`**Étape 1 — Justifier A.**
Le cours énonce que, si $d\mid b$, l'équation réduite $\frac{a}{d}x\equiv\frac{b}{d}\pmod{\frac{n}{d}}$ a une unique solution $x_0$ modulo $\frac{n}{d}$. Toutes les solutions dans $\mathbb{Z}$ sont donc les entiers $x\equiv x_0\pmod{\frac{n}{d}}$ : A est vraie.

**Étape 2 — Justifier B et C.**
On a $a\left(x_0+\frac{n}{d}\right)=ax_0+\frac{an}{d}$. Comme $d\mid a$, l'entier $\frac{a}{d}$ est entier, donc $\frac{an}{d}=\frac{a}{d}n$ est un multiple de $n$. Ainsi $a\left(x_0+\frac{n}{d}\right)\equiv ax_0\equiv b\pmod n$ : B est vraie. Les $d$ entiers $x_0+j\frac{n}{d}$ pour $0\le j\le d-1$ donnent les $d$ solutions modulo $n$ : C est vraie.

**Étape 3 — Réfuter D.**
Si $x_0$ est solution, alors $x_0+n\equiv x_0\pmod n$, donc $x_0+n$ est encore solution de l'équation (de même que tout $x_0+kn$). D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Les solutions dans $\mathbb{Z}$ sont exactement les entiers $x\equiv x_0\pmod{\frac{n}{d}}$. », B : « L'entier $x_0+\frac{n}{d}$ est aussi une solution de l'équation. » et C : « Les $d$ solutions modulo $n$ sont $x_0$, $x_0+\frac{n}{d}$, $\ldots$, $x_0+(d-1)\frac{n}{d}$. ».`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=8$, $b=4$ et $n=12$. On a $\operatorname{PGCD}(8,12)=4$. Comme $4\mid4$, la condition d'existence est remplie : l'équation admet $4$ solutions modulo $12$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $4$ : $2x\equiv1\pmod3$. L'inverse de $2$ modulo $3$ est $2$, donc $x\equiv2\pmod3$.

**Étape 3 — Conclure et vérifier.**
Les solutions modulo $12$ sont $x\equiv2$, $x\equiv5$, $x\equiv8$ et $x\equiv11\pmod{12}$. On vérifie que $8\times2=16\equiv4\pmod{12}$. L'équation possède donc des solutions : la réponse est « oui ».

> **Conclusion.** Puisque $\operatorname{PGCD}(8,12)=4$ divise $4$, l'équation admet des solutions (par exemple $x=2$) : la réponse est « oui ».`,
    r`**Étape 1 — Calculer $d$.**
Ici $a=8$, $b=6$ et $n=14$. On a $\operatorname{PGCD}(8,14)=2$, et $2\mid6$ : l'équation admet $2$ solutions modulo $14$.

**Étape 2 — Résoudre l'équation réduite.**
En divisant par $2$ : $4x\equiv3\pmod7$. L'inverse de $4$ modulo $7$ est $2$ (car $4\times2=8\equiv1$), donc $x\equiv2\times3=6\pmod7$. Les solutions modulo $14$ sont $x\equiv6\pmod{14}$ et $x\equiv13\pmod{14}$.

**Étape 3 — Vérifier et éliminer.**
$8\times6=48=3\times14+6\equiv6\pmod{14}$ et $8\times13=104=7\times14+6\equiv6\pmod{14}$. Les deux valeurs conviennent. B oublie $13$ ; C ajoute $7$ (or $8\times7=56\equiv0$) ; D propose $3$ et $10$ (or $8\times3=24\equiv10$). Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $x\equiv6\pmod{14}$ et $x\equiv13\pmod{14}$ ».`,
  ],
  "exp-arithmetique-congruences-p7-s3": [
    r`**Étape 1 — Poser $x=1+3k$.**
La première congruence $x\equiv1\pmod3$ permet d'écrire $x=1+3k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On a $1+3k\equiv2\pmod5$, soit $3k\equiv1\pmod5$. L'inverse de $3$ modulo $5$ est $2$ (car $3\times2=6\equiv1$), donc $k\equiv2\pmod5$.

**Étape 3 — Revenir à $x$ et vérifier.**
Ainsi $x=1+3(2+5m)=7+15m$, donc $x\equiv7\pmod{15}$. On vérifie : $7\equiv1\pmod3$ et $7\equiv2\pmod5$. Pour B : $12\equiv0\pmod3$ ; pour C : $2\equiv2\pmod3$ ; pour D : $13\equiv3\pmod5$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x\equiv7\pmod{15}$ ».`,
    r`**Étape 1 — Poser $x=1+4k$.**
La condition $x\equiv1\pmod4$ donne $x=1+4k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On a $1+4k\equiv2\pmod5$, soit $4k\equiv1\pmod5$. L'inverse de $4$ modulo $5$ est $4$ (car $4\times4=16\equiv1$), donc $k\equiv4\pmod5$.

**Étape 3 — Revenir à $x$ et vérifier.**
Ainsi $x=1+4(4+5m)=17+20m$ : les solutions sont les entiers $x\equiv17\pmod{20}$. Le plus petit entier naturel solution est $17$. On vérifie : $17=4\times4+1$ et $17=3\times5+2$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{17}$.`,
    r`**Étape 1 — Réduire modulo $2$.**
Comme $2$ divise $4$ et $6$, chaque congruence donne une condition modulo $2$. La première, $x\equiv1\pmod4$, donne $x\equiv1\pmod2$ : $x$ est impair. La seconde, $x\equiv2\pmod6$, donne $x\equiv0\pmod2$ : $x$ est pair.

**Étape 2 — Constater la contradiction.**
Un entier ne peut pas être à la fois pair et impair : les deux congruences sont incompatibles modulo $2$.

**Étape 3 — Conclure.**
Le système n'a aucune solution : la réponse est « non ». On peut aussi noter que $d=\operatorname{PGCD}(4,6)=2$ ne divise pas $a_2-a_1=2-1=1$.

> **Conclusion.** Puisque $x\equiv1\pmod4$ impose $x$ impair et $x\equiv2\pmod6$ impose $x$ pair, le système n'a aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Résoudre le système.**
On pose $x=1+3k$. Alors $1+3k\equiv2\pmod5$, soit $3k\equiv1\pmod5$. L'inverse de $3$ modulo $5$ est $2$, donc $k\equiv2\pmod5$ et $x=1+3(2+5m)=7+15m$. Les solutions sont les entiers $x\equiv7\pmod{15}$.

**Étape 2 — Tester chaque nombre.**
$7$ : $7\equiv1\pmod3$ et $7\equiv2\pmod5$ : solution. $12$ : $12\equiv0\pmod3$ : non. $22$ : $22\equiv1\pmod3$ et $22\equiv2\pmod5$ (car $22=4\times5+2$) : solution. $10$ : $10\equiv0\pmod5$ : non.

**Étape 3 — Conclure.**
Les entiers proposés qui sont solutions sont $7$ et $22$, soit les propositions A et C (en effet $22=7+15$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $7$ » et C : « $22$ ».`,
    r`**Étape 1 — Poser $x=2+3k$.**
La condition $x\equiv2\pmod3$ donne $x=2+3k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On a $2+3k\equiv1\pmod4$, soit $3k\equiv-1\equiv3\pmod4$. L'inverse de $3$ modulo $4$ est $3$, donc $k\equiv3\times3=9\equiv1\pmod4$.

**Étape 3 — Revenir à $x$ et vérifier.**
Ainsi $x=2+3(1+4m)=5+12m$ : les solutions sont $x\equiv5\pmod{12}$. Le plus petit entier naturel solution est $5$. On vérifie : $5=3+2$ et $5=4+1$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{5}$.`,
    r`**Étape 1 — Poser $x=3+4k$ et reporter.**
La condition $x\equiv3\pmod4$ donne $x=3+4k$. La seconde congruence devient $3+4k\equiv1\pmod6$, soit $4k\equiv-2\equiv4\pmod6$.

**Étape 2 — Diviser par $2$.**
Comme $\operatorname{PGCD}(4,6)=2$ divise $4$, on divise par $2$ : $2k\equiv2\pmod3$, soit $k\equiv1\pmod3$.

**Étape 3 — Conclure et vérifier.**
Ainsi $x=3+4(1+3m)=7+12m$, donc $x\equiv7\pmod{12}$ : proposition B. On vérifie que $7\equiv3\pmod4$ et $7\equiv1\pmod6$. Pour A : $1\equiv1\pmod4\ne3$ ; pour C : $9\equiv1\pmod4$ ; pour D : $11\equiv5\pmod6$.

> **Conclusion.** La bonne réponse est la proposition B : « $x\equiv7\pmod{12}$ ».`,
    r`**Étape 1 — Poser $x=3+5k$.**
La condition $x\equiv3\pmod5$ donne $x=3+5k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On a $3+5k\equiv2\pmod7$, soit $5k\equiv-1\equiv6\pmod7$. L'inverse de $5$ modulo $7$ est $3$ (car $5\times3=15\equiv1$), donc $k\equiv3\times6=18\equiv4\pmod7$.

**Étape 3 — Revenir à $x$ et vérifier.**
Ainsi $x=3+5(4+7m)=23+35m$ : les solutions sont $x\equiv23\pmod{35}$. Le plus petit entier naturel solution est $23$. On vérifie : $23=4\times5+3$ et $23=3\times7+2$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{23}$.`,
    r`**Étape 1 — Poser $x=2+4k$ et reporter.**
La condition $x\equiv2\pmod4$ donne $x=2+4k$. La seconde devient $2+4k\equiv4\pmod6$, soit $4k\equiv2\pmod6$.

**Étape 2 — Diviser par $2$.**
On divise par $\operatorname{PGCD}(4,6)=2$ : $2k\equiv1\pmod3$. L'inverse de $2$ modulo $3$ est $2$, donc $k\equiv2\pmod3$.

**Étape 3 — Conclure et vérifier.**
Ainsi $x=2+4(2+3m)=10+12m$, donc $x\equiv10\pmod{12}$. On vérifie que $10\equiv2\pmod4$ et $10\equiv4\pmod6$. Le système possède donc une solution : la réponse est « oui ».

> **Conclusion.** Puisque $10\equiv2\pmod4$ et $10\equiv4\pmod6$, le système admet des solutions (par exemple $x=10$) : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A.**
Si $x\equiv a_1\pmod{n_1}$, alors $x=a_1+n_1k$ pour un certain $k\in\mathbb{Z}$. En reportant dans $x\equiv a_2\pmod{n_2}$, on obtient $a_1+n_1k\equiv a_2\pmod{n_2}$, soit $n_1k\equiv a_2-a_1\pmod{n_2}$ : A est vraie.

**Étape 2 — Justifier B et C.**
L'équation $n_1k\equiv a_2-a_1\pmod{n_2}$ est une équation linéaire de congruence de la forme $a k\equiv b\pmod n$. D'après le théorème du cours, elle a des solutions si et seulement si $d=\operatorname{PGCD}(n_1,n_2)$ divise $a_2-a_1$ : B est vraie. Lorsqu'il y a des solutions, on a $k\equiv k_0\pmod{\frac{n_2}{d}}$, d'où $x=a_1+n_1k\equiv a_1+n_1k_0\pmod{n_1\frac{n_2}{d}}$, et $n_1\frac{n_2}{d}=\operatorname{PPCM}(n_1,n_2)$ : C est vraie.

**Étape 3 — Réfuter D.**
Le système $\begin{cases}x\equiv1\pmod4\\ x\equiv1\pmod6\end{cases}$ a pour solution $x\equiv1\pmod{12}$ alors que $\operatorname{PGCD}(4,6)=2\ne1$. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « En posant $x=a_1+n_1k$, le système équivaut à $n_1k\equiv a_2-a_1\pmod{n_2}$. », B : « Si $d=\operatorname{PGCD}(n_1,n_2)$ ne divise pas $a_2-a_1$, le système n'a aucune solution. » et C : « Si le système a une solution, alors il y en a une unique modulo $\operatorname{PPCM}(n_1,n_2)$. ».`,
    r`**Étape 1 — Résoudre le système.**
On pose $x=2+3k$. La seconde congruence donne $2+3k\equiv3\pmod5$, soit $3k\equiv1\pmod5$. L'inverse de $3$ modulo $5$ est $2$, donc $k\equiv2\pmod5$ et $x=2+3(2+5m)=8+15m$. Les solutions sont les entiers $x\equiv8\pmod{15}$.

**Étape 2 — Chercher la solution au-delà de $100$.**
On veut $8+15m>100$ avec $m\in\mathbb{Z}$. Pour $m=6$, on obtient $8+90=98<100$ ; pour $m=7$, on obtient $8+105=113>100$. Le plus petit entier strictement supérieur à $100$ est donc $113$.

**Étape 3 — Vérifier.**
On a $113=3\times37+2$, donc $113\equiv2\pmod3$, et $113=5\times22+3$, donc $113\equiv3\pmod5$.

> **Conclusion.** Le plus petit entier naturel cherché est $\boxed{113}$.`,
    r`**Étape 1 — Poser $x=3+4k$ et reporter.**
La condition $x\equiv3\pmod4$ donne $x=3+4k$. La seconde devient $3+4k\equiv5\pmod6$, soit $4k\equiv2\pmod6$.

**Étape 2 — Diviser par $2$.**
On divise par $\operatorname{PGCD}(4,6)=2$ : $2k\equiv1\pmod3$, donc $k\equiv2\pmod3$ (l'inverse de $2$ modulo $3$ est $2$).

**Étape 3 — Conclure et vérifier.**
Ainsi $x=3+4(2+3m)=11+12m$, donc $x\equiv11\pmod{12}$ : proposition D. On vérifie que $11\equiv3\pmod4$ et $11\equiv5\pmod6$. Pour A : $1\equiv1\pmod4$ ; pour B : $5\equiv1\pmod4$ ; C est faux car $11$ est bien solution.

> **Conclusion.** La bonne réponse est la proposition D : « $x\equiv11\pmod{12}$ ».`,
    r`**Étape 1 — Poser $x=1+6k$.**
La condition $x\equiv1\pmod6$ donne $x=1+6k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On a $1+6k\equiv4\pmod9$, soit $6k\equiv3\pmod9$. Comme $\operatorname{PGCD}(6,9)=3$ divise $3$, on divise par $3$ : $2k\equiv1\pmod3$.

**Étape 3 — Revenir à $x$ et vérifier.**
L'inverse de $2$ modulo $3$ est $2$, donc $k\equiv2\pmod3$, d'où $x=1+6(2+3m)=13+18m$. Les solutions sont $x\equiv13\pmod{18}$ et la plus petite est $13$. On vérifie : $13=2\times6+1$ et $13=9+4$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{13}$.`,
    r`**Étape 1 — Analyser le système A.**
Pour $x\equiv1\pmod4$ et $x\equiv3\pmod6$, on pose $x=1+4k$. Alors $1+4k\equiv3\pmod6$, soit $4k\equiv2\pmod6$. En divisant par $2$ : $2k\equiv1\pmod3$, donc $k\equiv2\pmod3$ et $x\equiv9\pmod{12}$. Le système A possède des solutions.

**Étape 2 — Analyser les systèmes B et D.**
Pour B, modulo $2$ : $x\equiv2\pmod4$ donne $x\equiv0\pmod2$ tandis que $x\equiv1\pmod6$ donne $x\equiv1\pmod2$ : contradiction, pas de solution. Pour D, $d=\operatorname{PGCD}(6,9)=3$ et $a_2-a_1=4-2=2$ n'est pas divisible par $3$ : pas de solution.

**Étape 3 — Analyser le système C.**
Pour $x\equiv1\pmod6$ et $x\equiv3\pmod8$, on pose $x=1+6k$. Alors $1+6k\equiv3\pmod8$, soit $6k\equiv2\pmod8$. En divisant par $2$ : $3k\equiv1\pmod4$, donc $k\equiv3\pmod4$ et $x\equiv19\pmod{24}$. Le système C possède des solutions ($19\equiv1\pmod6$ et $19\equiv3\pmod8$).

> **Conclusion.** Les bonnes réponses sont les propositions A : « $x\equiv1\pmod4$ et $x\equiv3\pmod6$ » et C : « $x\equiv1\pmod6$ et $x\equiv3\pmod8$ ».`,
    r`**Étape 1 — Poser $x=2+6k$ et reporter.**
La condition $x\equiv2\pmod6$ donne $x=2+6k$. La seconde devient $2+6k\equiv8\pmod9$, soit $6k\equiv6\pmod9$.

**Étape 2 — Diviser par $3$.**
Comme $\operatorname{PGCD}(6,9)=3$ divise $6$, on divise par $3$ : $2k\equiv2\pmod3$, donc $k\equiv1\pmod3$.

**Étape 3 — Conclure et vérifier.**
Ainsi $x=2+6(1+3m)=8+18m$, donc $x\equiv8\pmod{18}$. On vérifie que $8\equiv2\pmod6$ et $8\equiv8\pmod9$. Le système admet des solutions : la réponse est « oui ».

> **Conclusion.** Puisque $8\equiv2\pmod6$ et $8\equiv8\pmod9$, le système possède une solution ($x=8$) : la réponse est « oui ».`,
    r`**Étape 1 — Poser $x=5+8k$ et reporter.**
La condition $x\equiv5\pmod8$ donne $x=5+8k$. La seconde devient $5+8k\equiv1\pmod{12}$, soit $8k\equiv-4\equiv8\pmod{12}$.

**Étape 2 — Diviser par $4$.**
Comme $\operatorname{PGCD}(8,12)=4$ divise $8$, on divise par $4$ : $2k\equiv2\pmod3$, donc $k\equiv1\pmod3$. Ainsi $x=5+8(1+3m)=13+24m$ : les solutions sont $x\equiv13\pmod{24}$.

**Étape 3 — Chercher la solution au-delà de $50$.**
Les premiers entiers de cette classe sont $13$, $37$, $61$. Le plus petit strictement supérieur à $50$ est $61$. On vérifie : $61=7\times8+5$ et $61=5\times12+1$.

> **Conclusion.** Le plus petit entier naturel cherché est $\boxed{61}$.`,
    r`**Étape 1 — Poser $x=2+6k$ et reporter.**
La condition $x\equiv2\pmod6$ donne $x=2+6k$. La seconde devient $2+6k\equiv4\pmod{10}$, soit $6k\equiv2\pmod{10}$.

**Étape 2 — Diviser par $2$.**
Comme $\operatorname{PGCD}(6,10)=2$ divise $2$, on divise par $2$ : $3k\equiv1\pmod5$. L'inverse de $3$ modulo $5$ est $2$, donc $k\equiv2\pmod5$ et $x=2+6(2+5m)=14+30m$. Les solutions sont $x\equiv14\pmod{30}$.

**Étape 3 — Compter modulo $60$.**
Les entiers $x\equiv14\pmod{30}$ compris entre $0$ et $59$ sont $14$ et $44$ : il y en a $2$. La proposition C est la bonne.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ solutions ».`,
    r`**Étape 1 — Poser $x=3+10k$.**
La condition $x\equiv3\pmod{10}$ donne $x=3+10k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Reporter dans la seconde congruence.**
On a $3+10k\equiv1\pmod{14}$, soit $10k\equiv-2\equiv12\pmod{14}$. En divisant par $2$ : $5k\equiv6\pmod7$. L'inverse de $5$ modulo $7$ est $3$, donc $k\equiv3\times6=18\equiv4\pmod7$.

**Étape 3 — Revenir à $x$ et vérifier.**
Ainsi $x=3+10(4+7m)=43+70m$ : les solutions sont $x\equiv43\pmod{70}$. La plus petite est $43$. On vérifie : $43=4\times10+3$ et $43=3\times14+1$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{43}$.`,
    r`**Étape 1 — Justifier A et B.**
En posant $x=a_1+n_1k$, le système équivaut à $n_1k\equiv a_2-a_1\pmod{n_2}$. D'après le théorème de résolution de $ak\equiv b\pmod n$, cette équation a des solutions si et seulement si $d=\operatorname{PGCD}(n_1,n_2)$ divise $a_2-a_1$ : A est vraie. Si $k_0$ est une solution, on a $k\equiv k_0\pmod{\frac{n_2}{d}}$, d'où $x\equiv a_1+n_1k_0\pmod{n_1\frac{n_2}{d}}$ et $n_1\frac{n_2}{d}=\operatorname{PPCM}(n_1,n_2)$ : B est vraie.

**Étape 2 — Justifier C.**
Si $n_1$ et $n_2$ sont premiers entre eux, alors $d=1$. Tout entier $a_2-a_1$ est divisible par $1$, donc le système a toujours des solutions, et $\operatorname{PPCM}(n_1,n_2)=n_1n_2$ : il y a une unique solution modulo $n_1n_2$. C est vraie.

**Étape 3 — Réfuter D.**
Si $d\nmid(a_2-a_1)$, l'équation $n_1k\equiv a_2-a_1\pmod{n_2}$ n'a aucune solution, donc le système n'en a aucune (et non $d$). Par exemple $\begin{cases}x\equiv1\pmod4\\ x\equiv2\pmod6\end{cases}$ n'a pas de solution. D est fausse.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le système admet une solution si et seulement si $d\mid(a_2-a_1)$. », B : « Lorsqu'il y a des solutions, ce sont exactement les entiers $x\equiv a_1+n_1k_0\pmod{\operatorname{PPCM}(n_1,n_2)}$. » et C : « Si $n_1$ et $n_2$ sont premiers entre eux, il y a toujours une unique solution modulo $n_1n_2$. ».`,
    r`**Étape 1 — Réduire modulo $2$.**
Comme $2$ divise $6$ et $8$, chaque congruence donne une condition modulo $2$. La première, $x\equiv1\pmod6$, donne $x\equiv1\pmod2$ : $x$ est impair. La seconde, $x\equiv4\pmod8$, donne $x\equiv0\pmod2$ : $x$ est pair.

**Étape 2 — Constater la contradiction.**
Un entier ne peut pas être à la fois pair et impair : les congruences sont incompatibles. On retrouve que $d=\operatorname{PGCD}(6,8)=2$ ne divise pas $a_2-a_1=4-1=3$.

**Étape 3 — Conclure.**
Le système n'a aucune solution : la réponse est « non ».

> **Conclusion.** Puisque $x\equiv1\pmod6$ impose $x$ impair et $x\equiv4\pmod8$ impose $x$ pair, le système n'a aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Appliquer le critère de compatibilité.**
Ici $n_1=6$, $n_2=8$, $a_1=a$ et $a_2=3$. On a $d=\operatorname{PGCD}(6,8)=2$. Le système possède une solution si et seulement si $2\mid(a_2-a_1)=3-a$.

**Étape 2 — Résoudre la condition.**
L'entier $3-a$ est pair si et seulement si $a$ est impair. Ainsi le système admet une solution exactement pour les valeurs impaires de $a$.

**Étape 3 — Vérifier et éliminer.**
Pour $a=1$ (impair), $x=19$ convient : $19\equiv1\pmod6$ et $19\equiv3\pmod8$. Pour $a=2$ (pair), modulo $2$ : $x\equiv a\equiv0$ et $x\equiv3\equiv1$, contradiction : aucune solution. Les propositions A, C et D sont donc fausses, seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « les valeurs impaires de $a$ uniquement ».`,
  ],
  "exp-arithmetique-congruences-p8-s0": [
    r`**Étape 1 — Rappeler le principe du test sur les restes.**
Soit $N\ge2$ et $P$ un polynôme à coefficients entiers. Si $n\equiv r\pmod N$, alors $P(n)\equiv P(r)\pmod N$, car les congruences sont compatibles avec l'addition et la multiplication.

**Étape 2 — Compter les restes.**
Tout entier $n$ est congru modulo $N$ à l'un des $N$ restes $0,1,\dots,N-1$. Il suffit donc de vérifier que $N\mid P(r)$ pour chacun de ces $N$ restes.

**Étape 3 — Éliminer les autres propositions.**
Tester seulement $0$ et $1$ ne couvre pas tous les cas dès que $N\ge3$, et $N-1$ restes oublient un cas. Une infinité de tests n'est ni nécessaire ni possible. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $N$ restes, de $0$ à $N-1$. ».`,
    r`**Étape 1 — Appliquer le théorème de la division euclidienne.**
Pour tout entier $n$ et tout diviseur $b\ge1$, il existe un unique couple $(q,r)$ tel que $n=bq+r$ avec $0\le r<b$.

**Étape 2 — Compter les valeurs possibles du reste.**
Ici $b=7$, donc le reste $r$ appartient à l'ensemble $\{0,1,2,3,4,5,6\}$, qui contient $7$ éléments. Les restes possibles sont donc au nombre de $7$.

**Étape 3 — Vérifier sans se tromper.**
On ne compte pas le reste $7$ lui-même : si $r=7$, on pourrait encore soustraire $7$ au dividende et augmenter le quotient. Le nombre de restes est bien égal au diviseur.

> **Conclusion.** Le nombre de restes possibles est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler l'encadrement du reste.**
Dans la division euclidienne de $n$ par $4$, le quotient $q$ est entier et le reste $r$ vérifie $0\le r<4$.

**Étape 2 — Lister les valeurs autorisées.**
Les seules valeurs entières possibles sont donc $r=0$, $r=1$, $r=2$ ou $r=3$. La valeur $4$ est exclue par l'inégalité stricte $r<4$.

**Étape 3 — Vérifier sur un exemple.**
Si l'on écrivait $n=4q+4$, on pourrait factoriser $n=4(q+1)$, ce qui montre que le reste était en réalité $0$ avec le quotient $q+1$. Le reste ne peut donc jamais valoir $4$.

> **Conclusion.** La réponse est « non » : le reste de la division par $4$ appartient à $\{0\,;\,1\,;\,2\,;\,3\}$, il ne peut pas être égal à $4$.`,
    r`**Étape 1 — Vérifier A et B.**
Si $n\equiv r\pmod N$, la compatibilité des congruences avec les puissances puis les sommes donne $P(n)\equiv P(r)\pmod N$ : A est vraie. Tout entier $n$ est congru à l'un des $N$ restes modulo $N$, donc tester $N\mid P(r)$ pour tous les restes $r$ de $0$ à $N-1$ suffit à conclure pour tout $n$ : B est vraie.

**Étape 2 — Réfuter C.**
Tester $n=0$ et $n=1$ ne couvre que deux classes modulo $N$. Pour $N=7$ par exemple, l'entier $n=7$ est congru à $0$, mais rien ne dit que les autres restes se comportent comme $0$ ou $1$. C est fausse.

**Étape 3 — Vérifier D.**
La vérification porte sur un nombre fini de cas, $N$ exactement, et chacun des entiers entre dans l'un de ces cas : c'est une démonstration complète. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $n\equiv r\pmod N$, alors $P(n)\equiv P(r)\pmod N$ pour tout polynôme $P$ à coefficients entiers. », la proposition B : « Pour montrer que $N$ divise $P(n)$ pour tout $n$, il suffit de vérifier que $N$ divise $P(r)$ pour chacun des restes $r$ de $0$ à $N-1$. » et la proposition D : « Tester les $N$ restes modulo $N$ constitue une démonstration complète. ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $17$ par $5$.**
On cherche le plus grand multiple de $5$ inférieur ou égal à $17$. On a $5\times3=15\le17$ et $5\times4=20>17$, donc le quotient est $3$.

**Étape 2 — Calculer le reste.**
Le reste vaut $17-5\times3=17-15=2$. Il vérifie bien $0\le2<5$, c'est donc le reste de la division euclidienne.

**Étape 3 — Éliminer les autres propositions.**
Les propositions $0$, $1$ et $3$ ne conviennent pas : $17-0=17$ et $17-1=16$ ne sont pas divisibles par $5$, tandis que $17-3=14$ non plus. Seul $2$ donne $17-2=15=5\times3$. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $2$ ».`,
    r`**Étape 1 — Tester les quatre restes modulo $4$.**
Les restes possibles sont $0$, $1$, $2$ et $3$. On calcule leurs carrés : $0^2=0\equiv0\pmod 4$, $1^2=1\equiv1\pmod 4$, $2^2=4\equiv0\pmod 4$ et $3^2=9\equiv1\pmod 4$.

**Étape 2 — Conclure par le test sur les restes.**
Comme $n^2$ ne dépend que du reste de $n$ modulo $4$, tout carré d'entier est congru à $0$ ou à $1$ modulo $4$. Les seuls restes atteints sont donc $0$ et $1$.

**Étape 3 — Éliminer les autres propositions.**
Le reste $2$ n'apparaît jamais, et $3$ non plus. Les propositions $0$, $1$ et $2$ ; $1$ et $2$ ; $0$, $1$ et $3$ sont donc fausses. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ et $1$ ».`,
    r`**Étape 1 — Utiliser la compatibilité avec le carré.**
Si $n\equiv3\pmod 4$, alors en élevant au carré, $n^2\equiv3^2=9\pmod 4$.

**Étape 2 — Réduire le résultat.**
Or $9=4\times2+1$, donc $9\equiv1\pmod 4$. Ainsi $n^2\equiv1\pmod 4$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=7$, on a $7\equiv3\pmod 4$ et $7^2=49=4\times12+1$, donc le reste est bien $1$. Le résultat est cohérent avec le fait que les carrés modulo $4$ sont $0$ et $1$.

> **Conclusion.** Le reste demandé est $\boxed{1}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Pour montrer que $n^2+n+1$ n'est pas toujours pair, il suffit de trouver un entier $n$ pour lequel ce nombre est impair. Testons $n=2$.

**Étape 2 — Calculer pour $n=2$.**
On obtient $2^2+2+1=4+2+1=7$, qui est impair. L'affirmation « pour tout entier $n$, $n^2+n+1$ est pair » est donc fausse.

**Étape 3 — Interpréter modulo $2$.**
Modulo $2$, on a $n^2\equiv n$, donc $n^2+n+1\equiv2n+1\equiv1\pmod 2$ : le nombre $n^2+n+1$ est en fait toujours impair. La réponse est donc non.

> **Conclusion.** La réponse est « non » : $n^2+n+1\equiv1\pmod 2$ pour tout $n$, ce nombre est toujours impair, comme le montre $n=2$ qui donne $7$.`,
    r`**Étape 1 — Vérifier A.**
Si $n$ est impair, on écrit $n=2k+1$. Alors $n^2=4k^2+4k+1=4k(k+1)+1$. Comme $k(k+1)$ est pair, $4k(k+1)$ est divisible par $8$, donc $n^2\equiv1\pmod 8$. A est vraie.

**Étape 2 — Vérifier B et D.**
Pour $n$ pair, $n=2k$ donne $n^2=4k^2\equiv0\pmod 8$ si $k$ est pair et $n^2\equiv4\pmod 8$ si $k$ est impair. En ajoutant le cas impair ($n^2\equiv1$), les carrés modulo $8$ sont $0$, $1$ et $4$ : B et D sont vraies.

**Étape 3 — Réfuter C.**
Pour $n=1$, on a $n^2=1$, qui n'est congru ni à $0$ ni à $4$ modulo $8$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n$ impair, $n^2\equiv1\pmod 8$. », la proposition B : « Les carrés modulo $8$ sont $0$, $1$ et $4$. » et la proposition D : « Si $n$ est pair, alors $n^2\equiv0$ ou $4\pmod 8$. ».`,
    r`**Étape 1 — Calculer $4^3$.**
On a $4^3=4\times4\times4=64$.

**Étape 2 — Diviser $64$ par $9$.**
On cherche le plus grand multiple de $9$ inférieur ou égal à $64$ : $9\times7=63\le64$ et $9\times8=72>64$. Le quotient est donc $7$.

**Étape 3 — Calculer le reste.**
Le reste vaut $64-9\times7=64-63=1$. On a bien $0\le1<9$, donc le reste est $1$. On peut aussi écrire $4\equiv4\pmod 9$ puis $4^3\equiv64\equiv1\pmod 9$.

> **Conclusion.** Le reste demandé est $\boxed{1}$.`,
    r`**Étape 1 — Dresser la table des cubes modulo $9$.**
On calcule les cubes des neuf restes : $0^3\equiv0$, $1^3\equiv1$, $2^3=8\equiv8$, $3^3=27\equiv0$, $4^3=64\equiv1$, $5^3=125\equiv8$, $6^3\equiv0$, $7^3\equiv1$, $8^3\equiv8\pmod 9$.

**Étape 2 — Relever les restes atteints.**
Les seuls restes obtenus sont $0$, $1$ et $8$. Tout cube d'entier est donc congru à $0$, $1$ ou $-1$ modulo $9$.

**Étape 3 — Éliminer les autres propositions.**
Les restes $0$, $1$ et $8$ sont atteints, par exemple par $0^3$, $1^3$ et $2^3$. Le reste $2$ n'apparaît jamais : l'équation $n^3\equiv2\pmod 9$ n'a pas de solution. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2$ ».`,
    r`**Étape 1 — Calculer $n^3-n$ pour $n=5$.**
On a $n^3-n=5^3-5=125-5=120$.

**Étape 2 — Diviser $120$ par $3$.**
Or $120=3\times40$, puisque $1+2+0=3$ est divisible par $3$. Le reste de la division euclidienne de $120$ par $3$ est donc $0$.

**Étape 3 — Interpréter le résultat.**
On a $n^3-n\equiv0\pmod 3$ pour $n=5$. Plus généralement, modulo $3$, les restes $0$, $1$ et $2$ donnent tous $n^3-n\equiv0$, ce qui est cohérent.

> **Conclusion.** Le reste demandé est $\boxed{0}$.`,
    r`**Étape 1 — Tester les restes modulo $5$.**
Calculons $n^2+n+1$ pour $n\equiv0,1,2,3,4\pmod 5$ : on obtient respectivement $1$, $3$, $4+2+1=7\equiv2$, $9+3+1=13\equiv3$ et $16+4+1=21\equiv1$.

**Étape 2 — Relever les valeurs obtenues.**
Les valeurs modulo $5$ sont $1$, $3$, $2$, $3$ et $1$. Aucune n'est nulle : le reste modulo $5$ n'est jamais $0$.

**Étape 3 — Conclure.**
Par le test sur les restes, tout entier $n$ est congru à l'un des cinq restes testés, donc $5$ ne divise $n^2+n+1$ pour aucun entier $n$. La réponse est non.

> **Conclusion.** La réponse est « non » : modulo $5$, $n^2+n+1$ prend les valeurs $1$, $3$, $2$, $3$, $1$, jamais $0$, donc $5$ ne divise jamais $n^2+n+1$.`,
    r`**Étape 1 — Lister les solutions modulo $7$.**
L'énoncé donne les solutions $n\equiv1$, $n\equiv2$ et $n\equiv4\pmod 7$. Tous les entiers solutions sont donc de la forme $1+7k$, $2+7k$ ou $4+7k$ avec $k\in\mathbb{Z}$.

**Étape 2 — Chercher le plus petit entier supérieur ou égal à $5$.**
Les nombres $1$, $2$ et $4$ sont trop petits. En ajoutant $7$, on obtient $8$, $9$ et $11$. Le plus petit d'entre eux est $8$, qui correspond à $1+7$.

**Étape 3 — Vérifier.**
On a $8^3=512$ et $512=7\times73+1$, donc $8^3\equiv1\pmod 7$. La solution $8$ convient bien, et aucun entier entre $5$ et $7$ n'est solution puisqu'ils sont congrus à $5$, $6$ et $0$ modulo $7$.

> **Conclusion.** La plus petite solution supérieure ou égale à $5$ est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A et B par le test sur les restes.**
Modulo $2$, les restes $0$ et $1$ donnent $0^3-0\equiv0$ et $1^3-1=0$, donc $n^3-n\equiv0\pmod 2$ pour tout $n$ : A est vraie. Modulo $3$, les restes $0$, $1$, $2$ donnent $0$, $0$ et $8-2=6\equiv0$, donc $n^3-n\equiv0\pmod 3$ : B est vraie.

**Étape 2 — Vérifier C.**
$2$ et $3$ sont premiers entre eux. Si $2\mid(n^3-n)$ et $3\mid(n^3-n)$, alors leur produit $6$ divise $n^3-n$ pour tout entier $n$ : C est vraie.

**Étape 3 — Réfuter D.**
On vient de conclure en testant seulement modulo $2$ et modulo $3$. Tester les six restes modulo $6$ fonctionnerait aussi, mais n'est pas nécessaire : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n$, $n^3-n\equiv0\pmod 2$. », la proposition B : « Pour tout entier $n$, $n^3-n\equiv0\pmod 3$. » et la proposition C : « Comme $2$ et $3$ sont premiers entre eux, $6\mid(n^3-n)$ pour tout entier $n$. ».`,
    r`**Étape 1 — Justifier l'exhaustivité des cas.**
Par la division euclidienne par $N$, tout entier $n$ s'écrit $n=Nq+r$ avec $r\in\{0,1,\dots,N-1\}$. Donc tout entier est congru à l'un des $N$ restes testés : les cas sont exhaustifs.

**Étape 2 — Transporter le résultat aux polynômes.**
Les congruences sont compatibles avec l'addition et la multiplication. Si $n\equiv r\pmod N$, alors $n^k\equiv r^k\pmod N$ pour tout $k$, puis $P(n)\equiv P(r)\pmod N$ pour tout polynôme $P$ à coefficients entiers.

**Étape 3 — Éliminer les autres propositions.**
$N$ n'est pas toujours premier (par exemple $N=4$), le degré de $P$ n'est pas borné par $N$, et les restes ne sont pas nécessairement premiers. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Tout entier est congru à l'un des $N$ restes et les congruences sont compatibles avec les polynômes. ».`,
    r`**Étape 1 — Compter les facteurs pairs.**
Parmi quatre entiers consécutifs, il y a deux nombres pairs : ce sont deux nombres pairs consécutifs, donc l'un est divisible par $4$ et l'autre est divisible par $2$. Leur produit est donc divisible par $8$.

**Étape 2 — Compter les facteurs multiples de $3$.**
Parmi quatre entiers consécutifs, l'un au moins est divisible par $3$, donc le produit est divisible par $3$.

**Étape 3 — Conclure.**
Le produit est divisible par $8$ et par $3$. Comme $\operatorname{PGCD}(8,3)=1$, il est divisible par $24$. On peut vérifier avec $n=1$ : $1\times2\times3\times4=24$.

> **Conclusion.** La réponse est « oui » : pour tout entier $n$, $n(n+1)(n+2)(n+3)$ est divisible par $24$.`,
    r`**Étape 1 — Vérifier A et D.**
Parmi trois entiers consécutifs, il y a exactement un multiple de $3$ : A est vraie. Parmi deux entiers consécutifs $n$ et $n+1$, l'un est pair, donc $n(n+1)$ est pair : D est vraie.

**Étape 2 — Réfuter B.**
Pour $n=1$, les trois entiers consécutifs sont $1$, $2$ et $3$ : un seul est pair. L'affirmation « deux au moins sont pairs » est donc fausse. B est fausse.

**Étape 3 — Vérifier C.**
Parmi trois entiers consécutifs, l'un est divisible par $3$ et l'un au moins est pair (celui des trois qui est pair, ou l'un des deux si deux sont pairs). Le produit est divisible par $2$ et par $3$, premiers entre eux, donc par $6$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Parmi trois entiers consécutifs, l'un au moins est divisible par $3$. », la proposition C : « Le produit $n(n+1)(n+2)$ est divisible par $6$ pour tout entier $n$. » et la proposition D : « Le produit $n(n+1)$ est pair pour tout entier $n$. ».`,
    r`**Étape 1 — Rappeler les restes des cubes modulo $9$.**
En calculant les cubes des neuf restes modulo $9$, on trouve seulement $0$, $1$ et $8$ : $0^3\equiv0$, $1^3\equiv1$, $2^3\equiv8$, puis le cycle se répète.

**Étape 2 — Comparer avec $2$.**
Le reste $2$ ne figure pas parmi les valeurs possibles d'un cube modulo $9$. L'équation $n^3\equiv2\pmod 9$ n'a donc aucune solution entière.

**Étape 3 — Conclure.**
Par le test sur les restes modulo $9$, tous les cas possibles ont été examinés et aucun ne donne le reste $2$. La réponse est non.

> **Conclusion.** La réponse est « non » : modulo $9$, tout cube est congru à $0$, $1$ ou $8$, jamais à $2$, donc l'équation $n^3\equiv2\pmod 9$ n'a pas de solution.`,
    r`**Étape 1 — Vérifier A et B.**
Modulo $4$, les carrés sont $0$ et $1$, donc $n^2+1\equiv1$ ou $2\pmod 4$ : le reste n'est jamais $0$, donc $4$ ne divise pas $n^2+1$ : A est vraie. Modulo $3$, les carrés sont $0$ et $1$, donc $n^2+1\equiv1$ ou $2\pmod 3$ : $3$ ne divise pas $n^2+1$ : B est vraie.

**Étape 2 — Vérifier C.**
Modulo $8$, si $n$ est pair alors $n^2\equiv0$ ou $4\pmod 8$ ; si $n$ est impair alors $n^2\equiv1\pmod 8$. Les carrés modulo $8$ sont donc $0$, $1$ et $4$ : C est vraie.

**Étape 3 — Réfuter D.**
Modulo $4$, les carrés sont $0$ et $1$, jamais $2$ : pour $n=2$, $n^2=4\equiv0\pmod 4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n$, $4$ ne divise pas $n^2+1$. », la proposition B : « Pour tout entier $n$, $3$ ne divise pas $n^2+1$. » et la proposition C : « Modulo $8$, les carrés des entiers sont $0$, $1$ et $4$. ».`,
  ],
  "exp-arithmetique-congruences-p9-s0": [
    r`**Étape 1 — Revenir à la définition.**
Dire que $a\equiv b\pmod n$ signifie que $n$ divise la différence $a-b$, autrement dit que $a$ et $b$ ont le même reste dans la division euclidienne par $n$.

**Étape 2 — Appliquer à $7$ et $1$ modulo $3$.**
On a $7-1=6=3\times2$, donc $3\mid(7-1)$. Les divisions donnent $7=3\times2+1$ et $1=3\times0+1$ : les deux nombres ont bien le même reste $1$ par $3$.

**Étape 3 — Éliminer les autres propositions.**
Une congruence n'est pas une égalité : $7\neq1$, donc B est fausse. La divisibilité de $7$ par $1$ n'a aucun rapport avec le module $3$ : C est fausse. Enfin $7-1=6$ n'est pas divisible par $7$ : D est fausse. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ et $1$ ont le même reste $1$ dans la division par $3$. ».`,
    r`**Étape 1 — Se méfier du signe du reste.**
Dans la division euclidienne de $-17$ par $5$, le reste doit être un entier de $\{0,1,2,3,4\}$. La valeur $-2$ est exclue, même si $-17=5\times(-3)+(-2)$ est une égalité vraie.

**Étape 2 — Trouver le bon quotient.**
On cherche $q$ tel que $0\le-17-5q<5$. Avec $q=-4$, on obtient $-17=5\times(-4)+3$, et le reste $3$ vérifie bien $0\le3<5$.

**Étape 3 — Vérifier.**
On a $5\times(-4)+3=-20+3=-17$. Le quotient est $-4$ et le reste est $3$. On retient donc $3$, et non $-2$.

> **Conclusion.** Le reste demandé est $\boxed{3}$.`,
    r`**Étape 1 — Rappeler la définition de la congruence.**
Écrire $a\equiv b\pmod n$ signifie que $n$ divise $a-b$. C'est une information sur le reste de la division par $n$, pas une égalité entre les nombres $a$ et $b$.

**Étape 2 — Appliquer à $7\equiv1\pmod 3$.**
On a $7-1=6$, divisible par $3$, donc la congruence est vraie. Mais $7$ et $1$ sont deux entiers différents : $7\neq1$.

**Étape 3 — Conclure.**
La congruence $7\equiv1\pmod 3$ ne permet jamais d'écrire $7=1$ : elle dit seulement que $7$ et $1$ ont le même reste modulo $3$.

> **Conclusion.** La réponse est « non » : $7\equiv1\pmod 3$ signifie que $3$ divise $7-1$, pas que $7=1$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, $a\equiv b\pmod n$ équivaut à $n\mid(a-b)$ : A est vraie. Une congruence ne donne une information que modulo $n$ ; en particulier elle ne permet pas de conclure $a=b$ dans $\mathbb{Z}$ : B est vraie.

**Étape 2 — Vérifier C.**
On a $7-1=6=3\times2$, donc $3$ divise $7-1$ et $7\equiv1\pmod 3$ est vraie : C est vraie.

**Étape 3 — Réfuter D.**
La congruence $7\equiv1\pmod 3$ est vraie, mais $7$ et $1$ sont distincts : $7\neq1$. D est fausse, c'est précisément la confusion entre congruence et égalité.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a\equiv b\pmod n$ signifie que $n$ divise $a-b$. », la proposition B : « Une congruence ne permet jamais de conclure une égalité dans $\mathbb{Z}$. » et la proposition C : « $7\equiv1\pmod 3$ est une congruence vraie. ».`,
    r`**Étape 1 — Utiliser le critère de la somme des chiffres.**
Un entier est congru modulo $9$ à la somme de ses chiffres. Pour $2026$, la somme vaut $2+0+2+6=10$.

**Étape 2 — Normaliser le reste.**
On a $10=9\times1+1$, donc $10\equiv1\pmod 9$. Ainsi $2026\equiv10\equiv1\pmod 9$.

**Étape 3 — Vérifier par la division.**
En divisant directement : $9\times225=2025$, donc $2026=9\times225+1$. Le reste est bien $1$. Les propositions $0$, $2$ et $7$ ne correspondent pas. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Rappeler la règle de simplification.**
Si $ac\equiv bc\pmod n$, on peut simplifier par $c$ uniquement lorsque $\operatorname{PGCD}(c,n)=1$. Sinon, on ne peut que diviser le module par $\operatorname{PGCD}(c,n)$.

**Étape 2 — Appliquer à l'exemple.**
Ici $c=2$ et $n=6$, donc $\operatorname{PGCD}(2,6)=2\neq1$. La simplification par $2$ n'est pas autorisée. En effet, $2\times3=6$ et $2\times0=0$ sont bien congrus modulo $6$, mais $3$ et $0$ ne sont pas congrus modulo $6$.

**Étape 3 — Éliminer les autres propositions.**
On ne peut pas toujours simplifier (A fausse). La congruence $6\equiv0\pmod 6$ porte sur $2\times3$ et ne justifie pas la simplification (C fausse). Le fait que $2$ soit premier ne permet pas de simplifier modulo $6$ (D fausse). La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Non, car $\operatorname{PGCD}(2,6)=2\neq1$. ».`,
    r`**Étape 1 — Normaliser le reste.**
La congruence $N\equiv10\pmod 9$ est vraie, mais $10$ n'est pas le reste de la division par $9$ : un reste doit appartenir à $\{0,1,\dots,8\}$.

**Étape 2 — Réduire $10$ modulo $9$.**
On a $10=9\times1+1$, donc $10\equiv1\pmod 9$. Par transitivité, $N\equiv1\pmod 9$.

**Étape 3 — Conclure.**
Comme $0\le1<9$, le reste normalisé est $1$ : c'est la réponse attendue. Écrire simplement $10$ sans conclure serait incomplet.

> **Conclusion.** Le reste normalisé demandé est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la première congruence.**
Modulo $8$, on a $3^2=9\equiv1\pmod 8$ et $1^2=1\equiv1\pmod 8$. Donc $3^2\equiv1^2\pmod 8$ est vrai.

**Étape 2 — Tester l'implication.**
On a $3-1=2$, qui n'est pas divisible par $8$, donc $3\not\equiv1\pmod 8$. L'égalité des carrés modulo $8$ n'entraîne pas l'égalité des nombres modulo $8$.

**Étape 3 — Expliquer l'erreur.**
La fonction $x\mapsto x^2$ n'est pas injective modulo $8$ : deux nombres distincts peuvent avoir le même carré. On ne peut donc pas « prendre la racine carrée » d'une congruence.

> **Conclusion.** La réponse est « non » : modulo $8$, $3^2\equiv1^2\pmod 8$, mais $3\not\equiv1\pmod 8$.`,
    r`**Étape 1 — Vérifier A et B.**
L'implication « $a^2\equiv b^2\pmod n$ donc $a\equiv b\pmod n$ » est fausse en général : A est vraie. Le contre-exemple modulo $8$ donne $3^2=9\equiv1$, $1^2=1$ et $3-1=2$ non divisible par $8$ : B est vraie.

**Étape 2 — Réfuter C.**
Pour simplifier $ac\equiv bc\pmod n$ par $c$, il faut $\operatorname{PGCD}(c,n)=1$, et non simplement $c\neq0$. Par exemple $2\times3\equiv2\times0\pmod 6$ mais $3\not\equiv0\pmod 6$. C est fausse.

**Étape 3 — Réfuter D.**
On a $-17=5\times(-4)+3$, donc le reste de $-17$ par $5$ est $3$, et non $-2$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a^2\equiv b^2\pmod n$, on ne peut pas toujours en déduire $a\equiv b\pmod n$. » et la proposition B : « Modulo $8$, on a $3^2\equiv1^2\pmod 8$ mais $3\not\equiv1\pmod 8$. ».`,
    r`**Étape 1 — Chercher le quotient par défaut.**
Pour la division euclidienne de $-23$ par $7$, on cherche le plus grand multiple de $7$ inférieur ou égal à $-23$. Or $7\times(-4)=-28\le-23$ et $7\times(-3)=-21>-23$. Le quotient est donc $-4$.

**Étape 2 — Calculer le reste.**
Le reste vaut $-23-7\times(-4)=-23+28=5$. Il vérifie bien $0\le5<7$, c'est donc le reste de la division euclidienne.

**Étape 3 — Vérifier.**
On a $7\times(-4)+5=-28+5=-23$. Le reste est bien $5$, et non $-2$ qui ne serait pas un reste valide.

> **Conclusion.** Le reste demandé est $\boxed{5}$.`,
    r`**Étape 1 — Calculer les premières puissances de $2$ modulo $9$.**
On a $2^1\equiv2$, $2^2\equiv4$, $2^3\equiv8$, $2^4\equiv16\equiv7$, $2^5\equiv14\equiv5$, $2^6\equiv10\equiv1\pmod 9$. La suite des restes se répète ensuite avec la période $6$.

**Étape 2 — Réduire l'exposant modulo la période.**
On divise $2026$ par $6$ : $2026=6\times337+4$. Donc $2^{2026}\equiv2^4\pmod 9$, et $2^4=16\equiv7\pmod 9$.

**Étape 3 — Éliminer les autres propositions.**
Réduire l'exposant modulo $9$ ou modulo $3$ donnerait $2$ ou $2^1$, ce qui est faux : l'exposant se réduit modulo la période $6$, et non modulo le module. Réduire modulo $8$ utilise la mauvaise période. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Réduire $2026$ modulo $6$, la période de $2$ modulo $9$, ce qui donne $2^{2026}\equiv2^4\equiv7\pmod 9$. ».`,
    r`**Étape 1 — Déterminer la période de $2$ modulo $9$.**
On calcule $2^1\equiv2$, $2^2\equiv4$, $2^3\equiv8$, $2^4\equiv7$, $2^5\equiv5$ et $2^6\equiv1\pmod 9$. La période est donc $6$.

**Étape 2 — Réduire l'exposant.**
On effectue la division euclidienne de $2026$ par $6$ : $2026=6\times337+4$. Donc $2^{2026}\equiv2^4\pmod 9$.

**Étape 3 — Calculer le reste.**
On a $2^4=16=9\times1+7$, donc $2^{2026}\equiv7\pmod 9$. Le reste normalisé est bien compris entre $0$ et $8$.

> **Conclusion.** Le reste demandé est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler les hypothèses du théorème.**
Le petit théorème de Fermat suppose que le module $p$ est un nombre premier et que $p$ ne divise pas la base $a$. Il affirme alors $a^{p-1}\equiv1\pmod p$.

**Étape 2 — Appliquer à $2^8$ modulo $9$.**
Ici le module est $9$, qui n'est pas premier ($9=3\times3$). L'hypothèse n'est donc pas satisfaite. D'ailleurs $2^8=256=9\times28+4$, donc $2^8\equiv4\not\equiv1\pmod 9$.

**Étape 3 — Conclure.**
L'affirmation $2^8\equiv1\pmod 9$ est fausse : le théorème ne s'applique pas et le calcul direct le confirme.

> **Conclusion.** La réponse est « non » : $9$ n'est pas premier et $2^8=256\equiv4\pmod 9$, donc $2^8\not\equiv1\pmod 9$.`,
    r`**Étape 1 — Calculer $2^8$ ou utiliser la période.**
On a $2^8=256$. En divisant par $9$ : $9\times28=252$, donc $256=9\times28+4$.

**Étape 2 — Contrôler avec la période.**
La période de $2$ modulo $9$ est $6$. Or $8=6\times1+2$, donc $2^8\equiv2^2=4\pmod 9$, ce qui confirme le résultat.

**Étape 3 — Conclure.**
Le reste est $4$. On remarque que $2^8\not\equiv1\pmod 9$ : c'est le contre-exemple classique montrant que le petit théorème de Fermat échoue modulo $9$, qui n'est pas premier.

> **Conclusion.** Le reste demandé est $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et B.**
Modulo $9$, on a $2^8=256\equiv4\not\equiv1$ : le module $9$ n'est pas premier, donc A est vraie. Modulo $7$, $7^{2026}$ est divisible par $7$, puisque $7$ divise la base, donc $7^{2026}\equiv0\pmod 7$ : B est vraie.

**Étape 2 — Réfuter C.**
Si $p$ divise $a$, alors $a\equiv0\pmod p$ et $a^{p-1}\equiv0\pmod p$, et non $1$. L'hypothèse $p\nmid a$ est indispensable : C est fausse.

**Étape 3 — Vérifier D.**
C'est l'énoncé exact du petit théorème de Fermat : si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Modulo $9$, on a $2^8\equiv4\not\equiv1$, car $9$ n'est pas premier. », la proposition B : « Modulo $7$, on a $7^{2026}\equiv0\pmod 7$, car $7$ divise la base. » et la proposition D : « Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$. ».`,
    r`**Étape 1 — Rappeler la règle.**
Si $ac\equiv bc\pmod n$, alors $n\mid c(a-b)$. Pour simplifier par $c$, il faut pouvoir conclure $n\mid(a-b)$. Le théorème de Gauss permet de le faire lorsque $\operatorname{PGCD}(c,n)=1$.

**Étape 2 — Vérifier que la condition suffit.**
Si $\operatorname{PGCD}(c,n)=1$ et $n\mid c(a-b)$, alors $n\mid(a-b)$, donc $a\equiv b\pmod n$. La réciproque est fausse : $c$ peut être non nul sans être premier avec $n$.

**Étape 3 — Éliminer les autres propositions.**
$c\neq0$ ne suffit pas (exemple $2\times3\equiv2\times0\pmod 6$). Le fait que $c$ soit pair ou divise $n$ ne donne pas la coprimalité avec $n$. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $\operatorname{PGCD}(c,n)=1$. ».`,
    r`**Étape 1 — Se souvenir du théorème de Gauss.**
Le théorème de Gauss affirme que si $a\mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a\mid c$. L'hypothèse de coprimalité est essentielle.

**Étape 2 — Construire un contre-exemple.**
Prenons $a=6$, $b=4$ et $c=9$. Alors $bc=36$ et $6\mid36$, pourtant $6$ ne divise ni $4$ ni $9$.

**Étape 3 — Conclure.**
Sans hypothèse de coprimalité, l'affirmation « $a\mid bc$ donc $a\mid b$ ou $a\mid c$ » est donc fausse. Le lemme d'Euclide ne s'applique sûrement que lorsque $a$ est premier.

> **Conclusion.** La réponse est « non » : $6\mid(4\times9)$ alors que $6\nmid4$ et $6\nmid9$, ce contre-exemple invalide l'affirmation générale.`,
    r`**Étape 1 — Vérifier A.**
C'est le théorème de Gauss : si $a\mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a\mid c$. A est vraie.

**Étape 2 — Vérifier B.**
On a $4\times9=36=6\times6$, donc $6\mid(4\times9)$. Mais $4=6\times0+4$ et $9=6\times1+3$, donc $6\nmid4$ et $6\nmid9$. B est vraie.

**Étape 3 — Réfuter C et vérifier D.**
Le contre-exemple précédent réfute C : sans hypothèse, $a\mid bc$ n'entraîne pas $a\mid b$ ou $a\mid c$. Si $a$ est premier et $a\mid bc$, le lemme d'Euclide donne $a\mid b$ ou $a\mid c$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a\mid bc$ et $\operatorname{PGCD}(a,b)=1$, alors $a\mid c$. », la proposition B : « On a $6\mid(4\times9)$, mais $6\nmid4$ et $6\nmid9$. » et la proposition D : « Si $a$ est premier et $a\mid bc$, alors $a\mid b$ ou $a\mid c$. ».`,
    r`**Étape 1 — Chercher un contre-exemple simple.**
Prenez $n=4$ : $4$ est divisible par $2$ et par $4$, mais $4$ n'est pas divisible par $8$.

**Étape 2 — Comprendre l'erreur.**
« Divisible par $2$ et par $4$ » signifie seulement que $4$ divise l'entier, car $4$ est déjà un multiple de $2$. On ne peut conclure à la divisibilité par $2\times4=8$ que si $2$ et $4$ sont premiers entre eux, ce qui n'est pas le cas ici ($\operatorname{PGCD}(2,4)=2$).

**Étape 3 — Conclure.**
L'affirmation générale est donc fausse, comme le montre $n=4$.

> **Conclusion.** La réponse est « non » : $4$ est divisible par $2$ et par $4$ sans être divisible par $8$, car $2$ et $4$ ne sont pas premiers entre eux.`,
    r`**Étape 1 — Réfuter A.**
$6$ est divisible par $3$ et par $6$, mais $6$ n'est pas divisible par $18$. Comme $3$ et $6$ ne sont pas premiers entre eux, on ne peut pas multiplier $3\times6$ pour conclure. A est fausse.

**Étape 2 — Vérifier B et C.**
$4$ est divisible par $2$ et par $4$ mais pas par $8$ : B est vraie. Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres l'est : C est vraie.

**Étape 3 — Vérifier D.**
Pour le critère de $11$, on calcule la somme alternée des chiffres en partant des unités avec le signe $+$ : par exemple $264$ donne $4-6+2=0$, donc $264$ est divisible par $11$ ($264=11\times24$). D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Un entier divisible par $2$ et par $4$ n'est pas nécessairement divisible par $8$. », la proposition C : « Pour tester la divisibilité par $4$, on regarde les deux derniers chiffres. » et la proposition D : « Pour le critère de divisibilité par $11$, la somme alternée part du chiffre des unités avec le signe $+$. ».`,
  ],
  "exp-arithmetique-congruences-methodes-s0": [
    r`**Étape 1 — Chercher une période des puissances de $3$ modulo $10$.**
On calcule les restes successifs sans jamais calculer $3^{121}$ :
$$3^1\equiv 3,\quad 3^2\equiv 9,\quad 3^3\equiv 27\equiv 7,\quad 3^4\equiv 81\equiv 1\pmod{10}.$$
La période est donc $T=4$.

**Étape 2 — Réduire l'exposant $121$ modulo $4$.**
On écrit la division euclidienne $121=4\times 30+1$. Ainsi
$$3^{121}=(3^4)^{30}\times 3^1\equiv 1^{30}\times 3\equiv 3\pmod{10}.$$
Le chiffre des unités est donc $3$, proposition C.

**Étape 3 — Écarter les distracteurs.**
A correspond à $3^2\equiv 9$ (mauvais reste), B à $3^3\equiv 7$ (exposant réduit à $3$ par erreur) et D à une réduction erronée de $121$ à $0$ modulo $4$.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Calculer les restes successifs de $5^m$ modulo $7$.**
On réduit à chaque étape :
$$5^1\equiv 5,\quad 5^2\equiv 25\equiv 4,\quad 5^3\equiv 4\times 5=20\equiv 6,\quad 5^4\equiv 6\times 5=30\equiv 2\pmod 7,$$
puis $5^5\equiv 2\times 5\equiv 3$ et $5^6\equiv 3\times 5=15\equiv 1\pmod 7$. La période est $T=6$.

**Étape 2 — Réduire l'exposant $40$.**
On écrit $40=6\times 6+4$. Par compatibilité avec les puissances,
$$5^{40}=(5^6)^6\times 5^4\equiv 1^6\times 2=2\pmod 7.$$

**Étape 3 — Vérifier.**
Le reste $2$ est bien compris entre $0$ et $6$, et $5^4=625=7\times 89+2$ redonne $2$ modulo $7$.

> **Conclusion.** Le reste de la division euclidienne de $5^{40}$ par $7$ est $\boxed{2}$.`,
    r`**Étape 1 — Observer les premières puissances de $2$ modulo $10$.**
On a $2^1\equiv 2$, $2^2\equiv 4$, $2^3\equiv 8$, $2^4\equiv 16\equiv 6$ et $2^5\equiv 12\equiv 2\pmod{10}$. La suite des restes est donc $2,4,8,6,2,\ldots$ : elle est périodique de période $4$, sans jamais valoir $1$.

**Étape 2 — Réduire l'exposant $2025$ modulo $4$.**
La division euclidienne donne $2025=4\times 506+1$. Comme $2^{4}\equiv 6\pmod{10}$ et $6^2\equiv 6\pmod{10}$, on a $6^{506}\equiv 6$, donc
$$2^{2025}=(2^4)^{506}\times 2^1\equiv 6\times 2=12\equiv 2\pmod{10}.$$
On pouvait aussi appliquer directement la règle $2^m\equiv 2^r$ avec $r=1$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $2^{2025}$ par $10$ est donc $2$.

> **Conclusion.** La réponse est « 2 ».`,
    r`**Étape 1 — Vérifier les propositions A et B par le calcul.**
A : $3^4=81=8\times 10+1$, donc $3^4\equiv 1\pmod{10}$ : A est vraie. B : $2^3=8=7+1$, donc $2^3\equiv 1\pmod 7$ : B est vraie.

**Étape 2 — Vérifier les propositions C et D.**
C : $7^2=49=4\times 10+9$, donc $7^2\equiv 9\pmod{10}$ et non $1$ : C est fausse. D : $5^3=125\equiv 6\pmod 7$, donc $5^6=(5^3)^2\equiv 6^2=36\equiv 1\pmod 7$ : D est vraie.

**Étape 3 — Conclure.**
Les congruences vraies sont donc A, B et D.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat.**
Le nombre $13$ est premier et $13$ ne divise pas $5$. Donc $5^{12}\equiv 1\pmod{13}$ : une période est $T=12$.

**Étape 2 — Réduire l'exposant $2026$.**
On effectue la division euclidienne : $2026=12\times 168+10$. Ainsi
$$5^{2026}=(5^{12})^{168}\times 5^{10}\equiv 5^{10}\pmod{13}.$$
Comme $5^2=25\equiv -1\pmod{13}$, on obtient $5^{10}=(5^2)^5\equiv (-1)^5=-1\equiv 12\pmod{13}$.

**Étape 3 — Vérifier.**
On pouvait aussi remarquer que $5^4\equiv 1\pmod{13}$ et $2026=4\times 506+2$, d'où $5^{2026}\equiv 5^2\equiv 12\pmod{13}$. Le reste $12$ est bien compris entre $0$ et $12$.

> **Conclusion.** Le reste de la division euclidienne de $5^{2026}$ par $13$ est $\boxed{12}$.`,
    r`**Étape 1 — Utiliser la période $10$ donnée.**
On sait que $3^{10}\equiv 1\pmod{11}$. Par compatibilité avec les puissances, pour tout entier $q$, $(3^{10})^q\equiv 1\pmod{11}$.

**Étape 2 — Écrire la division euclidienne de l'exposant par $10$.**
On a $113=10\times 11+3$, donc $113+x=10\times 11+(x+3)$. Pour $0\le x\le 6$, on a $0\le x+3\le 9<10$ : le reste de la division euclidienne de $113+x$ par $10$ est donc exactement $r=x+3$.

**Étape 3 — Conclure.**
Ainsi $3^{113+x}=(3^{10})^{11}\times 3^{x+3}\equiv 3^{x+3}\pmod{11}$, ce qui est bien de la forme $3^r$ avec $r=x+3$ compris entre $0$ et $9$.

> **Conclusion.** On obtient $r=\boxed{x+3}$, soit [code]x+3[/code].`,
    r`**Étape 1 — Calculer les restes successifs de $2^m$ modulo $10$.**
On a $2^1\equiv 2$, $2^2\equiv 4$, $2^3\equiv 8$, $2^4\equiv 16\equiv 6$, puis $2^5\equiv 6\times 2\equiv 2\pmod{10}$. La suite des restes est donc $2,4,8,6,2,4,\ldots$ : elle se répète tous les $4$ termes (proposition B).

**Étape 2 — Écarter les autres propositions.**
A est fausse : pour $m=4$, on a $2^4\equiv 6\pmod{10}$ et non $1$ ; la valeur $1$ n'apparaît jamais. C est fausse : $2^3\equiv 8$ mais $2^4\equiv 6$, donc la période n'est pas $3$. D est fausse : la suite est au contraire périodique, de période $4$.

**Étape 3 — Justifier la périodicité.**
Si $m=4q+r$ avec $1\le r\le 4$, alors $2^m\equiv 2^r\pmod{10}$ : la période $4$ permet de réduire tout exposant.

> **Conclusion.** La bonne réponse est la proposition B : « Les restes forment le cycle $2,4,8,6$ et la suite est périodique de période $4$. ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Si $a^T\equiv 1\pmod n$ et $m=qT+r$, alors $a^m=(a^T)^q\times a^r\equiv 1^q\times a^r=a^r\pmod n$ : A est vraie, c'est la règle de réduction d'un exposant par périodicité.

**Étape 2 — Vérifier la proposition B.**
Modulo $10$, $2^1\equiv 2$, $2^2\equiv 4$, $2^3\equiv 8$ et $2^4\equiv 6$ : à partir de $m=4$ la valeur obtenue est $6$ et non $1$. La suite $2,4,8,6,2,\ldots$ n'atteint jamais $1$ : B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
C est le petit théorème de Fermat : si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv 1\pmod p$. D est le théorème d'Euler : si $\operatorname{PGCD}(a,n)=1$, alors $a^{\varphi(n)}\equiv 1\pmod n$. C et D sont vraies.

> **Conclusion.** La proposition A est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition B est fausse.`,
    r`**Étape 1 — Dresser le cycle des restes de $3^m$ modulo $10$.**
On a $3^1\equiv 3$, $3^2\equiv 9$, $3^3\equiv 7$ et $3^4\equiv 1\pmod{10}$. La période est $4$, et le reste $7$ apparaît exactement lorsque $m\equiv 3\pmod 4$.

**Étape 2 — Traduire avec la division euclidienne.**
Soit $m=4k+r$ avec $0\le r<4$. Alors $3^m=(3^4)^k\times 3^r\equiv 3^r\pmod{10}$. Pour obtenir le reste $7$, il faut donc $3^r\equiv 7\pmod{10}$, ce qui impose $r=3$ d'après le cycle ci-dessus. Ainsi $m=4k+3$.

**Étape 3 — Vérifier.**
Pour $k=0$, $m=3$ donne $3^3=27\equiv 7\pmod{10}$ ; pour $k=1$, $m=7$ donne $3^7\equiv 3^3\equiv 7\pmod{10}$ par réduction modulo $4$.

> **Conclusion.** On obtient $m=\boxed{4k+3}$, soit [code]4*k+3[/code].`,
    r`**Étape 1 — Réduire la base modulo $7$.**
On a $2026=7\times 289+3$, donc $2026\equiv 3\pmod 7$. Par compatibilité avec les puissances, $2026^{2026}\equiv 3^{2026}\pmod 7$.

**Étape 2 — Trouver une période des puissances de $3$ modulo $7$.**
On calcule $3^1\equiv 3$, $3^2\equiv 2$, $3^3\equiv 6\equiv -1$, donc $3^6=(3^3)^2\equiv (-1)^2=1\pmod 7$. La période $T=6$ convient.

**Étape 3 — Réduire l'exposant $2026$.**
On écrit $2026=6\times 337+4$. Ainsi
$$3^{2026}=(3^6)^{337}\times 3^4\equiv 1\times 81\equiv 4\pmod 7.$$
Le reste est bien compris entre $0$ et $6$.

> **Conclusion.** Le reste de la division euclidienne de $2026^{2026}$ par $7$ est $\boxed{4}$.`,
    r`**Étape 1 — Étudier les puissances de $7$ modulo $5$.**
Modulo $5$, $7\equiv 2$, donc $7^{2024}\equiv 2^{2024}\pmod 5$. Or $2^1\equiv 2$, $2^2\equiv 4\equiv -1$, donc $2^4\equiv 1\pmod 5$ : la période est $4$.

**Étape 2 — Réduire l'exposant $2024$.**
On a $2024=4\times 506+0$ : l'exposant est un multiple de $4$. Donc
$$7^{2024}\equiv 2^{2024}=(2^4)^{506}\equiv 1^{506}=1\pmod 5.$$

**Étape 3 — Conclure sur la divisibilité.**
On en déduit $7^{2024}+1\equiv 1+1=2\pmod 5$. Le nombre $7^{2024}+1$ n'est donc pas divisible par $5$.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Reconnaître la périodicité modulo $10$.**
On a $2^1\equiv 2$, $2^2\equiv 4$, $2^3\equiv 8$, $2^4\equiv 6$ et $2^5\equiv 2\pmod{10}$. Les restes de $2^m$ modulo $10$ se répètent donc avec la période $4$.

**Étape 2 — Réduire l'exposant $4q+2$.**
Pour tout entier naturel $q$, la division euclidienne de $4q+2$ par $4$ donne le quotient $q$ et le reste $2$. Par compatibilité avec les puissances,
$$2^{4q+2}=(2^4)^q\times 2^2\equiv 6^q\times 4\pmod{10}.$$
Or $6^q\equiv 6\pmod{10}$ pour $q\ge 1$, donc $6^q\times 4\equiv 24\equiv 4\pmod{10}$ ; pour $q=0$, $2^2=4$. Dans tous les cas, le reste est $4$, proposition A.

**Étape 3 — Écarter les distracteurs.**
B confond l'exposant réduit $2$ avec la valeur de la puissance ; C est le reste de $2^4$ et D celui de $2^3$, associés à d'autres restes de l'exposant modulo $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $4$ ».`,
    r`**Étape 1 — Reconnaître une somme de termes d'une suite géométrique.**
La somme $S_x = 1 + 3 + 3^2 + \dots + 3^{x-1}$ comporte $x$ termes, le premier vaut $1$ et la raison vaut $3$. Pour $x\ge 1$,
$$S_x = 1\times\frac{1-3^x}{1-3} = \frac{3^x-1}{2}.$$

**Étape 2 — Retrouver la formule par soustraction.**
En multipliant par $3$ : $3S_x = 3 + 3^2 + \dots + 3^x$. En soustrayant, les termes intermédiaires s'annulent :
$$3S_x - S_x = 3^x - 1, \qquad\text{donc}\qquad 2S_x = 3^x - 1.$$
On obtient bien $S_x = \frac{3^x-1}{2}$.

**Étape 3 — Vérifier et relier à la périodicité.**
Pour $x=1$, $S_1 = 1$ et $\frac{3-1}{2}=1$ ; pour $x=4$, $S_4 = 1+3+9+27 = 40$ et $\frac{81-1}{2}=40$. Comme $3^4\equiv 1\pmod{10}$, chaque bloc de $4$ termes est congru à $40\equiv 0\pmod{10}$.

> **Conclusion.** On obtient $S_x=\boxed{(3^x-1)/2}$, soit [code](3^x-1)/2[/code].`,
    r`**Étape 1 — Réduire $2^{2026}$ modulo $5$.**
On a $2^4=16\equiv 1\pmod 5$, donc la période $4$ convient. Or $2026=4\times 506+2$, donc
$$2^{2026}=(2^4)^{506}\times 2^2\equiv 1\times 4=4\pmod 5.$$

**Étape 2 — Réduire $3^{2026}$ modulo $5$.**
De même $3^4=81\equiv 1\pmod 5$ et $2026=4\times 506+2$, donc
$$3^{2026}\equiv 3^2=9\equiv 4\pmod 5.$$

**Étape 3 — Additionner et conclure.**
Par compatibilité avec l'addition, $2^{2026}+3^{2026}\equiv 4+4=8\equiv 3\pmod 5$. Le reste $3$ est bien compris entre $0$ et $4$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2026}+3^{2026}$ par $5$ est $\boxed{3}$.`,
    r`**Étape 1 — Analyser les propositions A et B.**
A est fausse : pour $a=11$, $11^{10}\equiv 0\pmod{11}$ et non $1$. B est vraie : c'est exactement le petit théorème de Fermat, valable lorsque le nombre premier $11$ ne divise pas $a$.

**Étape 2 — Vérifier la proposition C.**
Les entiers de $\{1\,;\,2\,;\,\dots\,;\,10\}$ premiers avec $10$ sont $1$, $3$, $7$ et $9$ : ils sont au nombre de $4$, donc $\varphi(10)=4$. C est vraie.

**Étape 3 — Chercher un contre-exemple pour D.**
Prenons $a=2$ : $2^6=64=7\times 9+1$, donc $2^6\equiv 1\pmod 7$, pourtant $2\not\equiv 1\pmod 7$. L'implication D est donc fausse.

> **Conclusion.** La proposition B est vraie et la proposition C est vraie ; la proposition A et la proposition D sont fausses.`,
    r`**Étape 1 — Réduire l'exposant $2026$ modulo $12$.**
Le nombre $12$ est une période car $2^{12}\equiv 1\pmod{13}$. On effectue la division euclidienne : $2026=12\times 168+10$. Donc
$$2^{2026}=(2^{12})^{168}\times 2^{10}\equiv 2^{10}\pmod{13}.$$

**Étape 2 — Calculer $2^{10}$ modulo $13$.**
$2^{10}=1024=13\times 78+10$, donc $2^{10}\equiv 10\pmod{13}$. Le reste est $10$, proposition B.

**Étape 3 — Écarter les distracteurs.**
A est le reste de $2^5$ et C celui de $2^2$, qui ne correspondent pas au bon exposant réduit. D est le piège classique : en réduisant $2026$ modulo $10$ au lieu de $12$, on trouve $2026\equiv 6\pmod{10}$ puis $2^6=64\equiv 12\pmod{13}$, ce qui utilise une fausse période.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Identifier la période utile pour l'exposant.**
Modulo $7$, on a $3^1\equiv 3$, $3^2\equiv 2$, $3^3\equiv 6$, $3^4\equiv 4$, $3^5\equiv 5$ et $3^6\equiv 1\pmod 7$. Les puissances de $3$ modulo $7$ dépendent donc de l'exposant modulo $6$.

**Étape 2 — Réduire l'exposant $3^{100}$ modulo $6$.**
On a $3^1\equiv 3\pmod 6$ et $3^{k+1}=3\times 3^k\equiv 3\times 3=9\equiv 3\pmod 6$ pour $k\ge 1$ : par récurrence, $3^{100}\equiv 3\pmod 6$.

**Étape 3 — Calculer le reste et écarter les distracteurs.**
Ainsi $3^{3^{100}}\equiv 3^3=27\equiv 6\pmod 7$, proposition C. A est impossible car $3^6$ est le premier retour à $1$. B oublie que $3^3\equiv 6$ ; D provient d'une réduction de $3^{100}$ modulo $7$ (on trouve $3^{100}\equiv 4$ puis $3^4\equiv 4$), ce qui est une erreur de module.

> **Conclusion.** La bonne réponse est la proposition C : « $6$ ».`,
    r`**Étape 1 — Calculer les puissances de $3$ modulo $17$.**
On a $3^2=9$, $3^4=81\equiv 13\pmod{17}$ et $3^7=3^4\times 3^2\times 3\equiv 13\times 9\times 3=351\equiv 11\pmod{17}$, car $17\times 20=340$. Donc $r=7$ convient.

**Étape 2 — Vérifier que $16$ est la plus petite période.**
On a $3^8=3^7\times 3\equiv 11\times 3=33\equiv 16\equiv -1\pmod{17}$, donc $3^{16}=(3^8)^2\equiv 1\pmod{17}$. De plus $3^1$, $3^2$, $3^4$ et $3^8$ sont différents de $1$ modulo $17$ ; comme les seuls diviseurs de $16$ sont $1,2,4,8,16$, la plus petite période est bien $16$.

**Étape 3 — Conclure sur les exposants.**
Si $3^m\equiv 11\equiv 3^7\pmod{17}$, alors $3^{m-7}\equiv 1\pmod{17}$ (car $3$ est inversible modulo $17$), donc $16$ divise $m-7$ et $m=16k+7$ avec $k$ entier naturel.

> **Conclusion.** On obtient $m=\boxed{16k+7}$, soit [code]16*k+7[/code].`,
    r`**Étape 1 — Grouper les termes par blocs de $4$.**
Modulo $10$, $3^0\equiv 1$, $3^1\equiv 3$, $3^2\equiv 9$ et $3^3\equiv 7$, puis $3^4\equiv 1\pmod{10}$ : les restes sont périodiques de période $4$. La somme d'un bloc de $4$ termes consécutifs est donc
$$1+3+9+7=20\equiv 0\pmod{10}.$$

**Étape 2 — Décomposer $2026$ termes.**
La somme $S=1+3+\dots+3^{2025}$ contient $2025-0+1=2026$ termes. Or $2026=4\times 506+2$ : il y a $506$ blocs complets, chacun de somme nulle modulo $10$, puis $2$ termes restants.

**Étape 3 — Calculer le reste.**
Les deux termes restants sont les deux premiers du cycle : $3^0\equiv 1$ et $3^1\equiv 3$. Ainsi
$$S\equiv 506\times 0+1+3=4\pmod{10}.$$
Le chiffre des unités de $S$ est donc $4$.

> **Conclusion.** Le chiffre des unités de $S$ est $\boxed{4}$.`,
    r`**Étape 1 — Exprimer chaque terme modulo $5$.**
On a $2^{2n+1}=2\times(2^2)^n=2\times 4^n$ et $3^{2n+1}=3\times(3^2)^n=3\times 9^n$. Modulo $5$, $4\equiv -1$ et $9\equiv 4\equiv -1$, donc $4^n\equiv (-1)^n$ et $9^n\equiv (-1)^n\pmod 5$.

**Étape 2 — Additionner modulo $5$.**
Par compatibilité avec l'addition et la multiplication,
$$A_n\equiv 2\times(-1)^n+3\times(-1)^n=5\times(-1)^n\equiv 0\pmod 5.$$
Le reste est donc $0$ pour tout entier naturel $n$, proposition D.

**Étape 3 — Vérifier et écarter les distracteurs.**
Pour $n=0$, $A_0=2+3=5\equiv 0$ ; pour $n=1$, $A_1=8+27=35\equiv 0$ ; pour $n=2$, $A_2=32+243=275\equiv 0$ : aucun des restes $1$, $2$ ou $4$ proposés n'apparaît. Les propositions A, B et C sont donc fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
  ],
  "exp-arithmetique-congruences-methodes-s1": [
    r`**Étape 1 — Traduire la définition de l'inverse.**
Un entier $u$ est inverse de $7$ modulo $11$ si $7u\equiv 1\pmod{11}$. On calcule $7\times8=56=5\times11+1$, donc $7\times8\equiv 1\pmod{11}$ : $8$ est bien l'inverse de $7$ modulo $11$.

**Étape 2 — Écarter les autres propositions.**
Pour $u=2$ : $7\times2=14\equiv 3\pmod{11}$. Pour $u=3$ : $7\times3=21\equiv 10\equiv -1\pmod{11}$. Pour $u=4$ : $7\times4=28\equiv 6\pmod{11}$. Aucune de ces valeurs ne donne $1$ modulo $11$.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Trouver l'inverse de $5$ modulo $7$.**
On cherche $u$ tel que $5u\equiv 1\pmod 7$. Or $5\times3=15=2\times7+1$, donc $5\times3\equiv 1\pmod 7$ : l'inverse de $5$ modulo $7$ est $3$.

**Étape 2 — Multiplier la congruence par l'inverse.**
En multipliant $5x\equiv 3\pmod 7$ par $3$, on obtient $15x\equiv 9\pmod 7$, soit $x\equiv 9\equiv 2\pmod 7$. Les solutions sont donc les entiers $x=2+7k$, où $k\in\mathbb{Z}$.

**Étape 3 — Vérifier et choisir la plus petite solution.**
La plus petite solution strictement positive est $2$ (pour $k=0$). Vérification : $5\times2=10=7+3\equiv 3\pmod 7$.

> **Conclusion.** La plus petite solution strictement positive est $\boxed{2}$.`,
    r`**Étape 1 — Chercher l'inverse de $3$ modulo $10$.**
On cherche $u$ tel que $3u\equiv 1\pmod{10}$. Or $3\times7=21=2\times10+1$, donc $3\times7\equiv 1\pmod{10}$ : l'inverse de $3$ modulo $10$ est $7$.

**Étape 2 — Résoudre la congruence.**
En multipliant $3x\equiv 1\pmod{10}$ par $7$, on obtient $21x\equiv 7\pmod{10}$. Comme $21\equiv 1\pmod{10}$, il vient $x\equiv 7\pmod{10}$. La solution comprise entre $0$ et $9$ est donc $7$.

**Étape 3 — Vérifier.**
$3\times7=21=2\times10+1\equiv 1\pmod{10}$ : la solution convient.

> **Conclusion.** La solution comprise entre $0$ et $9$ est $7$, donc la réponse est « 7 ».`,
    r`**Étape 1 — Inverser $4$ modulo $9$.**
On cherche $u$ tel que $4u\equiv 1\pmod 9$. Or $4\times7=28=3\times9+1$, donc $4\times7\equiv 1\pmod 9$ : l'inverse de $4$ modulo $9$ est $7$.

**Étape 2 — Multiplier par l'inverse.**
En multipliant les deux membres de $4x\equiv b\pmod 9$ par $7$, on obtient $28x\equiv 7b\pmod 9$. Comme $28=3\times9+1$, on a $28\equiv 1\pmod 9$, d'où $x\equiv 7b\pmod 9$.

**Étape 3 — Vérifier.**
En reportant $x=7b$ : $4\times7b=28b\equiv b\pmod 9$, ce qui confirme que $x\equiv 7b\pmod 9$ est la solution unique modulo $9$.

> **Conclusion.** La solution est $x\equiv 7b\pmod 9$, soit $\boxed{7b}$, c'est-à-dire [code]7*b[/code].`,
    r`**Étape 1 — Trouver l'inverse de $9$ modulo $13$.**
On cherche $u$ tel que $9u\equiv 1\pmod{13}$. Or $9\times3=27=2\times13+1$, donc $9\times3\equiv 1\pmod{13}$ : l'inverse de $9$ modulo $13$ est $3$.

**Étape 2 — Multiplier par l'inverse.**
En multipliant $9x\equiv 4\pmod{13}$ par $3$, on obtient $27x\equiv 12\pmod{13}$, soit $x\equiv 12\pmod{13}$ puisque $27\equiv 1\pmod{13}$. La solution comprise entre $0$ et $12$ est donc $12$.

**Étape 3 — Vérifier.**
$9\times12=108=8\times13+4\equiv 4\pmod{13}$ : la solution convient.

> **Conclusion.** La solution comprise entre $0$ et $12$ est $\boxed{12}$.`,
    r`**Étape 1 — Trouver l'inverse de $12$ modulo $17$.**
On cherche $u$ tel que $12u\equiv 1\pmod{17}$. Or $12\times10=120=7\times17+1$, donc $10$ est l'inverse de $12$ modulo $17$.

**Étape 2 — Résoudre la congruence.**
En multipliant $12x\equiv 5\pmod{17}$ par $10$, on obtient $120x\equiv 50\pmod{17}$, soit $x\equiv 50\equiv 16\pmod{17}$ car $50=2\times17+16$. C'est la proposition A.

**Étape 3 — Écarter les distracteurs.**
B propose $x\equiv 5$, qui recopie $b$ sans multiplier par l'inverse. C propose $10$, qui est seulement l'inverse de $12$. D propose $x\equiv 7$ : or $12\times7=84=5\times17-1\equiv -1\pmod{17}$, c'est le signe opposé. Vérification de A : $12\times16=192=11\times17+5$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\equiv 16\pmod{17}$ ».`,
    r`**Étape 1 — Appliquer le théorème de Bézout.**
Comme $\operatorname{PGCD}(a,n)=1$, Bézout donne des entiers $u$ et $v$ tels que $au+nv=1$ : A est vraie. En réduisant modulo $n$, $au\equiv 1\pmod n$ : $u$ est un inverse de $a$ modulo $n$.

**Étape 2 — Résoudre et conclure sur B et C.**
En multipliant $ax\equiv b\pmod n$ par $u$, il vient $x\equiv ub\pmod n$ : C est vraie. Réciproquement, $aub\equiv b\pmod n$. L'unicité modulo $n$ donne B.

**Étape 3 — Écarter D.**
Avec $x\equiv u+b$, on obtient $a(u+b)\equiv 1+ab\not\equiv b\pmod n$ en général : D est fausse.

> **Conclusion.** Sont vraies la proposition A : « Il existe des entiers $u$ et $v$ tels que $au+nv=1$. », la proposition B : « La congruence $ax\equiv b\pmod n$ admet une unique solution modulo $n$. » et la proposition C : « Si $u$ est un inverse de $a$ modulo $n$, alors $x\equiv ub\pmod n$. » ; la proposition D est fausse.`,
    r`**Étape 1 — Calculer le PGCD et diviser.**
On a $\operatorname{PGCD}(6,14)=2$ et $2\mid 4$. En divisant $6$, $4$ et $14$ par $2$, la congruence $6x\equiv 4\pmod{14}$ équivaut à $3x\equiv 2\pmod 7$.

**Étape 2 — Résoudre la congruence réduite.**
L'inverse de $3$ modulo $7$ est $5$ car $3\times5=15\equiv 1\pmod 7$. En multipliant par $5$ : $x\equiv 10\equiv 3\pmod 7$.

**Étape 3 — Revenir modulo $14$.**
Il y a $d=2$ solutions modulo $14$ : $x\equiv 3\pmod{14}$ et $x\equiv 3+7=10\pmod{14}$. La plus grande est $10$. Vérification : $6\times10=60=4\times14+4\equiv 4\pmod{14}$.

> **Conclusion.** La plus grande solution modulo $14$ est $\boxed{10}$.`,
    r`**Étape 1 — Calculer le PGCD de $14$ et $35$.**
On a $14=2\times7$ et $35=5\times7$, donc $d=\operatorname{PGCD}(14,35)=7$.

**Étape 2 — Appliquer le critère du cours.**
Comme $d=7$ divise $21$ ($21=3\times7$), la congruence admet des solutions, et il y en a exactement $d=7$ modulo $35$ : la proposition B est la bonne. La réduction donne $2x\equiv 3\pmod 5$, d'où $x\equiv 4\pmod 5$, soit $4$, $9$, $14$, $19$, $24$, $29$ et $34$ modulo $35$.

**Étape 3 — Écarter les distracteurs.**
A propose $1$ solution, ce qui ne vaut que si $\operatorname{PGCD}(a,n)=1$. C propose $5$, qui est le nombre de solutions de la congruence réduite modulo $5$. D affirme qu'il n'y a aucune solution : c'est faux puisque $7\mid 21$.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Diviser par le PGCD.**
$\operatorname{PGCD}(12,20)=4$ et $4\mid 8$. En divisant $12$, $8$ et $20$ par $4$, la congruence devient $3x\equiv 2\pmod 5$.

**Étape 2 — Résoudre modulo $5$.**
L'inverse de $3$ modulo $5$ est $2$ car $3\times2=6\equiv 1\pmod 5$. En multipliant par $2$ : $x\equiv 4\pmod 5$.

**Étape 3 — Lister les $4$ solutions modulo $20$ et sommer.**
On ajoute $5$ successivement à partir de $4$ : $4$, $9$, $14$, $19$. Leur somme vaut $4+9+14+19=46$. Vérification : $12\times19=228=11\times20+8\equiv 8\pmod{20}$.

> **Conclusion.** La somme des solutions modulo $20$ est $\boxed{46}$.`,
    r`**Étape 1 — Calculer le PGCD de $10$ et $15$.**
On a $\operatorname{PGCD}(10,15)=5$, donc $d=5>1$.

**Étape 2 — Appliquer le critère d'existence.**
La congruence $ax\equiv b\pmod n$ avec $d=\operatorname{PGCD}(a,n)>1$ admet des solutions si et seulement si $d\mid b$. Ici $d=5$ et $b=6$ : or $5$ ne divise pas $6$. Donc la congruence n'admet aucune solution.

**Étape 3 — Vérifier directement.**
Pour tout entier $x$, $10x$ est un multiple de $5$, donc $10x\equiv 0$ ou $5\pmod{15}$, jamais $6\pmod{15}$. C'est cohérent.

> **Conclusion.** La congruence n'admet aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Inverser $3$ modulo $11$.**
On cherche $u$ tel que $3u\equiv 1\pmod{11}$. Or $3\times4=12\equiv 1\pmod{11}$, donc l'inverse de $3$ modulo $11$ est $4$.

**Étape 2 — Multiplier la congruence par $4$.**
En multipliant $3x\equiv 5k\pmod{11}$ par $4$, on obtient $12x\equiv 20k\pmod{11}$, soit $x\equiv 20k\pmod{11}$ puisque $12\equiv 1\pmod{11}$.

**Étape 3 — Réduire le coefficient modulo $11$.**
Comme $20=11+9$, on a $20k\equiv 9k\pmod{11}$. Ainsi $x\equiv 9k\pmod{11}$, c'est-à-dire $r=9$.

> **Conclusion.** La solution s'écrit $x\equiv 9k\pmod{11}$, soit $\boxed{9k}$, c'est-à-dire [code]9*k[/code].`,
    r`**Étape 1 — Calculer l'inverse de $23$ modulo $41$ par Euclide.**
On a $41=1\times23+18$, $23=1\times18+5$, $18=3\times5+3$, $5=1\times3+2$ et $3=1\times2+1$. En remontant : $1=3-2=2\times3-5=2\times18-7\times5=9\times18-7\times23=9\times41-16\times23$. Donc $-16\equiv 25\pmod{41}$ est l'inverse de $23$ modulo $41$.

**Étape 2 — Résoudre.**
En multipliant $23x\equiv 7\pmod{41}$ par $25$ : $x\equiv 25\times7=175\equiv 11\pmod{41}$ car $175=4\times41+11$. C'est la proposition A.

**Étape 3 — Écarter les distracteurs.**
B donne $25$, l'inverse seul. C recopie $b=7$. D utilise $16$, or $23\times16=368=9\times41-1\equiv -1\pmod{41}$ : c'est l'opposé de l'inverse. Vérification : $23\times11=253=6\times41+7$.

> **Conclusion.** La bonne réponse est la proposition A : « $x\equiv 11\pmod{41}$ ».`,
    r`**Étape 1 — Diviser par le PGCD.**
$\operatorname{PGCD}(34,60)=2$ et $2\mid 26$. En divisant par $2$ : $17x\equiv 13\pmod{30}$.

**Étape 2 — Trouver l'inverse de $17$ modulo $30$.**
On remarque que $17\times7=119=4\times30-1\equiv -1\pmod{30}$. Donc l'inverse de $17$ modulo $30$ est $-7\equiv 23\pmod{30}$ (en effet $17\times23=391=13\times30+1$).

**Étape 3 — Résoudre et revenir modulo $60$.**
En multipliant par $23$ : $x\equiv 23\times13=299\equiv 29\pmod{30}$ car $299=9\times30+29$. Modulo $60$, il y a $d=2$ solutions : $29$ et $29+30=59$. La plus petite strictement positive est $29$. Vérification : $34\times29=986=16\times60+26$.

> **Conclusion.** La plus petite solution strictement positive est $\boxed{29}$.`,
    r`**Étape 1 — Trouver l'inverse de $12$ modulo $25$.**
On remarque que $12\times2=24\equiv -1\pmod{25}$. En multipliant par $-1$, $12\times(-2)\equiv 1\pmod{25}$. L'inverse de $12$ modulo $25$ est donc $-2\equiv 23\pmod{25}$.

**Étape 2 — Résoudre la congruence.**
En multipliant $12x\equiv 5\pmod{25}$ par $23$ : $x\equiv 23\times5=115\equiv 15\pmod{25}$ car $115=4\times25+15$. Comme $\operatorname{PGCD}(12,25)=1$, c'est l'unique solution modulo $25$.

**Étape 3 — Écrire la forme demandée.**
Les solutions sont donc $x=25k+15$ avec $k\in\mathbb{Z}$. Vérification : $12\times15=180=7\times25+5$.

> **Conclusion.** Les solutions s'écrivent $x=25k+15$, soit $\boxed{25k+15}$, c'est-à-dire [code]25*k+15[/code].`,
    r`**Étape 1 — Calculer le PGCD.**
$\operatorname{PGCD}(10,25)=5$ et $5\mid 15$. D'après le cours, il y a exactement $d=5$ solutions modulo $25$ : la proposition A est vraie.

**Étape 2 — Réduire et résoudre.**
En divisant par $5$, on obtient $2x\equiv 3\pmod 5$ : B est vraie. L'inverse de $2$ modulo $5$ est $3$, donc $x\equiv 4\pmod 5$.

**Étape 3 — Lister les solutions et écarter C, D.**
Les solutions sont $4$, $9$, $14$, $19$ et $24$ : C est fausse (ses valeurs donnent $2x\equiv 1\pmod 5$). D est fausse car $10$ et $25$ ne sont pas premiers entre eux et il y a $5$ solutions.

> **Conclusion.** Sont vraies la proposition A : « $\operatorname{PGCD}(10,25)=5$ divise $15$, donc il y a exactement $5$ solutions modulo $25$. » et la proposition B : « La congruence équivaut à $2x\equiv 3\pmod 5$. » ; les propositions C et D sont fausses.`,
    r`**Étape 1 — Diviser par le PGCD.**
$\operatorname{PGCD}(20,26)=2$ et $2\mid 14$. En divisant $20$, $14$ et $26$ par $2$, la congruence $20x\equiv 14\pmod{26}$ équivaut à $10x\equiv 7\pmod{13}$.

**Étape 2 — Inverser $10$ modulo $13$.**
On a $10\times4=40=3\times13+1$, donc l'inverse de $10$ modulo $13$ est $4$. En multipliant par $4$ : $x\equiv 28\equiv 2\pmod{13}$ car $28=2\times13+2$.

**Étape 3 — Revenir modulo $26$.**
Modulo $26$, il y a $d=2$ solutions : $x\equiv 2$ et $x\equiv 2+13=15\pmod{26}$. Elles s'écrivent $x=13k+2$ avec $k\in\mathbb{Z}$. Vérification : $20\times15=300=11\times26+14$.

> **Conclusion.** Les solutions s'écrivent $x=13k+2$, soit $\boxed{13k+2}$, c'est-à-dire [code]13*k+2[/code].`,
    r`**Étape 1 — Diviser par le PGCD.**
$\operatorname{PGCD}(35,50)=5$ et $5\mid 10$. En divisant par $5$, $35x\equiv 10\pmod{50}$ devient $7x\equiv 2\pmod{10}$.

**Étape 2 — Résoudre modulo $10$.**
L'inverse de $7$ modulo $10$ est $3$ car $7\times3=21\equiv 1\pmod{10}$. Donc $x\equiv 3\times2=6\pmod{10}$.

**Étape 3 — Revenir modulo $50$ et écarter les distracteurs.**
Il y a $d=5$ solutions modulo $50$ : $6$, $16$, $26$, $36$, $46$, ce qui correspond à D. A et C n'en gardent qu'une (celle de la congruence réduite) ; B oublie de multiplier par l'inverse de $7$ et donne $x\equiv 2\pmod{10}$. Vérification : $35\times46=1610=32\times50+10$.

> **Conclusion.** La bonne réponse est la proposition D : « $x\equiv 6\,;\,16\,;\,26\,;\,36\,;\,46\pmod{50}$ ».`,
    r`**Étape 1 — Diviser par le PGCD.**
$\operatorname{PGCD}(18,30)=6$ et $6\mid 12$. En divisant par $6$, il vient $3x\equiv 2\pmod 5$ : il y a donc $d=6$ solutions modulo $30$, A est vraie.

**Étape 2 — Résoudre la congruence réduite.**
L'inverse de $3$ modulo $5$ est $2$ (car $3\times2=6\equiv 1$), donc $x\equiv 4\pmod 5$ : B est vraie. Les solutions modulo $30$ sont $4$, $9$, $14$, $19$, $24$, $29$.

**Étape 3 — Vérifier C et D.**
$18\times9=162=5\times30+12\equiv 12\pmod{30}$ : C est vraie. Or $18\times14=252=8\times30+12\equiv 12\pmod{30}$, donc $14$ est solution et D est fausse.

> **Conclusion.** Sont vraies la proposition A : « $\operatorname{PGCD}(18,30)=6$ divise $12$, donc il y a $6$ solutions modulo $30$. », la proposition B : « Les solutions sont les entiers $x\equiv 4\pmod 5$. » et la proposition C : « $x=9$ est solution, car $18\times9=162\equiv 12\pmod{30}$. » ; D est fausse.`,
    r`**Étape 1 — Inverser $37$ modulo $100$ par Euclide.**
On a $100=2\times37+26$, $37=1\times26+11$, $26=2\times11+4$, $11=2\times4+3$ et $4=1\times3+1$. En remontant : $1=4-3=3\times4-11=3\times26-7\times11=10\times26-7\times37=10\times100-27\times37$. Donc $37\times(-27)\equiv 1\pmod{100}$ : l'inverse de $37$ est $-27\equiv 73\pmod{100}$.

**Étape 2 — Résoudre la congruence.**
En multipliant $37x\equiv 11\pmod{100}$ par $73$ : $x\equiv 73\times11=803\equiv 3\pmod{100}$. Ainsi $x=3$, proposition B.

**Étape 3 — Écarter les distracteurs et vérifier.**
A donne $73$, l'inverse seul. C donne $37\times11=407\equiv 7$, oubli de l'inverse. D prend $27\equiv -73$, opposé de l'inverse : $27\times11=297\equiv 97$. Vérification : $37\times3=111=100+11\equiv 11\pmod{100}$.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
  ],
  "exp-arithmetique-congruences-methodes-s2": [
    r`**Étape 1 — Calculer l'entier à diviser.**
On a $4^3 - 4 = 64 - 4 = 60$. On peut aussi écrire $4^3 - 4 = 4 \times 3 \times 5 = 60$.

**Étape 2 — Effectuer la division euclidienne par 6.**
$60 = 6 \times 10 + 0$, avec $0 \le 0 < 6$. Le reste est donc $0$.

**Étape 3 — Interpréter avec le cours.**
$x^3 - x = (x-1)x(x+1)$ est le produit de trois entiers consécutifs : il est pair et divisible par $3$, donc par $6$. Pour $x = 4$, on retrouve bien $4^3 - 4 \equiv 0 \pmod 6$.

> **Conclusion.** Le reste de la division euclidienne de $4^3 - 4$ par $6$ est $\boxed{0}$.`,
    r`**Étape 1 — Dresser la table des carrés modulo 4.**
Un entier $x$ est congru à $0$, $1$, $2$ ou $3$ modulo $4$. On calcule $x^2$ modulo $4$ : $0^2 \equiv 0$, $1^2 \equiv 1$, $2^2 = 4 \equiv 0$, $3^2 = 9 \equiv 1$.

**Étape 2 — Conclure sur les restes possibles.**
Les seuls restes obtenus sont $0$ et $1$ : la bonne réponse est donc la proposition C, « $\{0\,;\,1\}$ ».

**Étape 3 — Écarter les distracteurs.**
A contient $2$, or aucun carré n'est congru à $2$ modulo $4$ ; B contient aussi $2$ et $3$ ; D oublie $0$, obtenu pour $x \equiv 0$ ou $2 \pmod 4$.

> **Conclusion.** La bonne réponse est la proposition C : « $\{0\,;\,1\}$ ».`,
    r`**Étape 1 — Réduire 13 modulo 8.**
$13 = 8 \times 1 + 5$, donc $13 \equiv 5 \pmod 8$. Comme la congruence est compatible avec les puissances, $13^2 \equiv 5^2 \pmod 8$.

**Étape 2 — Calculer le reste.**
$5^2 = 25 = 8 \times 3 + 1$, donc $13^2 \equiv 1 \pmod 8$.

**Étape 3 — Vérifier directement.**
$13^2 = 169$ et $169 = 8 \times 21 + 1$. On pouvait aussi remarquer que $13$ est impair, et que le carré d'un impair est congru à $1$ modulo $8$.

> **Conclusion.** Le reste de la division euclidienne de $13^2$ par $8$ est $\boxed{1}$.`,
    r`**Étape 1 — Développer le carré.**
Avec $x = 2k + 1$, on a
$$x^2 = (2k+1)^2 = 4k^2 + 4k + 1.$$

**Étape 2 — Retrancher 1.**
$$x^2 - 1 = 4k^2 + 4k = 4k(k+1).$$

**Étape 3 — Interpréter le résultat.**
Parmi deux entiers consécutifs $k$ et $k+1$, l'un est pair, donc $k(k+1)$ est pair et $4k(k+1)$ est divisible par $8$. Ainsi $x^2 - 1 \equiv 0 \pmod 8$, c'est-à-dire $x^2 \equiv 1 \pmod 8$ pour tout $x$ impair.

> **Conclusion.** On obtient $x^2 - 1 = \boxed{4k^2+4k}$, soit [code]4*k^2+4*k[/code].`,
    r`**Étape 1 — Traiter le cas où $x$ est pair.**
Si $x = 2k$, alors $x^2 = 4k^2$. Si $k$ est pair, $x^2 \equiv 0 \pmod 8$ ; si $k$ est impair, $k^2$ est impair et $4k^2 \equiv 4 \pmod 8$. Un carré pair n'est donc jamais congru à $1$ modulo $8$.

**Étape 2 — Traiter le cas où $x$ est impair.**
Si $x = 2k + 1$, alors $x^2 - 1 = 4k(k+1)$. Le produit $k(k+1)$ est pair, donc $x^2 - 1$ est multiple de $8$, d'où $x^2 \equiv 1 \pmod 8$.

**Étape 3 — Conclure.**
L'équivalence $x^2 \equiv 1 \pmod 8$ équivaut à $x$ impair : la réponse est « impair ».

> **Conclusion.** L'entier $x$ est nécessairement « impair ».`,
    r`**Étape 1 — Réduire 2023 modulo 8.**
On effectue la division euclidienne : $2023 = 8 \times 252 + 7$, donc $2023 \equiv 7 \equiv -1 \pmod 8$.

**Étape 2 — Élever au carré.**
$2023^2 \equiv 7^2 = 49 \equiv 1 \pmod 8$, car $49 = 8 \times 6 + 1$. La bonne réponse est la proposition B, « $1$ ».

**Étape 3 — Écarter les distracteurs.**
Modulo $8$, les carrés sont $0$, $1$ ou $4$ : $0$ et $4$ sont les carrés des entiers pairs, pas celui de $2023$ qui est impair. La valeur $7$ est le reste de $2023$ lui-même, pas de son carré.

> **Conclusion.** La bonne réponse est la proposition B : « $1$ ».`,
    r`**Étape 1 — Établir la table modulo 4.**
Modulo $4$, les carrés de $0$, $1$, $2$, $3$ valent $0$, $1$, $0$, $1$ : tout carré est congru à $0$ ou à $1$, donc A est vraie ; $2$ n'est jamais atteint, donc B est vraie.

**Étape 2 — Établir la table modulo 8.**
Modulo $8$, les carrés de $0$ à $7$ valent $0$, $1$, $4$, $1$, $0$, $1$, $4$, $1$ : tout carré est congru à $0$, $1$ ou $4$, donc C est vraie.

**Étape 3 — Étudier la somme de deux carrés modulo 4.**
Un carré vaut $0$ ou $1$ modulo $4$, donc $x^2 + y^2$ vaut $0$, $1$ ou $2$, jamais $3$ : D est fausse.

> **Conclusion.** La proposition A (« Tout carré est congru à $0$ ou à $1$ modulo $4$. ») est vraie, la proposition B (« $x^2 \equiv 2 \pmod 4$ n'a pas de solution. ») est vraie et la proposition C (« Tout carré est congru à $0$, à $1$ ou à $4$ modulo $8$. ») est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Dresser la table de $2x$ modulo 6.**
Pour $x \equiv 0, 1, 2, 3, 4, 5 \pmod 6$, on calcule $2x \equiv 0, 2, 4, 0, 2, 4 \pmod 6$. La congruence $2x \equiv 4 \pmod 6$ est donc vérifiée pour $x \equiv 2$ et $x \equiv 5 \pmod 6$.

**Étape 2 — Contrôler par le calcul.**
Pour $x = 2$ : $2x = 4 \equiv 4 \pmod 6$. Pour $x = 5$ : $2x = 10 = 6 + 4 \equiv 4 \pmod 6$. Les autres restes donnent $0$ ou $2$, pas $4$.

**Étape 3 — Interpréter.**
On ne peut pas diviser les deux membres par $2$ sans changer de module : $2x \equiv 4 \pmod 6$ équivaut à $x \equiv 2 \pmod 3$, soit $x \equiv 2$ ou $5 \pmod 6$. Il y a donc deux solutions.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions modulo $6$.`,
    r`**Étape 1 — Développer $(x+1)^3$.**
$$(x+1)^3 = x^3 + 3x^2 + 3x + 1.$$

**Étape 2 — Soustraire $(x+1)$.**
$$(x+1)^3 - (x+1) = x^3 + 3x^2 + 3x + 1 - x - 1 = x^3 + 3x^2 + 2x.$$

**Étape 3 — Retrancher $x^3 - x$.**
$$(x^3 + 3x^2 + 2x) - (x^3 - x) = 3x^2 + 3x = 3x(x+1).$$

**Étape 4 — Interpréter.**
$3x(x+1)$ est divisible par $6$ car $x(x+1)$ est pair. Donc $(x+1)^3 - (x+1) \equiv x^3 - x \pmod 6$.

> **Conclusion.** L'expression réduite est $\boxed{3x^2+3x}$, soit [code]3*x^2+3*x[/code].`,
    r`**Étape 1 — Dresser la table des carrés modulo 10.**
Pour $x \equiv 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 \pmod{10}$, les carrés valent $0, 1, 4, 9, 6, 5, 6, 9, 4, 1$. En comparant à $x$, l'égalité $x^2 \equiv x$ a lieu pour $x \equiv 0$, $1$, $5$ et $6$.

**Étape 2 — Retrouver le résultat par factorisation.**
$10 = 2 \times 5$ avec $2$ et $5$ premiers entre eux. L'entier $x(x-1)$ est toujours pair. Il est divisible par $5$ si et seulement si $x \equiv 0$ ou $1 \pmod 5$. En combinant avec la parité, on obtient $x \equiv 0, 5, 1, 6 \pmod{10}$.

**Étape 3 — Écarter les distracteurs.**
B oublie $5$ et $6$ ; C ajoute $4$, or $4^2 = 16 \equiv 6 \ne 4$ ; D oublie $1$. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\{0\,;\,1\,;\,5\,;\,6\}$ ».`,
    r`**Étape 1 — Connaître les carrés modulo 4.**
Modulo $4$, tout carré est congru à $0$ ou à $1$ : en effet $0^2 \equiv 0$, $1^2 \equiv 1$, $2^2 \equiv 0$ et $3^2 \equiv 1 \pmod 4$.

**Étape 2 — Somme de deux carrés.**
$x^2$ et $y^2$ valent chacun $0$ ou $1$ modulo $4$. Leur somme vaut donc $0 + 0 \equiv 0$, $0 + 1 \equiv 1$ ou $1 + 1 \equiv 2 \pmod 4$.

**Étape 3 — Conclure.**
La valeur $3$ n'est jamais obtenue : l'équation $x^2 + y^2 \equiv 3 \pmod 4$ n'admet aucune solution entière. La réponse est « non ».

> **Conclusion.** L'équation n'admet aucune solution : la réponse est « non ».`,
    r`**Étape 1 — Exploiter la coprimalité de 2 et 3.**
Comme $6 = 2 \times 3$ avec $2$ et $3$ premiers entre eux, un reste modulo $2$ et un reste modulo $3$ donnent un unique reste modulo $6$.

**Étape 2 — Vérifier A, B et D.**
A : $5$ est impair et $5 \equiv 2 \pmod 3$ ; B : $2$ est pair et $2 \equiv 2 \pmod 3$ ; D : $4$ est pair et $4 \equiv 1 \pmod 3$. Ces implications sont vraies.

**Étape 3 — Réfuter C.**
Si $x \equiv 1 \pmod 2$ et $x \equiv 1 \pmod 3$, alors $x \equiv 1 \pmod 6$. Or $5 \equiv 2 \pmod 3$, donc C est fausse.

> **Conclusion.** Bonnes réponses : A (« $x \equiv 1 \pmod 2$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 5 \pmod 6$. »), B (« $x \equiv 0 \pmod 2$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 2 \pmod 6$. ») et D (« $x \equiv 0 \pmod 2$ et $x \equiv 1 \pmod 3$ impliquent $x \equiv 4 \pmod 6$. »).`,
    r`**Étape 1 — Lister les carrés modulo 8.**
Pour $x \equiv 0, 1, \ldots, 7 \pmod 8$, les carrés valent $0, 1, 4, 1, 0, 1, 4, 1$. Un carré est donc congru à $0$, $1$ ou $4$ modulo $8$.

**Étape 2 — Former les sommes de trois carrés.**
Avec trois termes choisis parmi $0$, $1$ et $4$ : $0+0+0 \equiv 0$, $0+0+1 \equiv 1$, $0+1+1 \equiv 2$, $1+1+1 \equiv 3$, $4+0+0 \equiv 4$, $4+1+0 \equiv 5$, $4+1+1 \equiv 6$. Les restes $0, 1, 2, 3, 4, 5, 6$ sont donc tous atteignables.

**Étape 3 — Identifier le reste manquant.**
Le reste $7$ n'apparaît jamais : $3 = 1+1+1$, $5 = 4+1+0$ et $6 = 4+1+1$ sont bien des sommes de trois carrés. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $7$ ».`,
    r`**Étape 1 — Utiliser la première congruence.**
$x \equiv 2 \pmod 5$ signifie que $x = 2 + 5k$ pour un entier $k$.

**Étape 2 — Imposer la seconde congruence.**
On veut $2 + 5k \equiv 3 \pmod 7$, soit $5k \equiv 1 \pmod 7$. En essayant $k = 0, 1, 2, 3, \ldots$ : $5 \times 3 = 15 \equiv 1 \pmod 7$, donc $k \equiv 3 \pmod 7$.

**Étape 3 — Recombiner modulo 35.**
Ainsi $x \equiv 2 + 5 \times 3 = 17 \pmod{35}$. On vérifie : $17 = 5 \times 3 + 2 \equiv 2 \pmod 5$ et $17 = 7 \times 2 + 3 \equiv 3 \pmod 7$. Comme $5$ et $7$ sont premiers entre eux, la solution est unique modulo $35$.

> **Conclusion.** Le reste de $x$ modulo $35$ est $\boxed{17}$.`,
    r`**Étape 1 — Développer $(x+2)^3$.**
$$(x+2)^3 = x^3 + 6x^2 + 12x + 8.$$

**Étape 2 — Calculer $f(x+2)$.**
$$f(x+2) = (x+2)^3 - (x+2) = x^3 + 6x^2 + 12x + 8 - x - 2 = x^3 + 6x^2 + 11x + 6.$$

**Étape 3 — Retrancher $f(x)$.**
$$f(x+2) - f(x) = (x^3 + 6x^2 + 11x + 6) - (x^3 - x) = 6x^2 + 12x + 6.$$
On peut factoriser : $6x^2 + 12x + 6 = 6(x+1)^2$.

**Étape 4 — Interpréter.**
Cette différence est toujours divisible par $6$, donc $f(x+2) \equiv f(x) \pmod 6$.

> **Conclusion.** On obtient $f(x+2) - f(x) = \boxed{6x^2+12x+6}$, soit [code]6*x^2+12*x+6[/code].`,
    r`**Étape 1 — Exploiter la coprimalité de 4 et 3.**
Comme $12 = 4 \times 3$ avec $4$ et $3$ premiers entre eux, un reste modulo $4$ et un reste modulo $3$ donnent un unique reste modulo $12$.

**Étape 2 — Vérifier A, C et D.**
A : $5 \equiv 1 \pmod 4$ et $5 \equiv 2 \pmod 3$. C : $10 \equiv 2 \pmod 4$ et $10 \equiv 1 \pmod 3$. D : $0$ est divisible par $4$ et par $3$. Ces implications sont vraies.

**Étape 3 — Réfuter B.**
Si $x \equiv 3 \pmod 4$ et $x \equiv 2 \pmod 3$, parmi $3, 7, 11$, seul $11 \equiv 2 \pmod 3$. Donc $x \equiv 11 \pmod{12}$. Or $6 \equiv 2 \pmod 4$, donc B est fausse.

> **Conclusion.** Bonnes réponses : A (« $x \equiv 1 \pmod 4$ et $x \equiv 2 \pmod 3$ impliquent $x \equiv 5 \pmod{12}$. »), C (« $x \equiv 2 \pmod 4$ et $x \equiv 1 \pmod 3$ impliquent $x \equiv 10 \pmod{12}$. ») et D (« $x \equiv 0 \pmod 4$ et $x \equiv 0 \pmod 3$ impliquent $x \equiv 0 \pmod{12}$. »).`,
    r`**Étape 1 — Travailler modulo 8.**
$24 = 8 \times 3$, et $8$ et $3$ sont premiers entre eux. Modulo $8$, les carrés valent $0$, $1$ ou $4$ ; l'équation $x^2 \equiv 1 \pmod 8$ équivaut donc à $x$ impair, soit $x \equiv 1, 3, 5, 7 \pmod 8$ : $4$ restes.

**Étape 2 — Travailler modulo 3.**
Modulo $3$, $x^2 \equiv 1$ pour $x \equiv 1$ ou $2 \pmod 3$, et $x^2 \equiv 0$ pour $x \equiv 0$ : il y a $2$ restes.

**Étape 3 — Recombiner.**
Chaque couple (reste modulo $8$, reste modulo $3$) donne un unique reste modulo $24$, donc $4 \times 2 = 8$ solutions. Ce sont $1, 5, 7, 11, 13, 17, 19$ et $23$.

> **Conclusion.** Il y a $\boxed{8}$ restes $x$ modulo $24$ tels que $x^2 \equiv 1 \pmod{24}$.`,
    r`**Étape 1 — Combiner modulo 4 et modulo 5.**
$x \equiv 3 \pmod 4$ donne $x = 3 + 4a$. Alors $3 + 4a \equiv 2 \pmod 5$, soit $4a \equiv 4 \pmod 5$, donc $a \equiv 1 \pmod 5$. Ainsi $x \equiv 3 + 4 = 7 \pmod{20}$.

**Étape 2 — Imposer la congruence modulo 7.**
On écrit $x = 7 + 20b$. Alors $7 + 20b \equiv 4 \pmod 7$, soit $6b \equiv 4 \pmod 7$. En testant $b = 0, 1, \ldots, 6$, on trouve $b \equiv 3 \pmod 7$ car $6 \times 3 = 18 \equiv 4 \pmod 7$. Donc $x \equiv 7 + 60 = 67 \pmod{140}$.

**Étape 3 — Vérifier.**
$67 = 4 \times 16 + 3$, $67 = 5 \times 13 + 2$ et $67 = 7 \times 9 + 4$. Le plus petit entier naturel solution est donc $67$.

> **Conclusion.** Le plus petit entier naturel solution est $\boxed{67}$.`,
    r`**Étape 1 — Étudier la parité.**
$n^7 - n = n(n^6 - 1)$. Si $n$ est pair, le produit est pair ; si $n$ est impair, $n^6 - 1$ est pair. Donc $2$ divise toujours $n^7 - n$.

**Étape 2 — Étudier modulo 3 et modulo 7.**
Modulo $3$ : si $n \equiv 0$, le produit vaut $0$ ; sinon $n \equiv \pm 1$, donc $n^6 \equiv 1$ et $n^7 - n \equiv 0$. Modulo $7$ : $n^7 - n \equiv 0$ si $n \equiv 0$, et sinon le petit théorème de Fermat donne $n^6 \equiv 1$, donc $n^7 - n \equiv 0$. Ainsi $2$, $3$ et $7$ divisent $n^7 - n$, donc $42$ aussi.

**Étape 3 — Montrer que 42 est maximal.**
Pour $n = 2$, $n^7 - n = 126 = 2 \times 3^2 \times 7$. Ce nombre n'est divisible ni par $4$, donc ni par $12$ ni par $84$. De plus $6$ divise bien $n^7 - n$ mais $6 < 42$. Le plus grand $d$ possible est donc $42$.

> **Conclusion.** La bonne réponse est la proposition C : « $42$ ».`,
    r`**Étape 1 — Développer $(x+1)^5$.**
$$(x+1)^5 = x^5 + 5x^4 + 10x^3 + 10x^2 + 5x + 1.$$

**Étape 2 — Soustraire $(x+1)$.**
$$(x+1)^5 - (x+1) = x^5 + 5x^4 + 10x^3 + 10x^2 + 4x.$$

**Étape 3 — Retrancher $x^5 - x$.**
$$(x^5 + 5x^4 + 10x^3 + 10x^2 + 4x) - (x^5 - x) = 5x^4 + 10x^3 + 10x^2 + 5x.$$

**Étape 4 — Interpréter.**
On obtient $5x(x+1)(x^2+x+1)$, divisible par $5$ et par $6$ : la différence est donc divisible par $30$, comme $x^5 - x$. Ainsi $(x+1)^5 - (x+1) \equiv x^5 - x \pmod{30}$.

> **Conclusion.** L'expression réduite est $\boxed{5x^4+10x^3+10x^2+5x}$, soit [code]5*x^4+10*x^3+10*x^2+5*x[/code].`,
  ],
  "exp-arithmetique-congruences-methodes-s3": [
    r`**Étape 1 — Substituer la première congruence.**
On écrit $x = 1 + 3k$ avec $k \in \mathbb{Z}$. La seconde congruence devient $1 + 3k \equiv 2 \pmod 5$, soit $3k \equiv 1 \pmod 5$.
**Étape 2 — Résoudre et remonter à x.**
Comme $3 \times 2 = 6 \equiv 1 \pmod 5$, l'inverse de $3$ modulo $5$ est $2$, donc $k \equiv 2 \pmod 5$. Ainsi $x \equiv 1 + 3 \times 2 = 7 \pmod{15}$.
**Étape 3 — Vérifier et écarter les distracteurs.**
$7 = 3 \times 2 + 1 = 5 \times 1 + 2$ : la proposition B est correcte. A donne $2 \equiv 2 \pmod 3$ ; C donne $8 \equiv 2 \pmod 3$ ; D donne $13 \equiv 3 \pmod 5$, donc A, C et D échouent.

> **Conclusion.** La bonne réponse est la proposition B : « $x \equiv 7 \pmod{15}$ ».`,
    r`**Étape 1 — Poser la substitution.**
On écrit $x = 3 + 5k$ avec $k \in \mathbb{Z}$. La seconde congruence donne $3 + 5k \equiv 4 \pmod 7$, soit $5k \equiv 1 \pmod 7$.
**Étape 2 — Trouver l'inverse de 5 modulo 7.**
On a $5 \times 3 = 15 \equiv 1 \pmod 7$, donc $k \equiv 3 \pmod 7$.
**Étape 3 — Revenir à x et vérifier.**
$x \equiv 3 + 5 \times 3 = 18 \pmod{35}$. On vérifie : $18 = 5 \times 3 + 3$ et $18 = 7 \times 2 + 4$. Comme $18$ est compris entre $1$ et $35$, c'est le plus petit entier positif solution.

> **Conclusion.** Le plus petit entier positif solution est $\boxed{18}$.`,
    r`**Étape 1 — Vérifier la compatibilité.**
Les modules $4$ et $6$ ne sont pas premiers entre eux : $\operatorname{PGCD}(4,6) = 2$. Or $3 \equiv 5 \pmod 2$ puisque $5 - 3 = 2$ est pair : le système est donc compatible.
**Étape 2 — Résoudre le système.**
On pose $x = 3 + 4k$. Alors $3 + 4k \equiv 5 \pmod 6$, soit $4k \equiv 2 \pmod 6$. En divisant par $2$, on obtient $2k \equiv 1 \pmod 3$, donc $k \equiv 2 \pmod 3$. Ainsi $x \equiv 3 + 4 \times 2 = 11 \pmod{12}$.
**Étape 3 — Identifier le module.**
Les solutions sont tous les entiers congrus à $11$ modulo $\operatorname{PPCM}(4,6) = 12$.

> **Conclusion.** Les solutions sont toutes congruentes modulo « 12 ».`,
    r`**Étape 1 — Écrire la première congruence.**
On pose $x = 1 + 3k$ avec $k \in \mathbb{Z}$. La seconde congruence $x \equiv 2 \pmod 5$ donne $1 + 3k \equiv 2 \pmod 5$, soit $3k \equiv 1 \pmod 5$.
**Étape 2 — Déterminer k modulo 5.**
Comme $3 \times 2 = 6 \equiv 1 \pmod 5$, l'inverse de $3$ modulo $5$ est $2$. Donc $k \equiv 2 \pmod 5$, c'est-à-dire $k = 2 + 5q$ avec $q \in \mathbb{Z}$.
**Étape 3 — Exprimer la solution générale.**
On remplace : $x = 1 + 3(2 + 5q) = 7 + 15q$. Les solutions sont donc les entiers de la forme $7 + 15k$ avec $k \in \mathbb{Z}$. On vérifie que $7 \equiv 1 \pmod 3$ et $7 \equiv 2 \pmod 5$.

> **Conclusion.** La solution générale est $\boxed{7+15k}$, soit [code]7+15*k[/code].`,
    r`**Étape 1 — Étudier la compatibilité.**
Ici $\operatorname{PGCD}(6,9) = 3$. On a $2 \equiv 5 \pmod 3$ car $5 - 2 = 3$, donc le système est compatible : la proposition A est fausse.
**Étape 2 — Substituer et simplifier.**
On pose $x = 2 + 6k$. Alors $2 + 6k \equiv 5 \pmod 9$, soit $6k \equiv 3 \pmod 9$. En divisant par $3$, on obtient $2k \equiv 1 \pmod 3$, donc $k \equiv 2 \pmod 3$.
**Étape 3 — Conclure modulo le PPCM.**
$x \equiv 2 + 6 \times 2 = 14 \pmod{18}$, car $\operatorname{PPCM}(6,9) = 18$. La proposition D est correcte ; B donne un module $54$ trop grand et C échoue car $5 \equiv 5 \pmod 6$.

> **Conclusion.** La bonne réponse est la proposition D : « $x \equiv 14 \pmod{18}$ ».`,
    r`**Étape 1 — Vérifier la compatibilité.**
$\operatorname{PGCD}(6,8) = 2$ et $5 \equiv 3 \pmod 2$, donc le système admet des solutions, uniques modulo $\operatorname{PPCM}(6,8) = 24$.
**Étape 2 — Substituer.**
On pose $x = 5 + 6k$. La seconde congruence donne $5 + 6k \equiv 3 \pmod 8$, soit $6k \equiv -2 \equiv 6 \pmod 8$.
**Étape 3 — Diviser par le PGCD et conclure.**
En divisant par $2$ les deux membres et le module, $3k \equiv 3 \pmod 4$, donc $k \equiv 1 \pmod 4$ (inverse de $3$ modulo $4$ égal à $3$). Ainsi $x \equiv 5 + 6 = 11 \pmod{24}$. Vérification : $11 \equiv 5 \pmod 6$ et $11 \equiv 3 \pmod 8$. Le plus petit entier positif est $11$.

> **Conclusion.** Le plus petit entier positif solution est $\boxed{11}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Le théorème des restes chinois affirme que si $m$ et $n$ sont premiers entre eux, le système admet une unique solution modulo $mn$ : A est vraie. La méthode de substitution pose $x = a + mk$ et reporte dans la seconde congruence pour obtenir $mk \equiv b - a \pmod n$ : B est vraie.
**Étape 2 — Vérifier les propositions C et D.**
Si $m$ et $n$ ne sont pas premiers entre eux, le système peut avoir des solutions lorsqu'ils sont compatibles modulo leur PGCD : C est fausse. L'inverse de $m$ modulo $n$ se calcule par l'algorithme d'Euclide étendu (Bézout) ou par essai pour un petit module : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Utiliser la seconde congruence.**
Comme $x \equiv 0 \pmod 7$, il existe $k \in \mathbb{Z}$ tel que $x = 7k$.
**Étape 2 — Reporter dans la première congruence.**
On doit avoir $7k \equiv a \pmod 5$, soit $2k \equiv a \pmod 5$ car $7 \equiv 2 \pmod 5$.
**Étape 3 — Inverser 2 modulo 5.**
Comme $2 \times 3 = 6 \equiv 1 \pmod 5$, l'inverse de $2$ modulo $5$ est $3$. Donc $k \equiv 3a \pmod 5$.
**Étape 4 — Revenir à x.**
$x = 7k \equiv 7 \times 3a = 21a \pmod{35}$. Vérification pour $a = 2$ : $21 \times 2 = 42 \equiv 7 \pmod{35}$, or $7 \equiv 2 \pmod 5$ et $7 \equiv 0 \pmod 7$.

> **Conclusion.** La solution modulo $35$ est $\boxed{21a}$, soit [code]21*a[/code].`,
    r`**Étape 1 — Combiner les deux premières congruences.**
On pose $x = 1 + 2k$. Alors $1 + 2k \equiv 2 \pmod 3$, soit $2k \equiv 1 \pmod 3$, donc $k \equiv 2 \pmod 3$ car $2 \times 2 = 4 \equiv 1 \pmod 3$. Ainsi $x \equiv 1 + 4 = 5 \pmod 6$.
**Étape 2 — Reporter dans la troisième congruence.**
On écrit $x = 5 + 6m$. Alors $5 + 6m \equiv 3 \pmod 5$, soit $m \equiv 3 \pmod 5$ car $6 \equiv 1 \pmod 5$. Donc $x \equiv 5 + 6 \times 3 = 23 \pmod{30}$.
**Étape 3 — Vérifier et écarter les distracteurs.**
$23 \equiv 1 \pmod 2$, $23 \equiv 2 \pmod 3$ et $23 \equiv 3 \pmod 5$ : A convient. B échoue modulo $5$ ($17 \equiv 2$) ; C donne un module $60$ au lieu de $30$ ; D échoue modulo $5$ ($5 \equiv 0$).

> **Conclusion.** La bonne réponse est la proposition A : « $x \equiv 23 \pmod{30}$ ».`,
    r`**Étape 1 — Combiner les deux premières congruences.**
On pose $x = 2 + 5k$. Alors $2 + 5k \equiv 3 \pmod 7$, soit $5k \equiv 1 \pmod 7$. Comme $5 \times 3 = 15 \equiv 1 \pmod 7$, on a $k \equiv 3 \pmod 7$, donc $x \equiv 2 + 15 = 17 \pmod{35}$.
**Étape 2 — Incorporer la troisième congruence.**
On écrit $x = 17 + 35m$. Alors $17 + 35m \equiv 4 \pmod 9$. Or $17 \equiv 8$ et $35 \equiv 8 \equiv -1 \pmod 9$, donc $8 - m \equiv 4 \pmod 9$, soit $m \equiv 4 \pmod 9$.
**Étape 3 — Conclure et vérifier.**
$x \equiv 17 + 35 \times 4 = 157 \pmod{315}$. Vérification : $157 = 5 \times 31 + 2 = 7 \times 22 + 3 = 9 \times 17 + 4$. C'est la plus petite solution positive.

> **Conclusion.** La plus petite solution positive est $\boxed{157}$.`,
    r`**Étape 1 — Étudier la compatibilité.**
$\operatorname{PGCD}(4,6) = 2$ et $3 \equiv 5 \pmod 2$ : le système est compatible, donc A est fausse. Les solutions seront uniques modulo $\operatorname{PPCM}(4,6) = 12$.
**Étape 2 — Résoudre le système.**
On pose $x = 3 + 4k$. Alors $3 + 4k \equiv 5 \pmod 6$, soit $4k \equiv 2 \pmod 6$. En divisant par $2$, $2k \equiv 1 \pmod 3$, donc $k \equiv 2 \pmod 3$. Ainsi $x \equiv 3 + 4 \times 2 = 11 \pmod{12}$.
**Étape 3 — Conclure sur les propositions.**
Les solutions sont les entiers $x \equiv 11 \pmod{12}$ : B est vraie et $11$ est bien solution, donc C est vraie. D est fausse car le module est $12$ et non $24$.

> **Conclusion.** La proposition B est vraie et la proposition C est vraie ; la proposition A est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Vérifier la compatibilité.**
$\operatorname{PGCD}(4,6) = 2$ et $3 \equiv 1 \pmod 2$, donc le système est compatible ; les solutions seront uniques modulo $\operatorname{PPCM}(4,6) = 12$.
**Étape 2 — Substituer et diviser.**
On pose $x = 3 + 4k$. Alors $3 + 4k \equiv 1 \pmod 6$, soit $4k \equiv -2 \equiv 4 \pmod 6$. En divisant par $2$, $2k \equiv 2 \pmod 3$, donc $k \equiv 1 \pmod 3$.
**Étape 3 — Exprimer toutes les solutions.**
On écrit $k = 1 + 3q$ avec $q \in \mathbb{Z}$, d'où $x = 3 + 4(1 + 3q) = 7 + 12q$. Les solutions sont donc les entiers de la forme $7 + 12k$. Vérification : $7 \equiv 3 \pmod 4$ et $7 \equiv 1 \pmod 6$.

> **Conclusion.** Les solutions sont $\boxed{7+12k}$, soit [code]7+12*k[/code].`,
    r`**Étape 1 — Remarquer une congruence commune.**
On a $2 \equiv -1 \pmod 3$, $3 \equiv -1 \pmod 4$ et $4 \equiv -1 \pmod 5$. Le système équivaut donc à $x \equiv -1$ modulo $3$, $4$ et $5$.
**Étape 2 — Utiliser le théorème des restes chinois.**
Les nombres $3$, $4$ et $5$ sont deux à deux premiers entre eux, donc $x \equiv -1 \pmod{60}$, c'est-à-dire $x \equiv 59 \pmod{60}$.
**Étape 3 — Chercher la solution au-delà de 100.**
Les solutions positives sont $59$, $119$, $179$, etc. La plus petite strictement supérieure à $100$ est $119$. On vérifie : $119 = 3 \times 39 + 2 = 4 \times 29 + 3 = 5 \times 23 + 4$. La proposition C est correcte ; A est trop petit, B échoue modulo $3$ et D est plus grand que C.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 119$ ».`,
    r`**Étape 1 — Combiner les deux premières congruences.**
On pose $x = 1 + 3k$. Alors $1 + 3k \equiv 2 \pmod 5$, soit $3k \equiv 1 \pmod 5$. Comme $3 \times 2 = 6 \equiv 1 \pmod 5$, $k \equiv 2 \pmod 5$, donc $x \equiv 1 + 6 = 7 \pmod{15}$.
**Étape 2 — Incorporer la troisième congruence.**
On écrit $x = 7 + 15m$. Alors $7 + 15m \equiv 3 \pmod 7$. Comme $7 \equiv 0$ et $15 \equiv 1 \pmod 7$, on obtient $m \equiv 3 \pmod 7$. Ainsi $x \equiv 7 + 15 \times 3 = 52 \pmod{105}$.
**Étape 3 — Dépasser 2024.**
On cherche $52 + 105m > 2024$, soit $105m > 1972$, donc $m \ge 19$. Pour $m = 19$, $x = 52 + 1995 = 2047$. Vérification : $2047 \equiv 1 \pmod 3$, $2 \pmod 5$ et $3 \pmod 7$.

> **Conclusion.** Le plus petit entier strictement supérieur à $2024$ est $\boxed{2047}$.`,
    r`**Étape 1 — Analyser les propositions A et B.**
Le cours énonce que le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ a des solutions si et seulement si $a \equiv b \pmod{\operatorname{PGCD}(m,n)}$ : A est vraie. Lorsqu'il existe des solutions, elles forment une unique classe modulo $\operatorname{PPCM}(m,n)$ : B est vraie.
**Étape 2 — Réfuter les propositions C et D.**
Si $\operatorname{PGCD}(m,n) > 1$ et que le système est incompatible, il n'y a aucune solution : C est fausse. De plus, modulo $\operatorname{PPCM}(m,n)$, il n'y a qu'une seule classe de solutions, et non $\operatorname{PGCD}(m,n)$ : D est fausse.

> **Conclusion.** La proposition A est vraie et la proposition B est vraie ; la proposition C est fausse et la proposition D est fausse.`,
    r`**Étape 1 — Condition de compatibilité.**
$\operatorname{PGCD}(6,10) = 2$ : le système admet des solutions si et seulement si $a \equiv 1 \pmod 2$, donc $a$ impair. Les solutions sont alors uniques modulo $\operatorname{PPCM}(6,10) = 30$.
**Étape 2 — Substituer et diviser.**
On pose $x = 1 + 10k$. Alors $10k \equiv a - 1 \pmod 6$, soit $4k \equiv a - 1 \pmod 6$. Comme $a$ est impair, $a - 1 = 2t$ ; en divisant par $2$ : $2k \equiv t \pmod 3$.
**Étape 3 — Exprimer x en fonction de a.**
L'inverse de $2$ modulo $3$ est $2$, donc $k \equiv 2t = a - 1 \pmod 3$. Ainsi $x \equiv 1 + 10(a - 1) = 10a - 9 \pmod{30}$. Pour $a = 3$, on obtient $21$, qui vérifie bien $21 \equiv 3 \pmod 6$ et $21 \equiv 1 \pmod{10}$.

> **Conclusion.** La solution modulo $30$ est $\boxed{10a-9}$, soit [code]10*a-9[/code].`,
    r`**Étape 1 — Combiner les deux premières congruences.**
On pose $x = 1 + 6k$. Alors $1 + 6k \equiv 3 \pmod 8$, soit $6k \equiv 2 \pmod 8$. En divisant par $2$, $3k \equiv 1 \pmod 4$, donc $k \equiv 3 \pmod 4$. Ainsi $x \equiv 1 + 18 = 19 \pmod{24}$.
**Étape 2 — Reporter dans la troisième congruence.**
On écrit $x = 19 + 24m$. Alors $19 + 24m \equiv 4 \pmod 9$, soit $1 + 6m \equiv 4 \pmod 9$, donc $6m \equiv 3 \pmod 9$. En divisant par $3$, $2m \equiv 1 \pmod 3$, d'où $m \equiv 2 \pmod 3$.
**Étape 3 — Conclure et écarter les distracteurs.**
$x \equiv 19 + 24 \times 2 = 67 \pmod{72}$, car $\operatorname{PPCM}(6,8,9) = 72$. La proposition B est correcte ; A donne un module $216$ trop grand, C échoue modulo $8$ ($31 \equiv 7$) et D est faux puisque $67$ est solution.

> **Conclusion.** La bonne réponse est la proposition B : « $x \equiv 67 \pmod{72}$ ».`,
    r`**Étape 1 — Reconnaître des restes égaux à -1.**
On a $1 \equiv -1 \pmod 2$, $2 \equiv -1 \pmod 3$, $3 \equiv -1 \pmod 4$ et $4 \equiv -1 \pmod 5$. Le système équivaut donc à $n \equiv -1$ modulo $2$, $3$, $4$ et $5$.
**Étape 2 — Utiliser le PPCM.**
Les modules $2$, $3$, $4$ et $5$ ne sont pas deux à deux premiers entre eux, mais $n \equiv -1$ modulo chacun équivaut à $n \equiv -1 \pmod{\operatorname{PPCM}(2,3,4,5)}$, et $\operatorname{PPCM}(2,3,4,5) = 60$.
**Étape 3 — Trouver le plus petit entier positif.**
Ainsi $n \equiv 59 \pmod{60}$. Le plus petit entier strictement positif est $59$. Vérification : $59 = 2 \times 29 + 1 = 3 \times 19 + 2 = 4 \times 14 + 3 = 5 \times 11 + 4$.

> **Conclusion.** Le plus petit entier strictement positif solution est « 59 ».`,
    r`**Étape 1 — Traduire et combiner les deux premières congruences.**
L'énoncé donne $N \equiv 3 \pmod 7$, $N \equiv 5 \pmod{11}$ et $N \equiv 6 \pmod{13}$. On pose $N = 3 + 7k$. Alors $7k \equiv 2 \pmod{11}$. Comme $7 \times 8 \equiv 1 \pmod{11}$, $k \equiv 16 \equiv 5 \pmod{11}$, donc $N \equiv 38 \pmod{77}$.
**Étape 2 — Incorporer la troisième congruence.**
On écrit $N = 38 + 77m$. Alors $38 + 77m \equiv 6 \pmod{13}$. Comme $38 \equiv 77 \equiv -1 \pmod{13}$, on obtient $-1 - m \equiv 6 \pmod{13}$, d'où $m \equiv 6 \pmod{13}$. Ainsi $N \equiv 38 + 77 \times 6 = 500 \pmod{1001}$.
**Étape 3 — Choisir la solution dans l'intervalle.**
Entre $1000$ et $2000$, la seule valeur est $500 + 1001 = 1501$. On vérifie : $1501 \equiv 3 \pmod 7$, $5 \pmod{11}$ et $6 \pmod{13}$. A est hors intervalle, B et C échouent.

> **Conclusion.** La bonne réponse est la proposition D : « $N = 1501$ ».`,
    r`**Étape 1 — Combiner les deux premières congruences.**
On pose $x = 2 + 9k$. Alors $2 + 9k \equiv 3 \pmod{10}$, soit $9k \equiv 1 \pmod{10}$, donc $-k \equiv 1 \pmod{10}$ et $k \equiv 9 \pmod{10}$. Ainsi $x \equiv 2 + 81 = 83 \pmod{90}$.
**Étape 2 — Incorporer la troisième congruence.**
On écrit $x = 83 + 90m$. Alors $83 + 90m \equiv 4 \pmod{11}$. Or $83 \equiv 6$ et $90 \equiv 2 \pmod{11}$, donc $6 + 2m \equiv 4 \pmod{11}$, soit $2m \equiv 9 \pmod{11}$. L'inverse de $2$ modulo $11$ est $6$, donc $m \equiv 54 \equiv 10 \pmod{11}$.
**Étape 3 — Conclure et vérifier.**
$x \equiv 83 + 90 \times 10 = 983 \pmod{990}$. Vérification : $983 = 9 \times 109 + 2 = 10 \times 98 + 3 = 11 \times 89 + 4$. Comme $0 < 983 < 990$, c'est la plus petite solution positive.

> **Conclusion.** La plus petite solution positive est $\boxed{983}$.`,
  ],
  "exp-arithmetique-congruences-p10-s0": [
    r`**Étape 1 — Décomposer $45$ en puissances de $2$.**
  On a $45=32+13=2^5+8+4+1=2^5+2^3+2^2+2^0$. Les coefficients des puissances $2^4$ et $2^1$ sont nuls.

  **Étape 2 — Écrire les chiffres dans l'ordre décroissant.**
  On obtient donc $45=(101101)_2$.

  **Étape 3 — Vérifier par le calcul.**
  $1\times32+0\times16+1\times8+1\times4+0\times2+1\times1=32+8+4+1=45$. La proposition C est exacte.

  > **Conclusion.** La bonne réponse est la proposition C : « $(101101)_2$ ».`,
    r`**Étape 1 — Identifier les puissances de $2$ présentes.**
  Dans $(11011)_2$, les chiffres $1$ occupent les rangs $4$, $3$, $1$ et $0$ à partir de la droite.

  **Étape 2 — Calculer la somme.**
  La valeur décimale est $1\times2^4+1\times2^3+0\times2^2+1\times2^1+1\times2^0=16+8+2+1=27$.

  **Étape 3 — Vérifier.**
  On retrouve bien $27$ en additionnant les puissances de $2$ : $27=(11011)_2$.

  > **Conclusion.** La valeur décimale du nombre $(11011)_2$ est $\boxed{27}$.`,
    r`**Étape 1 — Interpréter le chiffre des unités.**
  En base $5$, le chiffre des unités $c_0$ est le reste de la division euclidienne de $120$ par $5$.

  **Étape 2 — Calculer ce reste.**
  On a $120=5\times24+0$, donc $c_0=0$. L'écriture en base $5$ de $120$ se termine bien par le chiffre $0$.

  **Étape 3 — Conclure.**
  Le reste étant nul, la réponse est « oui ».

  > **Conclusion.** L'écriture en base $5$ de $120$ se termine par $0$ : la réponse est « oui ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $2\,026$ par $6$.**
  On a $6\times337=2\,022$, donc $2\,026=6\times337+4$, avec $0\le4<6$.

  **Étape 2 — Lire le chiffre des unités.**
  Ce reste $4$ est précisément le chiffre des unités $c_0$ de l'écriture en base $6$.

  **Étape 3 — Vérifier.**
  On a bien $2\,026\equiv4\pmod6$, et $4$ est un chiffre autorisé en base $6$.

  > **Conclusion.** Le chiffre des unités de $2\,026$ en base $6$ est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler le principe de la division répétée.**
  Pour obtenir les chiffres de $N$ en base $b$, on écrit d'abord $N=bq_1+c_0$ avec $0\le c_0<b$ : le reste $c_0$ est le chiffre des unités.

  **Étape 2 — Écarter les autres propositions.**
  B échange quotient et reste. C utilise la base $10$ au lieu de la base $b$, ce qui ne donnerait pas les chiffres en base $b$. D inverse les rôles de $N$ et de $b$, division qui n'a aucun sens pour extraire un chiffre de $N$.

  **Étape 3 — Conclure.**
  La première opération correcte est la division de $N$ par $b$ dont on garde le reste.

  > **Conclusion.** La bonne réponse est la proposition A : « On divise $N$ par $b$ et on note $c_0$ le reste. ».`,
    r`**Étape 1 — Développer l'écriture en base $8$.**
  $(231)_8=2\times8^2+3\times8^1+1\times8^0=2\times64+3\times8+1$.

  **Étape 2 — Calculer.**
  On obtient $128+24+1=153$.

  **Étape 3 — Vérifier par divisions successives.**
  $153=8\times19+1$, puis $19=8\times2+3$ et $2=8\times0+2$ : les restes successifs donnent bien les chiffres $1$, $3$, $2$ à l'envers, donc $(231)_8$.

  > **Conclusion.** La valeur décimale de $(231)_8$ est $\boxed{153}$.`,
    r`**Étape 1 — Diviser $300$ par $7$.**
  On a $300=7\times42+6$, donc le chiffre des unités est $c_0=6$.

  **Étape 2 — Diviser le quotient $42$ par $7$.**
  On a $42=7\times6+0$, donc le coefficient de $7^1$ est $c_1=0$.

  **Étape 3 — Terminer et vérifier.**
  Enfin $6=7\times0+6$, donc $c_2=6$. Ainsi $300=(606)_7=6\times49+0\times7+6$. Le chiffre des septaines est bien $0$.

  > **Conclusion.** Le chiffre des septaines de $300$ en base $7$ est $\boxed{0}$.`,
    r`**Étape 1 — Développer l'écriture en base $b$.**
  Le nombre $(12)_b$ vaut $1\times b^1+2\times b^0$.

  **Étape 2 — Simplifier.**
  On obtient $b+2$. Comme $b\ge2$, le chiffre $2$ est bien un chiffre autorisé en base $b$.

  **Étape 3 — Vérifier sur un exemple.**
  Pour $b=10$, on retrouve $10+2=12$, ce qui est cohérent avec l'écriture décimale $12$.

  > **Conclusion.** La valeur décimale de $(12)_b$ est $\boxed{b+2}$.`,
    r`**Étape 1 — Justifier A et B.**
  Le cours affirme l'existence et l'unicité de l'écriture $N=c_kb^k+\cdots+c_0$ avec des chiffres compris entre $0$ et $b-1$. A et B sont vraies.

  **Étape 2 — Justifier C.**
  En réduisant l'égalité modulo $b$, tous les termes contenant $b$ disparaissent : $N\equiv c_0\pmod b$. Or $0\le c_0<b$, donc $c_0$ est bien le reste de la division euclidienne de $N$ par $b$. C est vraie.

  **Étape 3 — Réfuter D.**
  Le nombre de chiffres dépend de la taille de $N$ : par exemple $5=(101)_2$ a trois chiffres en base $2$, et non deux. D est fausse.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « L'écriture en base $b$ d'un entier $N\ge0$ est unique. », la proposition B : « Les chiffres d'une écriture en base $b$ appartiennent à $\{0\,;\,1\,;\,\ldots\,;\,b-1\}$. » et la proposition C : « Le chiffre des unités en base $b$ est le reste de la division euclidienne de $N$ par $b$. ».`,
    r`**Étape 1 — Utiliser la congruence de la base.**
  On a $4\equiv1\pmod3$. Donc $4^j\equiv1\pmod3$ pour tout $j\ge0$.

  **Étape 2 — Réduire le nombre modulo $3$.**
  $(203)_4=2\times4^2+0\times4+3\equiv2+0+3=5\equiv2\pmod3$. Comme le reste est $2$, le nombre n'est pas divisible par $3$.

  **Étape 3 — Vérifier.**
  En valeur décimale, $(203)_4=32+3=35$, et $35=3\times11+2$, ce qui confirme la réponse.

  > **Conclusion.** Le nombre $(203)_4$ n'est pas divisible par $3$ : la réponse est « non ».`,
    r`**Étape 1 — Diviser successivement par $3$.**
  $2\,026=3\times675+1$, puis $675=3\times225+0$, $225=3\times75+0$, $75=3\times25+0$, $25=3\times8+1$, $8=3\times2+2$, $2=3\times0+2$.

  **Étape 2 — Lire les chiffres.**
  En remontant les restes, $2\,026=(223001)_3$.

  **Étape 3 — Calculer la somme des chiffres.**
  La somme vaut $2+2+3+0+0+1=8$. On vérifie : $2\times729+2\times243+3\times27+1=1\,458+486+81+1=2\,026$.

  > **Conclusion.** La somme des chiffres de $2\,026$ en base $3$ est $\boxed{8}$.`,
    r`**Étape 1 — Exploiter $4\equiv1\pmod3$.**
  Pour tout entier $N=(c_k\cdots c_0)_4$, on a $N=\sum c_i4^i\equiv\sum c_i\pmod3$, car $4^i\equiv1\pmod3$.

  **Étape 2 — En déduire l'équivalence.**
  Ainsi $N\equiv c_0+c_1+\cdots+c_k\pmod3$. Donc $3\mid N$ si et seulement si $3\mid(c_0+c_1+\cdots+c_k)$. La proposition B est exacte.

  **Étape 3 — Éliminer les distracteurs.**
  A est fausse : $(12)_4=6$ est divisible par $3$ alors que son chiffre des unités $2$ ne l'est pas. C utilise le mauvais modulus, et D est fausse avec $(3)_4=3$, divisible par $3$ et contenant le chiffre $3$.

  > **Conclusion.** La bonne réponse est la proposition B : « La somme des chiffres en base $4$ doit être divisible par $3$. ».`,
    r`**Étape 1 — Traduire l'écriture (31) en base $b$.**
  Par définition de l'écriture en base $b$, on a $(31)_b=3\times b^1+1\times b^0=3b+1$. L'énoncé impose donc l'égalité $3b+1=16$.

  **Étape 2 — Résoudre l'équation.**
  On retranche $1$ aux deux membres : $3b=15$. En divisant par $3$, on obtient $b=5$.

  **Étape 3 — Vérifier les conditions.**
  Comme $b=5\ge2$, le chiffre $3$ est bien inférieur à $5$ et l'écriture $(31)_5$ a un sens. De plus $(31)_5=3\times5+1=16$, ce qui confirme la solution.

  > **Conclusion.** La base cherchée est $\boxed{5}$.`,
    r`**Étape 1 — Appliquer la règle de congruence.**
  En base $5$, on a $5\equiv1\pmod4$, donc chaque puissance $5^i$ est congrue à $1$ modulo $4$.

  **Étape 2 — Réduire le nombre.**
  $(444)_5=4\times5^2+4\times5+4\equiv4+4+4=12\equiv0\pmod4$. Le nombre est donc divisible par $4$.

  **Étape 3 — Vérifier.**
  En valeur décimale, $(444)_5=4\times25+4\times5+4=124=4\times31$, ce qui confirme la divisibilité.

  > **Conclusion.** Le nombre $(444)_5$ est divisible par $4$ : la réponse est « oui ».`,
    r`**Étape 1 — Développer l'écriture en base $b$.**
  Le nombre $(123)_b$ signifie que les chiffres $1$, $2$ et $3$ occupent respectivement les rangs $2$, $1$ et $0$. Ainsi $(123)_b=1\times b^2+2\times b^1+3\times b^0$.

  **Étape 2 — Simplifier l'expression.**
  Comme $b^0=1$, la valeur décimale est donc $b^2+2b+3$.

  **Étape 3 — Vérifier.**
  Pour $b=10$, on obtient $100+20+3=123$, ce qui correspond bien à l'écriture décimale $(123)_{10}$. Pour $b=4$, on trouve $16+8+3=27$, cohérent avec le chiffre $3$ autorisé en base $4$.

  > **Conclusion.** La valeur décimale de $(123)_b$ est $\boxed{b^2+2b+3}$.`,
    r`**Étape 1 — Calculer $3^{10}$.**
  On a $3^5=243$, donc $3^{10}=243^2=59\,049$.

  **Étape 2 — Décomposer en puissances de $2$.**
  On trouve $59\,049=32\,768+16\,384+8\,192+1\,024+512+128+32+8+1$, soit $2^{15}+2^{14}+2^{13}+2^{10}+2^9+2^7+2^5+2^3+2^0$.

  **Étape 3 — Compter les chiffres $1$.**
  L'écriture binaire obtenue est $1110011010101001$, qui comporte $9$ chiffres $1$ et des zéros ailleurs. La somme des chiffres vaut donc $9$.

  > **Conclusion.** La somme des chiffres de l'écriture binaire de $3^{10}$ est $\boxed{9}$.`,
    r`**Étape 1 — Majorer la somme des chiffres.**
  En base $3$, chaque chiffre vaut au plus $2$. Si l'écriture comporte $m$ chiffres, la somme des chiffres est donc au plus $2m$.

  **Étape 2 — En déduire un minorant de $m$.**
  La somme vaut $2\,026$, donc $2m\ge2\,026$, d'où $m\ge1\,013$.

  **Étape 3 — Montrer que la borne est atteinte.**
  L'entier dont l'écriture en base $3$ est formée de $1\,013$ chiffres tous égaux à $2$ a bien une somme de chiffres égale à $2\times1\,013=2\,026$. Le minimum est donc atteint.

  > **Conclusion.** Le nombre minimal de chiffres d'une telle écriture en base $3$ est $\boxed{1013}$.`,
    r`**Étape 1 — Développer $(121)_b$.**
  On a $(121)_b=1\times b^2+2\times b+1=b^2+2b+1$.

  **Étape 2 — Reconnaître une identité remarquable.**
  Cette expression est égale à $(b+1)^2$. Le nombre $(121)_b$ est donc le carré de l'entier $b+1$.

  **Étape 3 — Vérifier.**
  Pour $b=10$, $(121)_{10}=121=11^2$, et $b+1=11$. L'expression trouvée est cohérente.

  > **Conclusion.** L'entier dont $(121)_b$ est le carré est $\boxed{b+1}$.`,
    r`**Étape 1 — Justifier A et B avec le cours.**
  En base $10$, $10\equiv1\pmod9$, donc un entier est congru à la somme de ses chiffres modulo $9$ : A est vraie. De même, en base $4$, $4\equiv1\pmod3$, donc $N\equiv$ somme des chiffres modulo $3$ : B est vraie.

  **Étape 2 — Réfuter C.**
  Si $b\equiv1\pmod d$, alors $N\equiv c_0+c_1+\cdots+c_k\pmod d$ : la divisibilité dépend de toute la somme des chiffres, pas seulement de $c_0$. Par exemple en base $10$, $12$ est divisible par $3$ mais son chiffre des unités $2$ ne l'est pas. C est fausse.

  **Étape 3 — Réfuter D.**
  Si $b\equiv-1\pmod d$, les puissances de $b$ alternent entre $1$ et $-1$ modulo $d$ : $N\equiv c_0-c_1+c_2-\cdots\pmod d$, et non à la somme de tous les chiffres. D est fausse.

  > **Conclusion.** Les bonnes réponses sont la proposition A : « En base $10$, un entier est divisible par $9$ si et seulement si la somme de ses chiffres est divisible par $9$. » et la proposition B : « En base $4$, un entier est divisible par $3$ si et seulement si la somme de ses chiffres en base $4$ est divisible par $3$. ».`,
    r`**Étape 1 — Développer $N$ en base $b$.**
  On a $N=c_kb^k+\cdots+c_1b+c_0$. Comme $b\equiv1\pmod d$, on a $b^i\equiv1\pmod d$ pour tout $i$.

  **Étape 2 — Réduire modulo $d$.**
  Il vient $N\equiv c_k+\cdots+c_1+c_0\pmod d$. Ainsi $d\mid N$ équivaut à $d\mid(c_0+c_1+\cdots+c_k)$, ce qui est la proposition B.

  **Étape 3 — Éliminer les autres propositions.**
  A est fausse avec $N=12$ en base $10$ et $d=3$ : $N$ est divisible par $3$ mais pas $c_0=2$. C est trop forte et fausse avec le même exemple ($c_0=2$ non divisible par $3$). D est impossible car $b\equiv1\pmod d$ donne $b\equiv1\not\equiv0\pmod d$ puisque $d\ge2$.

  > **Conclusion.** La bonne réponse est la proposition B : « $d\mid(c_0+c_1+\cdots+c_k)$ ».`,
  ],
  "exp-arithmetique-congruences-p10-s1": [
    r`**Étape 1 — Effectuer la division euclidienne de $1\,000$ par $7$.**
On a $7\times142=994$, donc $1\,000=7\times142+8$.

**Étape 2 — Corriger pour obtenir un reste inférieur à $7$.**
Comme $8=7\times1+1$, on a en réalité $1\,000=7\times143+6$. Le reste est donc $6$, ce qui s'écrit aussi $1\,000\equiv-1\equiv6\pmod7$.

**Étape 3 — Vérifier.**
$7\times143=1\,001$, et $1\,001-1=1\,000$. Le reste $6$ est bien compris entre $0$ et $6$.

> **Conclusion.** Le reste de la division euclidienne de $1\,000$ par $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer les produits proposés.**
$7\times11\times17=77\times17=1\,309$ ; $7\times11\times13=77\times13=1\,001$ ; $7\times13\times17=91\times17=1\,547$ ; $11\times13\times17=143\times17=2\,431$.

**Étape 2 — Conclure.**
Seul le produit $7\times11\times13$ vaut $1\,001$, ce qui correspond à la proposition B.

**Étape 3 — Vérifier autrement.**
En divisant $1\,001$ successivement par $7$, $11$ et $13$, on obtient $1\,001=7\times143$, $143=11\times13$, donc la factorisation est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $7\times11\times13$ ».`,
    r`**Étape 1 — Diviser $1\,001$ par $11$.**
On sait que $11\times91=1\,001$.

**Étape 2 — Conclure.**
Le quotient est exact : $1\,001=11\times91$, donc $1\,001$ est divisible par $11$.

**Étape 3 — Vérifier avec la factorisation.**
Comme $1\,001=7\times11\times13$, le facteur $11$ apparaît bien dans le produit : la réponse est « oui ».

> **Conclusion.** L'entier $1\,001$ est divisible par $11$ : la réponse est « oui ».`,
    r`**Étape 1 — Effectuer la division euclidienne de $1\,000$ par $13$.**
On a $13\times76=988$, donc $1\,000=13\times76+12$.

**Étape 2 — Lire le reste.**
Le reste est $12$, qui est bien compris entre $0$ et $12$. Ainsi $1\,000\equiv-1\equiv12\pmod{13}$.

**Étape 3 — Vérifier.**
En ajoutant $12$ à $988$, on retrouve $1\,000$. De plus $1\,001=13\times77$, donc $1\,000$ est bien le multiple précédent diminué de $1$.

> **Conclusion.** Le reste de la division euclidienne de $1\,000$ par $13$ est $\boxed{12}$.`,
    r`**Étape 1 — Utiliser $1\,001=7\times11\times13$.**
Comme $1\,001$ est un multiple de $7$, on a $1\,001\equiv0\pmod7$. Or $1\,000=1\,001-1$.

**Étape 2 — Réduire modulo $7$.**
On obtient $1\,000\equiv0-1\equiv-1\equiv6\pmod7$.

**Étape 3 — Éliminer les autres propositions.**
La classe de $1\,000$ modulo $7$ n'est ni $0$ ni $1$ : ce sont les classes de $1\,001$ et de $1\,001+1$. La valeur $7$ n'est pas un reste possible modulo $7$. La seule proposition exacte est donc D.

> **Conclusion.** La bonne réponse est la proposition D : « $6$ ».`,
    r`**Étape 1 — Découper $456\,123$ en blocs de trois chiffres.**
À partir des unités, on lit $B_0=123$ et $B_1=456$.

**Étape 2 — Calculer la somme alternée.**
Comme $1\,000\equiv-1\pmod7$, on a $456\,123\equiv B_0-B_1=123-456=-333\pmod7$.

**Étape 3 — Réduire modulo $7$.**
On a $333=7\times47+4$, donc $-333\equiv-4\equiv3\pmod7$. Le reste est $3$. On vérifie que $456\,123=7\times65\,160+3$.

> **Conclusion.** Le reste de la division euclidienne de $456\,123$ par $7$ est $\boxed{3}$.`,
    r`**Étape 1 — Découper $7\,654\,321$ en blocs.**
À partir des unités : $B_0=321$, $B_1=654$ et $B_2=7$.

**Étape 2 — Calculer la somme alternée.**
Modulo $11$, on a $7\,654\,321\equiv B_0-B_1+B_2=321-654+7=-326$.

**Étape 3 — Réduire modulo $11$.**
Or $326=11\times29+7$, donc $-326\equiv-7\equiv4\pmod{11}$. Le reste est $4$. Vérification : $7\,654\,321=11\times695\,847+4$.

> **Conclusion.** Le reste de la division euclidienne de $7\,654\,321$ par $11$ est $\boxed{4}$.`,
    r`**Étape 1 — Utiliser la factorisation de $1\,001$.**
On a l'égalité $1\,001=7\times11\times13$. Le nombre $1\,001$ est donc le produit de $7$, de $11$ et de $13$.

**Étape 2 — Conclure sur la divisibilité.**
Comme chacun de ces facteurs divise le produit, $1\,001$ est divisible par $7$, par $11$ et par $13$ simultanément.

**Étape 3 — Vérifier.**
$1\,001=7\times143$, $1\,001=11\times91$ et $1\,001=13\times77$. Les trois divisions sont exactes.

> **Conclusion.** L'entier $1\,001$ est divisible par $7$, $11$ et $13$ : la réponse est « oui ».`,
    r`**Étape 1 — Écrire $5\,431\,982$ en blocs.**
À partir des unités : $B_0=982$ et $B_1=431$.

**Étape 2 — Appliquer le critère des blocs.**
Puisque $1\,000\equiv-1\pmod7$, modulo $11$ et modulo $13$, on a $N=B_0+1\,000B_1\equiv B_0-B_1=982-431$ modulo ces trois nombres.

**Étape 3 — Éliminer les distracteurs.**
$982+431$ correspondrait à $1\,000\equiv1$, ce qui est faux ; $-982-431$ et $431-982$ ont le mauvais signe ou échangent les blocs. La seule expression correcte est C.

> **Conclusion.** La bonne réponse est la proposition C : « $982-431$ ».`,
    r`**Étape 1 — Vérifier A et D.**
On a $7\times11\times13=77\times13=1\,001$, donc A est vraie. La somme des chiffres de $1\,001$ vaut $2$, qui n'est pas divisible par $9$ : D est fausse.

**Étape 2 — Vérifier B et C.**
Comme $1\,000=1\,001-1$ et que $1\,001$ est multiple de $7$, de $11$ et de $13$, on a $1\,000\equiv-1$ modulo $7$, modulo $11$ et modulo $13$. B et C sont donc vraies.

**Étape 3 — Conclure.**
Les trois affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On a $1\,001=7\times11\times13$. », la proposition B : « On a $1\,000\equiv-1\pmod7$. » et la proposition C : « On a $1\,000\equiv-1\pmod{13}$. ».`,
    r`**Étape 1 — Découper $12\,345\,678$ en blocs.**
À partir des unités : $B_0=678$, $B_1=345$ et $B_2=12$.

**Étape 2 — Calculer la somme alternée.**
Modulo $13$, on a $12\,345\,678\equiv B_0-B_1+B_2=678-345+12=345$.

**Étape 3 — Réduire modulo $13$.**
On a $13\times26=338$, donc $345=13\times26+7$. Le reste est $7$. En effet $12\,345\,678=13\times949\,668+7$.

> **Conclusion.** Le reste de la division euclidienne de $12\,345\,678$ par $13$ est $\boxed{7}$.`,
    r`**Étape 1 — Retrouver le critère par les blocs.**
En découpant un entier en blocs d'un chiffre, le critère des blocs de trois chiffres donne modulo $11$ la somme alternée des chiffres : $N\equiv c_0-c_1+c_2-c_3+\cdots\pmod{11}$.

**Étape 2 — Identifier la bonne condition.**
Ainsi $11\mid N$ si et seulement si cette somme alternée est divisible par $11$, ce qui est la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B est le critère de la somme des chiffres, valable pour $9$ et non pour $11$ (par exemple $29$ a pour somme $11$ mais n'est pas divisible par $11$). C est le critère pour $4$ ou $8$, et D n'a aucun sens : $121$ est divisible par $11$ mais le produit de ses chiffres vaut $2$.

> **Conclusion.** La bonne réponse est la proposition A : « La somme alternée de ses chiffres, en partant des unités, est divisible par $11$. ».`,
    r`**Étape 1 — Calculer la somme alternée des chiffres.**
Pour $N=12\,3d4$, en partant des unités : $4-d+3-2+1=6-d$.

**Étape 2 — Imposer la divisibilité par $11$.**
Le nombre $N$ est divisible par $11$ si et seulement si $6-d\equiv0\pmod{11}$. Comme $d$ est un chiffre entre $0$ et $9$, $6-d$ est compris entre $-3$ et $6$. Le seul multiple de $11$ possible est $0$, donc $d=6$.

**Étape 3 — Vérifier.**
On obtient $N=12\,364$, et $12\,364=11\times1\,124$. La somme alternée vaut bien $4-6+3-2+1=0$.

> **Conclusion.** Le chiffre manquant est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la congruence commune.**
On a $1\,001=7\times11\times13$, donc $1\,000\equiv-1\pmod7$, $1\,000\equiv-1\pmod{11}$ et $1\,000\equiv-1\pmod{13}$.

**Étape 2 — Appliquer aux blocs.**
Pour $N=B_0+1\,000B_1+1\,000^2B_2+\cdots$, la même réduction donne $N\equiv B_0-B_1+B_2-\cdots$ modulo $7$, modulo $11$ et modulo $13$. Un seul calcul de somme alternée permet donc de tester les trois diviseurs.

**Étape 3 — Conclure.**
La réponse est « oui » : c'est l'intérêt du choix de $1\,000$ et de la factorisation de $1\,001$.

> **Conclusion.** Le critère des blocs de trois chiffres teste simultanément la divisibilité par $7$, $11$ et $13$ : la réponse est « oui ».`,
    r`**Étape 1 — Développer $N$.**
On a $N=B_0+1\,000B_1$. Or $B_1=b$, donc $N=B_0+1\,000b$.

**Étape 2 — Calculer la différence demandée.**
$N-(B_0-B_1)=B_0+1\,000b-B_0+b=1\,001b$.

**Étape 3 — Interpréter.**
Comme $1\,001=7\times11\times13$, cette différence est divisible par $7$, $11$ et $13$ : $N$ a donc les mêmes restes que $B_0-B_1$ modulo ces trois nombres, ce qui justifie le critère des blocs.

> **Conclusion.** L'expression demandée est $\boxed{1001b}$.`,
    r`**Étape 1 — Écrire $10^3$ modulo $13$.**
On a $10^3=1\,000\equiv-1\pmod{13}$.

**Étape 2 — Décomposer l'exposant.**
$2\,026=3\times675+1$. Donc
$$10^{2\,026}=10^{3\times675+1}=\left(10^3\right)^{675}\times10\equiv(-1)^{675}\times10=-10\pmod{13}.$$

**Étape 3 — Donner le reste positif.**
Comme $-10\equiv3\pmod{13}$, le reste est $3$. On vérifie que $3$ est bien compris entre $0$ et $12$.

> **Conclusion.** Le reste de la division euclidienne de $10^{2\,026}$ par $13$ est $\boxed{3}$.`,
    r`**Étape 1 — Découper $12\,345\,678\,901$ en blocs.**
À partir des unités : $B_0=901$, $B_1=678$, $B_2=345$ et $B_3=12$.

**Étape 2 — Calculer la somme alternée.**
Modulo $13$, on a $N\equiv B_0-B_1+B_2-B_3=901-678+345-12=556$.

**Étape 3 — Réduire modulo $13$.**
On a $13\times42=546$, donc $556=13\times42+10$. Le reste est $10$.

> **Conclusion.** Le reste de la division euclidienne de $12\,345\,678\,901$ par $13$ est $\boxed{10}$.`,
    r`**Étape 1 — Caractériser les multiples communs.**
Comme $7$, $11$ et $13$ sont deux à deux premiers entre eux, un entier est divisible par les trois si et seulement s'il est divisible par leur produit $7\times11\times13=1\,001$.

**Étape 2 — Compter les multiples.**
Les entiers strictement positifs inférieurs ou égaux à $10\,000$ divisibles par $1\,001$ sont $1\,001\times k$ avec $1\le k\le\left\lfloor10\,000/1\,001\right\rfloor$.

**Étape 3 — Encadrer le quotient.**
On a $1\,001\times9=9\,009\le10\,000$ et $1\,001\times10=10\,010>10\,000$. Il y a donc exactement $9$ tels entiers, de $1\,001$ à $9\,009$.

> **Conclusion.** Il existe $\boxed{9}$ entiers strictement positifs inférieurs ou égaux à $10\,000$ divisibles à la fois par $7$, $11$ et $13$.`,
    r`**Étape 1 — Réduire la base modulo $7$.**
On a $1\,000\equiv-1\pmod7$, donc $1\,000^{2\,026}\equiv(-1)^{2\,026}=1\pmod7$, car l'exposant est pair.

**Étape 2 — Ajouter $1$ et conclure.**
Ainsi $1\,000^{2\,026}+1\equiv1+1=2\pmod7$. Le reste modulo $7$ est $2$, et non $0$ : l'entier n'est pas divisible par $7$.

**Étape 3 — Vérifier la parité.**
$2\,026$ est pair, donc $(-1)^{2\,026}=1$ ; avec un exposant impair on aurait obtenu $0$. La parité de l'exposant est donc bien l'élément décisif.

> **Conclusion.** L'entier $1\,000^{2\,026}+1$ n'est pas divisible par $7$ : la réponse est « non ».`,
    r`**Étape 1 — Appliquer le critère de $11$ à chaque nombre.**
Pour $9\,372$ : $2-7+3-9=-11$, divisible par $11$, donc $9\,372$ est divisible par $11$. Pour $8\,515$ : $5-1+5-8=1$, non divisible par $11$. Pour $7\,623$ : $3-2+6-7=0$, divisible par $11$, donc $7\,623$ l'est aussi. Pour $5\,432$ : $2-3+4-5=-2$, non divisible par $11$.

**Étape 2 — Confirmer par les quotients.**
$9\,372=11\times852$ et $7\,623=11\times693$. En revanche $8\,515=11\times774+1$ et $5\,432=11\times493+9$.

**Étape 3 — Conclure.**
Les nombres divisibles par $11$ sont $9\,372$ et $7\,623$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $9\,372$ » et la proposition C : « $7\,623$ ».`,
  ],
  "exp-arithmetique-congruences-p10-s2": [
    r`**Étape 1 — Calculer les puissances successives de $2$ modulo $5$.**
$2^1=2\not\equiv1$, $2^2=4\not\equiv1$, $2^3=8\equiv3\not\equiv1$ et $2^4=16\equiv1\pmod5$.

**Étape 2 — Identifier le plus petit exposant.**
Les exposants $1$, $2$ et $3$ ne conviennent pas, tandis que $k=4$ donne $2^4\equiv1\pmod5$. L'ordre de $2$ modulo $5$ est donc $4$.

**Étape 3 — Vérifier.**
On a bien $2^4=16=5\times3+1$. L'ordre $4$ est bien compris entre $1$ et $5$, conformément au théorème.

> **Conclusion.** L'ordre de $2$ modulo $5$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les puissances de $3$ modulo $7$.**
$3^1=3$, $3^2=9\equiv2$, $3^3\equiv2\times3=6\equiv-1$, $3^4\equiv-3\equiv4$, $3^5\equiv4\times3=12\equiv5$ et $3^6\equiv5\times3=15\equiv1\pmod7$.

**Étape 2 — Vérifier la minimalité.**
Aucune des valeurs $3^1,3^2,3^3,3^4,3^5$ n'est congrue à $1$ modulo $7$. Le plus petit exposant positif donnant $1$ est donc $6$.

**Étape 3 — Interpréter.**
La suite des restes de $3^m$ modulo $7$ vaut $1,3,2,6,4,5,1,\ldots$ : elle est périodique de période $6$ dès le départ.

> **Conclusion.** L'ordre de $3$ modulo $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Écrire la division de l'exposant.**
On a $m=qk+s$ avec $0\le s<k$. Donc $a^m=a^{qk+s}=(a^k)^q\times a^s$.

**Étape 2 — Utiliser $a^k\equiv1\pmod n$.**
Comme $a^k\equiv1\pmod n$, on a $(a^k)^q\equiv1^q=1\pmod n$, d'où $a^m\equiv a^s\pmod n$. La proposition C est exacte.

**Étape 3 — Éliminer les distracteurs.**
A donne $a^k\equiv1$ et non $a^m$ en général ; B remplace l'exposant par le quotient $q$ ; D retire seulement $k$ à l'exposant, ce qui ne réduit pas modulo $k$. Seule la réduction de l'exposant modulo $k$ est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $a^s$ ».`,
    r`**Étape 1 — Calculer les premiers restes.**
On a $2^0=1\equiv1$, $2^1=2$, $2^2=4$ et $2^3=8\equiv1\pmod7$.

**Étape 2 — Observer la répétition.**
Les restes sont $1,2,4,1,2,4,\ldots$ : dès l'exposant $0$, on retrouve le même motif de longueur $3$. Comme $2^3\equiv1\pmod7$, on a $2^{m+3}\equiv2^m\pmod7$ pour tout $m\ge0$.

**Étape 3 — Conclure.**
La suite est bien périodique de période $3$ dès le départ, et $3$ est le plus petit exposant positif tel que $2^k\equiv1$.

> **Conclusion.** La suite des restes de $2^m$ modulo $7$ est périodique de période $3$ dès le départ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer $4$ modulo $5$.**
On a $4\equiv-1\pmod5$. Donc $4^1\equiv-1\equiv4\not\equiv1\pmod5$.

**Étape 2 — Calculer le carré.**
$4^2=16\equiv1\pmod5$. Ainsi le plus petit entier $k\ge1$ tel que $4^k\equiv1\pmod5$ est $k=2$.

**Étape 3 — Vérifier.**
La suite des restes de $4^m$ modulo $5$ est $1,4,1,4,\ldots$, de période $2$. La réponse est donc « deux », c'est-à-dire $2$.

> **Conclusion.** L'ordre de $4$ modulo $5$ est « deux », soit $\boxed{2}$.`,
    r`**Étape 1 — Tester le premier exposant.**
On a $3^1=3\not\equiv1\pmod8$.

**Étape 2 — Tester l'exposant $2$.**
$3^2=9=8\times1+1$, donc $3^2\equiv1\pmod8$. Le plus petit exposant positif convenable est donc $2$.

**Étape 3 — Vérifier.**
La suite des restes de $3^m$ modulo $8$ vaut $1,3,1,3,\ldots$ : elle est périodique de période $2$ dès le départ, et $\operatorname{PGCD}(3,8)=1$ permet bien d'appliquer le théorème.

> **Conclusion.** L'ordre de $3$ modulo $8$ est $\boxed{2}$.`,
    r`**Étape 1 — Trouver la période de $2$ modulo $7$.**
On a $2^3=8\equiv1\pmod7$, tandis que $2^1=2$ et $2^2=4$ ne sont pas congrus à $1$. L'ordre de $2$ modulo $7$ est donc $3$.

**Étape 2 — Réduire l'exposant $100$ modulo $3$.**
On a $100=3\times33+1$. D'après le cours, $2^{100}\equiv2^1\pmod7$.

**Étape 3 — Conclure.**
Le reste de $2^{100}$ par $7$ est donc $2$. On vérifie que $100\equiv1\pmod3$, ce qui redonne bien $2^1=2$.

> **Conclusion.** Le reste de la division euclidienne de $2^{100}$ par $7$ est $\boxed{2}$.`,
    r`**Étape 1 — Compter les objets et les tiroirs.**
On considère les $n+1$ entiers $a^0,a^1,\ldots,a^n$. Modulo $n$, il n'existe que $n$ restes possibles : $0,1,\ldots,n-1$.

**Étape 2 — Appliquer le principe des tiroirs.**
Comme $n+1>n$, deux de ces entiers au moins ont le même reste modulo $n$ : il existe $0\le i<j\le n$ tels que $a^i\equiv a^j\pmod n$. C'est la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B contredit le principe des tiroirs. C est faux car $\operatorname{PGCD}(a,n)=1$ interdit $a^i\equiv0\pmod n$. D est faux : le théorème donne seulement l'existence d'un ordre $k\le n$, pas nécessairement égal à $n$.

> **Conclusion.** La bonne réponse est la proposition A : « Il existe deux exposants distincts $i$ et $j$ tels que $a^i\equiv a^j\pmod n$. ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Soit $d$ un diviseur commun de $a^i$ et de $n$. Alors $d$ divise $n$ et $d$ divise $a^i$. Comme $d$ divise $a^i$, il divise aussi $a$ si $i\ge1$ (car $a^i=a\times a^{i-1}$).

**Étape 2 — Utiliser l'hypothèse.**
Ainsi tout diviseur commun de $a^i$ et $n$ divise aussi $a$ et $n$. Or $\operatorname{PGCD}(a,n)=1$, donc $d=1$. Pour $i=0$, $a^0=1$ et $\operatorname{PGCD}(1,n)=1$.

**Étape 3 — Conclure.**
On a bien $\operatorname{PGCD}(a^i,n)=1$ pour tout $i\ge0$. C'est cette propriété qui permet de simplifier par $a^i$ modulo $n$ dans la démonstration du théorème.

> **Conclusion.** On a bien $\operatorname{PGCD}(a^i,n)=1$ pour tout $i\ge0$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer les puissances de $2$ modulo $9$.**
$2^1=2$, $2^2=4$, $2^3=8\equiv-1$, $2^4\equiv-2\equiv7$, $2^5\equiv7\times2=14\equiv5$ et $2^6\equiv5\times2=10\equiv1\pmod9$.

**Étape 2 — Vérifier qu'aucun exposant plus petit ne convient.**
Les restes obtenus pour $k=1,2,3,4,5$ sont $2,4,8,7,5$, tous différents de $1$. Le premier exposant donnant $1$ est donc $6$.

**Étape 3 — Interpréter.**
La suite des restes est $1,2,4,8,7,5,1,\ldots$ : sa période est $6$. On vérifie aussi que $\operatorname{PGCD}(2,9)=1$.

> **Conclusion.** L'ordre de $2$ modulo $9$ est $\boxed{6}$.`,
    r`**Étape 1 — Calculer les puissances de $2$ modulo $11$.**
$2^1=2$, $2^2=4$, $2^3=8$, $2^4=16\equiv5$, $2^5=32\equiv-1\equiv10\pmod{11}$.

**Étape 2 — En déduire $2^{10}$.**
En élevant au carré, $2^{10}\equiv(-1)^2=1\pmod{11}$. Aucun des exposants $1,2,3,4,5$ ne donne $1$.

**Étape 3 — Vérifier la minimalité.**
Pour $k=6,7,8,9$, on a $2^k\equiv-2^{k-5}\pmod{11}$, donc ces restes valent $-2,-4,-8,-5$, aucun n'est égal à $1$. Le plus petit exposant convenable est donc $10$.

> **Conclusion.** L'ordre de $2$ modulo $11$ est $\boxed{10}$.`,
    r`**Étape 1 — Déterminer la période de $3$ modulo $7$.**
On a $3^3=27\equiv6\equiv-1\pmod7$, donc $3^6\equiv1\pmod7$. Les puissances $3^1,3^2,\ldots,3^5$ modulo $7$ valent $3,2,6,4,5$, aucune n'est $1$. L'ordre est donc $6$.

**Étape 2 — Réduire l'exposant $2\,026$ modulo $6$.**
On a $2\,026=6\times337+4$, donc $3^{2\,026}\equiv3^4\pmod7$.

**Étape 3 — Calculer le reste.**
$3^4=81=7\times11+4$, donc $3^{2\,026}\equiv4\pmod7$. Le reste est $4$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2\,026}$ par $7$ est $\boxed{4}$.`,
    r`**Étape 1 — Justifier A et C.**
Par définition, l'ordre est le plus petit $k\ge1$ tel que $a^k\equiv1\pmod n$ : A est vraie. Dans la démonstration du cours, on obtient $a^{j-i}\equiv1\pmod n$ avec $1\le j-i\le n$, donc l'ordre, plus petit exposant positif, vérifie $1\le k\le j-i\le n$ : C est vraie.

**Étape 2 — Justifier B.**
Soit $k$ l'ordre de $a$ modulo $n$ et $m$ un entier tel que $a^m\equiv1\pmod n$. Écrivons $m=qk+s$ avec $0\le s<k$. Alors $a^m\equiv a^s\pmod n$, donc $a^s\equiv1\pmod n$. Par minimalité de $k$, on ne peut pas avoir $1\le s<k$, donc $s=0$ : $k\mid m$. B est vraie.

**Étape 3 — Réfuter D.**
Pour $a=2$ et $n=7$, on a $2^3=8\equiv1\pmod7$, donc l'ordre vaut $3$ et non $7$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ordre de $a$ modulo $n$ est le plus petit entier $k\ge1$ tel que $a^k\equiv1\pmod n$. », la proposition B : « Si $k$ est l'ordre de $a$ modulo $n$ et si $a^m\equiv1\pmod n$, alors $k\mid m$. » et la proposition C : « L'ordre de $a$ modulo $n$ est un entier compris entre $1$ et $n$. ».`,
    r`**Étape 1 — Revenir à la démonstration du cours.**
Le principe des tiroirs fournit $a^i\equiv a^j\pmod n$ avec $0\le i<j\le n$. On simplifie par $a^i$, qui est premier avec $n$, pour obtenir $a^{j-i}\equiv1\pmod n$.

**Étape 2 — Encadrer la période.**
L'entier $k=j-i$ est un exposant strictement positif. De plus $j\le n$ et $i\ge0$, donc $1\le k=j-i\le n$.

**Étape 3 — Conclure.**
La période $k$ obtenue vérifie bien $1\le k\le n$ : la réponse est « oui ». L'ordre de $a$ modulo $n$, plus petit que ce $k$, vérifie aussi cet encadrement.

> **Conclusion.** La période $k$ obtenue vérifie toujours $1\le k\le n$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer les premières puissances de $3$ modulo $13$.**
$3^1=3\not\equiv1$ et $3^2=9\not\equiv1\pmod{13}$.

**Étape 2 — Calculer la puissance suivante.**
$3^3=27=13\times2+1$, donc $3^3\equiv1\pmod{13}$. Le plus petit exposant positif convenable est donc $3$.

**Étape 3 — Vérifier.**
La suite des restes de $3^m$ modulo $13$ commence par $1,3,9,1,\ldots$ : elle est périodique de période $3$ dès le départ. Comme $3$ et $13$ sont premiers entre eux, le théorème s'applique.

> **Conclusion.** L'ordre de $3$ modulo $13$ est $\boxed{3}$.`,
    r`**Étape 1 — Remarquer une puissance simple de $2$.**
On sait que $2^5=32=31+1$, donc $2^5\equiv1\pmod{31}$.

**Étape 2 — Vérifier la minimalité.**
Pour $k=1,2,3,4$, on a respectivement $2^k\equiv2,4,8,16\pmod{31}$. Aucune de ces valeurs n'est égale à $1$. Le plus petit exposant positif tel que $2^k\equiv1\pmod{31}$ est donc $5$.

**Étape 3 — Conclure.**
L'ordre de $2$ modulo $31$ vaut $5$, et $\operatorname{PGCD}(2,31)=1$ : le théorème d'existence s'applique bien.

> **Conclusion.** L'ordre de $2$ modulo $31$ est $\boxed{5}$.`,
    r`**Étape 1 — Déterminer la période de $7$ modulo $9$.**
$7^1=7$, $7^2=49\equiv4\pmod9$ et $7^3\equiv4\times7=28\equiv1\pmod9$. Comme $7\not\equiv1$ et $7^2\equiv4\not\equiv1$, l'ordre de $7$ modulo $9$ est $3$.

**Étape 2 — Réduire l'exposant $2\,026$ modulo $3$.**
La somme des chiffres de $2\,026$ est $10$, donc $2\,026\equiv1\pmod3$. Plus précisément, $2\,026=3\times675+1$.

**Étape 3 — Calculer le reste.**
Ainsi $7^{2\,026}\equiv7^1=7\pmod9$. Le reste de la division euclidienne est donc $7$.

> **Conclusion.** Le reste de la division euclidienne de $7^{2\,026}$ par $9$ est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer le théorème lorsque $n$ est impair.**
Si $n$ est impair, alors $2$ et $n$ sont premiers entre eux. Le théorème du cours donne l'existence d'un entier $k\ge1$ tel que $2^k\equiv1\pmod n$, et la suite des restes est périodique de période $k$ dès le départ.

**Étape 2 — Montrer que $n$ pair ne convient pas.**
Si $n$ est pair, supposons la suite périodique dès le départ. Il existerait $k\ge1$ tel que $2^k\equiv1\pmod n$, donc $n\mid(2^k-1)$. Mais $2^k-1$ est impair, tandis que $n$ est pair : c'est impossible. En effet, $2^m$ modulo $n$ reste pair pour $m\ge1$ et ne peut jamais redonner le reste initial $1$.

**Étape 3 — Conclure.**
La périodicité dès le départ équivaut donc à $n$ impair, ce qui est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « Lorsque $n$ est impair. ».`,
    r`**Étape 1 — Montrer que $10$ est une période.**
On a $2^{10}=1\,024=1\,023+1$, donc $2^{10}\equiv1\pmod{1\,023}$.

**Étape 2 — Vérifier qu'aucun exposant plus petit ne convient.**
Soit $1\le k<10$. Alors $1\le2^k-1<2^{10}-1=1\,023$. Un nombre strictement compris entre $0$ et $1\,023$ ne peut pas être divisible par $1\,023$. Donc $2^k\not\equiv1\pmod{1\,023}$.

**Étape 3 — Conclure.**
Le plus petit exposant positif tel que $2^k\equiv1\pmod{1\,023}$ est donc $10$. La réponse est « oui ».

> **Conclusion.** L'ordre de $2$ modulo $2^{10}-1$ est bien égal à $10$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et C.**
Si $a^k\equiv1\pmod n$, alors $a^{m+k}=a^m\times a^k\equiv a^m\pmod n$ : A est vraie. Pour C, si $j\ge i$, on a $a^j-a^i=a^i(a^{j-i}-1)$. Comme $\operatorname{PGCD}(a^i,n)=1$, on a $n\mid(a^j-a^i)$ si et seulement si $n\mid(a^{j-i}-1)$, donc $a^j\equiv a^i\pmod n$ équivaut à $a^{j-i}\equiv1\pmod n$ : C est vraie.

**Étape 2 — Réfuter B et D.**
Pour $a=2$ et $n=5$, l'ordre vaut $4$, qui ne divise pas $5$ : B est fausse. Le même exemple montre que l'ordre $4$ n'est pas égal à $n=5$ : D est fausse.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a^k\equiv1\pmod n$, alors $a^{m+k}\equiv a^m\pmod n$ pour tout $m\ge0$. » et la proposition C : « Pour $j\ge i$, on a $a^j\equiv a^i\pmod n$ si et seulement si $a^{j-i}\equiv1\pmod n$. ».`,
  ],
  "exp-arithmetique-congruences-p10-s3": [
    r`**Étape 1 — Rappeler le second point du théorème.**
Le petit théorème de Fermat énonce que si $p$ est premier et si $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$.

**Étape 2 — Identifier la proposition correcte.**
C'est exactement la proposition A. Les hypothèses « $p$ premier » et « $p\nmid a$ » sont toutes les deux indispensables.

**Étape 3 — Éliminer les distracteurs.**
B et C sont fausses : $a^p$ et $a^{p-1}$ ne sont pas divisibles par $p$ puisque $p\nmid a$. D est fausse en général : pour $p=5$ et $a=2$, $a^{p-2}=2^3=8\equiv3\not\equiv1\pmod5$. L'exposant $p-2$ donne l'inverse de $a$, pas $1$.

> **Conclusion.** La bonne réponse est la proposition A : « $a^{p-1}\equiv1\pmod p$ ».`,
    r`**Étape 1 — Vérifier les hypothèses de Fermat.**
$p=5$ est un nombre premier et $5$ ne divise pas $2$. Le petit théorème de Fermat donne donc $2^{5-1}=2^4\equiv1\pmod5$.

**Étape 2 — Vérifier par le calcul direct.**
On a $2^4=16$ et $16=5\times3+1$. Le reste de la division euclidienne de $16$ par $5$ est donc $1$.

**Étape 3 — Conclure.**
Les deux méthodes concordent : le reste est $1$.

> **Conclusion.** Le reste de la division euclidienne de $2^4$ par $5$ est $\boxed{1}$.`,
    r`**Étape 1 — Utiliser le premier point du théorème.**
$p=3$ est premier. Le premier point de Fermat affirme que pour tout entier $a$, $a^3\equiv a\pmod3$. Avec $a=5$, on obtient $5^3\equiv5\pmod3$.

**Étape 2 — Réduire modulo $3$.**
Or $5=3\times1+2$, donc $5\equiv2\pmod3$. Ainsi $5^3\equiv2\pmod3$.

**Étape 3 — Vérifier directement.**
$5^3=125=3\times41+2$, le reste est bien $2$.

> **Conclusion.** Le reste de la division euclidienne de $5^3$ par $3$ est $\boxed{2}$.`,
    r`**Étape 1 — Se placer modulo $2$.**
Tout entier $a$ est soit pair, soit impair. Modulo $2$, il n'y a donc que deux cas : $a\equiv0$ ou $a\equiv1$.

**Étape 2 — Vérifier chaque cas.**
Si $a\equiv0\pmod2$, alors $a^2\equiv0\equiv a\pmod2$. Si $a\equiv1\pmod2$, alors $a^2\equiv1\equiv a\pmod2$.

**Étape 3 — Conclure.**
Dans les deux cas, $a^2\equiv a\pmod2$ : c'est le premier point de Fermat pour $p=2$. La réponse est « oui ».

> **Conclusion.** Pour tout entier $a$, on a $a^2\equiv a\pmod2$ : la réponse est « oui ».`,
    r`**Étape 1 — Utiliser le premier point du théorème.**
Le petit théorème de Fermat affirme que pour tout entier $a$ et tout nombre premier $p$, $a^p\equiv a\pmod p$. C'est la proposition C.

**Étape 2 — Éliminer A et D.**
A et D sont fausses sans l'hypothèse $p\nmid a$ : avec $p=3$ et $a=3$, on a $a^{p-1}=3^2=9\equiv0$ et $a^p=27\equiv0$, et non $1$.

**Étape 3 — Éliminer B.**
B est fausse en général : avec $p=3$ et $a=2$, $p$ ne divise pas $a$. Le théorème n'affirme la divisibilité par $p$ de $a$ que dans le cas particulier où $a$ est multiple de $p$.

> **Conclusion.** La bonne réponse est la proposition C : « $a^p\equiv a\pmod p$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$11$ est premier et $11$ ne divise pas $2$. Le second point du petit théorème de Fermat s'applique avec $p=11$ et $a=2$.

**Étape 2 — Appliquer le théorème.**
On obtient $2^{11-1}=2^{10}\equiv1\pmod{11}$.

**Étape 3 — Vérifier.**
On peut contrôler que $2^{10}=1\,024=11\times93+1$. Le reste est donc bien $1$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $11$ est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$13$ est un nombre premier et $13$ ne divise pas $3$. On applique le petit théorème de Fermat avec $p=13$ et $a=3$.

**Étape 2 — Appliquer le théorème.**
Il vient $3^{13-1}=3^{12}\equiv1\pmod{13}$.

**Étape 3 — Vérifier.**
On a $3^6=729=13\times56+1$, donc $3^{12}\equiv1^2=1\pmod{13}$. Le reste est bien $1$.

> **Conclusion.** Le reste de la division euclidienne de $3^{12}$ par $13$ est $\boxed{1}$.`,
    r`**Étape 1 — Mettre $a$ en facteur.**
Les deux termes $a^7$ et $a$ contiennent le facteur $a$. Ainsi $a^7-a=a\times a^6-a\times1$.

**Étape 2 — Écrire la forme factorisée.**
On obtient $a^7-a=a(a^6-1)$.

**Étape 3 — Vérifier et interpréter.**
En développant, $a(a^6-1)=a^7-a$. Cette factorisation est celle utilisée dans la démonstration du second point de Fermat pour $p=7$ : si $7\nmid a$, le facteur $a^6-1$ est divisible par $7$.

> **Conclusion.** La forme factorisée est $\boxed{a(a^6-1)}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$p=7$ est bien premier. En revanche, $7$ divise $a=14$, donc la condition $p\nmid a$ du second point du théorème n'est pas vérifiée.

**Étape 2 — Calculer modulo $7$.**
Comme $14\equiv0\pmod7$, on a $14^6\equiv0^6=0\pmod7$.

**Étape 3 — Conclure.**
On n'a pas $14^6\equiv1\pmod7$ : l'affirmation est fausse. Le théorème ne s'applique pas lorsque $p\mid a$.

> **Conclusion.** On n'a pas $14^6\equiv1\pmod7$ : la réponse est « non ».`,
    r`**Étape 1 — Examiner le couple A.**
$p=5$ est premier et $5\nmid7$, donc $7^{5-1}=7^4\equiv1\pmod5$. A convient.

**Étape 2 — Examiner B et D.**
Pour B, $p=7$ divise $a=7$ : l'hypothèse $p\nmid a$ échoue. Pour D, $p=9$ n'est pas premier ($9=3\times3$) : l'hypothèse « $p$ premier » échoue, et d'ailleurs $2^8=256\equiv4\not\equiv1\pmod9$.

**Étape 3 — Examiner C.**
$p=11$ est premier et $11\nmid3$, donc $3^{10}\equiv1\pmod{11}$. C convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $p=5$ et $a=7$ » et la proposition C : « $p=11$ et $a=3$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$101$ est un nombre premier et $101$ ne divise pas $2$. Le petit théorème de Fermat donne $2^{100}\equiv1\pmod{101}$.

**Étape 2 — Décomposer l'exposant.**
On a $102=100+2$, donc $2^{102}=2^{100}\times2^2\equiv1\times4=4\pmod{101}$.

**Étape 3 — Conclure.**
Comme $4<101$, le reste de la division euclidienne est directement $4$.

> **Conclusion.** Le reste de la division euclidienne de $2^{102}$ par $101$ est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $7$.**
$7$ est premier et $7$ ne divise pas $3$, donc $3^{7-1}=3^6\equiv1\pmod7$.

**Étape 2 — Réduire l'exposant modulo $6$.**
On a $1\,000\,000=6\times166\,666+4$. Donc $3^{1\,000\,000}\equiv3^4\pmod7$.

**Étape 3 — Calculer le reste.**
$3^4=81=7\times11+4$, donc $3^{1\,000\,000}\equiv4\pmod7$. Le reste est $4$.

> **Conclusion.** Le reste de la division euclidienne de $3^{1\,000\,000}$ par $7$ est $\boxed{4}$.`,
    r`**Étape 1 — Écrire l'identité du binôme.**
Pour $1\le k\le p-1$, on a $k!\binom pk=p(p-1)\cdots(p-k+1)$. Le membre de droite est un produit contenant $p$, donc il est divisible par $p$.

**Étape 2 — Montrer que $k!$ n'est pas divisible par $p$.**
Les facteurs de $k!$ sont $1,2,\ldots,k$, tous strictement inférieurs à $p$. Comme $p$ est premier, aucun de ces facteurs n'est divisible par $p$, donc $k!$ n'est pas divisible par $p$.

**Étape 3 — Appliquer le lemme d'Euclide.**
Comme $p\mid k!\binom pk$ et $p\nmid k!$, le lemme d'Euclide donne $p\mid\binom pk$. C'est la proposition A. Les autres propositions sont fausses : $\binom pk$ n'est pas toujours premier, $k!$ n'est pas divisible par $p$, et le cas $a=1$ ne prouve rien pour les autres $a$.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $k!$ n'est pas divisible par $p$ et que $p$ divise $k!\binom pk$. ».`,
    r`**Étape 1 — Traiter le cas $a<0$.**
Écrivons $a=-b$ avec $b>0$. Si $p$ est impair, alors $(-b)^p=-b^p$. Or $b^p\equiv b\pmod p$ par le premier point pour $b>0$, donc $(-b)^p\equiv-b=a\pmod p$.

**Étape 2 — Traiter le cas $p=2$.**
Si $p=2$, on vérifie directement que $a^2\equiv a\pmod2$ pour tout entier $a$ : un carré et l'entier lui-même ont la même parité.

**Étape 3 — Conclure.**
Dans tous les cas, $a^p\equiv a\pmod p$ pour tout entier relatif $a$. La réponse est « oui ».

> **Conclusion.** L'égalité $a^p\equiv a\pmod p$ reste vraie pour tout entier relatif $a$ : la réponse est « oui ».`,
    r`**Étape 1 — Appliquer le premier point de Fermat.**
$p=5$ est premier et $a=-3$ est un entier relatif. Le premier point, valable pour tout entier, donne $(-3)^5\equiv-3\pmod5$.

**Étape 2 — Donner le reste positif.**
Modulo $5$, on a $-3\equiv5-3=2$. Le reste est donc $2$.

**Étape 3 — Vérifier directement.**
$(-3)^5=-243$. Or $-243=5\times(-49)+2$, donc le reste de la division euclidienne est bien $2$.

> **Conclusion.** Le reste de la division euclidienne de $(-3)^5$ par $5$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $13$.**
$13$ est premier et $13$ ne divise pas $2$, donc $2^{12}\equiv1\pmod{13}$.

**Étape 2 — Réduire l'exposant modulo $12$.**
$2\,026=12\times168+10$, donc $2^{2\,026}\equiv2^{10}\pmod{13}$.

**Étape 3 — Calculer $2^{10}$ modulo $13$.**
On a $2^{10}=1\,024$ et $13\times78=1\,014$, donc $1\,024\equiv10\pmod{13}$. Le reste est $10$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2\,026}$ par $13$ est $\boxed{10}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $11$.**
$11$ est premier et $11\nmid5$, donc $5^{10}\equiv1\pmod{11}$.

**Étape 2 — Réduire l'exposant modulo $10$.**
On a $2\,026=10\times202+6$, donc $5^{2\,026}\equiv5^6\pmod{11}$.

**Étape 3 — Calculer $5^6$ modulo $11$.**
$5^2=25\equiv3$, $5^4\equiv3^2=9$ et $5^6\equiv9\times3=27\equiv5\pmod{11}$. Le reste est $5$.

> **Conclusion.** Le reste de la division euclidienne de $5^{2\,026}$ par $11$ est $\boxed{5}$.`,
    r`**Étape 1 — Factoriser $a^p-a$.**
Par le premier point, $p\mid(a^p-a)$. Or $a^p-a=a(a^{p-1}-1)$.

**Étape 2 — Utiliser les hypothèses.**
Ainsi $p\mid a(a^{p-1}-1)$. Comme $p$ est premier et que $p\nmid a$, le lemme d'Euclide s'applique : $p$ divise le second facteur $a^{p-1}-1$.

**Étape 3 — Conclure et éliminer les distracteurs.**
On obtient $a^{p-1}\equiv1\pmod p$, ce qui est la proposition B. A est fausse car on ne peut pas simplifier par $a$ modulo $p$ sans savoir que $p\nmid a$. C invoque un argument hors sujet, et D est fausse avec $p=3$ et $a=3$.

> **Conclusion.** La bonne réponse est la proposition B : « On écrit $p\mid a(a^{p-1}-1)$, puis le lemme d'Euclide s'applique car $p$ est premier et $p\nmid a$. ».`,
    r`**Étape 1 — Examiner le cas $p\mid a$.**
Si $p\mid a$, alors $a\equiv0\pmod p$. Pour l'exposant $p-1\ge1$, on a donc $a^{p-1}\equiv0^{p-1}=0\pmod p$.

**Étape 2 — Comparer avec $1$.**
Comme $p\ge2$, $0\not\equiv1\pmod p$. Ainsi $a^{p-1}\equiv1\pmod p$ est faux.

**Étape 3 — Donner un exemple.**
Pour $p=3$ et $a=6$, on a $6^{2}=36\equiv0\pmod3$, et non $1$. La réponse est « non ».

> **Conclusion.** Si $p\mid a$, on n'a pas $a^{p-1}\equiv1\pmod p$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A et C.**
A est le premier point du petit théorème de Fermat, valable pour tout entier $a$. C est le second point, qui exige en plus l'hypothèse $p\nmid a$. A et C sont vraies.

**Étape 2 — Réfuter B.**
Sans l'hypothèse $p\nmid a$, l'égalité $a^{p-1}\equiv1\pmod p$ est fausse. Par exemple $p=3$ et $a=3$ donnent $3^2=9\equiv0\pmod3$. B est fausse.

**Étape 3 — Justifier D.**
Pour $p=2$ et $a$ impair, $a\equiv1\pmod2$, donc $a^2\equiv1^2=1\equiv a\pmod2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout nombre premier $p$ et tout entier $a$, on a $a^p\equiv a\pmod p$. », la proposition C : « Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$. » et la proposition D : « Pour $p=2$ et $a$ impair, on a bien $a^2\equiv a\equiv1\pmod2$. ».`,
  ],
  "exp-arithmetique-congruences-p10-s4": [
    r`**Étape 1 — Vérifier les hypothèses de Fermat.**
$7$ est un nombre premier et $7$ ne divise pas $2$. Donc $2^{7-1}=2^6\equiv1\pmod7$.

**Étape 2 — Vérifier par le calcul direct.**
On a $2^6=64$ et $64=7\times9+1$. Le reste de la division euclidienne de $64$ par $7$ est donc $1$.

**Étape 3 — Conclure.**
Les deux calculs concordent : le reste est $1$.

> **Conclusion.** Le reste de la division euclidienne de $2^6$ par $7$ est $\boxed{1}$.`,
    r`**Étape 1 — Écrire la division de l'exposant.**
Comme $m\equiv s\pmod{p-1}$, il existe un entier $q$ tel que $m=q(p-1)+s$.

**Étape 2 — Utiliser le petit théorème de Fermat.**
On a $a^{p-1}\equiv1\pmod p$, donc
$$a^m=a^{q(p-1)+s}=\left(a^{p-1}\right)^q\times a^s\equiv1^q\times a^s=a^s\pmod p.$$
La proposition A est donc exacte.

**Étape 3 — Éliminer les distracteurs.**
B ne correspond pas à la division de l'exposant ; C donnerait toujours $1$, ce qui est faux pour $s\ne0$ ; D utilise un exposant négatif ou incohérent. Seule la réduction modulo $p-1$ donne $a^s$.

> **Conclusion.** La bonne réponse est la proposition A : « $a^m\equiv a^s\pmod p$ ».`,
    r`**Étape 1 — Vérifier les hypothèses.**
$11$ est un nombre premier et $11$ ne divise pas $3$. Le petit théorème de Fermat donne donc $3^{11-1}=3^{10}\equiv1\pmod{11}$.

**Étape 2 — Vérifier par un calcul intermédiaire.**
On a $3^5=243=11\times22+1$, donc $3^5\equiv1\pmod{11}$. En élevant au carré, $3^{10}\equiv1^2=1\pmod{11}$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $3^{10}$ par $11$ est donc $1$.

> **Conclusion.** Le reste de la division euclidienne de $3^{10}$ par $11$ est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$5$ est un nombre premier et $5$ ne divise pas $3$. D'après le second point du petit théorème de Fermat, $3^{5-1}=3^4\equiv1\pmod5$.

**Étape 2 — Vérifier directement.**
On a $3^4=3\times3\times3\times3=81$ et $81=5\times16+1$, donc $3^4\equiv1\pmod5$.

**Étape 3 — Conclure.**
La congruence est donc vraie : la réponse est « oui ».

> **Conclusion.** On a bien $3^4\equiv1\pmod5$ : la réponse est « oui ».`,
    r`**Étape 1 — Utiliser la période $p-1$.**
$5$ est un nombre premier et $5\nmid2$, donc le petit théorème de Fermat donne $2^4\equiv1\pmod5$. On écrit ensuite $2^5=2^4\times2$.

**Étape 2 — Réduire modulo $5$.**
Ainsi $2^5\equiv1\times2=2\pmod5$. Le reste de la division euclidienne est donc $2$.

**Étape 3 — Vérifier par le calcul direct.**
Directement, $2^5=32$ et $32=5\times6+2$, ce qui confirme bien le résultat obtenu par la réduction de l'exposant.

> **Conclusion.** Le reste de la division euclidienne de $2^5$ par $5$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $7$.**
$7$ est premier et $7\nmid2$, donc $2^6\equiv1\pmod7$. La période de l'exposant est $6$.

**Étape 2 — Réduire l'exposant $2\,027$ modulo $6$.**
On a $2\,027=6\times337+5$, donc $2^{2\,027}\equiv2^5\pmod7$.

**Étape 3 — Calculer le reste.**
$2^5=32=7\times4+4$, donc le reste est $4$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2\,027}$ par $7$ est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $11$.**
$11$ est premier et $11\nmid3$, donc $3^{10}\equiv1\pmod{11}$. On peut réduire l'exposant modulo $10$.

**Étape 2 — Réduire l'exposant $2\,027$.**
$2\,027=10\times202+7$, donc $3^{2\,027}\equiv3^7\pmod{11}$.

**Étape 3 — Calculer $3^7$ modulo $11$.**
On a $3^5=243\equiv1\pmod{11}$, donc $3^7\equiv3^2=9\pmod{11}$. Le reste est $9$.

> **Conclusion.** Le reste de la division euclidienne de $3^{2\,027}$ par $11$ est $\boxed{9}$.`,
    r`**Étape 1 — Écarter A et B.**
La réduction se fait modulo $p-1$ et non modulo $p$ : A est fausse. Si $p\mid a$, alors $a^m\equiv0\pmod p$ pour $m\ge1$, alors que $a^{p-1}$ ne joue plus le rôle de $1$ : B est fausse.

**Étape 2 — Justifier C.**
Si $p$ n'est pas premier, le théorème de Fermat ne s'applique pas. Par exemple $p=9$ et $a=2$ : $2^{10}\equiv7\pmod9$ tandis que $2^2=4\pmod9$, alors que $10\equiv2\pmod8$. La réduction modulo $p-1$ n'est donc pas valable en général. C est vraie.

**Étape 3 — Écarter D.**
D est contredite par le même exemple $p=9$ : $p-1=8$ ne donne pas une réduction valable pour tout $p\ge2$.

> **Conclusion.** La bonne réponse est la proposition C : « Si $p$ n'est pas premier, la réduction de l'exposant modulo $p-1$ n'est pas valable en général. ».`,
    r`**Étape 1 — Chercher un contre-exemple avec $p\mid a$.**
Prenons $p=7$ et $a=7$, donc $p\mid a$. La condition $p\nmid a$ n'est pas vérifiée.

**Étape 2 — Comparer deux exposants congrus modulo $p-1$.**
On a $6\equiv0\pmod6$. Pourtant $7^6\equiv0\pmod7$, tandis que $7^0=1\not\equiv0\pmod7$. La réduction de l'exposant modulo $p-1$ donne donc ici deux valeurs différentes.

**Étape 3 — Conclure.**
Sans l'hypothèse $p\nmid a$, on ne peut pas réduire l'exposant modulo $p-1$ : la réponse est « non ».

> **Conclusion.** On ne peut pas réduire l'exposant modulo $p-1$ sans supposer $p\nmid a$ : la réponse est « non ».`,
    r`**Étape 1 — Vérifier A.**
$p=7$ est premier et $7\nmid2$. Comme $45=6\times7+3$, on a $2^{45}\equiv2^3\pmod7$. A est vraie.

**Étape 2 — Vérifier B et D.**
Pour B, $p=5$ est premier et $5\nmid2$. Comme $40\equiv0\pmod4$, $2^{40}\equiv2^0=1\pmod5$. B est vraie. Pour D, $p=11$ est premier et $11\nmid3$. Comme $25\equiv5\pmod{10}$, $3^{25}\equiv3^5\pmod{11}$. D est vraie.

**Étape 3 — Réfuter C.**
$p=9$ n'est pas premier. Or $2^{10}=1\,024\equiv7\pmod9$ et $2^2=4\pmod9$. Bien que $10\equiv2\pmod8$, les deux puissances ne sont pas congrues modulo $9$. C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $p=7$ et $a=2$, on a $2^{45}\equiv2^3\pmod7$. », la proposition B : « Pour $p=5$ et $a=2$, on a $2^{40}\equiv1\pmod5$. » et la proposition D : « Pour $p=11$ et $a=3$, on a $3^{25}\equiv3^5\pmod{11}$. ».`,
    r`**Étape 1 — Appliquer Fermat modulo $5$.**
$5$ est premier et $5\nmid7$, donc $7^4\equiv1\pmod5$. La période de l'exposant est $4$.

**Étape 2 — Réduire l'exposant $2\,026$ modulo $4$.**
On a $2\,026=4\times506+2$, donc $7^{2\,026}\equiv7^2\pmod5$.

**Étape 3 — Calculer le reste.**
$7^2=49=5\times9+4$, donc le reste est $4$.

> **Conclusion.** Le reste de la division euclidienne de $7^{2\,026}$ par $5$ est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier la base modulo $7$.**
On a $13\equiv6\equiv-1\pmod7$. De plus $7$ est premier et $7\nmid13$, donc on peut réduire l'exposant modulo $6$.

**Étape 2 — Réduire l'exposant $2\,027$ modulo $6$.**
$2\,027=6\times337+5$, donc $13^{2\,027}\equiv13^5\equiv(-1)^5=-1\pmod7$.

**Étape 3 — Donner le reste positif.**
$-1\equiv6\pmod7$. Le reste de la division euclidienne est donc $6$.

> **Conclusion.** Le reste de la division euclidienne de $13^{2\,027}$ par $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $13$.**
$13$ est premier et $13\nmid5$, donc $5^{12}\equiv1\pmod{13}$. La période de l'exposant est $12$.

**Étape 2 — Réduire l'exposant $2\,027$ modulo $12$.**
On a $2\,027=12\times168+11$, donc $5^{2\,027}\equiv5^{11}\pmod{13}$.

**Étape 3 — Calculer $5^{11}$ modulo $13$.**
On remarque $5^2=25\equiv-1\pmod{13}$. Donc $5^{11}=5\times(5^2)^5\equiv5\times(-1)^5=-5\equiv8\pmod{13}$. Le reste est $8$.

> **Conclusion.** Le reste de la division euclidienne de $5^{2\,027}$ par $13$ est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier les hypothèses.**
$7$ est premier et $7\nmid10$ (car $10\equiv3\pmod7$). On peut donc réduire l'exposant modulo $7-1=6$.

**Étape 2 — Réduire l'exposant.**
On a $2\,026=6\times337+4$, donc $10^{2\,026}\equiv10^4\pmod7$.

**Étape 3 — Conclure.**
La congruence annoncée est vraie : la réponse est « oui ». On peut même vérifier que les deux membres valent $4$ modulo $7$.

> **Conclusion.** On a bien $10^{2\,026}\equiv10^4\pmod7$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer les puissances de $3$ modulo $8$.**
On a $3^2=9\equiv1\pmod8$. Donc $3^7=3\times(3^2)^3\equiv3\times1^3=3\pmod8$.

**Étape 2 — Vérifier directement.**
$3^7=2\,187$ et $2\,187=8\times273+3$. Le reste est donc bien $3$.

**Étape 3 — Interpréter et éliminer les options.**
Le module $8$ n'est pas premier : l'exposant $7=8-1$ ne donne pas $1$. Les options A, C et D sont donc fausses, la proposition B est la bonne.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Appliquer Fermat modulo $7$.**
$7$ est premier et $7\nmid2$, donc $2^6\equiv1\pmod7$. Il suffit de réduire l'exposant $E=3^{2\,026}$ modulo $6$.

**Étape 2 — Calculer $3^{2\,026}$ modulo $6$.**
On a $3^1\equiv3\pmod6$ et $3^2=9\equiv3\pmod6$. Plus généralement, si $3^k\equiv3\pmod6$, alors $3^{k+1}=3\times3^k\equiv9\equiv3\pmod6$. Ainsi $3^{2\,026}\equiv3\pmod6$.

**Étape 3 — Conclure.**
On obtient $2^{3^{2\,026}}\equiv2^3=8\equiv1\pmod7$. Le reste est $1$.

> **Conclusion.** Le reste de la division euclidienne de $2^{3^{2\,026}}$ par $7$ est $\boxed{1}$.`,
    r`**Étape 1 — Appliquer Fermat modulo $13$.**
$13$ est premier et $13\nmid2$, donc $2^{12}\equiv1\pmod{13}$. Il faut réduire l'exposant $E=2^{2\,026}$ modulo $12$.

**Étape 2 — Calculer $2^{2\,026}$ modulo $12$.**
Les puissances de $2$ modulo $12$ donnent $2^1\equiv2$, $2^2\equiv4$, $2^3\equiv8$, $2^4\equiv4$, puis l'alternance $4,8$ se poursuit : pour $k\ge2$ pair, $2^k\equiv4\pmod{12}$. Comme $2\,026$ est pair, $E\equiv4\pmod{12}$.

**Étape 3 — Conclure.**
Ainsi $2^E\equiv2^4=16\equiv3\pmod{13}$. Le reste est $3$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2^{2\,026}}$ par $13$ est $\boxed{3}$.`,
    r`**Étape 1 — Réduire l'exposant modulo $12$.**
$13$ est premier et $13\nmid6$, donc on peut réduire l'exposant modulo $12$. Or $2\,027=12\times168+11$, donc $6^{2\,027}\equiv6^{11}\pmod{13}$.

**Étape 2 — Comparer avec $6^{10}$.**
L'énoncé demande si $6^{2\,027}\equiv6^{10}\pmod{13}$, ce qui reviendrait à $6^{11}\equiv6^{10}\pmod{13}$. Comme $6$ est inversible modulo $13$, on pourrait simplifier par $6^{10}$ pour obtenir $6\equiv1\pmod{13}$, ce qui est faux.

**Étape 3 — Conclure.**
Les deux puissances ne sont pas congrues modulo $13$ : la réponse est « non ». Le bon exposant réduit est $11$ et non $10$.

> **Conclusion.** On n'a pas $6^{2\,027}\equiv6^{10}\pmod{13}$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A et B.**
A est le second point du petit théorème de Fermat. Pour B, écrivons $m=q(p-1)+s$ ; alors $a^m=(a^{p-1})^q a^s\equiv a^s\pmod p$, avec la convention $a^0=1$ lorsque $s=0$. A et B sont vraies.

**Étape 2 — Réfuter C.**
Si $p$ n'est pas premier, la réduction modulo $p-1$ peut échouer. Avec $p=9$ et $a=2$, on a $10\equiv2\pmod8$ mais $2^{10}\equiv7\pmod9$ alors que $2^2\equiv4\pmod9$. C est fausse.

**Étape 3 — Justifier D.**
Si $p\mid a$, alors $a\equiv0\pmod p$, donc $a^m\equiv0^m=0\pmod p$ pour tout $m\ge1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$. », la proposition B : « Si $p$ est premier et $p\nmid a$, alors $a^m\equiv a^s\pmod p$ dès que $m\equiv s\pmod{p-1}$, avec $a^0=1$. » et la proposition D : « Si $p\mid a$, alors $a^m\equiv0\pmod p$ pour tout entier $m\ge1$. ».`,
    r`**Étape 1 — Vérifier A, B et C par la réduction de l'exposant.**
A : $7$ est premier, $7\nmid2$ et $10\equiv4\pmod6$, donc $2^{10}\equiv2^4\pmod7$ : vraie. B : $7$ est premier, $7\nmid5$ et $11\equiv5\pmod6$, donc $5^{11}\equiv5^5\pmod7$ : vraie. C : $11$ est premier, $11\nmid3$ et $15\equiv5\pmod{10}$, donc $3^{15}\equiv3^5\pmod{11}$ : vraie.

**Étape 2 — Examiner D.**
Le module $9$ n'est pas premier. Calculons directement : $2^9=512=9\times56+8$, donc $2^9\equiv8\pmod9$, tandis que $2\equiv2\pmod9$. Comme $8\ne2$, la congruence D est fausse.

**Étape 3 — Conclure.**
La seule congruence fausse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $2^{9}\equiv2\pmod9$ ».`,
  ],
  "exp-arithmetique-congruences-p10-s5": [
    r`**Étape 1 — Appliquer la formule de Fermat.**
$5$ est un nombre premier et $5$ ne divise pas $2$. Le second point du petit théorème de Fermat donne $2^{5-1}=2^4\equiv1\pmod5$. L'inverse de $2$ modulo $5$ est donc $2^{5-2}=2^3$.

**Étape 2 — Calculer et réduire.**
On a $2^3=8$ et $8=5\times1+3$, donc $2^3\equiv3\pmod5$. Le reste choisi entre $1$ et $4$ est $3$.

**Étape 3 — Vérifier.**
$2\times3=6=5\times1+1$, donc $2\times3\equiv1\pmod5$. L'entier $3$ est bien l'inverse de $2$ modulo $5$.

> **Conclusion.** L'inverse de $2$ modulo $5$ est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la formule de Fermat.**
$5$ est un nombre premier et $5$ ne divise pas $3$. Le petit théorème de Fermat donne $3^4\equiv1\pmod5$, donc l'inverse de $3$ modulo $5$ est $3^{5-2}=3^3$.

**Étape 2 — Calculer et réduire.**
On a $3^3=27$ et $27=5\times5+2$, donc $3^3\equiv2\pmod5$. Le représentant de l'inverse compris entre $1$ et $4$ est donc $2$.

**Étape 3 — Vérifier.**
$3\times2=6=5\times1+1$, donc $3\times2\equiv1\pmod5$. L'inverse est bien $2$.

> **Conclusion.** L'inverse de $3$ modulo $5$ est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat.**
$p$ est premier et $p\nmid a$, donc $a^{p-1}\equiv1\pmod p$.

**Étape 2 — Faire apparaître un produit égal à $1$.**
En écrivant $a^{p-1}=a\times a^{p-2}$, on obtient $a\times a^{p-2}\equiv1\pmod p$. L'inverse de $a$ modulo $p$ est donc $a^{p-2}$, proposition C.

**Étape 3 — Éliminer les distracteurs.**
A donne $1$ et non l'inverse ; B vaut $a^p\equiv a$ par le premier point ; D ne convient pas en général : pour $p=5$ et $a=2$, $-a\equiv3$ et $2\times3\equiv1$ par chance, mais pour $p=7$ et $a=2$, $-2\equiv5$ donne $2\times5\equiv3\not\equiv1$.

> **Conclusion.** La bonne réponse est la proposition C : « $a^{p-2}$ ».`,
    r`**Étape 1 — Revenir à la définition d'un inverse.**
Un inverse de $0$ modulo $7$ serait un entier $b$ tel que $0\times b\equiv1\pmod7$.

**Étape 2 — Montrer l'impossibilité.**
Or $0\times b=0\equiv0\pmod7$ pour tout entier $b$. Comme $0\not\equiv1\pmod7$, aucune valeur de $b$ ne convient.

**Étape 3 — Conclure.**
L'entier $0$ n'a pas d'inverse modulo $7$ : la réponse est « non ». Le théorème de Fermat exige justement $p\nmid a$.

> **Conclusion.** L'entier $0$ ne possède pas d'inverse modulo $7$ : la réponse est « non ».`,
    r`**Étape 1 — Chercher l'inverse de $-1$.**
On a $(-1)\times(-1)=1$, donc $-1$ est son propre inverse modulo $7$.

**Étape 2 — Donner le représentant dans $\{0\,;\,\ldots\,;\,6\}$.**
Modulo $7$, on a $-1\equiv6$. L'inverse de $-1$ modulo $7$ est donc $6$.

**Étape 3 — Vérifier avec Fermat.**
$7$ est premier et $7\nmid(-1)$ ; la formule donne $(-1)^{7-2}=(-1)^5=-1\equiv6\pmod7$, ce qui confirme le résultat.

> **Conclusion.** L'inverse de $-1$ modulo $7$ est $\boxed{6}$.`,
    r`**Étape 1 — Appliquer la formule de Fermat.**
$7$ est premier et $7\nmid4$, donc l'inverse de $4$ modulo $7$ est $4^{7-2}=4^5$.

**Étape 2 — Calculer plus simplement.**
On remarque $4\times2=8\equiv1\pmod7$. L'entier $2$ est donc l'inverse de $4$ modulo $7$.

**Étape 3 — Vérifier.**
$4\times2=8=7\times1+1$, ainsi $4\times2\equiv1\pmod7$. L'inverse choisi entre $1$ et $6$ est bien $2$.

> **Conclusion.** L'inverse de $4$ modulo $7$ est $\boxed{2}$.`,
    r`**Étape 1 — Appliquer la formule de Fermat.**
$11$ est un nombre premier et $11$ ne divise pas $2$, donc l'inverse de $2$ modulo $11$ est $2^{11-2}=2^9$. Le théorème de Fermat assure aussi que $2^{10}\equiv1\pmod{11}$.

**Étape 2 — Calculer $2^9$ modulo $11$.**
On a $2^9=512$ et $512=11\times46+6$, donc $2^9\equiv6\pmod{11}$. Le reste choisi entre $1$ et $10$ est $6$.

**Étape 3 — Vérifier.**
$2\times6=12=11\times1+1$, donc $2\times6\equiv1\pmod{11}$. L'inverse de $2$ modulo $11$ est bien $6$.

> **Conclusion.** L'inverse de $2$ modulo $11$ est $\boxed{6}$.`,
    r`**Étape 1 — Tester le couple A.**
$2\times4=8\equiv1\pmod7$, donc $2$ et $4$ sont inverses l'un de l'autre modulo $7$. A convient.

**Étape 2 — Tester B et C.**
$2\times3=6\not\equiv1\pmod7$ : B ne convient pas. $3\times4=12\equiv5\not\equiv1\pmod7$ : C ne convient pas.

**Étape 3 — Tester D.**
$5\times5=25\equiv4\not\equiv1\pmod7$ : D ne convient pas. La seule proposition exacte est A.

> **Conclusion.** La bonne réponse est la proposition A : « $2$ et $4$ ».`,
    r`**Étape 1 — Calculer le produit des deux nombres.**
On a $3\times4=12$.

**Étape 2 — Réduire modulo $11$.**
$12=11\times1+1$, donc $3\times4\equiv1\pmod{11}$. Par définition, $4$ est donc l'inverse de $3$ modulo $11$.

**Étape 3 — Retrouver le résultat par Fermat.**
$11$ est premier et $11\nmid3$, donc l'inverse de $3$ est $3^{9}$ modulo $11$. On peut vérifier que $3^9\equiv4$ sans remettre en cause la réponse : la réponse est « oui ».

> **Conclusion.** L'inverse de $3$ modulo $11$ est bien $4$ : la réponse est « oui ».`,
    r`**Étape 1 — Appliquer la formule de Fermat.**
$13$ est premier et $13\nmid5$, donc l'inverse de $5$ modulo $13$ est $5^{11}$ modulo $13$.

**Étape 2 — Chercher un produit simple.**
On remarque que $5\times8=40=13\times3+1$, donc $5\times8\equiv1\pmod{13}$.

**Étape 3 — Conclure.**
L'entier $8$, compris entre $1$ et $12$, est l'inverse de $5$ modulo $13$.

> **Conclusion.** L'inverse de $5$ modulo $13$ est $\boxed{8}$.`,
    r`**Étape 1 — Trouver l'inverse de $2$ modulo $7$.**
$7$ est premier et $7\nmid2$, donc $2$ est inversible. On a $2\times4=8\equiv1\pmod7$ : l'inverse de $2$ est $4$.

**Étape 2 — Multiplier la congruence par cet inverse.**
En multipliant $2x\equiv3\pmod7$ par $4$, on obtient $8x\equiv12\pmod7$, soit $x\equiv5\pmod7$.

**Étape 3 — Vérifier.**
$2\times5=10\equiv3\pmod7$. La solution comprise entre $0$ et $6$ est donc $5$.

> **Conclusion.** La solution de $2x\equiv3\pmod7$ comprise entre $0$ et $6$ est $\boxed{5}$.`,
    r`**Étape 1 — Trouver l'inverse de $5$ modulo $11$.**
On a $5\times9=45=11\times4+1$, donc $5\times9\equiv1\pmod{11}$. L'inverse de $5$ modulo $11$ est $9$.

**Étape 2 — Multiplier la congruence par $9$.**
$5x\equiv2\pmod{11}$ donne $x\equiv2\times9=18\pmod{11}$, donc $x\equiv7\pmod{11}$.

**Étape 3 — Vérifier.**
$5\times7=35=11\times3+2$, donc $5\times7\equiv2\pmod{11}$. La solution est bien $7$.

> **Conclusion.** La solution de $5x\equiv2\pmod{11}$ comprise entre $0$ et $10$ est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer le second point de Fermat.**
$11$ est premier et $11\nmid a$, donc $a^{11-1}=a^{10}\equiv1\pmod{11}$.

**Étape 2 — Faire apparaître l'inverse.**
On écrit $a^{10}=a\times a^9$. Ainsi $a\times a^9\equiv1\pmod{11}$, ce qui signifie que $a^9$ est l'inverse de $a$ modulo $11$.

**Étape 3 — Conclure.**
La formule générale $a^{p-2}$ avec $p=11$ donne bien l'exposant $11-2=9$.

> **Conclusion.** L'inverse de $a$ modulo $11$ est $\boxed{a^9}$.`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat.**
Soit $p$ premier et $a$ un entier non divisible par $p$. Alors $a^{p-1}\equiv1\pmod p$.

**Étape 2 — Construire l'inverse.**
En écrivant $a^{p-1}=a\times a^{p-2}$, on obtient $a\times a^{p-2}\equiv1\pmod p$. L'entier $a^{p-2}$ est donc un inverse de $a$ modulo $p$, et son reste modulo $p$ fournit un inverse compris entre $1$ et $p-1$.

**Étape 3 — Conclure.**
Tout entier non divisible par $p$ possède bien un inverse modulo $p$ : la réponse est « oui ».

> **Conclusion.** Tout entier non divisible par un nombre premier $p$ possède un inverse modulo $p$ : la réponse est « oui ».`,
    r`**Étape 1 — Tester la proposition A.**
$7\times3=21\equiv4\not\equiv1\pmod{17}$. Donc $3$ n'est pas l'inverse de $7$.

**Étape 2 — Tester B et C.**
$7\times7=49\equiv-2\equiv15\not\equiv1\pmod{17}$ : B est fausse. $7\times12=84=17\times4+16\equiv16\not\equiv1\pmod{17}$ : C est fausse.

**Étape 3 — Tester D.**
$7\times5=35=17\times2+1$, donc $7\times5\equiv1\pmod{17}$. L'inverse de $7$ modulo $17$ est $5$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Réduire $2^{2\,026}$ modulo $11$.**
$11$ est premier et $11\nmid2$, donc $2^{10}\equiv1\pmod{11}$. Or $2\,026=10\times202+6$, donc $2^{2\,026}\equiv2^6=64\equiv9\pmod{11}$.

**Étape 2 — Chercher l'inverse de $9$ modulo $11$.**
On a $9\times5=45=11\times4+1$, donc $9\times5\equiv1\pmod{11}$.

**Étape 3 — Conclure.**
L'inverse de $2^{2\,026}$ modulo $11$ est donc $5$. On peut aussi écrire directement $2^{-2\,026}\equiv2^{-6}\equiv2^4=16\equiv5\pmod{11}$.

> **Conclusion.** L'inverse de $2^{2\,026}$ modulo $11$ est $\boxed{5}$.`,
    r`**Étape 1 — Simplifier le coefficient modulo $2\,027$.**
Comme $2\,026=2\,027-1$, on a $2\,026\equiv-1\pmod{2\,027}$. L'équation devient donc $-x\equiv1\pmod{2\,027}$.

**Étape 2 — Résoudre.**
En multipliant par $-1$, on obtient $x\equiv-1\pmod{2\,027}$, c'est-à-dire $x\equiv2\,026\pmod{2\,027}$.

**Étape 3 — Vérifier.**
$2\,026\times2\,026\equiv(-1)\times(-1)=1\pmod{2\,027}$. La solution comprise entre $0$ et $2\,026$ est donc $2\,026$.

> **Conclusion.** La solution de $2\,026x\equiv1\pmod{2\,027}$ comprise entre $0$ et $2\,026$ est $\boxed{2026}$.`,
    r`**Étape 1 — Utiliser les inverses de $a$ et de $b$.**
Comme $p$ est premier et ne divise ni $a$ ni $b$, Fermat donne $a^{p-2}\equiv a^{-1}$ et $b^{p-2}\equiv b^{-1}$ modulo $p$.

**Étape 2 — Construire l'inverse du produit.**
Le produit des inverses est l'inverse du produit : $(ab)(a^{p-2}b^{p-2})=a^{p-1}b^{p-1}\equiv1\times1=1\pmod p$. L'inverse de $ab$ est donc $a^{p-2}b^{p-2}$, proposition B.

**Étape 3 — Éliminer les distracteurs.**
A vaut $1$ et non l'inverse de $ab$ en général. C est une somme, pas un produit. D vaut $a\times b^{p-1}\equiv a$, ce qui n'est pas $1$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « $a^{p-2}b^{p-2}$ ».`,
    r`**Étape 1 — Vérifier le produit.**
On a $a\times a^{k-1}=a^k$. Par hypothèse, $a^k\equiv1\pmod p$.

**Étape 2 — Reconnaître l'inverse.**
Comme $a\times a^{k-1}\equiv1\pmod p$, l'entier $a^{k-1}$ est un inverse de $a$ modulo $p$.

**Étape 3 — Conclure.**
La réponse est « oui ». C'est le même mécanisme que la formule de Fermat, où $k=p-1$ donne $a^{p-2}$.

> **Conclusion.** L'inverse de $a$ modulo $p$ est bien $a^{k-1}$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et C.**
A est exactement la formule de Fermat : $a^{p-1}=a\times a^{p-2}\equiv1$, donc $a^{p-2}$ est l'inverse de $a$. C est la définition de l'inverse, la multiplication étant commutative.

**Étape 2 — Réfuter B.**
$0\times b\equiv0\pmod5$ pour tout $b$, jamais $1$ : $0$ n'a pas d'inverse modulo $5$. B est fausse.

**Étape 3 — Justifier D.**
Le reste $r$ de $a^{p-2}$ modulo $p$ vérifie $ar\equiv a\times a^{p-2}\equiv1\pmod p$. De plus $r\ne0$ car $p\mid a^{p-2}$ entraînerait $p\mid a$. Enfin, si $b$ et $c$ sont deux inverses de $a$, alors $b\equiv b(ac)=(ba)c\equiv c\pmod p$ : l'inverse dans $\{1\,;\,\ldots\,;\,p-1\}$ est unique. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p$ est premier et $p\nmid a$, l'inverse de $a$ modulo $p$ est $a^{p-2}$. », la proposition C : « Si $ab\equiv1\pmod p$, alors $ba\equiv1\pmod p$ et $b$ est l'inverse de $a$. » et la proposition D : « Si $p$ est premier et $p\nmid a$, l'inverse de $a$ modulo $p$, choisi dans $\{1\,;\,\ldots\,;\,p-1\}$, est le reste de $a^{p-2}$ modulo $p$. ».`,
  ],
  "exp-arithmetique-congruences-p10-s6": [
    r`**Étape 1 — Écrire la première congruence.**
$x\equiv1\pmod2$ signifie que $x$ est impair. Les candidats modulo $6$ sont donc $1$, $3$ et $5$.

**Étape 2 — Tester la seconde congruence.**
Modulo $3$, on a $1\equiv1$, $3\equiv0$ et $5\equiv2$. Seul $x=5$ vérifie donc $x\equiv2\pmod3$.

**Étape 3 — Conclure.**
La solution unique modulo $6$ est $5$, proposition D. On vérifie que $5$ est impair et que $5=3+2$.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Utiliser la congruence modulo $5$.**
$x\equiv2\pmod5$ donne $x=2+5k$ avec $k\in\mathbb Z$.

**Étape 2 — Remplacer dans la congruence modulo $3$.**
On obtient $2+5k\equiv1\pmod3$, soit $2+2k\equiv1\pmod3$, donc $2k\equiv2\pmod3$. Comme $2$ est inversible modulo $3$ d'inverse $2$, $k\equiv1\pmod3$.

**Étape 3 — Reconstruire $x$ et vérifier.**
Ainsi $x=2+5\times1=7$ modulo $15$. On vérifie $7\equiv2\pmod5$ et $7\equiv1\pmod3$. La solution est $7$.

> **Conclusion.** La solution comprise entre $0$ et $14$ est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler l'hypothèse exacte.**
Le théorème des restes chinois demande que les modules $n_1,\ldots,n_k$ soient deux à deux premiers entre eux, c'est-à-dire $\operatorname{PGCD}(n_i,n_j)=1$ pour $i\ne j$. C'est la proposition B.

**Étape 2 — Éliminer A.**
« Tous premiers » est une condition suffisante mais pas nécessaire : $4$ et $9$ ne sont pas premiers et pourtant $\operatorname{PGCD}(4,9)=1$, donc le système modulo $4$ et $9$ a une unique solution modulo $36$.

**Étape 3 — Éliminer C et D.**
Des modules distincts ne suffisent pas : $4$ et $6$ sont distincts mais $\operatorname{PGCD}(4,6)=2$. Des modules tous pairs ne sont jamais premiers entre eux deux à deux.

> **Conclusion.** La bonne réponse est la proposition B : « Ils sont deux à deux premiers entre eux. ».`,
    r`**Étape 1 — Vérifier l'hypothèse.**
Les modules $2$ et $3$ sont premiers entre eux, car $\operatorname{PGCD}(2,3)=1$. Le théorème des restes chinois s'applique donc.

**Étape 2 — Trouver une solution.**
Essayons $x=3$ : $3\equiv1\pmod2$ et $3\equiv0\pmod3$. L'entier $3$ convient.

**Étape 3 — Conclure.**
Le système admet bien une solution, unique modulo $2\times3=6$. La réponse est « oui ».

> **Conclusion.** Le système admet une solution : la réponse est « oui ».`,
    r`**Étape 1 — Vérifier l'hypothèse du théorème.**
Les modules sont $4$ et $9$. On a $\operatorname{PGCD}(4,9)=1$, donc ils sont premiers entre eux.

**Étape 2 — Appliquer le théorème.**
Le théorème des restes chinois affirme que les solutions sont uniques modulo le produit $N=4\times9$.

**Étape 3 — Calculer.**
$4\times9=36$. L'unicité se fait donc modulo $36$.

> **Conclusion.** Les solutions sont uniques modulo $\boxed{36}$.`,
    r`**Étape 1 — Écrire la première congruence.**
$x\equiv3\pmod4$ donne $x=3+4k$ avec $k\in\mathbb Z$.

**Étape 2 — Remplacer modulo $5$.**
On a $3+4k\equiv2\pmod5$, soit $4k\equiv-1\equiv4\pmod5$. Comme $4\times1\equiv1\pmod5$, on obtient $k\equiv1\pmod5$.

**Étape 3 — Reconstruire et vérifier.**
Donc $x=3+4\times1=7$ modulo $20$. On vérifie $7\equiv3\pmod4$ et $7\equiv2\pmod5$. La solution est $7$.

> **Conclusion.** La solution comprise entre $0$ et $19$ est $\boxed{7}$.`,
    r`**Étape 1 — Écrire la première congruence.**
$x\equiv2\pmod4$ donne $x=2+4k$ avec $k\in\mathbb Z$.

**Étape 2 — Remplacer modulo $7$.**
On a $2+4k\equiv5\pmod7$, soit $4k\equiv3\pmod7$. L'inverse de $4$ modulo $7$ est $2$, car $4\times2=8\equiv1$. Donc $k\equiv3\times2=6\pmod7$.

**Étape 3 — Reconstruire et vérifier.**
Ainsi $x=2+4\times6=26$ modulo $28$. On vérifie $26\equiv2\pmod4$ et $26=21+5\equiv5\pmod7$. La solution est $26$.

> **Conclusion.** La solution comprise entre $0$ et $27$ est $\boxed{26}$.`,
    r`**Étape 1 — Rappeler la construction de la démonstration.**
On pose $N=n_1\cdots n_k$ et $N_i=N/n_i$. Pour $i\ne j$, on a $n_j\mid N_i$, car $N_i$ contient le facteur $n_j$.

**Étape 2 — Choisir $u_i$.**
Comme $\operatorname{PGCD}(n_i,N_i)=1$, l'entier $N_i$ possède un inverse modulo $n_i$. On choisit donc $u_i$ tel que $N_i u_i\equiv1\pmod{n_i}$, ce qui est la proposition C.

**Étape 3 — Vérifier le rôle de $u_i$.**
Avec ce choix, modulo $n_j$, le terme $a_iN_iu_i$ est nul pour $i\ne j$ et vaut $a_jN_ju_j\equiv a_j$ pour $i=j$. Les autres propositions ne donnent pas cette propriété.

> **Conclusion.** La bonne réponse est la proposition C : « $N_i u_i\equiv1\pmod{n_i}$ ».`,
    r`**Étape 1 — Utiliser le critère pour deux modules non premiers entre eux.**
Ici $m=4$, $n=6$ et $d=\operatorname{PGCD}(4,6)=2$. Le système admet des solutions si et seulement si $1\equiv1\pmod2$, ce qui est vrai.

**Étape 2 — Exhiber une solution.**
Le nombre $x=1$ vérifie $1\equiv1\pmod4$ et $1\equiv1\pmod6$.

**Étape 3 — Conclure.**
Le système admet bien une solution, unique modulo $\operatorname{PPCM}(4,6)=12$. La réponse est « oui ».

> **Conclusion.** Le système admet une solution : la réponse est « oui ».`,
    r`**Étape 1 — Résoudre le système.**
$x\equiv4\pmod5$ donne $x=4+5k$. Alors $4+5k\equiv2\pmod7$, soit $5k\equiv-2\equiv5\pmod7$. L'inverse de $5$ modulo $7$ est $3$, donc $k\equiv15\equiv1\pmod7$. Ainsi $x\equiv9\pmod{35}$.

**Étape 2 — Tester chaque proposition.**
$9$ convient. $44=9+35$ convient. $79=9+2\times35$ convient. En revanche $19\equiv5\pmod7$ et non $2\pmod7$, donc $19$ ne convient pas.

**Étape 3 — Conclure.**
Les solutions proposées sont $9$, $44$ et $79$, soit les propositions A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $9$ », la proposition C : « $44$ » et la proposition D : « $79$ ».`,
    r`**Étape 1 — Combiner les congruences modulo $2$ et $3$.**
$x\equiv1\pmod2$ et $x\equiv2\pmod3$ donnent $x\equiv5\pmod6$, car $5$ est impair et $5\equiv2\pmod3$.

**Étape 2 — Ajouter la congruence modulo $5$.**
On écrit $x=5+6k$. Alors $5+6k\equiv3\pmod5$, soit $6k\equiv-2\equiv3\pmod5$. Comme $6\equiv1\pmod5$, on trouve $k\equiv3\pmod5$.

**Étape 3 — Reconstruire et vérifier.**
Ainsi $x=5+6\times3=23$ modulo $30$. On vérifie $23\equiv1\pmod2$, $23\equiv2\pmod3$ et $23\equiv3\pmod5$. La solution est $23$.

> **Conclusion.** La solution comprise entre $0$ et $29$ est $\boxed{23}$.`,
    r`**Étape 1 — Combiner modulo $3$ et $5$.**
$x\equiv1\pmod3$ donne $x=1+3k$. Puis $1+3k\equiv4\pmod5$, soit $3k\equiv3\pmod5$, donc $k\equiv1\pmod5$. Ainsi $x\equiv4\pmod{15}$.

**Étape 2 — Ajouter la congruence modulo $7$.**
On écrit $x=4+15m$. Alors $4+15m\equiv3\pmod7$, soit $15m\equiv-1\equiv6\pmod7$. Comme $15\equiv1\pmod7$, on obtient $m\equiv6\pmod7$.

**Étape 3 — Reconstruire et vérifier.**
$x=4+15\times6=94$ modulo $105$. On vérifie $94\equiv1\pmod3$, $94\equiv4\pmod5$ et $94\equiv3\pmod7$. La solution est $94$.

> **Conclusion.** La solution comprise entre $0$ et $104$ est $\boxed{94}$.`,
    r`**Étape 1 — Prouver la nécessité.**
Si $x$ est solution, alors $x\equiv a\pmod m$ et $x\equiv b\pmod n$. Comme $d=\operatorname{PGCD}(m,n)$ divise $m$ et $n$, on a aussi $x\equiv a\pmod d$ et $x\equiv b\pmod d$, d'où $a\equiv b\pmod d$.

**Étape 2 — Prouver la suffisance.**
Si $a\equiv b\pmod d$, cherchons $x=a+mk$. La seconde congruence devient $mk\equiv b-a\pmod n$. L'équation $mk\equiv b-a\pmod n$ est résoluble si et seulement si $d\mid(b-a)$, ce qui est notre hypothèse. Il existe alors $k$, donc une solution $x$.

**Étape 3 — Identifier la bonne proposition.**
La condition est $a\equiv b\pmod{\operatorname{PGCD}(m,n)}$, soit la proposition A. B est trop forte, C est suffisante mais pas nécessaire, D est sans rapport.

> **Conclusion.** La bonne réponse est la proposition A : « $a\equiv b\pmod{\operatorname{PGCD}(m,n)}$ ».`,
    r`**Étape 1 — Calculer le PGCD des modules.**
On a $d=\operatorname{PGCD}(4,6)=2$. D'après le critère, le système admet des solutions si et seulement si $1\equiv2\pmod2$.

**Étape 2 — Vérifier la condition.**
Or $1\equiv1\pmod2$ et $2\equiv0\pmod2$. Comme $1\ne0$, la condition n'est pas vérifiée.

**Étape 3 — Conclure.**
Le système n'admet aucune solution : la réponse est « non ». En effet, $x\equiv1\pmod4$ impose $x$ impair, tandis que $x\equiv2\pmod6$ impose $x$ pair.

> **Conclusion.** Le système n'admet pas de solution : la réponse est « non ».`,
    r`**Étape 1 — Vérifier la compatibilité.**
Ici $d=\operatorname{PGCD}(6,9)=3$. On a $2\equiv5\pmod3$, car $2$ et $5$ ont tous deux pour reste $2$ modulo $3$. Le système admet donc des solutions modulo $\operatorname{PPCM}(6,9)=18$.

**Étape 2 — Résoudre par substitution.**
$x\equiv2\pmod6$ donne $x=2+6k$. Alors $2+6k\equiv5\pmod9$, soit $6k\equiv3\pmod9$. En divisant par $3$, on obtient $2k\equiv1\pmod3$, donc $k\equiv2\pmod3$.

**Étape 3 — Reconstruire et vérifier.**
$x=2+6\times2=14$ modulo $18$. On vérifie $14\equiv2\pmod6$ et $14\equiv5\pmod9$. La solution est $14$.

> **Conclusion.** La solution comprise entre $0$ et $17$ est $\boxed{14}$.`,
    r`**Étape 1 — Combiner modulo $5$ et $7$.**
$x\equiv2\pmod5$ donne $x=2+5k$. Puis $2+5k\equiv3\pmod7$, soit $5k\equiv1\pmod7$. L'inverse de $5$ modulo $7$ est $3$, donc $k\equiv3\pmod7$. Ainsi $x\equiv17\pmod{35}$.

**Étape 2 — Ajouter la congruence modulo $9$.**
On écrit $x=17+35m$. Alors $17+35m\equiv4\pmod9$. Comme $17\equiv8$ et $35\equiv8\pmod9$, cela donne $8+8m\equiv4\pmod9$, soit $8m\equiv5\pmod9$. L'inverse de $8$ modulo $9$ est $8$, donc $m\equiv40\equiv4\pmod9$.

**Étape 3 — Reconstruire et vérifier.**
$x=17+35\times4=157$ modulo $315$. On vérifie $157\equiv2\pmod5$, $157\equiv3\pmod7$ et $157\equiv4\pmod9$. La solution est $157$.

> **Conclusion.** La solution comprise entre $0$ et $314$ est $\boxed{157}$.`,
    r`**Étape 1 — Combiner modulo $4$ et $5$.**
$N\equiv1\pmod4$ donne $N=1+4k$. Puis $1+4k\equiv2\pmod5$, soit $4k\equiv1\pmod5$. L'inverse de $4$ modulo $5$ est $4$, donc $k\equiv4\pmod5$. Ainsi $N\equiv17\pmod{20}$.

**Étape 2 — Ajouter la congruence modulo $7$.**
On écrit $N=17+20m$. Alors $17+20m\equiv3\pmod7$. Comme $17\equiv3$ et $20\equiv6\pmod7$, on obtient $3+6m\equiv3\pmod7$, soit $6m\equiv0\pmod7$. Comme $6$ est inversible modulo $7$, $m\equiv0\pmod7$.

**Étape 3 — Conclure.**
Ainsi $N\equiv17\pmod{140}$. Le plus petit entier strictement positif est donc $N=17$. On vérifie $17\equiv1\pmod4$, $17\equiv2\pmod5$ et $17\equiv3\pmod7$.

> **Conclusion.** Le plus petit entier strictement positif solution est $\boxed{17}$.`,
    r`**Étape 1 — Rappeler le critère.**
Le système $x\equiv a\pmod m$, $x\equiv b\pmod n$ admet des solutions si et seulement si $a\equiv b\pmod{\operatorname{PGCD}(m,n)}$.

**Étape 2 — Tester A et B.**
Pour A, $d=\operatorname{PGCD}(4,6)=2$ et $1\equiv3\pmod2$ : A admet des solutions (par exemple $x=7$). Pour B, $d=2$ et $2\not\equiv3\pmod2$ : B n'en admet pas.

**Étape 3 — Tester C et D.**
Pour C, $d=\operatorname{PGCD}(6,9)=3$ et $1\equiv4\pmod3$ : C admet des solutions (par exemple $x=13$). Pour D, $d=\operatorname{PGCD}(8,12)=4$ et $2\not\equiv5\pmod4$ : D n'en admet pas. Les systèmes A et C sont donc les seuls compatibles.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x\equiv1\pmod4$ et $x\equiv3\pmod6$ » et la proposition C : « $x\equiv1\pmod6$ et $x\equiv4\pmod9$ ».`,
    r`**Étape 1 — Vérifier la compatibilité.**
Ici $d=\operatorname{PGCD}(4,6)=2$. On a $2\equiv4\pmod2$, car $2$ et $4$ sont tous deux pairs. Le système admet donc des solutions modulo $\operatorname{PPCM}(4,6)=12$.

**Étape 2 — Trouver une solution.**
On peut résoudre $x=2+4k$ et $2+4k\equiv4\pmod6$, soit $4k\equiv2\pmod6$. En divisant par $2$, $2k\equiv1\pmod3$, donc $k\equiv2\pmod3$. Ainsi $x\equiv10\pmod{12}$.

**Étape 3 — Vérifier et conclure.**
$x=10$ vérifie $10\equiv2\pmod4$ et $10\equiv4\pmod6$. La réponse est « oui ».

> **Conclusion.** Le système admet une solution, par exemple $x=10$ : la réponse est « oui ».`,
    r`**Étape 1 — Regrouper les congruences modulo $8$ et $10$.**
On a $N\equiv3\pmod8$ et $N\equiv7\pmod{10}$. Les modules ne sont pas premiers entre eux, mais $\operatorname{PGCD}(8,10)=2$ et $3\equiv7\pmod2$, donc le système est compatible. Écrivons $N=3+8k$. Alors $3+8k\equiv7\pmod{10}$, soit $8k\equiv4\pmod{10}$. En divisant par $2$, $4k\equiv2\pmod5$, donc $k\equiv3\pmod5$ (inverse de $4$ : $4$). Ainsi $N\equiv3+8\times3=27\pmod{40}$.

**Étape 2 — Combiner avec la congruence modulo $9$.**
On écrit $N=27+40t$. Alors $27+40t\equiv5\pmod9$. Comme $27\equiv0$ et $40\equiv4\pmod9$, on obtient $4t\equiv5\pmod9$. L'inverse de $4$ modulo $9$ est $7$, donc $t\equiv35\equiv8\pmod9$.

**Étape 3 — Reconstruire et vérifier.**
$N=27+40\times8=347$ modulo $360$. On vérifie $347\equiv3\pmod8$, $347\equiv5\pmod9$ et $347\equiv7\pmod{10}$. La solution est $347$.

> **Conclusion.** La solution comprise entre $0$ et $359$ est $\boxed{347}$.`,
  ],
  "exp-arithmetique-congruences-p10-s7": [
    r`**Étape 1 — Calculer la puissance de $4$.**
On a $4^2=16$, $4^4=16^2=256$ et $4^5=4^4\times4=256\times4=1\,024$.

**Étape 2 — Retrancher $4$.**
On obtient $4^5-4=1\,024-4=1\,020$.

**Étape 3 — Vérifier la cohérence avec le théorème.**
On a $1\,020=30\times34$, donc $4^5-4$ est bien divisible par $30$, conformément à l'énoncé général. De plus $1\,020$ est pair, divisible par $3$ (somme des chiffres $3$) et par $5$ (chiffre des unités $0$).

> **Conclusion.** L'entier $4^5-4$ vaut $\boxed{1020}$.`,
    r`**Étape 1 — Utiliser le théorème du cours.**
L'objectif de la sous-partie est de montrer que pour tout entier $n$, $n^5-n$ est divisible par $2$, par $3$ et par $5$, donc par $30$ car ces nombres sont deux à deux premiers entre eux. La proposition B est vraie.

**Étape 2 — Éliminer A, C et D par un contre-exemple.**
Prenons $n=2$. Alors $2^5-2=32-2=30$. Or $30$ n'est divisible ni par $12$, ni par $60$, ni par $7$. Donc A, C et D ne sont pas vraies pour tout entier $n$.

**Étape 3 — Conclure.**
La seule divisibilité universelle est par $30$.

> **Conclusion.** La bonne réponse est la proposition B : « $30\mid(n^5-n)$ ».`,
    r`**Étape 1 — Calculer $5^5-5$.**
On a $5^2=25$, $5^4=625$ et $5^5=3\,125$. Donc $5^5-5=3\,125-5=3\,120$.

**Étape 2 — Diviser par $30$.**
On a $3\,120=30\times104$, car $30\times100=3\,000$ et $30\times4=120$. Le quotient est entier, donc $30$ divise bien $5^5-5$.

**Étape 3 — Conclure.**
La division est exacte : $5^5-5$ est divisible par $30$. La réponse est « oui ».

> **Conclusion.** L'entier $5^5-5$ est divisible par $30$ : la réponse est « oui ».`,
    r`**Étape 1 — Calculer les deux entiers.**
On a $2^5-2=32-2=30$. De même, $3^5-3=243-3=240$.

**Étape 2 — Calculer le PGCD.**
On a $240=30\times8$. Donc $30$ divise $240$, et le PGCD de $30$ et de $240$ est $30$.

**Étape 3 — Vérifier par l'algorithme d'Euclide.**
$240=30\times8+0$, donc le dernier reste non nul est $30$. Le plus grand diviseur commun aux deux nombres est donc $30$.

> **Conclusion.** Le PGCD de $2^5-2$ et de $3^5-3$ est $\boxed{30}$.`,
    r`**Étape 1 — Identifier les facteurs de $30$.**
On a $30=2\times3\times5$. Les trois nombres premiers intervenant dans la décomposition sont donc $2$, $3$ et $5$, ce qui correspond à la proposition A.

**Étape 2 — Relier à la démonstration.**
La démonstration montre successivement que $n^5-n$ est divisible par $2$, par $3$ et par $5$. Comme ces trois entiers sont deux à deux premiers entre eux, leur produit $30$ divise $n^5-n$.

**Étape 3 — Éliminer les autres propositions.**
Les listes contenant $7$ ne correspondent pas à la décomposition de $30$, et $7$ ne divise pas toujours $n^5-n$ (pour $n=2$, $30$ n'est pas divisible par $7$).

> **Conclusion.** La bonne réponse est la proposition A : « $2$, $3$ et $5$ ».`,
    r`**Étape 1 — Calculer $2^5-2$.**
On a $2^5=32$, donc $2^5-2=30$.

**Étape 2 — Effectuer la division par $4$.**
On a $30=4\times7+2$, avec $0\le2<4$. Le reste est donc $2$.

**Étape 3 — Interpréter.**
Ainsi $2^5-2$ n'est pas divisible par $4$, même s'il est divisible par $30$. La divisibilité par $30$ n'entraîne pas celle par $4$.

> **Conclusion.** Le reste de la division euclidienne de $2^5-2$ par $4$ est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $6^5$.**
On a $6^2=36$, $6^3=216$, puis $6^5=6^3\times6^2=216\times36=7\,776$.

**Étape 2 — Calculer le numérateur.**
On retranche $6$ : $6^5-6=7\,776-6=7\,770$.

**Étape 3 — Diviser par $30$.**
On a $7\,770=30\times259$, car $30\times259=7\,770$. Le quotient est donc $259$. On vérifie que $7\,770$ est bien divisible par $30$, ce qui est cohérent avec le théorème général appliqué à $n=6$.

> **Conclusion.** Le quotient vaut $\boxed{259}$.`,
    r`**Étape 1 — Utiliser le théorème.**
Pour tout entier $n$, $30$ divise $n^5-n$. Comme $15=30/2$, l'entier $15$ divise donc aussi $n^5-n$. La proposition C est vraie.

**Étape 2 — Éliminer A, B et D.**
Prenons $n=2$ : $n^5-n=30$. Or $30$ n'est divisible ni par $12$, ni par $9$, ni par $60$. Donc $12$, $9$ et $60$ ne divisent pas $n^5-n$ pour tout entier $n$.

**Étape 3 — Conclure.**
Le seul diviseur universel parmi les propositions est $15$.

> **Conclusion.** La bonne réponse est la proposition C : « $15$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Testons $n=2$. On obtient $2^5-2=32-2=30$.

**Étape 2 — Vérifier la divisibilité par $4$.**
Or $30=4\times7+2$, donc $30$ n'est pas divisible par $4$.

**Étape 3 — Conclure.**
Il existe un entier $n$ pour lequel $n^5-n$ n'est pas divisible par $4$ : l'affirmation est fausse. La réponse est « non ».

> **Conclusion.** $n^5-n$ n'est pas toujours divisible par $4$ : la réponse est « non ».`,
    r`**Étape 1 — Justifier A, B et C.**
Le théorème affirme que $30$ divise $n^5-n$ pour tout entier $n$. Comme $2$, $3$ et $5$ divisent $30$, chacun de ces trois entiers divise $n^5-n$. A, B et C sont vraies.

**Étape 2 — Réfuter D.**
Pour $n=2$, $n^5-n=30$ et $30=4\times7+2$ n'est pas divisible par $4$. D est fausse.

**Étape 3 — Conclure.**
Les entiers qui divisent toujours $n^5-n$ parmi les propositions sont $2$, $3$ et $5$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2$ », la proposition B : « $3$ » et la proposition C : « $5$ ».`,
    r`**Étape 1 — Utiliser la congruence $n^5\equiv n\pmod{30}$.**
Le théorème donne $30\mid(n^5-n)$ pour tout entier $n$. En appliquant ce résultat à $n=2\,026$, on obtient $2\,026^5\equiv2\,026\pmod{30}$.

**Étape 2 — Réduire $2\,026$ modulo $30$.**
On a $30\times67=2\,010$, donc $2\,026=30\times67+16$. Ainsi $2\,026\equiv16\pmod{30}$.

**Étape 3 — Conclure.**
$2\,026^5\equiv16\pmod{30}$. Comme $0\le16<30$, le reste est $16$.

> **Conclusion.** Le reste de la division euclidienne de $2\,026^5$ par $30$ est $\boxed{16}$.`,
    r`**Étape 1 — Réduire chaque facteur modulo $30$.**
Le théorème donne $a^5\equiv a\pmod{30}$ pour tout entier $a$. En particulier $3^5\equiv3\pmod{30}$ et $7^5\equiv7\pmod{30}$.

**Étape 2 — Multiplier les congruences.**
On obtient $3^5\times7^5\equiv3\times7=21\pmod{30}$.

**Étape 3 — Conclure.**
Comme $0\le21<30$, le reste de la division euclidienne de $3^5\times7^5$ par $30$ est $21$. On peut aussi remarquer que $3^5\times7^5=21^5\equiv21\pmod{30}$.

> **Conclusion.** Le reste de la division euclidienne de $3^5\times7^5$ par $30$ est $\boxed{21}$.`,
    r`**Étape 1 — Rappeler le lemme de Gauss.**
Si des entiers sont deux à deux premiers entre eux et divisent tous un entier $N$, alors leur produit divise $N$. Ici $2$, $3$ et $5$ sont deux à deux premiers entre eux et divisent $n^5-n$.

**Étape 2 — Appliquer le lemme.**
Le produit $2\times3\times5=30$ divise donc $n^5-n$. C'est exactement la proposition A.

**Étape 3 — Éliminer les distracteurs.**
B est absurde : la somme $2+3+5=10$ n'intervient pas dans le lemme de Gauss. C est fausse : la divisibilité par un seul de ces nombres ne suffit pas, par exemple $2$ est divisible par $2$ mais pas par $30$. D est sans rapport avec la divisibilité.

> **Conclusion.** La bonne réponse est la proposition A : « Parce que $2$, $3$ et $5$ sont deux à deux premiers entre eux, donc leur produit $30$ divise $n^5-n$. ».`,
    r`**Étape 1 — Utiliser le théorème principal.**
Pour tout entier $n$, $30$ divise $n^5-n$.

**Étape 2 — En déduire la divisibilité par $6$.**
Comme $6=2\times3$ divise $30$, tout multiple de $30$ est aussi un multiple de $6$. Donc $6$ divise $n^5-n$ pour tout entier $n$.

**Étape 3 — Conclure.**
La réponse est « oui ». On peut aussi le voir directement : $n^5-n$ est divisible par $2$ et par $3$, qui sont premiers entre eux.

> **Conclusion.** Pour tout entier $n$, $n^5-n$ est divisible par $6$ : la réponse est « oui ».`,
    r`**Étape 1 — Tester $n=2$.**
On a $2^5-2=30$. Or $30=60\times0+30$ n'est pas divisible par $60$. Donc $n=2$ ne convient pas.

**Étape 2 — Tester $n=3$.**
On a $3^5-3=243-3=240$. Or $240=60\times4$, donc $60$ divise $3^5-3$.

**Étape 3 — Conclure.**
Comme $2$ ne convient pas et que $3$ convient, le plus petit entier $n\ge2$ cherché est $3$.

> **Conclusion.** Le plus petit entier $n\ge2$ tel que $60$ divise $n^5-n$ est $\boxed{3}$.`,
    r`**Étape 1 — Montrer que $30$ divise toutes les valeurs.**
Le théorème du cours affirme que pour tout entier $n$, $30$ divise $n^5-n$. Donc le plus grand diviseur universel est au moins $30$ (et est un multiple de $30$).

**Étape 2 — Montrer qu'aucun entier plus grand ne convient.**
Pour $n=2$, on a $n^5-n=30$. Un entier qui divise $n^5-n$ pour tout $n$ doit en particulier diviser $30$. Il ne peut donc pas être strictement supérieur à $30$.

**Étape 3 — Conclure.**
Le plus grand entier positif divisant $n^5-n$ pour tout entier $n$ est exactement $30$.

> **Conclusion.** Le plus grand diviseur universel de $n^5-n$ est $\boxed{30}$.`,
    r`**Étape 1 — Réduire la condition modulo $30$ et modulo $7$.**
Comme $210=30\times7$ avec $\operatorname{PGCD}(30,7)=1$, on a $n^5\equiv n\pmod{210}$ si et seulement si $n^5\equiv n\pmod{30}$ et $n^5\equiv n\pmod7$. La première congruence est toujours vraie d'après le théorème.

**Étape 2 — Résoudre modulo $7$.**
Il reste à résoudre $n^5\equiv n\pmod7$. Pour $n\equiv0$, l'égalité est vraie. Pour $n\not\equiv0$, on peut diviser par $n$ : $n^4\equiv1\pmod7$. En calculant les puissances quatrièmes des résidus non nuls : $1^4\equiv1$, $2^4\equiv2$, $3^4\equiv4$, $4^4\equiv4$, $5^4\equiv2$, $6^4\equiv1$. Les solutions sont donc $n\equiv0$, $n\equiv1$ et $n\equiv6\pmod7$.

**Étape 3 — Compter les entiers dans $[0,209]$.**
Il y a $3$ classes solutions modulo $7$. Dans un intervalle de $210=7\times30$ entiers consécutifs, chaque classe modulo $7$ contient $30$ entiers. Le nombre cherché est donc $3\times30=90$.

> **Conclusion.** Il y a $\boxed{90}$ entiers $n$ tels que $0\le n<210$ et $n^5\equiv n\pmod{210}$.`,
    r`**Étape 1 — Calculer les premières puissances de $7$ modulo $30$.**
On a $7^2=49\equiv19\pmod{30}$. Puis $7^4=(7^2)^2\equiv19^2=361\equiv1\pmod{30}$, car $360=30\times12$.

**Étape 2 — Réduire l'exposant modulo $4$.**
On a $2\,026=4\times506+2$. Donc
$$7^{2\,026}=\left(7^4\right)^{506}\times7^2\equiv1^{506}\times19=19\pmod{30}.$$

**Étape 3 — Conclure.**
Comme $0\le19<30$, le reste de la division euclidienne est $19$.

> **Conclusion.** Le reste de la division euclidienne de $7^{2\,026}$ par $30$ est $\boxed{19}$.`,
    r`**Étape 1 — Exploiter la divisibilité par $30$.**
Pour tout entier $n$, $n^5-n$ est divisible par $30$, donc en particulier par $3$ et par $5$.

**Étape 2 — Montrer la divisibilité par $16$ pour $n$ impair.**
Si $n$ est impair, alors $n^2\equiv1\pmod8$, donc $n^2=1+8k$ pour un certain entier $k$. En élevant au carré, $n^4=1+16k+64k^2\equiv1\pmod{16}$. Ainsi $16$ divise $n^4-1$, et comme $n$ est entier, $16$ divise $n(n^4-1)=n^5-n$.

**Étape 3 — Combiner les divisibilités.**
Les entiers $16$, $3$ et $5$ sont deux à deux premiers entre eux et divisent tous $n^5-n$. Leur produit $16\times3\times5=240$ divise donc $n^5-n$. La réponse est « oui ».

> **Conclusion.** L'entier $240$ divise $n^5-n$ pour tout entier impair $n$ : la réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
La démonstration du cours établit que $n^5-n$ est divisible par $2$, par $3$ et par $5$ pour tout entier $n$, donc par leur produit $30$ puisque ces nombres sont deux à deux premiers entre eux. A et B sont vraies.

**Étape 2 — Réfuter C.**
Pour $n=2$, $n^5-n=30$, qui n'est pas divisible par $60$. C est fausse.

**Étape 3 — Justifier D.**
Dire que $30\mid(n^5-n)$ équivaut exactement à $n^5\equiv n\pmod{30}$. C'est donc la même affirmation que B, déjà démontrée. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n$, $n^5-n$ est divisible par $2$, par $3$ et par $5$. », la proposition B : « Pour tout entier $n$, on a $30\mid(n^5-n)$. » et la proposition D : « Pour tout entier $n$, on a $n^5\equiv n\pmod{30}$. ».`,
  ],
  "exp-arithmetique-congruences-p11-s0": [
    r`**Étape 1 — Énoncer le théorème.**
Pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, il existe un unique couple $(q,r)$ avec $q\in\mathbb{Z}$ et $r\in\mathbb{N}$ tel que
$$a=bq+r\quad\text{et}\quad 0\le r<b.$$

**Étape 2 — Commenter les conditions.**
Le quotient $q$ peut être négatif ou nul ; seul le reste $r$ est astreint à rester dans l'intervalle $[0,b[$. Le reste n'est donc jamais égal à $b$.

**Étape 3 — Éliminer les distracteurs.**
B impose $0<r\le b$, C écrit $a=bq-r$ et D autorise un reste négatif. Seule A respecte les deux conditions du théorème.

> **Conclusion.** La bonne réponse est la proposition A : « $a=bq+r$ avec $0\le r<b$ ».`,
    r`**Étape 1 — Poser la division.**
On cherche $q\in\mathbb{Z}$ et $r\in\mathbb{N}$ tels que $47=5q+r$ avec $0\le r<5$.

**Étape 2 — Trouver le quotient.**
Le plus grand multiple de $5$ inférieur ou égal à $47$ est $5\times9=45$, donc $q=9$.

**Étape 3 — Calculer le reste.**
$$r=47-45=2.$$
On contrôle que $0\le2<5$. Le reste vaut donc $2$, et non $4$.

> **Conclusion.** Le reste de la division euclidienne de $47$ par $5$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Écrire la division de $-17$ par $5$.**
On cherche $q\in\mathbb{Z}$ et $r\in\mathbb{N}$ tels que $-17=5q+r$ avec $0\le r<5$.

**Étape 2 — Choisir le quotient.**
On a $5\times(-4)=-20$, donc $-17=5\times(-4)+3$. Le reste vaut $3$, qui vérifie bien $0\le3<5$.

**Étape 3 — Répondre.**
Le reste est $3$ et non $-2$. En effet, l'écriture $-17=5\times(-3)+(-2)$ est incorrecte car le reste doit être positif ou nul. La réponse est non.

> **Conclusion.** La réponse est : non, le reste de la division euclidienne de $-17$ par $5$ vaut $3$ et non $-2$.`,
    r`**Étape 1 — Utiliser l'écriture de la division.**
Pour la division de $-17$ par $5$, on a trouvé
$$-17=5\times(-4)+3,$$
avec $0\le3<5$.

**Étape 2 — Identifier le quotient.**
Dans l'égalité $a=bq+r$, le quotient est le nombre $q$ placé devant $b$ : ici $q=-4$.

**Étape 3 — Contrôler.**
On vérifie que $5\times(-4)+3=-20+3=-17$ et que le reste $3$ appartient à $[0,5[$. Le quotient est donc bien $-4$, et non $4$ ni $-3$.

> **Conclusion.** Le quotient de la division euclidienne de $-17$ par $5$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Rappeler la division euclidienne.**
Pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, il existe un unique couple $(q,r)$ tel que $a=bq+r$ avec $0\le r<b$.

**Étape 2 — Traduire la divisibilité.**
Dire que $b$ divise $a$ signifie qu'il existe $k\in\mathbb{Z}$ tel que $a=bk$. En comparant avec $a=bq+r$, on obtient $r=b(k-q)$, donc $b$ divise $r$.

**Étape 3 — Conclure avec l'encadrement.**
Comme $0\le r<b$, le seul multiple de $b$ possible est $r=0$. Réciproquement, si $r=0$, alors $a=bq$ et $b\mid a$. Seule C traduit cette équivalence.

> **Conclusion.** La bonne réponse est la proposition C : « le reste de la division euclidienne de $a$ par $b$ est nul ».`,
    r`**Étape 1 — Encadrer $2024$ par des multiples de $7$.**
On calcule $7\times289=2023$ et $7\times290=2030$. Donc $2023\le2024<2030$.

**Étape 2 — Écrire la division.**
$$2024=7\times289+1,$$
et le reste $1$ vérifie $0\le1<7$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $2024$ par $7$ est donc $1$. On peut aussi remarquer que $2024\equiv1\pmod7$, ce qui confirme le résultat.

> **Conclusion.** Le reste de la division euclidienne de $2024$ par $7$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Chercher le quotient entier.**
On veut écrire $-23=6q+r$ avec $0\le r<6$. Le multiple de $6$ juste inférieur à $-23$ est $6\times(-4)=-24$.

**Étape 2 — Calculer le reste.**
$$r=-23-6\times(-4)=-23+24=1,$$
et $0\le1<6$. Ainsi $-23=6\times(-4)+1$.

**Étape 3 — Éliminer les distracteurs.**
B donne $-25$, C donne $-23$ mais avec un reste $-5$ négatif, D donne $-23$ avec un reste $7\ge6$. Seule A est la division euclidienne.

> **Conclusion.** La bonne réponse est la proposition A : « $-23=6\times(-4)+1$ ».`,
    r`**Étape 1 — Utiliser l'écriture euclidienne.**
On a $-23=6\times(-4)+1$, avec $0\le1<6$.

**Étape 2 — Lire le quotient.**
Dans $-23=6q+r$, le quotient est $q=-4$ et le reste est $r=1$.

**Étape 3 — Vérifier.**
On contrôle que $6\times(-4)+1=-24+1=-23$ et que le reste est bien compris entre $0$ et $6$. Le quotient vaut donc $-4$, et non $-3$.

> **Conclusion.** Le quotient de la division euclidienne de $-23$ par $6$ vaut $\boxed{-4}$.`,
    r`**Étape 1 — Trouver le quotient.**
On cherche un multiple de $12$ proche de $100$ : $12\times8=96$ et $12\times9=108$. Donc le quotient est $8$.

**Étape 2 — Calculer le reste.**
$$100=12\times8+4,$$
et $0\le4<12$. Le reste vaut bien $4$.

**Étape 3 — Répondre.**
Comme $100-12\times8=4$, l'égalité annoncée est exacte. On peut aussi écrire $100\equiv4\pmod{12}$. La réponse est oui.

> **Conclusion.** La réponse est : oui, le reste de la division euclidienne de $100$ par $12$ est égal à $4$.`,
    r`**Étape 1 — Trouver le quotient.**
On calcule $13\times76=988$ et $13\times77=1001$. Comme $988\le1000<1001$, le quotient de la division de $1000$ par $13$ est $76$.

**Étape 2 — Calculer le reste.**
$$1000=13\times76+12,$$
car $1000-988=12$. On vérifie que $0\le12<13$.

**Étape 3 — Conclure.**
Le reste vaut donc $12$, soit $13-1$. C'est cohérent avec le fait que $1001=13\times77$ est divisible par $13$ et que $1000=1001-1$.

> **Conclusion.** Le reste de la division euclidienne de $1000$ par $13$ vaut $\boxed{12}$.`,
    r`**Étape 1 — Écrire la relation de division.**
La division euclidienne de $a$ par $7$ de quotient $-5$ et de reste $4$ donne
$$a=7\times(-5)+4,$$
car un reste de division euclidienne doit vérifier $0\le r<7$. L'affirmation B est donc vraie.

**Étape 2 — Calculer $a$.**
$$a=-35+4=-31.$$
L'affirmation A est vraie, tandis que C, qui propose $a=-39$, est fausse.

**Étape 3 — Vérifier la condition sur le reste.**
Le reste $4$ vérifie bien $0\le4<7$, donc D est vraie. L'écriture $-31=7\times(-5)+4$ est ainsi une division euclidienne valide.

> **Conclusion.** La bonne réponse est la proposition A : « $a=-31$ », la proposition B : « $a=7\times(-5)+4$ » et la proposition D : « Le reste $4$ vérifie bien $0\le4<7$. ».`,
    r`**Étape 1 — Chercher un multiple de $7$ proche de $-31$.**
On a $7\times(-5)=-35$ et $7\times(-4)=-28$. Le plus grand multiple de $7$ inférieur ou égal à $-31$ est $-35$.

**Étape 2 — Calculer le reste associé.**
$$-31=7\times(-5)+4,$$
avec $0\le4<7$. Cette écriture est donc la division euclidienne de $-31$ par $7$.

**Étape 3 — Éliminer les distracteurs.**
A donne $-31$ mais avec un reste $-3$ négatif ; B donne $-25$ et C donne $-39$, qui ne valent pas $-31$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-31=7\times(-5)+4$ ».`,
    r`**Étape 1 — Calculer $10^6$ modulo $7$ par étapes.**
On a $10\equiv3\pmod7$. En élevant au carré, $10^2\equiv3^2=9\equiv2\pmod7$.

**Étape 2 — Élever à la puissance $3$.**
Alors $10^6=(10^2)^3\equiv2^3=8\equiv1\pmod7$. On peut aussi écrire $10^6=1\,000\,000=7\times142\,857+1$.

**Étape 3 — Conclure.**
Comme $10^6\equiv1\pmod7$ et $0\le1<7$, le reste de la division euclidienne de $10^6$ par $7$ est $1$.

> **Conclusion.** Le reste de la division euclidienne de $10^6$ par $7$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Écrire la division de $-7$ par $7$.**
On cherche $q\in\mathbb{Z}$ et $r\in\mathbb{N}$ tels que $-7=7q+r$ avec $0\le r<7$.

**Étape 2 — Trouver $q$ et $r$.**
On a
$$-7=7\times(-1)+0.$$
Le reste est $r=0$, qui vérifie bien $0\le0<7$.

**Étape 3 — Répondre.**
Comme $-7$ est un multiple de $7$ (il vaut $7\times(-1)$), son reste dans la division euclidienne par $7$ est nul. La réponse est oui.

> **Conclusion.** La réponse est : oui, le reste de la division euclidienne de $-7$ par $7$ est nul.`,
    r`**Étape 1 — Reconnaître une division euclidienne.**
L'égalité $a=9q+5$ avec $q\in\mathbb{Z}$ est de la forme $a=bq+r$ avec $b=9$ et $r=5$.

**Étape 2 — Vérifier l'encadrement du reste.**
On a bien $0\le5<9$. L'écriture satisfait donc toutes les conditions de la division euclidienne de $a$ par $9$.

**Étape 3 — Conclure par unicité.**
D'après l'unicité du couple $(q,r)$, le quotient est $q$ et le reste est $5$. Le reste ne dépend pas de la valeur de $q$.

> **Conclusion.** Le reste de la division euclidienne de $a$ par $9$ vaut $\boxed{5}$.`,
    r`**Étape 1 — Rappeler la division euclidienne.**
On a $a=bq+r$ avec $0\le r<b$. Le reste $r$ est l'unique entier de $[0,b[$ tel que $a\equiv r\pmod b$.

**Étape 2 — Utiliser l'équivalence.**
On a $b\mid a$ si et seulement si $b\mid(a-bq)$, c'est-à-dire $b\mid r$. Comme $0\le r<b$, $b\mid r$ équivaut à $r=0$.

**Étape 3 — Éliminer les distracteurs.**
B est impossible car $r<b$, C confond quotient nul et reste nul, D est faux car $a$ peut être négatif et divisible par $b$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $r=0$ ».`,
    r`**Étape 1 — Chercher le quotient.**
On veut écrire $-100=13q+r$ avec $0\le r<13$. On a $13\times(-8)=-104$ et $13\times(-7)=-91$. Le multiple adapté est $-104$.

**Étape 2 — Calculer le reste.**
$$-100=13\times(-8)+4,$$
car $-100-(-104)=4$. On vérifie que $0\le4<13$.

**Étape 3 — Conclure.**
Le reste de la division euclidienne de $-100$ par $13$ est donc $4$. On peut contrôler que $-100\equiv4\pmod{13}$, puisque $-100-4=-104=-8\times13$.

> **Conclusion.** Le reste de la division euclidienne de $-100$ par $13$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Encadrer $-58$ par des multiples de $11$.**
On a $11\times(-6)=-66$ et $11\times(-5)=-55$. Donc $-66\le-58<-55$, le quotient est $-6$.

**Étape 2 — Calculer le reste.**
$$-58=11\times(-6)+8,$$
car $-58+66=8$. Le reste $8$ vérifie bien $0\le8<11$.

**Étape 3 — Contrôler.**
On peut vérifier que $-58-8=-66=-6\times11$, donc $-58\equiv8\pmod{11}$. Le reste est bien $8$, positif et inférieur à $11$.

> **Conclusion.** Le reste de la division euclidienne de $-58$ par $11$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Traduire la condition.**
Le reste de la division euclidienne de $50$ par $n$ est $2$ si et seulement si
$$50=nq+2,$$
avec $q\in\mathbb{N}$ et $0\le2<n$. Ainsi $n$ divise $48$ et $n>2$.

**Étape 2 — Lister les diviseurs de $48$.**
Les diviseurs positifs de $48$ sont $1,2,3,4,6,8,12,16,24,48$. Ceux strictement supérieurs à $2$ sont $3,4,6,8,12,16,24,48$.

**Étape 3 — Vérifier et compter.**
Pour chacun de ces $8$ entiers, $50=nq+2$ donne un quotient entier $q$ et un reste $2<n$. Il y a donc $8$ valeurs possibles de $n$.

> **Conclusion.** Il y a $\boxed{8}$ entiers $n$ tels que le reste de la division euclidienne de $50$ par $n$ soit $2$.`,
    r`**Étape 1 — Vérifier A et B.**
A est l'énoncé même de la division euclidienne : pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, le reste vérifie $0\le r<b$, donc A est vraie. Pour $-17$ par $5$, on a $-17=5\times(-4)+3$ : le quotient vaut $-4$, donc B est vraie.

**Étape 2 — Réfuter C et vérifier D.**
Le reste vaut $3$ et non $-2$ : écrire $-17=5\times(-3)+(-2)$ est incorrect car un reste est toujours positif ou nul. C est fausse. Enfin, $b\mid a$ équivaut à l'existence de $k$ tel que $a=bk$, ce qui correspond exactement au reste nul : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Pour $a\in\mathbb{Z}$ et $b\in\mathbb{N}^*$, le reste vérifie $0\le r<b$. », la proposition B : « Le quotient de la division euclidienne de $-17$ par $5$ vaut $-4$. » et la proposition D : « On a $b\mid a$ si et seulement si le reste de la division euclidienne de $a$ par $b$ est nul. ».`,
  ],
  "exp-arithmetique-congruences-p11-s1": [
    r`**Étape 1 — Énoncer la définition.**
Pour $a\in\mathbb{Z}\setminus\{0\}$ et $b\in\mathbb{Z}$, dire que $a$ divise $b$ signifie qu'il existe un entier relatif $k$ tel que $b=ak$.

**Étape 2 — Commenter le quotient.**
Le quotient $k$ peut être négatif, nul ou positif : par exemple $4\mid(-8)$ avec $k=-2$, ou $5\mid0$ avec $k=0$. La définition ne se limite donc pas aux entiers naturels.

**Étape 3 — Éliminer les distracteurs.**
B inverse les rôles de $a$ et $b$, C ne décrit que le cas $b=0$ et D interdit $k\leq0$. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « il existe $k\in\mathbb{Z}$ tel que $b=ak$ ».`,
    r`**Étape 1 — Traduire l'égalité.**
On cherche $k\in\mathbb{Z}$ tel que $56=8k$. C'est la traduction de la divisibilité de $56$ par $8$.

**Étape 2 — Calculer.**
$$k=\frac{56}{8}=7.$$

**Étape 3 — Vérifier.**
On contrôle que $8\times7=56$. Le quotient est bien un entier : $56$ est donc un multiple de $8$, et $8\mid56$. Dans la division euclidienne de $56$ par $8$, le quotient vaut $7$ et le reste vaut $0$, ce qui confirme la divisibilité.

> **Conclusion.** On a $k=\boxed{7}$.`,
    r`**Étape 1 — Chercher un entier $k$.**
Pour montrer que $3\mid(-12)$, on cherche $k\in\mathbb{Z}$ tel que $-12=3k$.

**Étape 2 — Trouver $k$.**
On a
$$-12=3\times(-4),$$
donc $k=-4$ convient. Le quotient est négatif, ce qui est permis dans la définition.

**Étape 3 — Conclure.**
L'égalité $-12=3\times(-4)$ montre que $-12$ est un multiple de $3$. La réponse est oui.

> **Conclusion.** La réponse est : oui, le nombre $3$ divise $-12$ car $-12=3\times(-4)$.`,
    r`**Étape 1 — Traduire la question.**
On cherche l'entier $k$ tel que $35=(-7)k$, c'est-à-dire le quotient de $35$ par $-7$.

**Étape 2 — Calculer.**
$$k=\frac{35}{-7}=-5.$$

**Étape 3 — Contrôler.**
On vérifie que $(-7)\times(-5)=35$ : le produit de deux nombres négatifs est positif. Ainsi $-7\mid35$ et le quotient vaut $-5$. On peut aussi observer que $35=7\times5$ : le quotient par $-7$ est l'opposé du quotient par $7$, d'où $-5$.

> **Conclusion.** On a $k=\boxed{-5}$.`,
    r`**Étape 1 — Tester A et B.**
Pour A, $12$ n'est pas un multiple de $5$ : $12=5\times2+2$, donc $5\nmid12$. Pour B, la division par $0$ n'est pas définie et $0$ ne divise aucun entier non nul : $0\nmid7$.

**Étape 2 — Tester C.**
On a $-8=4\times(-2)$, avec $-2\in\mathbb{Z}$. Donc $4\mid(-8)$ : l'affirmation C est vraie.

**Étape 3 — Tester D.**
On a $-10=(-3)\times3+(-1)$, le reste n'est pas nul, donc $-3\nmid(-10)$. Seule C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $4\mid(-8)$ ».`,
    r`**Étape 1 — Écrire les combinaisons.**
On a $7\mid21$ et $7\mid35$. D'après la propriété de stabilité, $7$ divise toute combinaison linéaire $21u+35v$ avec $u,v\in\mathbb{Z}$.

**Étape 2 — Calculer pour $u=2$ et $v=-1$.**
$$21\times2+35\times(-1)=42-35=7.$$

**Étape 3 — Contrôler.**
Le résultat $7$ est bien un multiple de $7$ (quotient $1$), ce qui illustre la propriété : $7\mid21$, $7\mid35$ et $7\mid(2\times21-35)$.

> **Conclusion.** On obtient $21\times2+35\times(-1)=\boxed{7}$.`,
    r`**Étape 1 — Traduire les hypothèses.**
Si $a\mid b$ et $a\mid c$, il existe $k,k'\in\mathbb{Z}$ tels que $b=ak$ et $c=ak'$.

**Étape 2 — Calculer la combinaison linéaire.**
Pour tous $u,v\in\mathbb{Z}$,
$$bu+cv=aku+ak'v=a(ku+k'v).$$

**Étape 3 — Conclure.**
Comme $ku+k'v\in\mathbb{Z}$, le nombre $a$ divise $bu+cv$. Les distracteurs A et D ne sont pas des combinaisons linéaires, et C ajoute une condition inutile. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $a\mid(bu+cv)$ ».`,
    r`**Étape 1 — Traduire les hypothèses.**
Comme $4\mid x$ et $4\mid y$, il existe $k,k'\in\mathbb{Z}$ tels que $x=4k$ et $y=4k'$.

**Étape 2 — Vérifier la somme et la combinaison linéaire.**
On a $x+y=4(k+k')$, donc $4\mid(x+y)$. De même, $3x-5y=4(3k-5k')$, donc $4\mid(3x-5y)$.

**Étape 3 — Vérifier le produit et réfuter la dernière option.**
$xy=(4k)(4k')=16kk'=4(4kk')$, donc $4\mid(xy)$. En revanche, $x+1=4k+1$ n'est pas multiple de $4$ (reste $1$). Les affirmations A, B et C sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « $4\mid(x+y)$ », la proposition B : « $4\mid(3x-5y)$ » et la proposition C : « $4\mid(xy)$ ».`,
    r`**Étape 1 — Utiliser la transitivité.**
On sait que si $a\mid b$ et $b\mid c$, alors $a\mid c$. Ici $6\mid18$ et $18\mid180$, donc $6\mid180$.

**Étape 2 — Calculer le quotient.**
On cherche $k$ tel que $180=6k$ :
$$k=\frac{180}{6}=30.$$

**Étape 3 — Vérifier.**
On contrôle que $6\times30=180$. On peut aussi écrire $18=6\times3$ et $180=18\times10$, d'où $180=6\times(3\times10)=6\times30$.

> **Conclusion.** On a $180=6\times\boxed{30}$.`,
    r`**Étape 1 — Exploiter $a\mid b$ et $b\mid a$.**
Pour $a,b$ non nuls, $a\mid b$ donne $b=ak$ avec $k\in\mathbb{Z}\setminus\{0\}$ et $b\mid a$ donne $a=bk'$ avec $k'\in\mathbb{Z}$. Alors $a=akk'$, donc $kk'=1$, d'où $k=\pm1$.

**Étape 2 — En déduire les valeurs de $b$.**
Ainsi $b=\pm a=\pm9$. Comme on impose $b<0$, on obtient $b=-9$.

**Étape 3 — Contrôler.**
On a bien $9\mid(-9)$ (quotient $-1$) et $(-9)\mid9$ (quotient $-1$). La valeur $b=-9$ convient.

> **Conclusion.** On a $b=\boxed{-9}$.`,
    r`**Étape 1 — Traduire $5\mid x$.**
Si $5\mid x$, il existe $k\in\mathbb{Z}$ tel que $x=5k$.

**Étape 2 — Ajouter $15$.**
$$x+15=5k+15=5(k+3).$$
Comme $k+3\in\mathbb{Z}$, le nombre $5$ divise $x+15$.

**Étape 3 — Lire le reste.**
La division euclidienne de $x+15$ par $5$ donne donc un reste nul : $x+15=5(k+3)+0$. Le reste est $0$.

> **Conclusion.** Le reste de la division euclidienne de $x+15$ par $5$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Traduire les hypothèses.**
Si $a\mid b$ et $b\mid c$, il existe $k,k'\in\mathbb{Z}$ tels que $b=ak$ et $c=bk'$.

**Étape 2 — Composer les égalités.**
En remplaçant $b$ par $ak$, on obtient
$$c=(ak)k'=a(kk').$$
Comme $kk'\in\mathbb{Z}$, on a $a\mid c$.

**Étape 3 — Éliminer les distracteurs.**
A et B inversent le sens de la divisibilité, et C ajoute une condition $a>0$ inutile. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $a\mid c$ ».`,
    r`**Étape 1 — Lister les diviseurs positifs.**
On cherche les entiers $k>0$ tels que $k\mid12$, c'est-à-dire les diviseurs positifs de $12$.

**Étape 2 — Les énumérer.**
$$12=1\times12=2\times6=3\times4.$$
Les diviseurs positifs sont donc $1,2,3,4,6,12$.

**Étape 3 — Compter.**
Il y en a six au total. On peut vérifier que chacun divise $12$ et qu'aucun autre entier positif ne le fait.

> **Conclusion.** Il y a $\boxed{6}$ entiers $k>0$ tels que $k\mid12$.`,
    r`**Étape 1 — Prendre un contre-exemple.**
La réciproque de « $a\mid b$ » serait « $b\mid a$ ». Pour la tester, on peut choisir $a=2$ et $b=6$.

**Étape 2 — Vérifier les deux sens.**
On a bien $2\mid6$ car $6=2\times3$. En revanche, $6$ ne divise pas $2$ : le seul multiple de $6$ inférieur ou égal à $2$ est $0$, et $2=6\times0+2$ a pour reste $2$.

**Étape 3 — Conclure.**
La propriété n'est pas vraie en général : la réponse est non.

> **Conclusion.** La réponse est : non, $a\mid b$ n'entraîne pas toujours $b\mid a$ (par exemple $2\mid6$ mais $6\nmid2$).`,
    r`**Étape 1 — Utiliser la stabilité par combinaison linéaire.**
Comme $7\mid21$ et $7\mid14$, le nombre $7$ divise $21u+14v$ pour tous entiers $u,v$.

**Étape 2 — Calculer avec $u=3$ et $v=-2$.**
$$21\times3+14\times(-2)=63-28=35.$$

**Étape 3 — Contrôler.**
Le résultat $35$ est bien divisible par $7$ : $35=7\times5$. C'est cohérent, car $7\mid21$ et $7\mid14$.

> **Conclusion.** On obtient $21\times3+14\times(-2)=\boxed{35}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la propriété de transitivité : si $a\mid b$ et $b\mid c$, alors $a\mid c$. B est la stabilité par combinaison linéaire : $a\mid b$ et $a\mid c$ entraînent $a\mid(bu+cv)$ car $b=ak$ et $c=ak'$ donnent $bu+cv=a(ku+k'v)$. A et B sont vraies.

**Étape 2 — Vérifier C et D.**
C est fausse : $2\mid4$ mais $4\nmid2$. D est vraie : si $a\mid b$ et $b\mid c$, alors $a\mid c$ et $a\mid b$, donc $a\mid(b+c)$.

**Étape 3 — Conclure.**
L'affirmation demandée est la fausse : c'est C.

> **Conclusion.** La bonne réponse est la proposition C : « Si $a\mid b$, alors $b\mid a$. ».`,
    r`**Étape 1 — Utiliser les deux divisibilités.**
On a $a\mid b$ et $b\mid a$ avec $a,b$ non nuls. Alors $b=ak$ et $a=bk'$ avec $k,k'\in\mathbb{Z}\setminus\{0\}$, donc $kk'=1$, d'où $k=\pm1$.

**Étape 2 — En déduire $b$.**
Ainsi $b=\pm a$. Pour $a=2024$, les valeurs possibles sont $b=2024$ et $b=-2024$.

**Étape 3 — Compter.**
Cela donne exactement $2$ valeurs possibles pour $b$, toutes deux non nulles.

> **Conclusion.** Il y a $\boxed{2}$ valeurs possibles pour $b$.`,
    r`**Étape 1 — Utiliser la stabilité.**
Si $n\mid6$ et $n\mid10$, alors $n$ divise toute combinaison linéaire $6u+10v$. Avec $u=2$ et $v=-1$, on obtient $6\times2+10\times(-1)=2$. Donc $n\mid2$.

**Étape 2 — Lister les possibilités positives.**
Les diviseurs positifs de $2$ sont $n=1$ et $n=2$. Les deux divisent bien $6$ et $10$.

**Étape 3 — Choisir le plus grand.**
La plus grande valeur positive possible est donc $2$.

> **Conclusion.** La plus grande valeur positive possible de $n$ est $\boxed{2}$.`,
    r`**Étape 1 — Traduire les hypothèses.**
Si $a\mid b$ et $a\mid c$, il existe $k,k'\in\mathbb{Z}$ tels que $b=ak$ et $c=ak'$.

**Étape 2 — Calculer $b-c$.**
$$b-c=ak-ak'=a(k-k').$$

**Étape 3 — Conclure.**
Comme $k-k'\in\mathbb{Z}$, le nombre $a$ divise $b-c$. C'est le cas particulier $u=1$ et $v=-1$ de la stabilité par combinaison linéaire. La réponse est oui.

> **Conclusion.** La réponse est : oui, si $a\mid b$ et $a\mid c$, alors $a\mid(b-c)$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est la transitivité : vraie. Pour B, si $b=ak$ et $c=ak'$, alors $2b-3c=a(2k-3k')$, donc $a\mid(2b-3c)$ : vraie. Pour C, tout $a\neq0$ vérifie $0=a\times0$, donc $a\mid0$ : vraie.

**Étape 2 — Réfuter D.**
Pour $a=2$, on a $2\nmid1$ : les seuls multiples de $2$ sont $0,2,-2,\dots$ et $1$ n'en fait pas partie. D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont donc A, B et C.

> **Conclusion.** La bonne réponse est la proposition A : « Si $a\mid b$ et $b\mid c$, alors $a\mid c$. », la proposition B : « Si $a\mid b$ et $a\mid c$, alors $a\mid(2b-3c)$. » et la proposition C : « Tout entier $a$ non nul divise $0$. ».`,
  ],
  "exp-arithmetique-congruences-p11-s2": [
    r`**Étape 1 — Énoncer la définition.**
Pour $n\in\mathbb{N}^*$, dire que $a$ et $b$ sont congrus modulo $n$ signifie que $n$ divise leur différence : $a\equiv b\pmod n$ équivaut à $n\mid(a-b)$.

**Étape 2 — Donner les formes équivalentes.**
Cela revient aussi à écrire $a=b+kn$ avec $k\in\mathbb{Z}$, ou encore à dire que $a$ et $b$ ont le même reste dans la division euclidienne par $n$.

**Étape 3 — Éliminer les distracteurs.**
B utilise la somme $a+b$, C impose une différence égale à $n$, ce qui est trop restrictif, et D parle du produit $ab$. Seule A traduit la définition.

> **Conclusion.** La bonne réponse est la proposition A : « $n\mid(a-b)$ ».`,
    r`**Étape 1 — Faire la division euclidienne de $37$ par $5$.**
On a $37=5\times7+2$, avec $0\le2<5$. Le quotient est $7$ et le reste est $2$.

**Étape 2 — Traduire en congruence.**
L'écriture $37=5\times7+2$ signifie que $37-2=35=5\times7$ est divisible par $5$, donc $37\equiv2\pmod5$.

**Étape 3 — Contrôler l'encadrement.**
Le reste $2$ vérifie bien $0\le2<5$. C'est l'unique entier de cet intervalle congru à $37$ modulo $5$.

> **Conclusion.** On a $37\equiv2\pmod5$, donc $r=\boxed{2}$.`,
    r`**Étape 1 — Appliquer la définition.**
On a $17\equiv2\pmod5$ si et seulement si $5\mid(17-2)$.

**Étape 2 — Calculer la différence.**
$$17-2=15=5\times3.$$
La différence est donc un multiple de $5$.

**Étape 3 — Conclure.**
La condition de divisibilité est vérifiée. On peut aussi remarquer que $17$ et $2$ ont le même reste $2$ dans la division euclidienne par $5$. La réponse est oui.

> **Conclusion.** La réponse est : oui, on a $17\equiv2\pmod5$ car $17-2=15$ est divisible par $5$.`,
    r`**Étape 1 — Chercher le reste positif.**
Le reste modulo $7$ doit appartenir à $\{0,1,2,3,4,5,6\}$. On cherche $r$ tel que $-3\equiv r\pmod7$, c'est-à-dire $r-(-3)=r+3$ divisible par $7$.

**Étape 2 — Trouver $r$.**
Pour $r=4$, on a $r+3=7$, divisible par $7$. Donc
$$-3=7\times(-1)+4.$$

**Étape 3 — Contrôler.**
L'écriture $-3=7\times(-1)+4$ est la division euclidienne de $-3$ par $7$, avec $0\le4<7$. Le reste est donc $4$, et non $-3$.

> **Conclusion.** Le reste de $-3$ modulo $7$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Tester A et B.**
Pour A, $10-1=9$ n'est pas divisible par $4$, donc $10\not\equiv1\pmod4$. Pour B, $8-2=6$ n'est pas divisible par $5$, donc $8\not\equiv2\pmod5$.

**Étape 2 — Tester C.**
Pour C, $15-1=14$ n'est pas divisible par $6$, donc $15\not\equiv1\pmod6$.

**Étape 3 — Tester D.**
Pour D, $17-2=15=3\times5$ est divisible par $3$, donc $17\equiv2\pmod3$. Seule D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $17\equiv2\pmod3$ ».`,
    r`**Étape 1 — Utiliser la compatibilité avec l'addition.**
Si $a\equiv3\pmod7$ et $b\equiv5\pmod7$, alors $a+b\equiv3+5=8\pmod7$.

**Étape 2 — Réduire modulo $7$.**
Comme $8=7\times1+1$, on a $8\equiv1\pmod7$. Donc $a+b\equiv1\pmod7$.

**Étape 3 — Contrôler sur un exemple.**
Si $a=3$ et $b=5$, alors $a+b=8\equiv1\pmod7$. Si on ajoute $7$ à $a$, la somme augmente de $7$ et reste congrue à $1$. Le reste est bien $1$.

> **Conclusion.** On a $a+b\equiv\boxed{1}\pmod7$.`,
    r`**Étape 1 — Traduire les hypothèses.**
Si $a\equiv b\pmod n$ et $c\equiv d\pmod n$, alors $a-b$ et $c-d$ sont des multiples de $n$.

**Étape 2 — Additionner les congruences.**
On a
$$(a+c)-(b+d)=(a-b)+(c-d),$$
qui est une somme de multiples de $n$, donc un multiple de $n$. Ainsi $a+c\equiv b+d\pmod n$.

**Étape 3 — Éliminer les distracteurs.**
A et C se trompent sur les signes de $d$, et D remplace la somme par le produit $ac$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $a+c\equiv b+d\pmod n$ ».`,
    r`**Étape 1 — Utiliser la compatibilité avec le produit.**
Si $a\equiv4\pmod9$ et $b\equiv7\pmod9$, alors $ab\equiv4\times7=28\pmod9$.

**Étape 2 — Réduire modulo $9$.**
On a $28=9\times3+1$, donc $28\equiv1\pmod9$. Ainsi $ab\equiv1\pmod9$.

**Étape 3 — Contrôler.**
Avec $a=4$ et $b=7$, le produit vaut $28$, dont le reste dans la division par $9$ est $1$. Le résultat est cohérent.

> **Conclusion.** On a $ab\equiv\boxed{1}\pmod9$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $a\equiv b\pmod{12}$, alors $12\mid(a-b)$.

**Étape 2 — Utiliser $4\mid12$.**
On a $a-b=12k$ pour un certain $k\in\mathbb{Z}$. Comme $12=4\times3$, on obtient
$$a-b=4\times(3k),$$
donc $4\mid(a-b)$.

**Étape 3 — Conclure.**
La condition $4\mid(a-b)$ signifie exactement $a\equiv b\pmod4$. On peut aussi invoquer la règle : si $m\mid n$, la congruence modulo $n$ entraîne la congruence modulo $m$. La réponse est oui.

> **Conclusion.** La réponse est : oui, $a\equiv b\pmod{12}$ entraîne $a\equiv b\pmod4$ car $4\mid12$.`,
    r`**Étape 1 — Utiliser les puissances.**
Si $a\equiv2\pmod5$, alors en élevant au carré : $a^2\equiv2^2=4\pmod5$.

**Étape 2 — Réduire.**
Le nombre $4$ vérifie $0\le4<5$ : c'est déjà le reste modulo $5$.

**Étape 3 — Contrôler.**
Si $a=2$, alors $a^2=4\equiv4\pmod5$. Si $a=7$, alors $a^2=49=5\times9+4$, de reste $4$. Plus généralement, $a=2+5k$ donne $a^2=4+20k+25k^2=4+5(4k+5k^2)$, donc $a^2\equiv4\pmod5$. Le résultat est cohérent.

> **Conclusion.** On a $a^2\equiv\boxed{4}\pmod5$.`,
    r`**Étape 1 — Relier $43$ et $3$ modulo $8$.**
On cherche $k$ tel que $43=3+8k$, ce qui signifie que $43-3=8k$ est divisible par $8$.

**Étape 2 — Calculer.**
$$43-3=40=8\times5,$$
donc $k=5$. On a bien $43=3+8\times5$.

**Étape 3 — Interpréter.**
Cette égalité montre que $43\equiv3\pmod8$. Le reste de la division de $43$ par $8$ est d'ailleurs $3$, puisque $43=8\times5+3$. Plus généralement, $a\equiv b\pmod n$ équivaut à l'existence d'un entier $k$ tel que $a=b+kn$ ; ici $40$ est bien un multiple de $8$.

> **Conclusion.** On a $k=\boxed{5}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $a\equiv b\pmod n$, alors $n\mid(a-b)$, c'est-à-dire $a-b=kn$ pour un certain $k\in\mathbb{Z}$.

**Étape 2 — Utiliser $m\mid n$.**
Comme $m\mid n$, on a $n=mq$ avec $q\in\mathbb{Z}$. Alors
$$a-b=k(mq)=m(kq),$$
donc $m\mid(a-b)$.

**Étape 3 — Conclure.**
Cela signifie $a\equiv b\pmod m$. Les distracteurs B, C et D sont faux ou inversent les rôles. Seule A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $a\equiv b\pmod m$ ».`,
    r`**Étape 1 — Réduire la base modulo $7$.**
On a $2^3=8\equiv1\pmod7$. Donc $2^{10}=2^{9}\times2=(2^3)^3\times2$.

**Étape 2 — Calculer.**
$$2^{10}\equiv1^3\times2=2\pmod7.$$
On peut aussi écrire $2^{10}=1024=7\times146+2$.

**Étape 3 — Lire le reste.**
Comme $2$ est compris entre $0$ et $6$, c'est le reste de la division euclidienne de $2^{10}$ par $7$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $7$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Traduire l'hypothèse.**
Si $2x\equiv2y\pmod6$, alors $6\mid2(x-y)$, c'est-à-dire $2(x-y)=6k$ pour un certain $k\in\mathbb{Z}$.

**Étape 2 — Simplifier.**
En divisant par $2$, on obtient $x-y=3k$, donc $3\mid(x-y)$, soit $x\equiv y\pmod3$. On ne peut pas conclure modulo $6$.

**Étape 3 — Donner un contre-exemple.**
Prenons $x=4$ et $y=1$ : $2x=8\equiv2\pmod6$ et $2y=2\equiv2\pmod6$, donc $2x\equiv2y\pmod6$. Pourtant $x-y=3$ n'est pas divisible par $6$, donc $x\not\equiv y\pmod6$. La réponse est non.

> **Conclusion.** La réponse est : non, $2x\equiv2y\pmod6$ entraîne seulement $x\equiv y\pmod3$, pas modulo $6$.`,
    r`**Étape 1 — Utiliser la compatibilité avec les puissances.**
Si $a\equiv3\pmod{10}$, alors $a^2\equiv3^2=9\pmod{10}$.

**Étape 2 — Ajouter $1$.**
On obtient $a^2+1\equiv9+1=10\equiv0\pmod{10}$.

**Étape 3 — Contrôler.**
Si $a=3$, alors $a^2+1=10$, dont le reste modulo $10$ est $0$. Si $a=13$, alors $a^2+1=170=10\times17$, de reste $0$. Le résultat est cohérent.

> **Conclusion.** On a $a^2+1\equiv\boxed{0}\pmod{10}$.`,
    r`**Étape 1 — Traduire la congruence.**
Si $ac\equiv bc\pmod n$, alors $n\mid(ac-bc)$, c'est-à-dire $n\mid c(a-b)$.

**Étape 2 — Utiliser le PGCD.**
Si $\operatorname{PGCD}(c,n)=1$, alors $c$ est premier avec $n$ et le théorème de Gauss permet de simplifier : $n\mid c(a-b)$ et $\operatorname{PGCD}(c,n)=1$ donnent $n\mid(a-b)$.

**Étape 3 — Éliminer les distracteurs.**
Avec $c=0$, la congruence $0\equiv0$ est toujours vraie et ne dit rien sur $a$ et $b$. B et D ne donnent pas l'inversibilité de $c$ modulo $n$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\operatorname{PGCD}(c,n)=1$ ».`,
    r`**Étape 1 — Vérifier A et B.**
Si $a\equiv2\pmod5$, la compatibilité avec les puissances donne $a^2\equiv2^2=4\pmod5$ et $a^3\equiv2^3=8\equiv3\pmod5$. A et B sont vraies.

**Étape 2 — Calculer $a^3+3a$.**
On a $3a\equiv3\times2=6\equiv1\pmod5$, donc
$$a^3+3a\equiv3+1=4\pmod5.$$
L'affirmation C est vraie.

**Étape 3 — Réfuter D.**
On vient de trouver $a^3+3a\equiv4\pmod5$, et $4\not\equiv0\pmod5$ puisque $5\nmid4$. L'affirmation D est fausse. On peut contrôler avec $a=2$ : $a^3+3a=8+6=14\equiv4\pmod5$.

> **Conclusion.** La bonne réponse est la proposition A : « $a^2\equiv4\pmod5$ », la proposition B : « $a^3\equiv3\pmod5$ » et la proposition C : « $a^3+3a\equiv4\pmod5$ ».`,
    r`**Étape 1 — Utiliser la compatibilité avec les polynômes.**
Si $a\equiv1\pmod7$, alors $P(a)=a^2+2a+3\equiv1^2+2\times1+3\pmod7$.

**Étape 2 — Calculer.**
$$P(a)\equiv1+2+3=6\pmod7.$$

**Étape 3 — Lire le reste.**
Le nombre $6$ est compris entre $0$ et $6$ : c'est le reste de la division de $P(a)$ par $7$. On peut contrôler avec $a=1$ : $P(1)=1+2+3=6$. Avec $a=8\equiv1\pmod7$, on obtient $P(8)=64+16+3=83=7\times11+6$, de reste $6$.

> **Conclusion.** On a $P(a)\equiv\boxed{6}\pmod7$.`,
    r`**Étape 1 — Simplifier la congruence.**
On cherche $k\ge1$ tel que $2k\equiv0\pmod6$, c'est-à-dire $6\mid2k$, ou encore $3\mid k$.

**Étape 2 — Chercher le plus petit $k$.**
Les entiers $k\ge1$ divisibles par $3$ sont $3,6,9,\ldots$. Le plus petit est $k=3$.

**Étape 3 — Contrôler.**
Pour $k=3$, on a $2k=6\equiv0\pmod6$. Pour $k=1$ et $k=2$, on a $2\not\equiv0$ et $4\not\equiv0\pmod6$. La division par $2$ n'est pas directe modulo $6$ car $\operatorname{PGCD}(2,6)=2$.

> **Conclusion.** Le plus petit entier $k\ge1$ tel que $2k\equiv0\pmod6$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est la compatibilité des congruences avec les puissances. B est la compatibilité avec les polynômes à coefficients entiers. Pour D, si $m\mid n$ et $a\equiv b\pmod n$, alors $a-b$ est multiple de $n$ donc de $m$. A, B et D sont vraies.

**Étape 2 — Réfuter C.**
On a par exemple $2\times4=8\equiv2\pmod6$ et $2\times1=2\equiv2\pmod6$, donc $2\times4\equiv2\times1\pmod6$. Pourtant $4\not\equiv1\pmod6$, car $4-1=3$ n'est pas divisible par $6$. On ne peut pas diviser par $2$ modulo $6$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D ; C est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $a\equiv b\pmod n$, alors $a^k\equiv b^k\pmod n$ pour tout $k\in\mathbb{N}^*$. », la proposition B : « Si $a\equiv b\pmod n$, alors $P(a)\equiv P(b)\pmod n$ pour tout $P\in\mathbb{Z}[X]$. » et la proposition D : « Si $m\mid n$ et $a\equiv b\pmod n$, alors $a\equiv b\pmod m$. ».`,
  ],
  "exp-arithmetique-congruences-p11-s3": [
    r`**Étape 1 — Décomposer l'exposant.**
Si $a^k\equiv1\pmod n$, tout exposant $m$ s'écrit $m=qk+s$ avec $q\in\mathbb{N}$ et $0\le s<k$ (division euclidienne de $m$ par $k$).

**Étape 2 — Utiliser les propriétés des puissances.**
$$a^{qk+s}=(a^k)^q\times a^s.$$
Comme $a^k\equiv1\pmod n$, on a $(a^k)^q\equiv1^q=1\pmod n$, donc $a^{qk+s}\equiv a^s\pmod n$.

**Étape 3 — Éliminer les distracteurs.**
B et C mélangent $q$ et $s$, D annule la puissance. Seule A correspond à la formule du cours.

> **Conclusion.** La bonne réponse est la proposition A : « $a^s\pmod n$ ».`,
    r`**Étape 1 — Trouver une puissance de $2$ congrue à $1$ modulo $7$.**
On calcule $2^1=2$, $2^2=4$ et $2^3=8\equiv1\pmod7$. La période est donc $k=3$.

**Étape 2 — Réduire l'exposant modulo $3$.**
On écrit $10=3\times3+1$, donc $s=1$ et $q=3$. Ainsi
$$2^{10}=(2^3)^3\times2^1\equiv1^3\times2=2\pmod7.$$

**Étape 3 — Contrôler.**
On vérifie que $2^{10}=1024=7\times146+2$ : le reste est bien $2$, compris entre $0$ et $6$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $7$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Calculer les premiers restes.**
Modulo $7$, on a $2^1\equiv2$, $2^2\equiv4$ et $2^3\equiv8\equiv1$.

**Étape 2 — Observer la répétition.**
Comme $2^3\equiv1\pmod7$, on a $2^{3q+r}=2^r$ pour $r\in\{0,1,2\}$. La suite des restes pour $m\ge1$ est donc $2,4,1,2,4,1,\ldots$, qui se répète tous les $3$ termes.

**Étape 3 — Conclure.**
La plus petite période est bien $3$ : $2^1\not\equiv1$ et $2^2\not\equiv1\pmod7$. La réponse est oui.

> **Conclusion.** La réponse est : oui, la suite des restes de $2^m$ modulo $7$ est périodique de période $3$.`,
    r`**Étape 1 — Écrire le cycle de $2^m$ modulo $10$.**
On a $2^1\equiv2$, $2^2\equiv4$, $2^3\equiv8$ et $2^4\equiv16\equiv6\pmod{10}$. Ensuite $2^5\equiv12\equiv2\pmod{10}$ : le cycle $2,4,8,6$ se répète, de période $4$.

**Étape 2 — Réduire l'exposant.**
Comme $10=4\times2+2$, le reste de $2^{10}$ modulo $10$ correspond à la deuxième position du cycle, soit $4$.

**Étape 3 — Contrôler.**
On sait que $2^{10}=1024$, dont le chiffre des unités est $4$. Le reste modulo $10$ est donc bien $4$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $10$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Calculer les premières puissances de $3$ modulo $10$.**
On a $3^1\equiv3$, $3^2\equiv9$, $3^3\equiv27\equiv7$ et $3^4\equiv81\equiv1\pmod{10}$.

**Étape 2 — Identifier le cycle.**
Comme $3^4\equiv1\pmod{10}$, la suite des restes se répète tous les $4$ termes : $3,9,7,1,3,9,7,1,\ldots$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le reste $7$, B s'arrête trop tôt, C confond avec les puissances de $2$ ou de $6$. Seule D donne le cycle correct.

> **Conclusion.** La bonne réponse est la proposition D : « $3,9,7,1$ ».`,
    r`**Étape 1 — Rappeler le cycle de $3^m$ modulo $10$.**
On a $3^1\equiv3$, $3^2\equiv9$, $3^3\equiv7$ et $3^4\equiv1\pmod{10}$. Le cycle $3,9,7,1$ est de période $4$.

**Étape 2 — Réduire l'exposant modulo $4$.**
On écrit $10=4\times2+2$, donc $s=2$. Ainsi
$$3^{10}=(3^4)^2\times3^2\equiv1^2\times9=9\pmod{10}.$$

**Étape 3 — Contrôler.**
On peut vérifier que $3^{10}=59049$, qui se termine par $9$ : le reste modulo $10$ est bien $9$.

> **Conclusion.** Le reste de la division euclidienne de $3^{10}$ par $10$ vaut $\boxed{9}$.`,
    r`**Étape 1 — Décomposer l'exposant.**
Écrivons $m=qk+s$ avec $0\le s<k$. Alors $a^{qk+s}=(a^k)^q\times a^s$.

**Étape 2 — Remplacer $a^k$ par $-1$.**
Comme $a^k\equiv-1\pmod n$, on obtient
$$a^{qk+s}\equiv(-1)^q\times a^s\pmod n.$$
Le signe dépend donc de la parité de $q$, le quotient dans la division de l'exposant par $k$.

**Étape 3 — Éliminer les distracteurs.**
A oublie le signe $(-1)^q$, C échange les rôles de $q$ et $s$, D impose un signe négatif systématique. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $(-1)^q a^s\pmod n$ ».`,
    r`**Étape 1 — Utiliser la période $3$.**
On a $2^3=8\equiv1\pmod7$, donc la période de $2^m$ modulo $7$ est $k=3$.

**Étape 2 — Réduire l'exposant $2024$.**
On divise $2024$ par $3$ : $2024=3\times674+2$, donc $s=2$. Alors
$$2^{2024}=(2^3)^{674}\times2^2\equiv1^{674}\times4=4\pmod7.$$

**Étape 3 — Contrôler.**
La somme des chiffres de $2024$ vaut $8$, et $2024\equiv2\pmod3$ ; le reste de l'exposant est cohérent. Le reste final $4$ est bien dans $[0,7[$.

> **Conclusion.** Le reste de la division euclidienne de $2^{2024}$ par $7$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la règle de réduction.**
Quand $a^k\equiv1\pmod n$, on réduit l'exposant modulo la période $k$, et jamais modulo $n$. Ici $n=10$, mais la période de $2^m$ modulo $10$ est $k=4$.

**Étape 2 — Appliquer la règle correcte.**
On a $100=4\times25$, donc $2^{100}=(2^4)^{25}$. Or $2^4=16\equiv6\pmod{10}$, donc $2^{100}\equiv6^{25}\equiv6\pmod{10}$.

**Étape 3 — Montrer le piège.**
Remplacer $100$ par $0$ parce que $100\equiv0\pmod{10}$ donnerait $2^0=1$, ce qui est faux puisque $2^{100}$ se termine par $6$. La réponse est non.

> **Conclusion.** La réponse est : non, on réduit l'exposant modulo la période $4$ et non modulo $10$.`,
    r`**Étape 1 — Utiliser $3^4\equiv1\pmod{10}$.**
On a $3^4=81\equiv1\pmod{10}$, donc la période divise $4$.

**Étape 2 — Réduire l'exposant $20$.**
Comme $20=4\times5$, on a
$$3^{20}=(3^4)^5\equiv1^5=1\pmod{10}.$$

**Étape 3 — Contrôler.**
Dans le cycle $3,9,7,1$, l'exposant $20$ correspond à $20\equiv0\pmod4$, c'est-à-dire à la quatrième position, le reste $1$. Le résultat est cohérent.

> **Conclusion.** Le reste de la division euclidienne de $3^{20}$ par $10$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Vérifier A.**
On calcule $2^3=8=7\times1+1$, donc $2^3\equiv1\pmod7$ : A est vraie.

**Étape 2 — Vérifier B et C.**
On a $30=3\times10$, donc $30\equiv0\pmod3$ : B est vraie. Alors
$$2^{30}=(2^3)^{10}\equiv1^{10}=1\pmod7,$$
donc C est vraie.

**Étape 3 — Réfuter D.**
On vient de trouver $2^{30}\equiv1\pmod7$, et $1\not\equiv2\pmod7$ car $7\nmid(1-2)$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $2^3\equiv1\pmod7$ », la proposition B : « $30\equiv0\pmod3$ » et la proposition C : « $2^{30}\equiv1\pmod7$ ».`,
    r`**Étape 1 — Écrire la division de l'exposant.**
Si $a^k\equiv1\pmod n$, on écrit l'exposant $m=qk+s$ avec $0\le s<k$ : c'est la division euclidienne de $m$ par la période $k$.

**Étape 2 — Justifier la réduction.**
Alors $a^m=(a^k)^q\times a^s\equiv1^q\times a^s=a^s\pmod n$. Seul le reste $s$ de l'exposant modulo $k$ intervient.

**Étape 3 — Éliminer les distracteurs.**
A réduit l'exposant modulo $n$, ce qui est faux en général ; B réduit la base et D introduit un quotient artificiel. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « l'exposant modulo $k$ ».`,
    r`**Étape 1 — Utiliser la période $3$.**
On sait que $2^3\equiv1\pmod7$. On réduit l'exposant $17$ modulo $3$ :
$$17=3\times5+2.$$

**Étape 2 — Calculer.**
$$2^{17}=(2^3)^5\times2^2\equiv1^5\times4=4\pmod7.$$

**Étape 3 — Contrôler.**
Le reste de $17$ par $3$ vaut bien $2$, et $2^2=4$ est compris entre $0$ et $6$. Le résultat est cohérent.

> **Conclusion.** Le reste de la division euclidienne de $2^{17}$ par $7$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Observer le cycle.**
Modulo $10$, on a $2^1\equiv2$, $2^2\equiv4$, $2^3\equiv8$, $2^4\equiv6$, puis $2^5\equiv2$. Le cycle $2,4,8,6$ se répète donc tous les $4$ termes à partir de $m=1$.

**Étape 2 — Justifier la période $4$.**
Pour $m\ge1$, $2^{m+4}-2^m=2^m(16-1)=15\times2^m$ est divisible par $10$ (car $2^m$ est pair), donc $2^{m+4}\equiv2^m\pmod{10}$.

**Étape 3 — Conclure.**
La période est bien $4$. La réponse est oui.

> **Conclusion.** La réponse est : oui, la suite des restes de $2^m$ modulo $10$ pour $m\ge1$ est périodique de période $4$.`,
    r`**Étape 1 — Élever la congruence au carré.**
On sait que $a^5\equiv-1\pmod{11}$. En élevant au carré :
$$a^{10}=(a^5)^2\equiv(-1)^2=1\pmod{11}.$$

**Étape 2 — Lire le reste.**
Le reste $1$ vérifie $0\le1<11$. C'est donc la valeur de $a^{10}$ modulo $11$.

**Étape 3 — Interpréter avec la formule du cours.**
On a ici $k=5$, $a^5\equiv-1$, et $10=2\times5+0$ : $q=2$ est pair et $s=0$, donc $a^{10}\equiv(-1)^2a^0=1\pmod{11}$.

> **Conclusion.** On a $a^{10}\equiv\boxed{1}\pmod{11}$.`,
    r`**Étape 1 — Utiliser la période $3$.**
On a $2^3\equiv1\pmod7$. Réduisons l'exposant $2023$ modulo $3$ : la somme des chiffres vaut $2+0+2+3=7$, donc $2023\equiv1\pmod3$.

**Étape 2 — Calculer le reste.**
$$2023=3\times674+1,$$
donc $2^{2023}=(2^3)^{674}\times2\equiv1^{674}\times2=2\pmod7$.

**Étape 3 — Éliminer les distracteurs.**
Les restes possibles dans le cycle sont $1,2,4$. Ici c'est $2$, donc la proposition B. Les valeurs $1,4,3$ ne conviennent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ ».`,
    r`**Étape 1 — Ramener le chiffre des unités à un reste modulo $10$.**
Le chiffre des unités de $3^{2024}$ est le reste de $3^{2024}$ modulo $10$.

**Étape 2 — Utiliser le cycle.**
Le cycle de $3^m$ modulo $10$ est $3,9,7,1$, de période $4$ (car $3^4\equiv1$). Or $2024=4\times506$, donc
$$3^{2024}=(3^4)^{506}\equiv1^{506}=1\pmod{10}.$$

**Étape 3 — Conclure.**
Le reste modulo $10$ vaut $1$, donc le chiffre des unités est $1$. On peut vérifier que $2024$ est divisible par $4$ puisque ses deux derniers chiffres forment $24$.

> **Conclusion.** Le chiffre des unités de $3^{2024}$ est $\boxed{1}$.`,
    r`**Étape 1 — Trouver le cycle de $7^m$ modulo $10$.**
On calcule $7^1\equiv7$, $7^2\equiv49\equiv9$, $7^3\equiv9\times7=63\equiv3$ et $7^4\equiv3\times7=21\equiv1\pmod{10}$. Le cycle est $7,9,3,1$, de période $4$.

**Étape 2 — Réduire l'exposant.**
On divise $2023$ par $4$ : $2023=4\times505+3$. Donc
$$7^{2023}=(7^4)^{505}\times7^3\equiv1\times3=3\pmod{10}.$$

**Étape 3 — Contrôler.**
L'exposant $2023$ correspond à la troisième position du cycle, qui est $3$. Le reste est bien compris entre $0$ et $9$.

> **Conclusion.** Le reste de la division euclidienne de $7^{2023}$ par $10$ vaut $\boxed{3}$.`,
    r`**Étape 1 — Utiliser $4^3\equiv-1\pmod{13}$.**
On décompose l'exposant $10$ par la période $k=3$ :
$$10=3\times3+1,$$
donc $q=3$ et $s=1$.

**Étape 2 — Appliquer la formule $a^k\equiv-1$.**
$$4^{10}=(4^3)^3\times4^1\equiv(-1)^3\times4=-4\pmod{13}.$$
Comme $-4\equiv9\pmod{13}$, on obtient $4^{10}\equiv9\pmod{13}$.

**Étape 3 — Contrôler.**
Le reste $9$ vérifie $0\le9<13$, et $(-1)^3=-1$ est bien négatif puisque $q=3$ est impair. Le résultat est cohérent.

> **Conclusion.** On a $4^{10}\equiv\boxed{9}\pmod{13}$.`,
    r`**Étape 1 — Vérifier A et B.**
A est la formule de réduction lorsque $a^k\equiv1$ : en écrivant l'exposant $qk+s$, on obtient $a^{qk+s}\equiv a^s\pmod n$. B est la formule analogue lorsque $a^k\equiv-1$ : le signe est $(-1)^q$. A et B sont vraies.

**Étape 2 — Réfuter C.**
Il ne faut jamais réduire l'exposant modulo $n$. Par exemple, $2^{10}\pmod{10}$ : si on remplaçait $10$ par $0$ modulo $10$, on obtiendrait $2^0=1$, alors que $2^{10}=1024\equiv4\pmod{10}$. C est fausse.

**Étape 3 — Vérifier D.**
Modulo $7$, on a $2^1\equiv2$, $2^2\equiv4$ et $2^3\equiv8\equiv1$, puis le cycle $2,4,1$ se répète : période $3$. D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $a^k\equiv1\pmod n$, alors $a^{qk+s}\equiv a^s\pmod n$ pour $0\le s<k$. », la proposition B : « Si $a^k\equiv-1\pmod n$, alors $a^{qk+s}\equiv(-1)^q a^s\pmod n$ pour $0\le s<k$. » et la proposition D : « Le cycle de $2^m$ modulo $7$ est $2,4,1$, de période $3$. ».`,
  ],
  "exp-arithmetique-congruences-p11-s4": [
    r`**Étape 1 — Rappeler le critère de divisibilité par $4$.**
Un entier est divisible par $4$ si et seulement si le nombre formé par ses deux derniers chiffres est divisible par $4$. En effet, $100$ est divisible par $4$, donc les centaines et les rangs supérieurs ne changent pas le reste modulo $4$.

**Étape 2 — Éliminer les distracteurs.**
A ne suffit pas : $14$ est pair mais n'est pas divisible par $4$. B est le critère de divisibilité par $3$ ou par $9$, pas par $4$. D est faux : $18$ se termine par $8$ mais n'est pas divisible par $4$.

**Étape 3 — Vérifier sur un exemple.**
Pour $1\,316$, les deux derniers chiffres forment $16$, qui est un multiple de $4$, et $1\,316=4\times329$. Seule C énonce donc le bon critère.

> **Conclusion.** La bonne réponse est la proposition C : « le nombre formé par ses deux derniers chiffres est divisible par $4$ ».`,
    r`**Étape 1 — Utiliser le critère de divisibilité par $5$.**
Un entier est divisible par $5$ si et seulement si son chiffre des unités est $0$ ou $5$.

**Étape 2 — Écarter le cas du chiffre $0$.**
Si le chiffre des unités était $0$, l'entier serait divisible par $10$, ce qui est exclu par l'énoncé. Le seul chiffre possible est donc $5$.

**Étape 3 — Vérifier avec un exemple.**
Le nombre $35$ est divisible par $5$ mais pas par $10$, et son chiffre des unités est bien $5$. Le raisonnement vaut pour tout entier vérifiant les hypothèses.

> **Conclusion.** Le chiffre des unités est nécessairement $\boxed{5}$.`,
    r`**Étape 1 — Calculer la somme des chiffres.**
Pour $471$, la somme des chiffres vaut $4+7+1=12$.

**Étape 2 — Appliquer le critère de divisibilité par $3$.**
Un entier est divisible par $3$ si et seulement si la somme de ses chiffres est divisible par $3$, car $10\equiv1\pmod3$. Ici $12=3\times4$, donc $471$ est divisible par $3$.

**Étape 3 — Vérifier par division.**
On a $471=3\times157$. La division tombe juste, ce qui confirme le critère. La réponse est oui.

> **Conclusion.** La réponse est : oui, le nombre $471$ est divisible par $3$.`,
    r`**Étape 1 — Rappeler la règle de divisibilité par $25$.**
Un entier est divisible par $25$ si et seulement si ses deux derniers chiffres forment $00$, $25$, $50$ ou $75$.

**Étape 2 — Compter les terminaisons.**
Il y a donc exactement quatre terminaisons possibles à deux chiffres : $00$, $25$, $50$ et $75$.

**Étape 3 — Vérifier.**
Par exemple $1\,375$ se termine par $75$ et $1\,375=25\times55$, tandis que $1\,240$ se termine par $40$ et n'est pas divisible par $25$. Le nombre de terminaisons est bien $4$.

> **Conclusion.** Il y a $\boxed{4}$ terminaisons possibles.`,
    r`**Étape 1 — Traduire la divisibilité par $10$.**
Un entier divisible par $10$ s'écrit $10k$ avec $k\in\mathbb{Z}$, et son chiffre des unités est $0$.

**Étape 2 — Utiliser les critères de $2$ et de $5$.**
Comme $10=2\times5$, on a $10k=2\times(5k)$ et $10k=5\times(2k)$ : l'entier est donc divisible par $2$ et par $5$. Son chiffre des unités $0$ est d'ailleurs pair et fait partie des terminaisons $0$ ou $5$.

**Étape 3 — Conclure.**
La propriété est vraie pour tout entier divisible par $10$. La réponse est oui.

> **Conclusion.** La réponse est : oui, tout entier divisible par $10$ est divisible par $2$ et par $5$.`,
    r`**Étape 1 — Tester la divisibilité par $3$ et par $9$.**
La somme des chiffres de $2\,340$ vaut $2+3+4+0=9$. Comme $9$ est divisible par $3$ et par $9$, le nombre $2\,340$ est divisible par $3$ et par $9$.

**Étape 2 — Tester la divisibilité par $4$ et par $25$.**
Les deux derniers chiffres forment $40$. Or $40=4\times10$ est divisible par $4$, mais $40$ n'est pas divisible par $25$. Ainsi $2\,340$ est divisible par $4$ et pas par $25$.

**Étape 3 — Éliminer les distracteurs.**
A est faux puisque $2\,340$ est divisible par $3$. C est faux puisqu'il est aussi divisible par $4$. D est faux car $2\,340$ n'est pas divisible par $25$ et qu'il est divisible par $3$. Seule B est vraie.

> **Conclusion.** La bonne réponse est la proposition B : « Il est divisible par $3$ et par $4$ ».`,
    r`**Étape 1 — Utiliser la congruence $10\equiv1\pmod9$.**
Comme $10\equiv1\pmod9$, un entier et la somme de ses chiffres ont le même reste modulo $9$.

**Étape 2 — Calculer la somme des chiffres.**
Pour $1\,234$, la somme vaut $1+2+3+4=10$. Or $10=9\times1+1$, donc $10\equiv1\pmod9$.

**Étape 3 — Conclure et vérifier.**
Ainsi $1\,234\equiv1\pmod9$. On contrôle que $1\,234=9\times137+1$, donc le reste de la division euclidienne par $9$ est bien $1$.

> **Conclusion.** Le reste de la division euclidienne de $1\,234$ par $9$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Utiliser le critère de divisibilité par $2$.**
Le nombre $1\,122$ se termine par $2$, qui est pair : il est donc divisible par $2$.

**Étape 2 — Utiliser le critère de divisibilité par $3$.**
La somme de ses chiffres vaut $1+1+2+2=6$, divisible par $3$. Donc $1\,122$ est divisible par $3$.

**Étape 3 — Conclure avec $6=2\times3$.**
Comme $2$ et $3$ sont premiers entre eux, être divisible par $2$ et par $3$ équivaut à être divisible par $6$. On vérifie $1\,122=6\times187$. La réponse est oui.

> **Conclusion.** La réponse est : oui, le nombre $1\,122$ est divisible par $6$.`,
    r`**Étape 1 — Caractériser les multiples de $12$.**
Comme $12=3\times4$ et que $3$ et $4$ sont premiers entre eux, un entier est divisible par $12$ si et seulement s'il est divisible par $3$ et par $4$.

**Étape 2 — Chercher le plus petit nombre à trois chiffres.**
On calcule $12\times8=96<100$ et $12\times9=108$. Le plus petit multiple de $12$ à trois chiffres est donc $108$.

**Étape 3 — Vérifier avec les critères.**
Pour $108$, les deux derniers chiffres forment $08$, divisible par $4$, et la somme des chiffres vaut $1+0+8=9$, divisible par $3$. Donc $108$ est bien divisible par $12$ et c'est le plus petit possible.

> **Conclusion.** Le plus petit entier à trois chiffres divisible par $12$ est $\boxed{108}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie car $6=2\times3$ et $2$, $3$ sont premiers entre eux. B est vraie car $12=3\times4$ et $3$, $4$ sont premiers entre eux. C est vraie car $15=3\times5$ et $3$, $5$ sont premiers entre eux. Dans chaque cas, la divisibilité par les deux facteurs équivaut à la divisibilité par leur produit.

**Étape 2 — Réfuter D.**
Les nombres $2$ et $4$ ne sont pas premiers entre eux : ils partagent le facteur $2$. Le critère ne s'applique donc pas. Par exemple $12$ est divisible par $2$ et par $4$, mais pas par $8$.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies, D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Un entier est divisible par $6$ si et seulement s'il est divisible par $2$ et par $3$ », la proposition B : « Un entier est divisible par $12$ si et seulement s'il est divisible par $3$ et par $4$ » et la proposition C : « Un entier est divisible par $15$ si et seulement s'il est divisible par $3$ et par $5$ ».`,
    r`**Étape 1 — Écrire la congruence clé.**
Modulo $11$, on a $10\equiv-1\pmod{11}$. En écrivant un entier en base $10$, chaque puissance de $10$ vaut donc $(-1)^k$ modulo $11$, ce qui alterne les signes $+$ et $-$ selon la position du chiffre.

**Étape 2 — Relier à la somme alternée.**
Pour un entier dont les chiffres sont $a_n,\ldots,a_0$, on obtient $N\equiv a_0-a_1+a_2-\cdots\pmod{11}$ : c'est exactement la somme alternée en partant des unités avec le signe $+$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $10\equiv10\not\equiv1\pmod{11}$. C est faux car $10\equiv1\pmod9$. D est faux car $11\equiv1\pmod{10}$. Seule B explique la règle.

> **Conclusion.** La bonne réponse est la proposition B : « $10\equiv-1\pmod{11}$ ».`,
    r`**Étape 1 — Calculer la somme alternée.**
Pour $5\,282$, en partant des unités avec le signe $+$, on calcule
$$2-8+2-5=-9.$$

**Étape 2 — Réduire modulo $11$.**
On a $N\equiv-9\pmod{11}$. Pour obtenir le reste entre $0$ et $10$, on ajoute $11$ : $-9+11=2$. Donc $5\,282\equiv2\pmod{11}$.

**Étape 3 — Vérifier.**
On contrôle que $5\,282=11\times480+2$, car $11\times480=5\,280$. Le reste est bien compris entre $0$ et $10$, donc c'est le reste cherché.

> **Conclusion.** Le reste de la division euclidienne de $5\,282$ par $11$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Découper en blocs de trois chiffres.**
Le nombre $70\,070$ s'écrit avec deux blocs : le bloc des unités est $070=70$ et le bloc des milliers est $70$.

**Étape 2 — Calculer la somme alternée des blocs.**
En partant du bloc des unités avec le signe $+$, on obtient $70-70=0$.

**Étape 3 — Conclure avec $1\,001=7\times11\times13$.**
On a $1\,000\equiv-1\pmod7$, $1\,000\equiv-1\pmod{11}$ et $1\,000\equiv-1\pmod{13}$. Le nombre et la somme alternée de ses blocs ont donc le même reste modulo chacun de ces trois nombres. Ici la somme vaut $0$, divisible par $7$, $11$ et $13$. La réponse est oui. On peut vérifier $70\,070=1\,001\times70$.

> **Conclusion.** La réponse est : oui, le nombre $70\,070$ est divisible par $7$, par $11$ et par $13$.`,
    r`**Étape 1 — Découper en blocs de trois chiffres.**
On écrit $123\,456$ avec le bloc des unités $456$ et le bloc des milliers $123$.

**Étape 2 — Appliquer le critère des blocs.**
Comme $1\,000\equiv-1\pmod7$, on a
$$123\,456\equiv456-123=333\pmod7.$$

**Étape 3 — Réduire $333$ modulo $7$.**
On calcule $7\times47=329$, donc $333=7\times47+4$. Ainsi $123\,456\equiv4\pmod7$. On vérifie que $123\,456=7\times17\,636+4$, ce qui confirme le reste.

> **Conclusion.** Le reste de la division euclidienne de $123\,456$ par $7$ vaut $\boxed{4}$.`,
    r`**Étape 1 — Vérifier A et C.**
A est vraie : en multipliant $7\times11\times13$, on obtient $77\times13=1\,001$. Pour C, $1\,000=1\,001-1\equiv-1$ modulo $7$, $11$ et $13$. En regroupant un entier en blocs de trois chiffres, on a donc $N\equiv B_0-B_1+B_2-\cdots$ modulo chacun de ces trois nombres : C est vraie.

**Étape 2 — Réfuter B et D.**
B est fausse : le critère de la somme des chiffres fonctionne pour $3$ et $9$ car $10\equiv1\pmod9$, mais pas pour $7$ car $10\not\equiv1\pmod7$. D est fausse : la somme alternée des chiffres teste la divisibilité par $11$, car $10\equiv-1\pmod{11}$, pas par $7$.

**Étape 3 — Conclure.**
Les propositions A et C sont vraies, B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition A : « $1\,001=7\times11\times13$ » et la proposition C : « Un entier et la somme alternée de ses blocs de trois chiffres ont le même reste modulo $7$, modulo $11$ et modulo $13$ ».`,
    r`**Étape 1 — Utiliser $1\,001=7\times11\times13$.**
Comme $1\,001$ est divisible par $7$, on a $1\,000\equiv-1\pmod7$.

**Étape 2 — Remplacer dans l'expression de $N$.**
Avec $N=1\,000a+b$, on obtient
$$N\equiv(-1)a+b=b-a\pmod7.$$

**Étape 3 — Éliminer les distracteurs.**
A et D sont fausses car le signe de $a$ est $-$ et non $+$. B est fausse car elle donne $a-b$, l'opposé de $b-a$ ; ces deux quantités ne sont congrues modulo $7$ que si $a\equiv b\pmod7$, ce qui n'a aucune raison d'être vrai en général. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $N\equiv b-a\pmod7$ ».`,
    r`**Étape 1 — Caractériser les multiples de $9$ et de $11$.**
Un nombre divisible par $9$ et par $11$, avec $\operatorname{PGCD}(9,11)=1$, est divisible par $9\times11=99$.

**Étape 2 — Encadrer les multiples de $99$.**
Entre $100$ et $200$, on a $99\times1=99<100$, $99\times2=198$ et $99\times3=297>200$. Le seul multiple de $99$ dans cet intervalle est donc $198$.

**Étape 3 — Vérifier avec les critères.**
Pour $198$, la somme des chiffres vaut $1+9+8=18$, divisible par $9$. La somme alternée en partant des unités vaut $8-9+1=0$, divisible par $11$. Donc $198$ convient bien.

> **Conclusion.** L'entier cherché est $\boxed{198}$.`,
    r`**Étape 1 — Rappeler la condition sur les facteurs.**
Le critère du cours ne s'applique qu'à des facteurs premiers entre eux : par exemple $12=3\times4$ ou $15=3\times5$. Or $6$ et $2$ ne sont pas premiers entre eux puisque $\operatorname{PGCD}(6,2)=2$.

**Étape 2 — Donner un contre-exemple.**
Le nombre $6$ est divisible par $6$ et par $2$, pourtant $6$ n'est pas divisible par $12$. Le critère proposé par l'élève est donc faux.

**Étape 3 — Éliminer les distracteurs.**
B est faux car $\operatorname{PGCD}(6,2)=2\neq1$. C est faux car $12=6\times2$ est divisible par $6$. D est faux car $6$ est un multiple de $6$ mais pas de $12$. Seule A donne la bonne raison.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ et $2$ ne sont pas premiers entre eux ».`,
    r`**Étape 1 — Utiliser la congruence $10\equiv-1\pmod{11}$.**
Modulo $11$, on a $10\equiv-1$, donc $10^{2026}\equiv(-1)^{2026}\pmod{11}$.

**Étape 2 — Simplifier la puissance.**
Comme $2026$ est pair, $(-1)^{2026}=1$. Ainsi $10^{2026}\equiv1\pmod{11}$.

**Étape 3 — Ajouter $1$ et conclure.**
On obtient $10^{2026}+1\equiv1+1=2\pmod{11}$. Le reste $2$ vérifie $0\le2<11$, c'est donc le reste cherché.

> **Conclusion.** Le reste de la division euclidienne de $10^{2026}+1$ par $11$ vaut $\boxed{2}$.`,
    r`**Étape 1 — Analyser A et B.**
A est fausse : $11$ est un multiple de $11$ mais pas de $1\,001$. B est fausse : pour $209=11\times19$, la somme alternée vaut $9-0+2=11$, qui est divisible par $11$ mais non nulle. Le critère exige seulement que la somme alternée soit divisible par $11$.

**Étape 2 — Vérifier C et D.**
C est vraie : c'est le critère de divisibilité par $11$, qui découle de $10\equiv-1\pmod{11}$. D est vraie : on a $1\,000\equiv-1\pmod7$, $1\,000\equiv-1\pmod{11}$ et $1\,000\equiv-1\pmod{13}$, donc un entier et la somme alternée de ses blocs de trois chiffres ont le même reste modulo $7$, $11$ et $13$. Comme ces trois nombres sont premiers entre eux, être divisible par les trois équivaut à être divisible par $1\,001$.

**Étape 3 — Conclure.**
Seules C et D sont vraies.

> **Conclusion.** La bonne réponse est la proposition C : « Un entier est divisible par $11$ si et seulement si sa somme alternée de chiffres, prise à partir des unités avec le signe $+$, est divisible par $11$ » et la proposition D : « Un entier est divisible par $7$, $11$ et $13$ si et seulement si la somme alternée de ses blocs de trois chiffres est divisible par $1\,001$ ».`,
  ],
  "exp-arithmetique-congruences-p11-s5": [
    r`**Étape 1 — Rappeler la définition de l'inverse.**
Un entier $a$ est inversible modulo $n$ s'il existe un entier $u$ tel que $au\equiv1\pmod n$. Cela signifie que $au-1$ est un multiple de $n$.

**Étape 2 — Relier au PGCD.**
L'équation $au\equiv1\pmod n$ est une équation linéaire de congruence. D'après le cours, elle admet une solution si et seulement si $\operatorname{PGCD}(a,n)$ divise $1$, c'est-à-dire si et seulement si $\operatorname{PGCD}(a,n)=1$.

**Étape 3 — Éliminer les distracteurs.**
A est faux : $\operatorname{PGCD}(a,n)=n$ signifie que $n$ divise $a$, donc $a\equiv0\pmod n$, qui n'est pas inversible. C est faux : $a=6$ est premier avec $25$ sans être premier. D est faux : $a=2$ divise $6$ mais n'est pas inversible modulo $6$. Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\operatorname{PGCD}(a,n)=1$ ».`,
    r`**Étape 1 — Traduire la recherche de l'inverse.**
On cherche $r\in\{0,1,\ldots,6\}$ tel que $3r\equiv1\pmod7$. Comme $\operatorname{PGCD}(3,7)=1$, un tel inverse existe et est unique modulo $7$.

**Étape 2 — Tester les multiples de $3$.**
On calcule $3\times5=15=7\times2+1$, donc $3\times5\equiv1\pmod7$. L'entier $5$ convient.

**Étape 3 — Vérifier l'unicité.**
L'inverse est unique modulo $7$ : parmi $0,1,\ldots,6$, un seul entier vérifie la congruence, et c'est $5$. On a bien $0\le5<7$.

> **Conclusion.** L'inverse de $3$ modulo $7$ est $\boxed{5}$.`,
    r`**Étape 1 — Calculer le PGCD.**
On a $4=2\times2$ et $6=2\times3$, donc $\operatorname{PGCD}(4,6)=2$.

**Étape 2 — Appliquer le critère d'inversibilité.**
Un entier est inversible modulo $6$ si et seulement s'il est premier avec $6$. Ici le PGCD vaut $2\neq1$, donc $4$ n'est pas inversible modulo $6$.

**Étape 3 — Vérifier directement.**
Les multiples de $4$ modulo $6$ sont $0$, $4$, $2$, $0$, $4$, $2$ : aucun n'est congru à $1$ modulo $6$. L'équation $4r\equiv1\pmod6$ n'a donc pas de solution. La réponse est non.

> **Conclusion.** La réponse est : non, l'entier $4$ n'est pas inversible modulo $6$.`,
    r`**Étape 1 — Identifier les paramètres.**
On résout $2x\equiv1\pmod4$. Ici $a=2$, $b=1$ et $n=4$, donc $d=\operatorname{PGCD}(2,4)=2$.

**Étape 2 — Appliquer le critère d'existence.**
L'équation $ax\equiv b\pmod n$ admet des solutions si et seulement si $d$ divise $b$. Or $2$ ne divise pas $1$. Il n'y a donc aucune solution.

**Étape 3 — Vérifier directement.**
Pour $x$ pair, $2x$ est divisible par $4$ et $2x\equiv0\pmod4$. Pour $x$ impair, $2x\equiv2\pmod4$. La valeur $1$ n'est jamais atteinte : le nombre de solutions modulo $4$ est $0$.

> **Conclusion.** L'équation admet $\boxed{0}$ solution modulo $4$.`,
    r`**Étape 1 — Identifier les paramètres.**
On résout $2x\equiv4\pmod6$. On a $a=2$, $b=4$, $n=6$, donc $d=\operatorname{PGCD}(2,6)=2$.

**Étape 2 — Appliquer le critère d'existence.**
Comme $d=2$ divise $b=4$, l'équation admet des solutions. En divisant par $2$, elle devient $x\equiv2\pmod3$.

**Étape 3 — Conclure.**
Les solutions modulo $6$ sont $x\equiv2\pmod6$ et $x\equiv5\pmod6$ ; il y en a $d=2$. Il existe donc bien au moins une solution. La réponse est oui.

> **Conclusion.** La réponse est : oui, l'équation $2x\equiv4\pmod6$ admet des solutions.`,
    r`**Étape 1 — Calculer le PGCD et diviser.**
Pour $4x\equiv2\pmod6$, on a $d=\operatorname{PGCD}(4,6)=2$. Comme $2$ divise $2$, il y a des solutions. En divisant par $2$, on obtient $2x\equiv1\pmod3$.

**Étape 2 — Résoudre l'équation réduite.**
Modulo $3$, l'inverse de $2$ est $2$ car $2\times2=4\equiv1\pmod3$. Donc $x\equiv2\pmod3$.

**Étape 3 — Compter les solutions modulo $6$ et éliminer les distracteurs.**
Les entiers congrus à $2$ modulo $3$ sont, modulo $6$, $x=2$ et $x=5$. Il y a exactement $d=2$ solutions. A, B et D sont donc fausses : la bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « exactement deux solutions modulo $6$ ».`,
    r`**Étape 1 — Vérifier l'inversibilité.**
On a $5\times5=25=12\times2+1$, donc $5\times5\equiv1\pmod{12}$. Ainsi $5$ est son propre inverse modulo $12$.

**Étape 2 — Justifier l'unicité.**
Comme $\operatorname{PGCD}(5,12)=1$, l'inverse de $5$ modulo $12$ existe et est unique modulo $12$. L'entier $5$ est bien dans l'intervalle $[0,12[$.

**Étape 3 — Contrôler.**
On vérifie que $5\times5-1=24$ est divisible par $12$. Aucun autre entier de $0$ à $11$ ne peut convenir, par unicité de l'inverse.

> **Conclusion.** L'inverse de $5$ modulo $12$ est $\boxed{5}$.`,
    r`**Étape 1 — Justifier l'existence et l'unicité.**
On résout $3x\equiv1\pmod{10}$. Comme $\operatorname{PGCD}(3,10)=1$, l'inverse de $3$ modulo $10$ existe et est unique modulo $10$.

**Étape 2 — Trouver l'inverse.**
On calcule $3\times7=21=10\times2+1$, donc $3\times7\equiv1\pmod{10}$. L'entier $7$ est solution.

**Étape 3 — Vérifier.**
On a bien $0\le7<10$ et $3r-1=20$ est divisible par $10$ pour $r=7$. L'unicité modulo $10$ assure que c'est le seul entier de l'intervalle considéré.

> **Conclusion.** L'unique solution est $\boxed{7}$.`,
    r`**Étape 1 — Calculer le PGCD.**
Pour $6x\equiv9\pmod{12}$, on a $a=6$, $b=9$, $n=12$ et $d=\operatorname{PGCD}(6,12)=6$.

**Étape 2 — Appliquer le critère d'existence.**
L'équation admet des solutions si et seulement si $6$ divise $9$. Or $9=6\times1+3$, donc $6$ ne divise pas $9$.

**Étape 3 — Conclure.**
Il n'existe aucun entier $x$ vérifiant $6x\equiv9\pmod{12}$. En effet, $6x$ est toujours divisible par $6$, alors que $9$ ne l'est pas. La réponse est non.

> **Conclusion.** La réponse est : non, l'équation $6x\equiv9\pmod{12}$ n'admet aucune solution.`,
    r`**Étape 1 — Appliquer le critère à A, B, C et D.**
Une équation $ax\equiv b\pmod n$ a des solutions si et seulement si $d=\operatorname{PGCD}(a,n)$ divise $b$.

**Étape 2 — Calculer chaque PGCD.**
Pour A, $\operatorname{PGCD}(4,10)=2$ divise $6$ : solutions. Pour B, $\operatorname{PGCD}(6,9)=3$ ne divise pas $4$ : aucune solution. Pour C, $\operatorname{PGCD}(8,14)=2$ divise $6$ : solutions. Pour D, $\operatorname{PGCD}(9,15)=3$ divise $6$ : solutions.

**Étape 3 — Conclure.**
Les équations A, C et D admettent au moins une solution ; B non.

> **Conclusion.** La bonne réponse est la proposition A : « $4x\equiv6\pmod{10}$ », la proposition C : « $8x\equiv6\pmod{14}$ » et la proposition D : « $9x\equiv6\pmod{15}$ ».`,
    r`**Étape 1 — Calculer $d$ et vérifier la divisibilité.**
Pour $6x\equiv4\pmod{10}$, on a $d=\operatorname{PGCD}(6,10)=2$. Comme $2$ divise $4$, l'équation admet $d=2$ solutions modulo $10$.

**Étape 2 — Résoudre l'équation divisée.**
En divisant par $2$, on obtient $3x\equiv2\pmod5$. L'inverse de $3$ modulo $5$ est $2$, car $3\times2=6\equiv1\pmod5$. Donc $x\equiv2\times2=4\pmod5$.

**Étape 3 — Lister les solutions et éliminer les distracteurs.**
Modulo $10$, les solutions sont $x=4$ et $x=9$. Il y a bien deux solutions. A, B et C sont donc fausses : la bonne réponse est D.

> **Conclusion.** La bonne réponse est la proposition D : « deux solutions modulo $10$ ».`,
    r`**Étape 1 — Vérifier l'inversibilité de $5$.**
On a $\operatorname{PGCD}(5,7)=1$, donc $5$ est inversible modulo $7$. Son inverse est $3$, car $5\times3=15=7\times2+1$, donc $5\times3\equiv1\pmod7$.

**Étape 2 — Multiplier par l'inverse.**
En multipliant les deux membres de $5r\equiv2\pmod7$ par $3$, on obtient
$$r\equiv3\times2=6\pmod7.$$

**Étape 3 — Vérifier.**
On contrôle que $5\times6=30=7\times4+2$, donc $5r\equiv2\pmod7$. L'entier $6$ vérifie $0\le6<7$ : c'est l'unique solution attendue.

> **Conclusion.** L'unique solution est $\boxed{6}$.`,
    r`**Étape 1 — Calculer le PGCD.**
Pour $12x\equiv6\pmod{18}$, on a $d=\operatorname{PGCD}(12,18)=6$. Comme $6$ divise $6$, l'équation admet exactement $d=6$ solutions modulo $18$.

**Étape 2 — Diviser par $6$.**
En divisant les deux membres et le module par $6$, on obtient $2x\equiv1\pmod3$. L'inverse de $2$ modulo $3$ est $2$, donc $x\equiv2\pmod3$.

**Étape 3 — Lister les solutions modulo $18$.**
Les entiers congrus à $2$ modulo $3$ entre $0$ et $17$ sont $2,5,8,11,14,17$. Il y en a bien $6$, ce qui confirme la formule $d=6$.

> **Conclusion.** L'équation admet $\boxed{6}$ solutions modulo $18$.`,
    r`**Étape 1 — Vérifier la compatibilité des modules.**
On a $\operatorname{PGCD}(3,5)=1$ : les deux modules sont premiers entre eux. Le système admet donc une unique solution modulo $3\times5=15$.

**Étape 2 — Substituer.**
On pose $x=1+3k$ avec $k\in\mathbb{Z}$. La seconde congruence donne
$$1+3k\equiv2\pmod5,\quad\text{soit}\quad 3k\equiv1\pmod5.$$
L'inverse de $3$ modulo $5$ est $2$, donc $k\equiv2\pmod5$.

**Étape 3 — Trouver une solution et conclure.**
En prenant $k=2$, on obtient $x=1+3\times2=7$. On vérifie $7\equiv1\pmod3$ et $7\equiv2\pmod5$. Il existe donc bien une solution. La réponse est oui.

> **Conclusion.** La réponse est : oui, le système $x\equiv1\pmod3$ et $x\equiv2\pmod5$ admet une solution.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : si $\operatorname{PGCD}(a,n)=1$, alors $a$ est inversible modulo $n$ et $ax\equiv b\pmod n$ équivaut à $x\equiv a^{-1}b\pmod n$, unique modulo $n$. B est vraie : c'est le théorème du cours, avec $d=\operatorname{PGCD}(a,n)$ ; après division par $d$, l'équation a une unique solution modulo $n/d$, ce qui donne $d$ solutions modulo $n$.

**Étape 2 — Réfuter C et vérifier D.**
C est fausse : si $d$ ne divise pas $b$, l'équation n'a aucune solution. D est vraie : lorsque $d$ divise $b$, on divise $a$, $b$ et $n$ par $d$ ; le nouveau coefficient est premier avec $n/d$, donc on obtient une unique solution modulo $n/d$.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\operatorname{PGCD}(a,n)=1$, alors elle a une unique solution modulo $n$ », la proposition B : « Si $d=\operatorname{PGCD}(a,n)$ divise $b$, alors elle a exactement $d$ solutions modulo $n$ » et la proposition D : « Après division par $d=\operatorname{PGCD}(a,n)$, l'équation devient une équation dont l'inconnue est unique modulo $n/d$ ».`,
    r`**Étape 1 — Vérifier les hypothèses du théorème.**
Les modules $5$ et $3$ sont premiers entre eux puisque $\operatorname{PGCD}(5,3)=1$. Le système admet donc une unique solution modulo $5\times3=15$.

**Étape 2 — Éliminer les distracteurs.**
La solution est unique modulo le produit des modules, soit $15$ : A et B sont donc fausses. D est fausse car la somme $5+3=8$ n'est pas le module du système. C est la seule proposition correcte.

**Étape 3 — Vérifier par le calcul.**
En posant $x=2+5k$, la seconde congruence donne $2+5k\equiv1\pmod3$, soit $2k\equiv2\pmod3$, donc $k\equiv1\pmod3$. On obtient $x\equiv7\pmod{15}$ : il y a bien une unique solution modulo $15$.

> **Conclusion.** La bonne réponse est la proposition C : « $15$ ».`,
    r`**Étape 1 — Substituer la première congruence.**
On écrit $x=2+5k$ avec $k\in\mathbb{Z}$. La seconde congruence $x\equiv1\pmod3$ donne
$$2+5k\equiv1\pmod3,\quad\text{soit}\quad 2k\equiv2\pmod3$$
car $5\equiv2\pmod3$.

**Étape 2 — Résoudre en $k$.**
Comme $2$ est inversible modulo $3$ et que $2^{-1}\equiv2\pmod3$, on obtient $k\equiv2\times2=4\equiv1\pmod3$.

**Étape 3 — Revenir à $x$ et vérifier.**
En prenant $k=1$, on trouve $x=2+5=7$. On vérifie que $7\equiv2\pmod5$ et $7\equiv1\pmod3$. L'unique solution modulo $15$ est donc $7$.

> **Conclusion.** L'entier cherché est $\boxed{7}$.`,
    r`**Étape 1 — Énoncer le théorème des restes chinois.**
Si $n_1$ et $n_2$ sont premiers entre eux, le système $x\equiv a_1\pmod{n_1}$ et $x\equiv a_2\pmod{n_2}$ admet une unique solution modulo le produit $n_1n_2$.

**Étape 2 — Éliminer les distracteurs.**
B est faux : l'unicité est modulo $n_1n_2$, pas deux solutions. C est faux : le système admet toujours une solution par substitution, car $n_1$ est inversible modulo $n_2$. D est faux : le module de l'unicité est le produit $n_1n_2$, pas la somme $n_1+n_2$.

**Étape 3 — Conclure.**
Seule la proposition A traduit correctement le théorème des restes chinois pour deux modules.

> **Conclusion.** La bonne réponse est la proposition A : « admet une unique solution modulo $n_1n_2$ ».`,
    r`**Étape 1 — Vérifier la compatibilité des modules.**
On a $\operatorname{PGCD}(4,5)=1$, donc le système admet une unique solution modulo $4\times5=20$.

**Étape 2 — Substituer.**
On pose $x=3+4k$ avec $k\in\mathbb{Z}$. La seconde congruence $x\equiv2\pmod5$ donne
$$3+4k\equiv2\pmod5,\quad\text{soit}\quad 4k\equiv4\pmod5.$$
Comme $4\equiv-1\pmod5$, cela équivaut à $k\equiv1\pmod5$.

**Étape 3 — Revenir à $x$ et vérifier.**
En prenant $k=1$, on obtient $x=3+4=7$. On vérifie $7\equiv3\pmod4$ et $7\equiv2\pmod5$. Le reste modulo $20$ est donc $7$.

> **Conclusion.** Le reste de la division euclidienne de $x$ par $20$ vaut $\boxed{7}$.`,
    r`**Étape 1 — Vérifier A.**
A est vraie : si $\operatorname{PGCD}(a,n)=1$, alors $a$ est inversible modulo $n$ et son inverse est unique modulo $n$.

**Étape 2 — Analyser B et C.**
B est fausse : pour $6x\equiv0\pmod{12}$, on a $d=\operatorname{PGCD}(6,12)=6$, et $6$ divise $0$, donc l'équation admet $d=6$ solutions modulo $12$ et non $2$. C est fausse : $4$ et $6$ ne sont pas premiers entre eux, donc le théorème des restes chinois ne s'applique pas. De plus, $x\equiv0\pmod4$ impose que $x$ soit pair, tandis que $x\equiv1\pmod6$ impose que $x$ soit impair : il n'y a aucune solution.

**Étape 3 — Vérifier D.**
D est vraie : si $\operatorname{PGCD}(n_1,n_2)=1$, en écrivant $x=a_1+n_1k$, la seconde congruence devient $n_1k\equiv a_2-a_1\pmod{n_2}$. Comme $n_1$ est inversible modulo $n_2$, cette équation détermine $k$ de façon unique modulo $n_2$.

> **Conclusion.** La bonne réponse est la proposition A : « Si $\operatorname{PGCD}(a,n)=1$, l'inverse de $a$ modulo $n$ est unique modulo $n$ » et la proposition D : « Si $\operatorname{PGCD}(n_1,n_2)=1$, on peut résoudre le système en posant $x=a_1+n_1k$ et en cherchant $k$ modulo $n_2$ ».`,
  ],
  "exp-arithmetique-congruences-p11-s6": [
    r`**Étape 1 — Énoncer le petit théorème de Fermat.**
Si $p$ est un nombre premier et $a$ un entier non divisible par $p$, alors $a^{p-1}\equiv1\pmod p$. De façon plus générale, pour tout entier $a$, on a $a^p\equiv a\pmod p$.

**Étape 2 — Éliminer les distracteurs.**
A est fausse en général : avec $p=5$ et $a=2$, $2^5=32\equiv2\not\equiv1\pmod5$. C et D sont fausses car $a$ n'est pas divisible par $p$, donc $a$ et ses puissances ne sont pas divisibles par $p$ : elles ne sont pas congrues à $0$ modulo $p$.

**Étape 3 — Conclure.**
Seule la proposition B correspond à l'énoncé du petit théorème de Fermat lorsque $p\nmid a$.

> **Conclusion.** La bonne réponse est la proposition B : « $a^{p-1}\equiv1\pmod p$ ».`,
    r`**Étape 1 — Vérifier les hypothèses de Fermat.**
Le nombre $11$ est premier et $11$ ne divise pas $2$. Le petit théorème de Fermat donne donc
$$2^{11-1}=2^{10}\equiv1\pmod{11}.$$

**Étape 2 — Lire le reste.**
La congruence $2^{10}\equiv1\pmod{11}$ signifie que le reste de la division euclidienne de $2^{10}$ par $11$ est $1$, puisque $0\le1<11$.

**Étape 3 — Vérifier.**
On calcule $2^{10}=1\,024$ et $1\,024=11\times93+1$, car $11\times93=1\,023$. Le reste est bien $1$.

> **Conclusion.** Le reste de la division euclidienne de $2^{10}$ par $11$ vaut $\boxed{1}$.`,
    r`**Étape 1 — Distinguer les deux entiers consécutifs.**
Deux entiers consécutifs s'écrivent $n$ et $n+1$. L'un des deux est pair : si $n$ est pair, c'est $n$ ; si $n$ est impair, alors $n+1$ est pair.

**Étape 2 — Conclure sur le produit.**
Le produit $n(n+1)$ contient donc un facteur pair, il est divisible par $2$, c'est-à-dire pair. Ce résultat vaut pour tout entier $n$, positif ou négatif.

**Étape 3 — Vérifier sur des exemples.**
Pour $n=4$, $4\times5=20$ est pair ; pour $n=7$, $7\times8=56$ est pair. La réponse est oui.

> **Conclusion.** La réponse est : oui, le produit de deux entiers consécutifs est toujours pair.`,
    r`**Étape 1 — Utiliser le résultat du cours.**
Pour tout entier $n$, on a $6\mid(n^3-n)$. Cela signifie que $n^3-n$ est un multiple de $6$.

**Étape 2 — En déduire le reste.**
Si $6$ divise $n^3-n$, alors $n^3-n\equiv0\pmod6$. Le reste de la division euclidienne par $6$ est donc $0$, pour toute valeur de $n$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n=3$, $n^3-n=27-3=24=6\times4$ : le reste est $0$. Pour $n=2$, $8-2=6$, le reste est encore $0$.

> **Conclusion.** Le reste de la division euclidienne de $n^3-n$ par $6$ vaut $\boxed{0}$.`,
    r`**Étape 1 — Vérifier A, B et D.**
A est vraie : parmi $n$ et $n+1$, l'un est pair, donc le produit est pair. B est vraie : parmi trois entiers consécutifs, l'un est divisible par $2$ et l'autre (ou le même) par $3$, donc le produit est divisible par $2\times3=6$ car $2$ et $3$ sont premiers entre eux. D est vraie : $n^3-n=n(n-1)(n+1)$ est le produit de trois entiers consécutifs, donc divisible par $6$.

**Étape 2 — Réfuter C.**
C est fausse : pour $n=1$, $n(n+1)(n+2)=1\times2\times3=6$, qui n'est pas divisible par $24$. Le résultat du cours concerne quatre entiers consécutifs, pas trois.

**Étape 3 — Conclure.**
Les propositions A, B et D sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « $n(n+1)$ est pair », la proposition B : « $6$ divise $n(n+1)(n+2)$ » et la proposition D : « $6$ divise $n^3-n$ ».`,
    r`**Étape 1 — Appliquer le petit théorème de Fermat.**
Le nombre $13$ est premier et $13$ ne divise pas $3$. Donc $3^{12}\equiv1\pmod{13}$.

**Étape 2 — Décomposer l'exposant.**
On écrit $14=12+2$. Ainsi
$$3^{14}=3^{12}\times3^2\equiv1\times9=9\pmod{13}.$$

**Étape 3 — Éliminer les distracteurs.**
Le reste est $9$, compris entre $0$ et $12$. A correspondrait à $3^{12}$, B à $3^1$ et D à $-1$ : aucune de ces valeurs n'est correcte. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Écrire la formule de l'inverse.**
Pour $p=7$ premier et $a=3$ non divisible par $7$, l'inverse de $3$ modulo $7$ est congru à $3^{7-2}=3^5\pmod7$.

**Étape 2 — Calculer $3^5$ modulo $7$.**
On a $3^2=9\equiv2\pmod7$, puis $3^4\equiv2^2=4\pmod7$. Donc
$$3^5=3^4\times3\equiv4\times3=12\equiv5\pmod7.$$

**Étape 3 — Vérifier.**
On contrôle que $3\times5=15\equiv1\pmod7$. L'inverse de $3$ modulo $7$ est donc bien $5$, entier compris entre $0$ et $6$.

> **Conclusion.** L'inverse de $3$ modulo $7$ est $\boxed{5}$.`,
    r`**Étape 1 — Vérifier les hypothèses du théorème des restes chinois.**
Les modules $2$ et $3$ sont premiers entre eux puisque $\operatorname{PGCD}(2,3)=1$. Le système admet donc une unique solution modulo $2\times3=6$.

**Étape 2 — Trouver la solution.**
Les nombres congrus à $1$ modulo $2$ sont impairs. En testant modulo $6$, on cherche $x\equiv2\pmod3$ : les candidats sont $2$ et $5$ ; seul $5$ est impair. Donc $x\equiv5\pmod6$.

**Étape 3 — Vérifier.**
On a $5\equiv1\pmod2$ et $5\equiv2\pmod3$. L'unicité modulo $6$ est assurée par le théorème. La réponse est oui.

> **Conclusion.** La réponse est : oui, le système admet une unique solution modulo $6$.`,
    r`**Étape 1 — Appliquer le petit théorème de Fermat.**
Le nombre $17$ est premier et $17$ ne divise pas $7$. Donc $7^{16}\equiv1\pmod{17}$.

**Étape 2 — Réduire l'exposant.**
On écrit $18=16+2$, donc
$$7^{18}=7^{16}\times7^2\equiv1\times49\pmod{17}.$$
Or $49=17\times2+15$, donc $7^{18}\equiv15\pmod{17}$.

**Étape 3 — Conclure.**
Le reste $15$ vérifie $0\le15<17$, c'est donc le reste de la division euclidienne de $7^{18}$ par $17$.

> **Conclusion.** Le reste de la division euclidienne de $7^{18}$ par $17$ vaut $\boxed{15}$.`,
    r`**Étape 1 — Vérifier B et C.**
B est vraie : c'est le résultat du cours pour quatre entiers consécutifs, $24\mid n(n+1)(n+2)(n+3)$. C est vraie : pour tout entier $n$, $30\mid(n^5-n)$.

**Étape 2 — Réfuter A et D.**
A est fausse : pour $n=1$, $n(n+1)(n+2)=1\times2\times3=6$, et $24$ ne divise pas $6$. D est fausse : pour $n=2$, $n^3-n=8-2=6$, et $30$ ne divise pas $6$.

**Étape 3 — Conclure.**
Seules les propositions B et C sont vraies.

> **Conclusion.** La bonne réponse est la proposition B : « $24$ divise $n(n+1)(n+2)(n+3)$ » et la proposition C : « $30$ divise $n^5-n$ ».`,
    r`**Étape 1 — Rappeler la formule de l'inverse.**
Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$. En multipliant par $a^{p-2}$, on obtient $a\times a^{p-2}=a^{p-1}\equiv1\pmod p$. L'inverse de $a$ modulo $p$ est donc $a^{p-2}$ modulo $p$.

**Étape 2 — Éliminer les distracteurs.**
A vaut $a^p\equiv a\not\equiv1$ en général ; B vaut $a^{p-1}\equiv1$, qui n'est pas l'inverse de $a$ sauf si $a\equiv1$ ; C vaut $a^{p+1}\equiv a^2$, qui n'est pas l'inverse en général. Seule D donne l'exposant $p-2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $p=7$ et $a=3$, $3^{p-2}=3^5\equiv5\pmod7$, et $3\times5=15\equiv1\pmod7$. La formule fonctionne.

> **Conclusion.** La bonne réponse est la proposition D : « $a^{p-2}\pmod p$ ».`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat.**
Comme $11$ est premier et $11\nmid2$, on a $2^{10}\equiv1\pmod{11}$.

**Étape 2 — Décomposer l'exposant $103$.**
On écrit $103=10\times10+3$. Alors
$$2^{103}=(2^{10})^{10}\times2^3\equiv1^{10}\times8=8\pmod{11}.$$

**Étape 3 — Conclure.**
Le reste $8$ vérifie $0\le8<11$. C'est donc le reste de la division euclidienne de $2^{103}$ par $11$.

> **Conclusion.** Le reste de la division euclidienne de $2^{103}$ par $11$ vaut $\boxed{8}$.`,
    r`**Étape 1 — Vérifier les hypothèses du théorème des restes chinois.**
Les nombres $5$ et $7$ sont premiers entre eux, car $\operatorname{PGCD}(5,7)=1$. Le système admet donc une unique solution modulo $5\times7=35$.

**Étape 2 — Substituer.**
On pose $r=2+5k$ avec $k\in\mathbb{Z}$. La seconde congruence donne
$$2+5k\equiv3\pmod7,\quad\text{soit}\quad 5k\equiv1\pmod7.$$
L'inverse de $5$ modulo $7$ est $3$, car $5\times3=15\equiv1\pmod7$. Donc $k\equiv3\pmod7$.

**Étape 3 — Revenir à $r$ et vérifier.**
En prenant $k=3$, on obtient $r=2+5\times3=17$. On vérifie $17\equiv2\pmod5$ et $17\equiv3\pmod7$. L'entier $17$ est bien dans $[0,35[$.

> **Conclusion.** L'entier cherché est $\boxed{17}$.`,
    r`**Étape 1 — Calculer les puissances de $2$ modulo $15$.**
On a $2^4=16\equiv1\pmod{15}$. Donc la suite des puissances de $2$ modulo $15$ est périodique de période $4$.

**Étape 2 — Réduire l'exposant $14$.**
On écrit $14=4\times3+2$. Ainsi
$$2^{14}=(2^4)^3\times2^2\equiv1^3\times4=4\pmod{15}.$$

**Étape 3 — Conclure.**
On obtient $2^{14}\equiv4\pmod{15}$, et non $1$. Le petit théorème de Fermat ne s'applique pas car $15$ n'est pas premier. La réponse est non.

> **Conclusion.** La réponse est : non, on a $2^{14}\equiv4\pmod{15}$ et non $1$.`,
    r`**Étape 1 — Vérifier A et B.**
A est vraie : c'est l'énoncé du petit théorème de Fermat, valable pour tout entier $a$ lorsque $p$ est premier. B est vraie : lorsque $p$ est premier et ne divise pas $a$, on a $a^{p-1}\equiv1\pmod p$.

**Étape 2 — Réfuter C et D.**
C est fausse : si $p\mid a$, alors $p\mid a^{p-1}$ (car $p-1\ge1$), donc $a^{p-1}\equiv0\pmod p$ et non $1$. D est fausse : pour $p=15$ et $a=2$, on a vu que $2^{14}\equiv4\pmod{15}$, donc la congruence tombe en défaut lorsque $p$ n'est pas premier.

**Étape 3 — Conclure.**
Seules les propositions A et B sont vraies.

> **Conclusion.** La bonne réponse est la proposition A : « Si $p$ est premier, alors $a^p\equiv a\pmod p$ pour tout entier $a$ » et la proposition B : « Si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$ ».`,
    r`**Étape 1 — Utiliser le petit théorème de Fermat.**
Le nombre $11$ est premier et $11\nmid2$, donc $2^{10}\equiv1\pmod{11}$.

**Étape 2 — Réduire l'exposant modulo $10$.**
On divise $2026$ par $10$ : $2026=10\times202+6$. Ainsi
$$2^{2026}=(2^{10})^{202}\times2^6\equiv1\times64\pmod{11}.$$
Or $64=11\times5+9$, donc $2^{2026}\equiv9\pmod{11}$.

**Étape 3 — Éliminer les distracteurs.**
Le reste est $9$, compris entre $0$ et $10$. A correspondrait à un exposant multiple de $10$, B à l'exposant $1$ et D à $-1$ ; ces valeurs sont fausses ici. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $9$ ».`,
    r`**Étape 1 — Regrouper les deux premières congruences.**
On résout d'abord $r\equiv1\pmod3$ et $r\equiv2\pmod5$. Posons $r=1+3k$. Alors
$$1+3k\equiv2\pmod5,\quad\text{soit}\quad 3k\equiv1\pmod5.$$
L'inverse de $3$ modulo $5$ est $2$, donc $k\equiv2\pmod5$. Ainsi $r\equiv1+3\times2=7\pmod{15}$.

**Étape 2 — Ajouter la troisième congruence.**
On pose maintenant $r=7+15m$ avec $m\in\mathbb{Z}$. La condition $r\equiv3\pmod7$ donne
$$7+15m\equiv3\pmod7,\quad\text{soit}\quad m\equiv3\pmod7$$
car $15\equiv1\pmod7$ et $7\equiv0\pmod7$.

**Étape 3 — Revenir à $r$ et vérifier.**
En prenant $m=3$, on obtient $r=7+15\times3=52$. On vérifie $52\equiv1\pmod3$, $52\equiv2\pmod5$ et $52\equiv3\pmod7$. Les modules $3$, $5$ et $7$ sont deux à deux premiers entre eux, donc la solution est unique modulo $105$.

> **Conclusion.** L'entier cherché est $\boxed{52}$.`,
    r`**Étape 1 — Appliquer la formule de l'inverse.**
Pour $p=7$ premier et $a=3$ non divisible par $7$, l'inverse de $3$ modulo $7$ est $3^{7-2}=3^5$ modulo $7$.

**Étape 2 — Calculer $3^5$ modulo $7$.**
On a $3^2=9\equiv2\pmod7$ et $3^4\equiv2^2=4\pmod7$. Donc
$$3^5=3^4\times3\equiv4\times3=12\equiv5\pmod7.$$

**Étape 3 — Éliminer les distracteurs.**
A est vraie : $3^5\equiv5\pmod7$, et $3\times5=15\equiv1\pmod7$. B est fausse car $3^5\equiv5$ et non $4$. C est fausse car $3^6\equiv1\pmod7$ par Fermat. D est fausse car $3^7\equiv3\pmod7$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3^5\equiv5\pmod7$ ».`,
    r`**Étape 1 — Factoriser $n^3-n$.**
On factorise d'abord par $n$ :
$$n^3-n=n(n^2-1).$$
On reconnaît une différence de deux carrés : $n^2-1=(n-1)(n+1)$.

**Étape 2 — Obtenir le produit de trois entiers consécutifs.**
Ainsi
$$n^3-n=n(n-1)(n+1)=(n-1)n(n+1).$$
Ces trois facteurs sont trois entiers consécutifs.

**Étape 3 — Expliquer la divisibilité par $6$.**
Parmi trois entiers consécutifs, l'un est pair et l'un est divisible par $3$. Comme $2$ et $3$ sont premiers entre eux, le produit est divisible par $6$. L'expression factorisée attendue est donc $n(n-1)(n+1)$.

> **Conclusion.** L'expression factorisée est $\boxed{n(n-1)(n+1)}$.`,
    r`**Étape 1 — Vérifier A, B et C.**
A est vraie : c'est un résultat d'approfondissement du cours, $30\mid(n^5-n)$ pour tout entier $n$. B est vraie : si $p$ est premier et $p\nmid a$, alors $a^{p-1}\equiv1\pmod p$, donc $a\times a^{p-2}\equiv1\pmod p$ et $a^{p-2}$ est l'inverse de $a$ modulo $p$. C est vraie : c'est le théorème des restes chinois pour deux modules premiers entre eux.

**Étape 2 — Réfuter D.**
D est fausse : $4$ et $6$ ne sont pas premiers entre eux, donc le théorème des restes chinois ne s'applique pas. De plus, le système n'a aucune solution : $x\equiv1\pmod4$ impose que $x$ soit impair, tandis que $x\equiv2\pmod6$ impose que $x$ soit pair.

**Étape 3 — Conclure.**
Les propositions A, B et C sont vraies, D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout entier $n$, $30$ divise $n^5-n$ », la proposition B : « Si $p$ est premier et $p\nmid a$, alors l'inverse de $a$ modulo $p$ est $a^{p-2}$ modulo $p$ » et la proposition C : « Si $n_1$ et $n_2$ sont premiers entre eux, le système $x\equiv a_1\pmod{n_1}$ et $x\equiv a_2\pmod{n_2}$ a une unique solution modulo $n_1n_2$ ».`,
  ],
};
