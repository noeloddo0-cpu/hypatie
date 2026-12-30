import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 1re-python (Algorithmique et Python). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "1re-python-p0-s0": [
    { title: r`Premier réflexe sur l'indice 1`, prompt: r`On définit en Python la liste [code]L = [8, 3, 14, 25, 6][/code]. Que vaut l'expression $L[1]$ ?`, type: "qcm", options: [r`$8$`, r`$14$`, r`$3$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Longueur d'une liste hétérogène`, prompt: r`On définit la liste [code]L = [4, 2.5, 'sept', True, 8][/code] en Python. Quelle est la longueur de cette liste, c'est-à-dire la valeur renvoyée par $\operatorname{len}(L)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Nom d'une liste sans aucun élément`, prompt: r`En Python, comment appelle-t-on une liste de longueur nulle, c'est-à-dire une liste qui ne contient aucun élément (elle s'écrit $[]$) ?`, type: "short", answer: { type: "short", accepted: ["liste vide", "vide"] }, difficulty: 1 },
    { title: r`Quatre affirmations sur les listes`, prompt: r`Parmi les affirmations suivantes sur les listes en Python, lesquelles sont vraies ?`, type: "multi", options: [r`La liste $[3, 1, 4]$ contient trois éléments.`, r`Le premier élément d'une liste $L$ s'obtient en écrivant $L[1]$.`, r`$\operatorname{len}([10, 20, 30, 40])$ vaut $4$.`, r`Une liste peut contenir des éléments de types différents.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Indice du dernier élément`, prompt: r`On définit la liste [code]L = [6, 14, 3, 18, 9, 21, 12, 5][/code]. Quel est l'indice du dernier élément de $L$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Effet d'une affectation indicée`, prompt: r`On définit la liste [code]L = [4, 9, 2, 7][/code], puis on exécute l'instruction [code]L[2] = L[2] + L[0][/code]. Quelle liste $L$ obtient-on ?`, type: "qcm", options: [r`$[4, 9, 6, 7]$`, r`$[6, 9, 2, 7]$`, r`$[4, 9, 2, 7, 6]$`, r`$[4, 9, 2, 11]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Validité d'un indice égal à la longueur`, prompt: r`Vrai ou faux : pour une liste $L$ de longueur $5$, l'écriture $L[5]$ permet d'accéder au cinquième élément de la liste. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Analyser une affectation indicée`, prompt: r`On définit la liste [code]L = [5, 8, 12][/code], puis on exécute l'instruction [code]L[1] = L[1] + L[2][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La nouvelle liste est $[5, 20, 12]$.`, r`La longueur de la liste passe de $3$ à $4$.`, r`La valeur de $L[1]$ vaut maintenant $20$.`, r`Le deuxième élément de $L$ est remplacé par $20$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Deux affectations successives`, prompt: r`On définit la liste [code]L = [3, 7, 2, 9, 5][/code]. On exécute alors les deux instructions suivantes :
[code]L[1] = L[1] + L[0]
L[3] = L[4] - L[2][/code]
Quelle est la valeur de $L[1] + L[3]$ après ces deux instructions ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Deux affectations qui se suivent`, prompt: r`On définit la liste [code]L = [4, 6, 8, 10][/code]. On exécute successivement les instructions [code]L[0] = L[3][/code] puis [code]L[3] = L[0][/code]. Quelle est la liste $L$ à la fin ?`, type: "qcm", options: [r`$[10, 6, 8, 4]$`, r`$[4, 6, 8, 10]$`, r`$[4, 6, 8, 4]$`, r`$[10, 6, 8, 10]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Indice du dernier élément en fonction de n`, prompt: r`Une liste $L$ contient $3n+1$ éléments, où $n$ est un entier naturel. Exprimer, en fonction de $n$, l'indice du dernier élément de $L$.`, type: "expression", answer: { type: "expression", expected: "3*n", variable: "n" }, difficulty: 3 },
    { title: r`La longueur change-t-elle après remplacement ?`, prompt: r`On définit la liste [code]L = [8, 5, 3, 7][/code], puis on exécute l'instruction [code]L[1] = 20[/code]. Après cette instruction, la longueur de $L$ est-elle égale à $5$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Liste de listes et accès imbriqué`, prompt: r`On définit la liste [code]L = [[3, 5], [8, 1, 4], [7, 2]][/code]. On pose $a = \operatorname{len}(L[1])$ et $b = L[2][1]$. Que vaut $a \times b + L[0][1]$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Deux mises à jour dans une liste de cinq éléments`, prompt: r`On définit la liste [code]L = [4, 9, 2, 7, 5][/code]. On exécute successivement les instructions :
[code]L[0] = L[0] + L[4]
L[2] = L[0] - L[1][/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`À la fin, $L[0]$ vaut $9$.`, r`À la fin, $L[2]$ vaut $-5$.`, r`La longueur de la liste reste égale à $5$.`, r`La liste finale est $[4, 9, 0, 7, 5]$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Trois affectations en chaîne`, prompt: r`On définit la liste [code]L = [1, 3, 5, 7][/code]. On exécute successivement les trois instructions suivantes :
[code]L[3] = L[0]
L[0] = L[2]
L[2] = L[3][/code]
Quelle est la liste $L$ à la fin de l'exécution ?`, type: "qcm", options: [r`$[1, 3, 5, 1]$`, r`$[5, 3, 1, 1]$`, r`$[7, 3, 5, 1]$`, r`$[5, 3, 5, 1]$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Multiples de 7 rangés dans une liste`, prompt: r`On range dans une liste $L$, dans l'ordre croissant, les $n$ premiers multiples non nuls de $7$ : $L = [7, 14, 21, \ldots, 7n]$, où $n \ge 1$. Exprimer, en fonction de $n$, la valeur de l'élément d'indice $n-1$.`, type: "expression", answer: { type: "expression", expected: "7*n", variable: "n" }, difficulty: 4 },
    { title: r`Somme finale après quatre affectations`, prompt: r`On définit la liste [code]L = [5, 12, 8, 3, 17, 9][/code]. On exécute successivement les quatre instructions suivantes :
[code]L[0] = L[5]
L[5] = L[4]
L[4] = L[0]
L[1] = L[3] + L[2][/code]
Quelle est la somme des éléments de la liste $L$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 57 }, difficulty: 5 },
    { title: r`Repérer une erreur dans un échange d'éléments`, prompt: r`Un élève veut échanger les éléments d'indices $1$ et $3$ d'une liste $L$. Il écrit les deux instructions [code]L[1] = L[3][/code] puis [code]L[3] = L[1][/code]. Parmi les affirmations suivantes, laquelle décrit correctement l'état final de la liste ?`, type: "qcm", options: [r`Les deux éléments ont été échangés : $L[1]$ vaut l'ancienne valeur de $L[3]$ et $L[3]$ vaut l'ancienne valeur de $L[1]$.`, r`La liste est restée inchangée, car les deux affectations se compensent.`, r`$L[1]$ et $L[3]$ valent désormais tous les deux l'ancienne valeur de $L[3]$.`, r`$L[1]$ et $L[3]$ valent désormais tous les deux l'ancienne valeur de $L[1]$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Bilan d'un programme de quatre instructions`, prompt: r`On considère la liste [code]L = [7, 2, 5, 1, 8, 4, 9, 3][/code]. On exécute successivement les quatre instructions suivantes :
[code]L[2] = L[0] + L[1]
L[7] = L[2] * L[3]
L[1] = len(L)
L[5] = L[6] - L[1][/code]
Quelle est la somme des éléments de la liste $L$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 52 }, difficulty: 6 },
    { title: r`Synthèse sur une liste modifiée`, prompt: r`On définit la liste [code]L = [6, 4, 9, 2, 7][/code]. On exécute successivement les instructions suivantes :
[code]L[4] = L[0] + L[3]
L[0] = L[4] - L[1]
L[2] = L[2] + L[0][/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`À la fin, $L[0]$ vaut $4$ et $L[4]$ vaut $8$.`, r`À la fin, $L[2]$ vaut $13$.`, r`La longueur de la liste finale est égale à $6$.`, r`La somme des éléments de la liste finale vaut $31$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-python-p0-s1": [
    { title: r`Lire un élément par indice négatif`, prompt: r`On considère la liste [code]L = [4, 8, 15, 16, 23, 42][/code]. Que vaut l'expression [code]L[-2][/code] ?`, type: "qcm", options: [r`$15$`, r`$23$`, r`$16$`, r`$42$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Indice positif équivalent à un indice négatif`, prompt: r`Soit [code]L = [3, 1, 4, 1, 5, 9, 2, 6][/code], une liste de longueur $8$. Quel est l'indice positif $i$ tel que [code]L[i][/code] désigne le même élément que [code]L[-3][/code] ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Validité de l'accès L[-n]`, prompt: r`Une liste $L$ contient $9$ éléments. L'accès [code]L[-9][/code] est-il valide (ne lève pas d'IndexError) ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Indice positif associé à L[-k] pour une liste de longueur 10`, prompt: r`Soit $L$ une liste de longueur $10$ et $k$ un entier tel que $1 \le k \le 10$. Exprimer, en fonction de $k$, l'indice positif $j$ tel que $L[j]$ désigne le même élément que $L[-k]$.`, type: "expression", answer: { type: "expression", expected: "10-k", variable: "k" }, difficulty: 1 },
    { title: r`Deux affectations enchaînées par indices négatifs`, prompt: r`On considère [code]L = [3, 6, 9, 12, 15, 18][/code]. On exécute successivement [code]L[-3] = 0[/code] puis [code]L[-1] = L[-4][/code]. Quelle est la liste [code]L[/code] après ces deux affectations ?`, type: "qcm", options: [r`$[3, 6, 9, 0, 15, 9]$`, r`$[3, 6, 9, 0, 15, 18]$`, r`$[3, 6, 0, 12, 15, 9]$`, r`$[3, 6, 9, 12, 15, 9]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Nombre d'indices entiers valides pour une liste de longueur 7`, prompt: r`Soit $L$ une liste de longueur $7$. Combien existe-t-il d'entiers $i$ tels que l'accès [code]L[i][/code] soit valide ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Reconnaître les accès valides pour une liste de longueur 5`, prompt: r`On considère [code]L = [7, 12, 5, 9, 3][/code], de longueur $5$. Parmi les accès suivants, lesquels sont valides, c'est-à-dire ne lèvent pas d'IndexError ?`, type: "multi", options: [r`[code]L[-5][/code]`, r`[code]L[4][/code]`, r`[code]L[-6][/code]`, r`[code]L[5][/code]`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Nom de l'erreur levée par un indice hors limites`, prompt: r`Soit $L$ une liste de longueur $7$. Quelle erreur Python est provoquée par l'exécution de l'accès [code]L[7][/code] ? Donner le nom exact de cette erreur.`, type: "short", answer: { type: "short", accepted: ["IndexError", "index error"] }, difficulty: 2 },
    { title: r`Somme de deux éléments après deux affectations`, prompt: r`Soit [code]L = [6, 2, 9, 4, 7, 1, 5, 3][/code], une liste de longueur $8$. On exécute [code]L[-2] = L[-5] + L[-1][/code], puis [code]L[-8] = L[1][/code]. Que vaut alors la somme [code]L[-8] + L[-2][/code] ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Accès avec une expression d'indice négative`, prompt: r`On considère [code]L = [2, 7, 4, 9, 6, 3, 8, 5][/code] et on pose [code]i = -3[/code]. Que vaut [code]L[i - 4][/code] ?`, type: "qcm", options: [r`$5$`, r`$3$`, r`$7$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Indice négatif associé à un indice positif d'une liste de longueur 15`, prompt: r`Soit $L$ une liste de longueur $15$ et $i$ un entier tel que $0 \le i \le 14$. Exprimer, en fonction de $i$, l'indice négatif $j$ tel que $L[j]$ désigne le même élément que $L[i]$.`, type: "expression", answer: { type: "expression", expected: "i-15", variable: "i" }, difficulty: 3 },
    { title: r`Accès valides écrits avec des expressions entières`, prompt: r`On considère [code]L = [2, 9, 4, 7, 1, 6][/code], de longueur $6$. Parmi les accès suivants, lesquels sont valides, c'est-à-dire ne lèvent pas d'IndexError ?`, type: "multi", options: [r`[code]L[-6][/code]`, r`[code]L[2*4-2][/code]`, r`[code]L[-3-1][/code]`, r`[code]L[4-4][/code]`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Somme des indices négatifs des éléments égaux à 2`, prompt: r`On considère [code]L = [7, 2, 5, 2, 9, 2, 4][/code]. Quelle est la somme de tous les indices négatifs $i$ tels que [code]L[i][/code] soit égal à $2$ ?`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 4 },
    { title: r`Propriétés générales des indices d'une liste`, prompt: r`Soit $L$ une liste de longueur $n \ge 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les indices valides sont les entiers $i$ tels que $-n \le i \le n-1$.`, r`Si $i$ est un indice positif valide, $i-n$ est valide et désigne le même élément.`, r`Un indice peut être une expression entière, comme [code]L[2*k][/code].`, r`Les indices négatifs valides vont de $-n+1$ à $-1$ ; $-n$ lève une IndexError.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Somme des éléments après une affectation calculée`, prompt: r`On considère [code]L = [10, 20, 30, 40, 50, 60, 70][/code] et on pose [code]i = -2[/code]. On exécute [code]L[i] = L[i - 1] + L[i + 1][/code]. Que vaut la somme des éléments de [code]L[/code] après cette exécution ?`, type: "qcm", options: [r`$280$`, r`$330$`, r`$220$`, r`$340$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Analyser un court programme avec indices négatifs`, prompt: r`On considère le programme suivant :
[code]
L = [3, 1, 4, 1, 5, 9]
L[-1] = L[-6]
L[-2] = L[-1] + L[-5]
i = -3
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Après exécution, [code]L[-1][/code] vaut $3$.`, r`Après exécution, [code]L[-2][/code] vaut $4$.`, r`Après exécution, [code]L[i][/code] vaut $5$.`, r`La somme des six éléments de [code]L[/code] vaut $16$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Compter les indices doublement valides`, prompt: r`Soit $L$ une liste de longueur $12$. On dit qu'un entier $i$ est doublement valide si les deux accès [code]L[i][/code] et [code]L[2*i][/code] sont valides. Combien existe-t-il d'entiers $i$ doublement valides ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 5 },
    { title: r`Trace d'une boucle while avec pas négatif`, prompt: r`On considère la liste $L = [1, 2, 3, 4, 5, 6]$ (de longueur $6$) et le programme suivant :
[code]
L = [1, 2, 3, 4, 5, 6]
i = -2
while i >= -6:
    L[i] = L[i] + L[i + 1]
    i = i - 2
[/code]
Quelle est la somme des éléments de [code]L[/code] à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 5 },
    { title: r`Décalage circulaire d'une liste par indices négatifs`, prompt: r`On considère le programme suivant :
[code]
L = [1, 2, 3, 4, 5, 6]
dernier = L[-1]
for i in range(-1, -6, -1):
    L[i] = L[i - 1]
L[0] = dernier
[/code]
Quelle est la liste [code]L[/code] à la fin de l'exécution ?`, type: "qcm", options: [r`$[6, 1, 2, 3, 4, 5]$`, r`$[1, 1, 2, 3, 4, 5]$`, r`$[6, 1, 1, 1, 1, 1]$`, r`$[5, 1, 2, 3, 4, 5]$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Boucle modifiant la liste par les deux extrémités`, prompt: r`On considère la liste $L = [10, 11, 12, 13, 14, 15, 16, 17, 18]$, de longueur $9$, et le programme suivant :
[code]
for k in range(1, 10):
    L[-k] = L[-k] + 2 * L[k - 1]
[/code]
Que vaut [code]L[3][/code] à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 95 }, difficulty: 6 },
  ],
  "1re-python-p0-s2": [
    { title: r`Effet de append sur une liste`, prompt: r`On considère la liste $L = [4, 9, 2]$. On exécute l'instruction L.append(7). Que vaut la liste $L$ après cette instruction ?`, type: "qcm", options: [r`[4, 9, 2, 7]`, r`[7, 4, 9, 2]`, r`[4, 9, 7, 2]`, r`[4, 9, 2]`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur insérée à l'indice 2`, prompt: r`Soit $L = [5, 1, 8, 3]$. On exécute l'instruction L.insert(2, 6). Quelle est la valeur de l'élément d'indice $2$ de la liste obtenue ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Valeur renvoyée par append`, prompt: r`Soit $L = [4, 7, 9]$. On exécute l'instruction L.append(5). Quelle valeur cette instruction renvoie-t-elle ?`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 1 },
    { title: r`Longueur après suppression d'une valeur`, prompt: r`Soit $L = [3, 8, 5, 8, 2]$. On exécute l'instruction L.remove(8). Quelle est la longueur de la liste $L$ après cette instruction ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Méthodes de modification d'une liste`, prompt: r`Parmi les affirmations suivantes sur les méthodes de modification d'une liste Python, lesquelles sont vraies ?`, type: "multi", options: [r`La méthode remove(x) supprime toutes les occurrences de la valeur x.`, r`La méthode append(x) renvoie None et modifie la liste en place.`, r`La méthode extend(L2) ajoute la liste L2 comme un seul élément à la fin de la liste.`, r`La méthode pop() renvoie l'élément qu'elle supprime.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 2 },
    { title: r`Somme de deux éléments retirés par pop`, prompt: r`Soit $L = [10, 20, 30, 40, 50]$. On exécute x = L.pop(2), puis y = L.pop(). Que vaut $x + y$ ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 2 },
    { title: r`Insertion au-delà de la longueur`, prompt: r`Soit $L = [7, 5, 4]$. On exécute l'instruction L.insert(10, 9). Que vaut la liste $L$ après cette instruction ?`, type: "qcm", options: [r`[7, 5, 9, 4]`, r`[9, 7, 5, 4]`, r`[7, 5, 4, 9]`, r`[7, 5, 4]`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Longueur après extend`, prompt: r`Soit $L = [1, 2]$ et $M = [3, 4, 5]$. On exécute L.extend(M). Quelle est la longueur de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Remplacement puis suppression par del`, prompt: r`Soit $L = [4, 1, 7, 3, 9]$. On exécute L[1] = 6, puis del L[2]. Que vaut la liste $L$ ?`, type: "qcm", options: [r`[6, 7, 3, 9]`, r`[4, 6, 7, 9]`, r`[4, 6, 3, 9]`, r`[4, 1, 3, 9]`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Insertion avec un indice négatif`, prompt: r`Soit $L = [10, 20, 30, 40]$. On exécute l'instruction L.insert(-1, 25). Quelle est la valeur de l'élément d'indice $3$ de la liste obtenue ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Effet de remove sur des doublons`, prompt: r`Soit $L = [2, 5, 2, 7, 5, 2]$. On exécute l'instruction L.remove(5). Parmi les affirmations suivantes, lesquelles sont vraies après cette instruction ?`, type: "multi", options: [r`La liste L devient [2, 2, 7, 5, 2].`, r`La liste L contient encore deux occurrences de 5.`, r`La longueur de L vaut 5.`, r`L'instruction renvoie la valeur 5.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Trois opérations successives sur une liste`, prompt: r`Soit $L = [6, 2, 9, 4]$. On exécute successivement L.insert(0, 5), puis L.pop(2), puis L.append(8). Quelle est la valeur de l'élément d'indice $2$ de la liste finale ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`append d'une liste et extend d'une liste`, prompt: r`Soit $L = [0, 1]$. On exécute L.append([2, 3]), puis L.extend([4, 5, 6]). Que vaut la liste $L$ ?`, type: "qcm", options: [r`[0, 1, 2, 3, 4, 5, 6]`, r`[0, 1, [2, 3], 4, 5, 6]`, r`[0, 1, [2, 3], [4, 5, 6]]`, r`[0, 1, 2, 3, [4, 5, 6]]`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Construire une liste depuis une liste vide`, prompt: r`On part de la liste vide $L = []$. On exécute dans l'ordre L.insert(0, 1), L.insert(0, 2), L.insert(0, 3), L.append(4), puis L.insert(-1, 5). Que vaut la liste $L$ ?`, type: "qcm", options: [r`[1, 2, 3, 4, 5]`, r`[3, 2, 1, 5, 4]`, r`[5, 3, 2, 1, 4]`, r`[3, 2, 1, 4, 5]`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Coût des opérations sur une liste`, prompt: r`On considère une liste Python de longueur $n$ (avec $n \ge 1$). Parmi les affirmations suivantes sur le coût des opérations, lesquelles sont vraies ?`, type: "multi", options: [r`L'ajout en fin de liste avec append se fait en temps constant, indépendant de n.`, r`Une insertion en tête avec insert(0, x) décale les éléments déjà présents : le coût est proportionnel à n.`, r`La suppression du dernier élément avec pop() décale les n - 1 autres éléments.`, r`La suppression du premier élément avec del L[0] se fait en temps constant.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Suivi de deux pop et d'un indice`, prompt: r`Soit $L = [4, 8, 15, 16, 23, 42]$. On exécute a = L.pop(0), puis b = L.pop(2). Que vaut $a + b + L[1]$ ?`, type: "numeric", answer: { type: "numeric", value: 35 }, difficulty: 4 },
    { title: r`Simulation complète de cinq instructions`, prompt: r`Soit $L = [5, 2, 8, 2, 9, 2, 4]$. On exécute successivement L.remove(2), L.pop(1), L.insert(2, 7), L.append(L.pop(0)), puis L.remove(9). Que vaut la liste $L$ à la fin ?`, type: "qcm", options: [r`[7, 2, 2, 4, 5]`, r`[2, 7, 9, 2, 4, 5]`, r`[2, 7, 2, 5, 4]`, r`[2, 7, 2, 4, 5]`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Coût total de mille insertions en tête`, prompt: r`Une liste $L$ contient initialement $1\,000$ éléments. On répète $1\,000$ fois l'instruction L.insert(0, 0). Chaque insertion en tête décale d'une place chacun des éléments déjà présents dans la liste. Quel est le nombre total de décalages d'éléments effectués au cours de ces $1\,000$ insertions ?`, type: "numeric", answer: { type: "numeric", value: 1499500 }, difficulty: 5 },
    { title: r`Programme complet avec pop, remove et extend`, prompt: r`On considère le programme Python suivant, qui manipule une liste $L$ :
[code]
L = [4, 1, 7]
L.insert(1, 5)
L.append(L.pop(0))
L.remove(4)
L.extend([2, 3])
x = L.pop(2)
del L[0]
L.insert(0, x)
print(L)
[/code]
Quelle est la somme des éléments de la liste affichée à la fin du programme ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 6 },
    { title: r`Boucle, insert, remove et del`, prompt: r`On considère le programme Python suivant, où $k$ est une variable entière :
[code]
L = []
for k in range(1, 6):
    L.insert(0, k)
L.append(0)
L.remove(3)
del L[1]
L.insert(2, 9)
print(L)
[/code]
Quelle liste est affichée à la fin du programme ? Recopier la liste avec ses crochets et ses virgules, par exemple [1, 2, 3].`, type: "short", answer: { type: "short", accepted: ["[5, 2, 9, 1, 0]"] }, difficulty: 6 },
  ],
  "1re-python-p0-s3": [
    { title: r`Modifier chaque élément d'une liste`, prompt: r`On souhaite transformer la liste L = [2, 5, 8] en [3, 6, 9] en ajoutant 1 à chaque élément. Quelle boucle réalise correctement cette transformation ?`, type: "qcm", options: [r`[code]for x in L : x = x + 1[/code]`, r`[code]for i in range(len(L)) : L[i] = L[i] + 1[/code]`, r`[code]for i in range(len(L) + 1) : L[i] = L[i] + 1[/code]`, r`[code]for i in L : L[i] = L[i] + 1[/code]`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des éléments supérieurs à un seuil`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 9, 2, 7, 5, 8]
s = 0
for x in L:
    if x > 5:
        s = s + x
[/code]
Quelle est la valeur de $s$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 1 },
    { title: r`Dernier indice valide d'une liste`, prompt: r`Une liste $L$ contient $7$ éléments. Quelle est la valeur du dernier indice valide de $L$ ?`, type: "short", answer: { type: "short", accepted: ["6"] }, difficulty: 1 },
    { title: r`Parcours par indice avec range`, prompt: r`On exécute le programme suivant :
[code]
L = [2, 5, 3, 4]
s = 0
for i in range(len(L)):
    s = s + L[i] * i
[/code]
Quelle est la valeur de $s$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 1 },
    { title: r`Erreur d'indice avec range(len(L) + 1)`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 7, 2]
s = 0
for i in range(len(L) + 1):
    s = s + L[i]
[/code]
Que se passe-t-il ?`, type: "qcm", options: [r`[code]s[/code] vaut $13$ et la boucle se termine normalement.`, r`[code]s[/code] vaut $0$ car la boucle ne s'exécute jamais.`, r`Le programme lève une erreur IndexError en tentant d'accéder à L[3].`, r`Le programme ignore le dernier passage et [code]s[/code] vaut $13$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Effet d'une affectation sur la variable de boucle`, prompt: r`On considère la liste L = [4, 7, 2]. On exécute :
[code]
for x in L:
    x = x + 10
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Après la boucle, la liste L vaut [14, 17, 12].`, r`Après la boucle, la liste L vaut toujours [4, 7, 2].`, r`La variable x contient une copie de la valeur de chaque élément parcouru.`, r`Pour modifier la liste, il faut un parcours par indice avec [code]L[i] = L[i] + 10[/code].`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Indice et valeur avec enumerate`, prompt: r`On exécute le programme suivant :
[code]
L = [5, 2, 6, 1]
s = 0
for i, x in enumerate(L):
    if x > 3:
        s = s + i * x
[/code]
Quelle est la valeur de $s$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Nombre de passages dans une boucle range`, prompt: r`Soit une liste $L$ de longueur $n$, avec $n \ge 2$. On exécute la boucle [code]for i in range(1, len(L)) :[/code]. Donner, en fonction de $n$, le nombre de passages dans le corps de cette boucle.`, type: "expression", answer: { type: "expression", expected: "n-1", variable: "n" }, difficulty: 2 },
    { title: r`remove, pop et append : ce qu'il faut savoir`, prompt: r`Parmi les affirmations suivantes sur les listes Python, lesquelles sont vraies ?`, type: "multi", options: [r`[code]L.remove(5)[/code] supprime la première occurrence de la valeur 5 dans L.`, r`[code]L.pop(2)[/code] supprime l'élément d'indice 2 de L.`, r`[code]L.append(4)[/code] renvoie la liste L modifiée, donc [code]L = L.append(4)[/code] est correct.`, r`[code]del L[2][/code] supprime l'élément d'indice 2 de L.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Statut de la liste après remove et pop`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 7, 4, 9, 4]
L.remove(4)
L.pop(1)
[/code]
Que vaut la liste L à la fin de l'exécution ?`, type: "qcm", options: [r`[code][7, 9, 4][/code]`, r`[code][4, 9, 4][/code]`, r`[code][7, 9][/code]`, r`[code][7, 4, 9][/code]`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Boucle par indice qui modifie la liste`, prompt: r`On exécute le programme suivant :
[code]
L = [1, 2, 3, 4, 5]
for i in range(1, len(L)):
    if i % 2 == 1:
        L[i] = L[i] + L[i - 1]
[/code]
Quelle est la somme des éléments de $L$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 3 },
    { title: r`Exception levée par un indice hors limites`, prompt: r`Une liste $L$ contient $n = 6$ éléments, d'indices $0$ à $5$. Que se passe-t-il si l'on évalue [code]L[6][/code] dans un programme Python ? Répondre par le nom de l'exception levée.`, type: "short", answer: { type: "short", accepted: ["IndexError", "index error"] }, difficulty: 3 },
    { title: r`Compter les hausses successives dans une liste`, prompt: r`On exécute le programme suivant :
[code]
L = [3, 8, 5, 9, 9, 2, 10, 7]
c = 0
for i in range(1, len(L)):
    if L[i] > L[i - 1]:
        c = c + 1
[/code]
Quelle est la valeur de $c$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Analyse d'un parcours avec enumerate`, prompt: r`On considère le programme suivant :
[code]
L = [2, 5, 3, 8]
for i, x in enumerate(L):
    if x % 2 == 0:
        L[i] = x // 2
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`À la fin, la liste L vaut [1, 5, 3, 4].`, r`La variable x prend successivement les valeurs 2, 5, 3 puis 8.`, r`À la fin, la liste L vaut [1, 4, 3, 4].`, r`Le parcours modifie la liste en place car i est l'indice de l'élément courant.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme des indices dans une boucle range`, prompt: r`Soit $L$ une liste de longueur $n \ge 1$. On exécute le programme suivant :
[code]
s = 0
for i in range(len(L)):
    s = s + i
[/code]
Donner, en fonction de $n$, la valeur de $s$ à la fin de la boucle.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" }, difficulty: 4 },
    { title: r`Liste après décalage par parcours par indice`, prompt: r`On exécute le programme suivant :
[code]
L = [1, 2, 3, 4]
for i in range(len(L) - 1):
    L[i] = L[i + 1]
L[len(L) - 1] = 0
[/code]
Que vaut la liste L à la fin de l'exécution ?`, type: "qcm", options: [r`[code][2, 3, 4, 4][/code]`, r`[code][0, 1, 2, 3][/code]`, r`[code][4, 1, 2, 3][/code]`, r`[code][2, 3, 4, 0][/code]`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Renforcement des éléments par comparaison au voisin`, prompt: r`On exécute le programme suivant :
[code]
L = [5, 2, 7, 4, 6, 3, 8]
for i in range(1, len(L)):
    if L[i] < L[i - 1]:
        L[i] = L[i] + L[i - 1]
[/code]
Quelle est la somme des éléments d'indice pair de $L$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 57 }, difficulty: 5 },
    { title: r`Piège de l'affectation avec append`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 1, 4, 7]
L = L.append(2)
L.remove(4)
[/code]
Que se passe-t-il ?`, type: "qcm", options: [r`La liste L vaut [1, 4, 7, 2].`, r`La liste L vaut [1, 7, 2].`, r`Le programme lève une AttributeError à la ligne [code]L.remove(4)[/code] car L vaut None.`, r`Le programme lève une ValueError car la valeur 4 n'existe plus.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse : transformation puis filtrage d'une liste`, prompt: r`On exécute le programme suivant :
[code]
L = [7, 2, 5, 8, 3, 6]
n = len(L)
for i in range(n):
    if L[i] % 2 == 0:
        L[i] = L[i] // 2
    else:
        L[i] = L[i] + 1
M = []
for x in L:
    if x >= 3:
        M.append(x)
s = 0
for i in range(len(M)):
    s = s + i * M[i]
[/code]
Quelle est la valeur de $s$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 38 }, difficulty: 6 },
    { title: r`Synthèse : deux parcours successifs d'une liste`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 9, 2, 7, 5]
c = 0
for i in range(len(L)):
    if L[i] > 4:
        L[i] = L[i] - 3
        c = c + 1
s = 0
for x in L:
    s = s + x
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Après la première boucle, la liste L vaut [4, 6, 2, 4, 2].`, r`La variable c vaut 3 à la fin du programme.`, r`À la fin du programme, la variable s vaut 19.`, r`Le second parcours ne modifie pas la liste L car il utilise un parcours par élément.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-python-p1-s0": [
    { title: r`Tranche de base d'une liste`, prompt: r`On considère la liste [code]L = [3, 5, 7, 11, 13, 17][/code]. Que vaut l'expression [code]L[1:4][/code] ?`, type: "qcm", options: [r`[code][3, 5, 7][/code]`, r`[code][5, 7, 11, 13][/code]`, r`[code][5, 7, 11][/code]`, r`[code][5, 7][/code]`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre d'éléments d'une tranche sans borne gauche`, prompt: r`On considère la liste [code]L = [2, 3, 5, 7, 11, 13, 17][/code], qui contient $7$ éléments. Combien d'éléments contient la tranche [code]L[:4][/code] ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Effet de la concaténation sur les listes de départ`, prompt: r`On pose [code]L1 = [1, 2, 3][/code] et [code]L2 = [4, 5][/code], puis on exécute [code]L3 = L1 + L2[/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]L3[/code] vaut [code][1, 2, 3, 4, 5][/code].`, r`[code]L1[/code] vaut désormais [code][1, 2, 3, 4, 5][/code].`, r`La concaténation ne modifie ni [code]L1[/code] ni [code]L2[/code].`, r`[code]L3[/code] et [code]L1[/code] désignent la même liste en mémoire.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Tranche débordante et erreur IndexError`, prompt: r`On considère une liste [code]L[/code] de longueur $5$. Vrai ou faux : l'expression [code]L[0:100][/code] lève une erreur [code]IndexError[/code]. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Tranche avec indices négatifs`, prompt: r`On considère la liste [code]L = [8, 3, 5, 2, 9, 4][/code]. Que vaut l'expression [code]L[-3:-1][/code] ?`, type: "qcm", options: [r`[code][2, 9][/code]`, r`[code][5, 2, 9][/code]`, r`[code][2, 9, 4][/code]`, r`[code][9, 4][/code]`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Copie par tranche et modification indépendante`, prompt: r`On exécute le programme Python suivant :
[code]
L = [4, 1, 7, 3]
M = L[:]
M[1] = 9
[/code]
Quelle est la valeur de $L[1] + M[1]$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Découpage et concaténation d'une chaîne`, prompt: r`On pose [code]mot = "ordinateur"[/code], une chaîne de $10$ caractères. Que vaut l'expression [code]mot[:3] + mot[-3:][/code] ? Donner la chaîne obtenue sans guillemets.`, type: "short", answer: { type: "short", accepted: ["ordeur"] }, difficulty: 2 },
    { title: r`Tranches étendues avec un pas`, prompt: r`On considère la liste [code]L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]L[2:8:2][/code] vaut [code][2, 4, 6][/code].`, r`[code]L[::3][/code] vaut [code][0, 3, 6][/code].`, r`[code]L[8:2:-2][/code] vaut [code][8, 6, 4][/code].`, r`[code]L[::-1][/code] est vide car le pas est négatif.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Repérer une tranche vide`, prompt: r`On considère la liste [code]L = [6, 2, 9, 4, 7][/code]. Quelle expression renvoie une liste vide ?`, type: "qcm", options: [r`[code]L[1:3][/code]`, r`[code]L[2:2][/code]`, r`[code]L[-2:][/code]`, r`[code]L[:2][/code]`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trace d'un programme avec deux tranches`, prompt: r`On exécute le programme Python suivant :
[code]
L = [1, 2, 3, 4, 5, 6]
A = L[1:4]
B = L[4:] + A
[/code]
Quelle est la valeur de $B[2] + B[-1]$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Concaténation et méthode extend`, prompt: r`On exécute le programme Python suivant :
[code]
L1 = [1, 2, 3]
L2 = [4, 5]
L1.extend(L2)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]L1[/code] vaut [code][1, 2, 3, 4, 5][/code].`, r`[code]L2[/code] vaut toujours [code][4, 5][/code].`, r`L'instruction crée une nouvelle liste et ne modifie pas [code]L1[/code].`, r`Les éléments de [code]L2[/code] ont été ajoutés à la fin de [code]L1[/code].`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Tranche copiée puis allongée`, prompt: r`On exécute le programme Python suivant :
[code]
L = [5, 2, 8, 1, 9]
T = L[-3:]
T.append(0)
L.extend([7])
[/code]
Quelle est la valeur de $\operatorname{len}(L) + \operatorname{len}(T)$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Pas négatif avec bornes explicites`, prompt: r`On considère la liste [code]L = [0, 1, 2, 3, 4, 5, 6, 7][/code]. Que vaut l'expression [code]L[6:1:-2][/code] ?`, type: "qcm", options: [r`[code][6, 4, 2, 0][/code]`, r`[code][2, 4, 6][/code]`, r`[code][7, 5, 3][/code]`, r`[code][6, 4, 2][/code]`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Rotation circulaire par tranches`, prompt: r`On considère la fonction Python suivante :
[code]
def rotation(L):
    return L[1:] + L[:1]

L = [4, 7, 2, 9, 5]
M = rotation(rotation(L))
[/code]
Quelle est la valeur de $M[0] \times M[-1]$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 4 },
    { title: r`Copies, concaténations et listes`, prompt: r`On pose [code]L = [1, 2, 3, 4, 5, 6][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]L[:][/code] crée une nouvelle liste, distincte de [code]L[/code].`, r`Si [code]M = L[:][/code] et que l'on exécute [code]M.append(7)[/code], alors [code]L[/code] vaut [code][1, 2, 3, 4, 5, 6, 7][/code].`, r`[code]L[2:5] + L[:2][/code] vaut [code][3, 4, 5, 1, 2][/code].`, r`L'instruction [code]L + [7][/code] modifie [code]L[/code] en lui ajoutant $7$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Chaîne renversée puis tranche`, prompt: r`On exécute le programme Python suivant :
[code]
s = "python"
t = s[1:] + s[0]
u = t[::-1]
v = u[2:5]
[/code]
Que vaut la chaîne $v$ ? Donner la réponse sans guillemets.`, type: "short", answer: { type: "short", accepted: ["oht"] }, difficulty: 4 },
    { title: r`Pas négatif et borne gauche omise`, prompt: r`On considère la liste [code]L = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9][/code]. Que vaut l'expression [code]L[:3:-1][/code] ?`, type: "qcm", options: [r`[code][6, 7, 8, 9][/code]`, r`[code][9, 8, 7, 6, 5, 4][/code]`, r`[code][9, 8, 7][/code]`, r`[code][][/code]`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Copie, tranche négative et extend`, prompt: r`On exécute le programme Python suivant :
[code]
L = [10, 20, 30, 40, 50, 60]
A = L[-4:-1]
B = L[:2] + A
A[0] = 0
B.extend(L[4:])
[/code]
On note $S$ la somme des éléments de [code]B[/code] à la fin de l'exécution. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 260 }, difficulty: 5 },
    { title: r`Synthèse sur les tranches et la concaténation`, prompt: r`On pose [code]L = [3, 8, 1, 6, 4, 9][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]L[1:5:2][/code] vaut [code][8, 6][/code].`, r`[code]L[-2:0:-1][/code] vaut [code][4, 6, 1, 8][/code].`, r`[code]L[2:] + L[:2][/code] vaut [code][1, 6, 4, 9, 3, 8][/code].`, r`[code]L[::-1][0][/code] vaut $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Inverser un bloc par tranches`, prompt: r`On exécute le programme Python suivant :
[code]
def inverser_bloc(L):
    bloc = L[2:5]
    return L[:2] + bloc[::-1] + L[5:]

L = [11, 12, 13, 14, 15, 16, 17, 18]
M = inverser_bloc(L)
[/code]
Quelle est la valeur de la somme des éléments de $M[1:4]$ ?`, type: "numeric", answer: { type: "numeric", value: 41 }, difficulty: 6 },
  ],
  "1re-python-p1-s1": [
    { title: r`Premiers carrés avec range(5)`, prompt: r`Que vaut la liste Python $\texttt{[k*k for k in range(5)]}$ ?`, type: "qcm", options: [r`$[0, 1, 4, 9, 16]$`, r`$[1, 4, 9, 16, 25]$`, r`$[0, 1, 4, 9, 16, 25]$`, r`$[0, 2, 4, 6, 8]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Somme des éléments d'une liste en compréhension`, prompt: r`On définit la liste suivante :
[code]
L = [2 * k + 1 for k in range(6)]
[/code]
Quelle est la somme des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 1 },
    { title: r`Variable de parcours locale à la compréhension`, prompt: r`Dans une liste en compréhension, la variable $x$ de parcours n'écrase pas une éventuelle variable $x$ déjà définie avant dans le programme. On dit que cette variable de parcours est une variable ... Donner un seul mot.`, type: "short", answer: { type: "short", accepted: ["locale"] }, difficulty: 1 },
    { title: r`Parcourir une chaîne de caractères`, prompt: r`Que vaut l'expression Python $\texttt{[c for c in "abc"]}$ ?`, type: "qcm", options: [r`$["abc"]$`, r`$["a", "b", "c"]$`, r`$["a", "b"]$`, r`$[1, 2, 3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Traduire une boucle avec append en compréhension`, prompt: r`On considère le programme suivant :
[code]
L = []
for k in range(4):
    L.append(k * (k + 1))
[/code]
On note $M$ la liste obtenue en remplaçant ce programme par une liste en compréhension équivalente. Quelle est la somme des éléments de $M$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Retrouver la compréhension équivalente à une boucle`, prompt: r`On considère le programme suivant :
[code]
L = []
for k in range(3, 7):
    L.append(2 * k - 1)
[/code]
Quelle liste en compréhension produit exactement la même liste $L$ ?`, type: "qcm", options: [r`$\texttt{[2*k - 1 for k in range(7)]}$`, r`$\texttt{[2*k - 1 for k in range(3)]}$`, r`$\texttt{[2*k - 1 for k in range(3, 7)]}$`, r`$\texttt{[k - 1 for k in range(3, 7)]}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`La compréhension modifie-t-elle la liste parcourue ?`, prompt: r`On exécute le programme suivant :
[code]
notes = [12, 15, 9]
L = [n + 1 for n in notes]
[/code]
Vrai ou faux : après ces deux lignes, la liste $notes$ vaut $[13, 16, 10]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Produit des longueurs de trois mots`, prompt: r`On définit la liste en compréhension suivante :
[code]
L = [len(mot) for mot in ["fer", "pluie", "orage"]]
[/code]
Quel est le produit des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 2 },
    { title: r`Affirmations sur les listes en compréhension`, prompt: r`Parmi les quatre affirmations suivantes sur les listes en compréhension, lesquelles sont vraies ?`, type: "multi", options: [r`La variable de parcours d'une compréhension est locale et n'écrase pas une variable du même nom définie avant.`, r`Une liste en compréhension construit une liste neuve sans modifier l'itérable parcouru.`, r`L'expression $\texttt{[x + 1 for x in range(4)]}$ vaut $[0, 1, 2, 3]$ et modifie la variable $x$ égale à $10$ avant l'instruction.`, r`La liste $\texttt{[2*k for k in range(3)]}$ vaut $[0, 2, 4]$ et peut aussi se construire avec une liste vide et des ajouts par append.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Valeur d'une variable après une compréhension`, prompt: r`On exécute le programme suivant :
[code]
x = 10
L = [x + 2 for x in range(3)]
[/code]
Quelles sont les valeurs de $x$ et de $L$ après l'exécution ?`, type: "qcm", options: [r`$x = 4$ et $L = [12, 13, 14]$`, r`$x = 2$ et $L = [2, 3, 4]$`, r`$x = 10$ et $L = [2, 4, 6]$`, r`$x = 10$ et $L = [2, 3, 4]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Trois constructions équivalentes à la boucle`, prompt: r`On considère la boucle suivante :
[code]
L = []
for k in range(6):
    L.append(k * k)
[/code]
Parmi les expressions suivantes, lesquelles produisent exactement la même liste $L$ ?`, type: "multi", options: [r`$\texttt{[k * k for k in range(6)]}$`, r`$\texttt{[k * k for k in range(5)]}$`, r`$\texttt{[k * k for k in range(0, 6)]}$`, r`$\texttt{[(k + 1) * (k + 1) for k in range(6)]}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme des éléments décroissants d'une compréhension`, prompt: r`On considère la liste suivante, où [code]mot = "maison"[/code] :
[code]
L = [len(mot) - k for k in range(len(mot))]
[/code]
Quelle est la somme des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 3 },
    { title: r`Deux compréhensions successives et variable conservée`, prompt: r`On exécute le programme suivant :
[code]
x = 5
L = [x * x for x in range(3)]
M = [x * j for j in range(3)]
[/code]
Que vaut la liste $M$ ? Répondre sous la forme [a, b, c] sans espace.`, type: "short", answer: { type: "short", accepted: ["0 5 10"] }, difficulty: 4 },
    { title: r`Analyser un programme avec copie et append`, prompt: r`On considère le programme suivant :
[code]
t = [4, 7, 2]
L = [v * 2 for v in t]
t.append(9)
M = [v + 1 for v in t]
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies à la fin de l'exécution ?`, type: "multi", options: [r`La liste $L$ vaut $[8, 14, 4]$.`, r`La liste $L$ vaut $[10, 16, 6]$.`, r`La liste $M$ vaut $[5, 8, 3, 10]$.`, r`La liste $M$ vaut $[5, 8, 3]$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Moyenne d'une liste obtenue par indexation`, prompt: r`On considère le programme suivant :
[code]
notes = [12, 9, 15, 8]
L = [notes[k] + 3 * k for k in range(len(notes))]
[/code]
Quelle est la moyenne des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 15.5 }, difficulty: 4 },
    { title: r`Deux compréhensions avec la variable n`, prompt: r`On exécute le programme suivant :
[code]
n = 4
L = [2 * n + k for k in range(n)]
M = [n - k for k in range(n + 1)]
[/code]
Que valent les listes $L$ et $M$ à la fin de l'exécution ?`, type: "qcm", options: [r`$L = [8, 9, 10, 11]$ et $M = [4, 3, 2, 1, 0]$`, r`$L = [8, 9, 10, 11]$ et $M = [3, 2, 1, 0, -1]$`, r`$L = [10, 11, 12, 13, 14]$ et $M = [4, 3, 2, 1, 0]$`, r`$L = [8, 9, 10, 11]$ et $M = [4, 3, 2, 1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Deux compréhensions et portée de la variable k`, prompt: r`On exécute le programme suivant :
[code]
k = 2
A = [k * k for k in range(4)]
B = [k * k for k in range(k)]
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste $A$ vaut $[0, 1, 4, 9]$.`, r`La liste $B$ vaut $[0, 1, 4, 9]$ car la variable $k$ vaut $3$ à la sortie de la première compréhension.`, r`À la fin du programme, la variable $k$ vaut toujours $2$.`, r`La liste $B$ vaut $[0, 1]$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Somme renvoyée par une fonction à deux compréhensions`, prompt: r`On considère la fonction Python suivante :
[code]
def calcul(L):
    x = L[0]
    M = [L[k] - x for k in range(len(L))]
    N = [x + k for k in range(len(M))]
    return N
[/code]
Quelle est la somme des éléments de la liste $N$ renvoyée par l'appel [code]calcul([7, 4, 9, 2])[/code] ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 5 },
    { title: r`Synthèse sur un mot, une variable et trois listes`, prompt: r`On considère le programme suivant :
[code]
mot = "paix"
x = 2
L = [x * k for k in range(len(mot))]
M = [c for c in mot]
x = x + 3
N = [x + len(c) for c in mot]
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies à la fin de l'exécution ?`, type: "multi", options: [r`La liste $L$ vaut $[0, 2, 4, 6]$.`, r`La liste $N$ vaut $[6, 6, 6, 6]$.`, r`La liste $N$ vaut $[1, 1, 1, 1]$ car la variable $x$ n'a pas été modifiée par la création de $L$.`, r`La liste $M$ contient les quatre lettres du mot.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Listes distinctes et somme finale`, prompt: r`On exécute le programme suivant :
[code]
L = [3 * k - 4 for k in range(5)]
M = [v for v in L]
M.append(100)
S = [M[k] - L[k] + k for k in range(len(L))]
[/code]
Que vaut la somme des éléments de la liste $S$ ?`, type: "short", answer: { type: "short", accepted: ["10"] }, difficulty: 6 },
  ],
  "1re-python-p1-s2": [
    { title: r`Filtrer des notes supérieures ou égales à 12`, prompt: r`On considère la liste [code]notes = [8, 12, 14, 11, 16, 9, 13][/code]. Que vaut la liste en compréhension [code][x for x in notes if x >= 12][/code] ?`, type: "qcm", options: [r`$[14, 16, 13]$`, r`$[12, 14, 16, 13]$`, r`$[8, 11, 9]$`, r`$[1, 2, 4, 6]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Compter les multiples de 6 dans un intervalle`, prompt: r`On définit la liste [code]L = [k for k in range(1, 41) if k % 6 == 0][/code]. Combien d'éléments contient la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Position correcte du filtre dans une liste en compréhension`, prompt: r`Parmi les quatre écritures suivantes, laquelle est une liste en compréhension valide qui contient exactement les éléments pairs (c'est-à-dire les entiers $x$ divisibles par $2$) d'une liste [code]t[/code] d'entiers ?`, type: "qcm", options: [r`[code][x for x in t if x % 2 == 0][/code]`, r`[code][x if x % 2 == 0 for x in t][/code]`, r`[code][x for if x % 2 == 0 in t][/code]`, r`[code][if x % 2 == 0 : x for x in t][/code]`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Filtrer puis multiplier par 2 avant de sommer`, prompt: r`On pose [code]L = [2 * x for x in [5, 12, 8, 15, 3] if x < 10][/code]. Quelle est la somme des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Reconnaître le rôle d'un filtre et d'une expression conditionnelle`, prompt: r`Soit $t$ une liste de nombres. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans [code][x for x in t if x > 0][/code], seuls les éléments strictement positifs de $t$ sont conservés.`, r`Dans [code][x if x > 0 else 0 for x in t][/code], la liste obtenue a exactement autant d'éléments que $t$.`, r`Dans un filtre, la condition s'écrit avant le mot-clé [code]for[/code].`, r`La liste [code][x > 0 for x in t][/code] ne contient que les éléments strictement positifs de $t$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Multiples de 2 et de 3 avec une condition composée`, prompt: r`Que vaut la liste en compréhension [code][k for k in range(1, 41) if k % 2 == 0 and k % 3 == 0][/code] ?`, type: "qcm", options: [r`$[6, 12, 18, 24, 30, 36, 42]$`, r`$[12, 24, 36]$`, r`$[6, 12, 18, 24, 30, 36]$`, r`$[0, 6, 12, 18, 24, 30, 36]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Ordre de parcours de deux boucles for imbriquées`, prompt: r`On pose [code]L = [i * j for i in range(1, 4) for j in range(1, 3)][/code]. Quel est l'élément d'indice $3$ de la liste $L$ (le quatrième élément, car le premier est d'indice $0$) ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Remplacer les valeurs trop grandes par un plafond`, prompt: r`On considère la liste [code]L = [x if x <= 20 else 20 for x in [12, 25, 18, 30, 20]][/code]. Que vaut la liste $L$ ?`, type: "qcm", options: [r`$[12, 18, 20]$`, r`$[12, 25, 18, 30, 20]$`, r`$[12, 20, 18, 20, 20]$`, r`$[12, 20, 18, 30, 20]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nature des éléments de la liste des comparaisons`, prompt: r`On pose [code]L = [x >= 12 for x in [9, 15, 11, 14]][/code]. Quel est le type des éléments de la liste $L$ ? Répondre par un seul mot : entier, flottant, booléen ou chaîne.`, type: "short", answer: { type: "short", accepted: ["booleen", "booleens", "bool", "boolean"] }, difficulty: 3 },
    { title: r`Deux filtres cumulés sur les multiples de 4 et de 6`, prompt: r`On pose [code]L = [x for x in range(1, 61) if x % 4 == 0 if x % 6 == 0][/code]. Quelle est la somme des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 3 },
    { title: r`Évaluation protégée d'une division entière par un filtre`, prompt: r`On pose [code]L = [100 // x for x in [4, 0, 5, 2] if x != 0][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$L = [25, 20, 50]$`, r`La liste $L$ contient $4$ éléments.`, r`Sans le filtre [code]if x != 0[/code], le programme lèverait une erreur de division par zéro.`, r`Le filtre [code]if x != 0[/code] est inutile car $0$ ne change pas la valeur obtenue.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Somme des produits de couples dont la somme vaut 5`, prompt: r`On pose [code]L = [i * j for i in range(1, 5) for j in range(1, 5) if i + j == 5][/code]. Quelle est la somme des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Mélanger filtre et expression conditionnelle dans une même liste`, prompt: r`On définit la liste [code]L = [x // 2 if x % 2 == 0 else 3 * x + 1 for x in range(1, 8) if x != 4][/code]. Quelle est la somme des éléments de la liste $L$ ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 4 },
    { title: r`Somme des n premiers nombres impairs filtrés par range`, prompt: r`Pour tout entier $n \ge 1$, on pose [code]S(n) = sum([k for k in range(1, 2 * n) if k % 2 == 1])[/code]. Exprimer $S(n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n^2", variable: "n" }, difficulty: 4 },
    { title: r`Compter les couples ordonnés vérifiant deux conditions`, prompt: r`On pose [code]L = [(i, j) for i in range(1, 7) for j in range(1, 7) if i < j and (i + j) % 3 == 0][/code]. Combien d'éléments contient la liste $L$ ?`, type: "qcm", options: [r`$3$`, r`$15$`, r`$10$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Analyser la liste des multiples de 3 ou de 5 jusqu'à 100`, prompt: r`On considère la liste [code]L = [x for x in range(1, 101) if x % 3 == 0 or x % 5 == 0][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste $L$ contient $47$ éléments.`, r`La somme des éléments de $L$ vaut $2418$.`, r`La liste $L$ contient $53$ éléments.`, r`Le nombre $30$ apparaît deux fois dans $L$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Compter les diviseurs de 360 avec un filtre`, prompt: r`On considère la fonction suivante, où $n$ désigne un entier strictement positif :
[code]
def mystere(n):
    return [k for k in range(1, n + 1) if n % k == 0]
[/code]
Combien d'éléments contient la liste renvoyée par [code]mystere(360)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 5 },
    { title: r`Somme alternée des entiers de 1 à 2n par expression conditionnelle`, prompt: r`Pour tout entier $n \ge 1$, on pose [code]S(n) = sum([x if x % 2 == 0 else -x for x in range(1, 2 * n + 1)])[/code]. Exprimer $S(n)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n", variable: "n" }, difficulty: 5 },
    { title: r`Tracer un programme mêlant boucles imbriquées, filtre et expression conditionnelle`, prompt: r`On exécute le programme Python suivant :
[code]
L = [i * j for i in range(1, 6) for j in range(1, 6) if i + j == 6]
S = [x if x % 2 == 0 else 2 * x for x in L]
[/code]
Que vaut la liste $S$ à la fin de l'exécution ?`, type: "qcm", options: [r`$[10, 8, 18, 8, 10]$`, r`$[5, 8, 9, 8, 5]$`, r`$[5, 8, 18, 8, 5]$`, r`$[10, 8, 9, 8, 10]$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Rechercher le plus grand entier dont la somme des carrés impairs ne dépasse pas 1000`, prompt: r`On considère la fonction suivante :
[code]
def liste(n):
    return [k * k for k in range(1, n + 1) if k % 2 == 1]
[/code]
Quelle est la plus grande valeur de l'entier $n$ telle que la somme des éléments de [code]liste(n)[/code] soit inférieure ou égale à $1000$ ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 6 },
  ],
  "1re-python-p1-s3": [
    { title: r`Effet de la méthode insert sur une liste`, prompt: r`On considère la liste [code]L = [4, 8, 15][/code]. Quelle est la valeur de [code]L[/code] après l'instruction [code]L.insert(1, 16)[/code] ?`, type: "qcm", options: [r`$[16, 4, 8, 15]$`, r`$[4, 16, 8, 15]$`, r`$[4, 8, 16, 15]$`, r`$[4, 8, 15, 16]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Étendue d'une série de températures`, prompt: r`On relève les températures [code]T = [5, 11, 8, 14, 9, 12][/code]. Quelle est l'étendue de cette série, c'est-à-dire la valeur de $\max(T) - \min(T)$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Valeur renvoyée par la méthode append`, prompt: r`On considère la liste [code]L = [3, 7, 2][/code], qui contient $3$ éléments. Que renvoie l'appel [code]L.append(5)[/code] ? Répondre par le mot-clé Python attendu.`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 1 },
    { title: r`Quatre fonctions d'agrégation sur une liste`, prompt: r`Soit la liste de cinq nombres [code]L = [8, 3, 12, 5, 9][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]len(L)[/code] vaut $5$.`, r`[code]sum(L)[/code] vaut $37$.`, r`[code]min(L)[/code] vaut $12$.`, r`[code]max(L)[/code] vaut $12$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Trace d'un programme avec append, insert et pop`, prompt: r`On exécute le programme suivant sur une liste initiale de $3$ éléments :
[code]
L = [2, 5, 3]
L.append(7)
L.insert(1, 4)
x = L.pop()
[/code]
Quelle est la valeur de [code]sum(L)[/code] à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 2 },
    { title: r`Comportement de min, sum et pop sur une liste vide`, prompt: r`On exécute séparément les trois instructions [code]min([])[/code], [code]sum([])[/code] et [code][].pop()[/code]. Quelle description est exacte ?`, type: "qcm", options: [r`[code]min([])[/code] vaut $0$, [code]sum([])[/code] vaut $0$ et [code][].pop()[/code] renvoie [code]None[/code].`, r`[code]min([])[/code] lève une IndexError, [code]sum([])[/code] vaut $0$ et [code][].pop()[/code] lève une ValueError.`, r`[code]min([])[/code] lève une ValueError, [code]sum([])[/code] vaut $0$ et [code][].pop()[/code] lève une IndexError.`, r`Les trois instructions lèvent une erreur.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Maximum d'une liste de mots`, prompt: r`On considère la liste des $4$ mots [code]mots = ["kiwi", "citron", "fraise", "banane"][/code]. Que renvoie l'appel [code]max(mots)[/code] ? Répondre par le mot renvoyé, sans guillemets.`, type: "short", answer: { type: "short", accepted: ["kiwi"] }, difficulty: 2 },
    { title: r`Somme en compréhension avec second argument`, prompt: r`Que vaut l'expression [code]sum([k**2 for k in range(1, 5)], 10)[/code], où $k$ parcourt les entiers de [code]range(1, 5)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 2 },
    { title: r`Somme d'une tranche de liste`, prompt: r`On considère [code]L = [4, 1, 7, 3, 9, 2, 8][/code]. Que vaut [code]sum(L[2:5])[/code] ?`, type: "qcm", options: [r`$21$`, r`$12$`, r`$10$`, r`$19$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compréhension avec condition et liste de booléens`, prompt: r`Soit [code]L = [4, 15, 8, 22, 11][/code]. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code][x > 10 for x in L][/code] vaut [code][False, True, False, True, True][/code].`, r`[code][x for x in L if x > 10][/code] vaut [code][15, 22, 11][/code].`, r`[code]sum([x for x in L if x > 10])[/code] vaut $48$.`, r`[code]len([x > 10 for x in L])[/code] vaut $3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Trace croisée de insert, pop et append`, prompt: r`On exécute le programme suivant sur une liste initiale de $4$ éléments :
[code]
L = [6, 2, 9, 4]
L.insert(2, 5)
a = L.pop(0)
L.append(a)
b = L.pop(2)
[/code]
Quelle est la valeur de [code]sum(L)[/code] à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`Somme des entiers de 1 à n en compréhension`, prompt: r`Pour un entier $n \ge 1$, on considère l'expression [code]sum([k for k in range(1, n + 1)])[/code]. Donner, en fonction de $n$, la valeur de cette somme.`, type: "expression", answer: { type: "expression", expected: "n*(n+1)/2", variable: "n" }, difficulty: 3 },
    { title: r`Moyenne après ajout, insertion et suppression`, prompt: r`On exécute le programme suivant sur une liste de $4$ notes :
[code]
notes = [11, 7, 14, 9]
notes.append(12)
notes.insert(0, 8)
notes.pop(2)
m = sum(notes) / len(notes)
[/code]
Que vaut la variable [code]m[/code] ?`, type: "numeric", answer: { type: "numeric", value: 10.8 }, difficulty: 4 },
    { title: r`Compter les éléments strictement supérieurs à 10`, prompt: r`Soit [code]L = [12, 7, 15, 9, 21, 10][/code]. Quelle expression vaut exactement $3$, c'est-à-dire le nombre d'éléments de [code]L[/code] strictement supérieurs à $10$ ?`, type: "qcm", options: [r`[code]len([x for x in L if x > 10])[/code]`, r`[code]len([x > 10 for x in L])[/code]`, r`[code]len([x for x in L if x >= 10])[/code]`, r`[code]sum([x for x in L if x > 10])[/code]`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Propriétés de min, max et de la moyenne`, prompt: r`Soit [code]L[/code] une liste non vide de nombres réels. Parmi les affirmations suivantes, lesquelles sont toujours vraies ?`, type: "multi", options: [r`On a toujours [code]min(L) <= max(L)[/code].`, r`L'étendue [code]max(L) - min(L)[/code] est toujours positive ou nulle.`, r`[code]min(L)[/code] est toujours l'élément de [code]L[/code] de plus petite valeur absolue.`, r`La moyenne [code]sum(L) / len(L)[/code] est toujours comprise entre [code]min(L)[/code] et [code]max(L)[/code].`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Somme télescopique d'une liste de carrés`, prompt: r`Pour tout entier $n \ge 1$, on considère la liste [code]L = [k**2 - (k - 1)**2 for k in range(1, n + 1)][/code]. Exprimer la valeur de [code]sum(L)[/code] en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n^2", variable: "n" }, difficulty: 4 },
    { title: r`Moyenne des multiples de 7 après suppression du premier`, prompt: r`On exécute le programme suivant :
[code]
L = [k for k in range(1, 101) if k % 7 == 0]
L.pop(0)
m = sum(L) / len(L)
[/code]
Que vaut la variable $m$ à la fin du programme ?`, type: "numeric", answer: { type: "numeric", value: 56 }, difficulty: 5 },
    { title: r`Somme des multiples de 3 ou 5 après deux retraits`, prompt: r`On considère la liste des entiers de $1$ à $50$ divisibles par $3$ ou par $5$ :
[code]L = [k for k in range(1, 51) if k % 3 == 0 or k % 5 == 0][/code]
On exécute ensuite [code]L.pop(0)[/code] puis [code]L.pop()[/code]. Que vaut [code]sum(L)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 540 }, difficulty: 5 },
    { title: r`Effet en chaîne de pop, insert, append et min`, prompt: r`On considère [code]L = [7, 2, 9, 4, 6][/code]. On exécute successivement les instructions suivantes :
[code]
L.insert(0, L.pop())
L.append(min(L))
L.pop(1)
M = [x for x in L if x >= 5]
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Après la deuxième instruction, [code]L[/code] vaut [code][6, 7, 2, 9, 4, 2][/code].`, r`L'instruction [code]L.pop(1)[/code] supprime l'élément $2$.`, r`[code]M[/code] vaut [code][6, 9][/code] et [code]sum(M)[/code] vaut $15$.`, r`[code]len(L)[/code] vaut $6$ à la fin.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Fonction mystère et modification en place`, prompt: r`On considère la fonction Python suivante :
[code]
def mystere(L):
    L.append(sum(L))
    L.pop(0)
    return max(L) - min(L)
[/code]
Que renvoie l'appel [code]mystere([4, 1, 7])[/code] et que devient la liste passée en argument ?`, type: "qcm", options: [r`$6$, et la liste est restée [code][4, 1, 7][/code].`, r`$8$, et la liste est devenue [code][1, 7, 12][/code].`, r`$11$, et la liste est restée [code][4, 1, 7][/code].`, r`$11$, et la liste est devenue [code][1, 7, 12][/code].`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-python-p2-s0": [
    { title: r`Premier appel d'une fonction périmètre`, prompt: r`On définit la fonction suivante :
[code]
def perimetre(longueur, largeur):
    return 2 * (longueur + largeur)
[/code]
Quelle valeur, exprimée en centimètres, renvoie l'appel [code]perimetre(9, 4)[/code] pour un rectangle de dimensions $9$ et $4$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 1 },
    { title: r`Paramètres formels et arguments`, prompt: r`On considère la définition [code]def ecart(a, b):[/code] suivie de l'instruction indentée [code]return a - b[/code], puis l'appel [code]ecart(17, 5)[/code]. Parmi les propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$a$ et $b$ sont les arguments, $17$ et $5$ sont les paramètres formels.`, r`$a$, $b$, $17$ et $5$ sont tous des paramètres formels.`, r`$a$ et $b$ sont les paramètres formels, $17$ et $5$ sont les arguments.`, r`$a$ et $b$ sont les arguments, car ce sont les noms écrits dans la définition.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Définir une fonction ne calcule rien`, prompt: r`Vrai ou faux : écrire en Python la définition d'une fonction qui renvoie le carré de son paramètre suffit à calculer immédiatement $5^2$, sans aucun appel de cette fonction. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Ordre des arguments dans un appel`, prompt: r`On définit la fonction suivante :
[code]
def soustraire(a, b):
    return a - b
[/code]
Quelle valeur renvoie l'appel [code]soustraire(6, 15)[/code], c'est-à-dire l'entier $a - b$ obtenu pour les arguments fournis dans cet ordre ?`, type: "numeric", answer: { type: "numeric", value: -9 }, difficulty: 1 },
    { title: r`Appels imbriqués d'une même fonction`, prompt: r`On considère la fonction $f$ définie en Python par :
[code]
def f(x):
    return x * x + 1
[/code]
Quelle valeur renvoie l'appel [code]f(f(2))[/code] ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Respecter la parenthèse dans un calcul`, prompt: r`On définit la fonction suivante :
[code]
def calcul(a, b):
    return a * (b + 1)
[/code]
Que renvoie l'appel [code]calcul(4, 3)[/code] ?`, type: "qcm", options: [r`$13$`, r`$16$`, r`$20$`, r`$12$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Substituer une expression au paramètre`, prompt: r`On définit la fonction $f$ par :
[code]
def f(t):
    return t * t + 3
[/code]
Exprimer en fonction de $x$ le résultat renvoyé par l'appel [code]f(x - 1)[/code], sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "x^2-2*x+4", variable: "x" }, difficulty: 2 },
    { title: r`Appels qui lèvent une TypeError`, prompt: r`On définit la fonction suivante :
[code]
def prix(quantite, prix_unitaire):
    return quantite * prix_unitaire
[/code]
Parmi les appels suivants, lesquels lèvent une erreur de type [code]TypeError[/code] ?`, type: "multi", options: [r`[code]prix(3, 2.5)[/code]`, r`[code]prix(3)[/code]`, r`[code]prix(4, 2, 1)[/code]`, r`[code]prix(5, 4)[/code]`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Suite de trois appels successifs`, prompt: r`On considère le programme suivant :
[code]
def f(x):
    return 2 * x - 1

a = f(3)
b = f(a)
c = f(b)
[/code]
Quelle est la valeur de $c$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 3 },
    { title: r`L'ordre des arguments change le résultat`, prompt: r`On définit la fonction suivante :
[code]
def mystere(a, b):
    return 2 * a - b
[/code]
Parmi les propositions suivantes, laquelle est vraie ?`, type: "qcm", options: [r`[code]mystere(5, 3)[/code] et [code]mystere(3, 5)[/code] renvoient le même nombre.`, r`[code]mystere(5, 3)[/code] vaut $1$ et [code]mystere(3, 5)[/code] vaut $7$.`, r`[code]mystere(5, 3)[/code] vaut $13$ et [code]mystere(3, 5)[/code] vaut $1$.`, r`[code]mystere(5, 3)[/code] vaut $7$ et [code]mystere(3, 5)[/code] vaut $1$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux paramètres, une expression à réduire`, prompt: r`On définit la fonction suivante :
[code]
def h(a, b):
    return a * b + 2 * a
[/code]
Exprimer en fonction de $x$ le résultat renvoyé par l'appel [code]h(x, x + 1)[/code], sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "x^2+3*x", variable: "x" }, difficulty: 3 },
    { title: r`Composition de deux fonctions`, prompt: r`On considère les fonctions $f$ et $g$ définies par :
[code]
def f(x):
    return x * x - 1

def g(x):
    return 2 * x + 3
[/code]
Quelle valeur renvoie l'appel [code]g(f(f(2)))[/code] ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 3 },
    { title: r`Composée d'une fonction affine avec elle-même`, prompt: r`On définit la fonction $f$ par :
[code]
def f(x):
    return 3 * x - 2
[/code]
Exprimer en fonction de $x$ le résultat renvoyé par l'appel [code]f(f(x))[/code], sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "9*x-8", variable: "x" }, difficulty: 4 },
    { title: r`Retrouver les constantes d'une fonction affine`, prompt: r`On sait que la fonction $f$ définie en Python par [code]def f(x): return a * x + b[/code], où $a$ et $b$ sont deux constantes réelles, vérifie [code]f(2) = 7[/code] et [code]f(5) = 16[/code]. Quelle valeur renvoie l'appel [code]f(10)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 31 }, difficulty: 4 },
    { title: r`Symétrie cachée d'une fonction polynomiale`, prompt: r`On définit la fonction $f$ par :
[code]
def f(x):
    return x * x - x
[/code]
Exprimer en fonction de $x$ le résultat renvoyé par l'appel [code]f(1 - x)[/code], sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "x^2-x", variable: "x" }, difficulty: 4 },
    { title: r`Analyser deux fonctions et leurs appels`, prompt: r`On définit les fonctions suivantes :
[code]
def f(x):
    return x * x - 2

def g(x):
    return 3 * x + 1
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`[code]f(3)[/code] vaut $7$.`, r`[code]g(f(2))[/code] vaut $5$.`, r`[code]f(g(1))[/code] vaut $14$.`, r`[code]g(g(0))[/code] vaut $7$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Composée d'une fraction rationnelle avec elle-même`, prompt: r`On définit la fonction $f$ par :
[code]
def f(x):
    return (x + 1) / (x - 1)
[/code]
Pour $x \neq 1$, exprimer en fonction de $x$ le résultat renvoyé par l'appel [code]f(f(x))[/code].`, type: "expression", answer: { type: "expression", expected: "x", variable: "x" }, difficulty: 5 },
    { title: r`Trouver x tel que g(f(x)) = 26`, prompt: r`On définit les fonctions suivantes :
[code]
def f(x):
    return 2 * x - 3

def g(x):
    return x * x + 1
[/code]
Quelle valeur positive de $x$ vérifie [code]g(f(x)) = 26[/code] ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Égalité de deux appels et plus grande solution`, prompt: r`On définit les fonctions suivantes :
[code]
def f(x):
    return x * x - 4 * x + 3

def g(x):
    return 2 * x - 2
[/code]
On cherche les nombres réels $x$ tels que les appels [code]f(x)[/code] et [code]g(x)[/code] renvoient la même valeur. Quel est le plus grand de ces nombres ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Simplifier un calcul à trois paramètres`, prompt: r`On définit la fonction suivante :
[code]
def mystere(a, b, c):
    return a * (b + c) - b * (a - c)
[/code]
Exprimer en fonction de $x$ le résultat renvoyé par l'appel [code]mystere(x, x + 1, x - 1)[/code], sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "2*x^2-x-1", variable: "x" }, difficulty: 6 },
  ],
  "1re-python-p2-s1": [
    { title: r`Instruction return et code inatteignable`, prompt: r`On considère la fonction Python suivante :
[code]
def g(n):
    return n + 1
    n = n + 10
[/code]
Quelle valeur renvoie l'appel [code]g(4)[/code] ?`, type: "qcm", options: [r`$5$`, r`$14$`, r`$15$`, r`None`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur renvoyée par une fonction de signe`, prompt: r`On considère la fonction Python suivante :
[code]
def signe(x):
    if x > 0:
        return 1
    if x < 0:
        return -1
    return 0
[/code]
Pour $x = -7$, quelle valeur renvoie l'appel [code]signe(-7)[/code] ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 1 },
    { title: r`Fonction sans instruction return`, prompt: r`On considère la fonction Python suivante, définie pour tout réel $x$ :
[code]
def f(x):
    y = 2 * x + 1
[/code]
Quelle est la valeur de retour de l'appel [code]f(4)[/code] ?`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 1 },
    { title: r`Effet de print et de return dans une même fonction`, prompt: r`On considère la fonction Python suivante :
[code]
def mystere(n):
    print(n * n)
    return n + n
[/code]
Que se passe-t-il lorsqu'on évalue l'appel [code]mystere(5)[/code] ?`, type: "qcm", options: [r`Il affiche $10$ et renvoie $25$.`, r`Il affiche $25$ et renvoie $10$.`, r`Il affiche $25$ et renvoie None.`, r`Il affiche $10$ et renvoie None.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Expression renvoyée par une fonction polynomiale`, prompt: r`On considère la fonction Python suivante, définie pour tout réel $x$ :
[code]
def calcul(x):
    y = x + 2
    return y * y - 4
[/code]
Exprimer la valeur renvoyée par [code]calcul(x)[/code] en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "x^2+4*x", variable: "x" }, difficulty: 2 },
    { title: r`Composition d'une fonction définie par morceaux`, prompt: r`On considère la fonction Python suivante, définie pour tout entier naturel $n$ :
[code]
def f(n):
    if n % 2 == 0:
        return n // 2
    return 3 * n + 1
[/code]
Quelle valeur renvoie l'appel [code]f(f(10))[/code] ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Analyser un programme mêlant print et return`, prompt: r`On considère la fonction Python suivante :
[code]
def h(x):
    if x > 2:
        return x * 2
    print(x)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'appel h(5) renvoie $10$.`, r`L'appel h(1) affiche $1$ puis renvoie None.`, r`L'appel h(1) renvoie $1$.`, r`L'appel h(1) atteint la fin du corps sans exécuter de return.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Précondition et postcondition de la fonction moyenne`, prompt: r`On considère la fonction Python suivante :
[code]
def moyenne(L):
    return sum(L) / len(L)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Une précondition est que $L$ soit une liste non vide de nombres.`, r`La postcondition est que la valeur renvoyée soit la somme des éléments de $L$ divisée par leur effectif.`, r`La précondition est que $L$ soit une liste de nombres, éventuellement vide.`, r`La postcondition est que la valeur renvoyée soit toujours un entier.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Fonction booléenne réutilisée dans une condition`, prompt: r`On considère les fonctions Python suivantes, où $a$ et $b$ sont des entiers avec $b \neq 0$ :
[code]
def est_multiple(a, b):
    return a % b == 0

def g(a, b):
    if est_multiple(a, b):
        return a // b
    return a + b
[/code]
Quelle valeur renvoie l'appel [code]g(g(13, 5), 3)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Pureté d'une fonction qui modifie une liste`, prompt: r`On considère la fonction Python suivante, où $L$ est une liste non vide d'entiers :
[code]
def f(L):
    L[0] = L[0] + 1
    return L[0]
[/code]
Cette fonction est-elle pure ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Appel de moyenne sur une liste vide`, prompt: r`La fonction [code]moyenne(L)[/code] renvoie [code]sum(L) / len(L)[/code]. Que se passe-t-il lorsqu'on appelle [code]moyenne([])[/code] ?`, type: "qcm", options: [r`Elle renvoie $0$, car la somme d'une liste vide vaut $0$.`, r`Elle renvoie None, car la division est impossible.`, r`Elle lève une TypeError, car on ne peut pas diviser par une liste vide.`, r`Elle lève une ZeroDivisionError, car len(L) vaut $0$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme de trois appels à une fonction tarifaire`, prompt: r`Une fonction Python calcule un tarif en fonction d'un nombre entier $n$ :
[code]
def tarif(n):
    if n < 10:
        return 5 * n
    if n < 20:
        return 4 * n + 10
    return 3 * n + 30
[/code]
Quelle valeur obtient-on en évaluant [code]tarif(8) + tarif(15) + tarif(25)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 215 }, difficulty: 3 },
    { title: r`Deux fonctions, une liste modifiée et une moyenne`, prompt: r`On considère les fonctions Python suivantes et la liste $L = [2, 5]$ :
[code]
def f(L):
    if len(L) == 0:
        return None
    return sum(L) / len(L)

def g(L):
    L.append(6)
    return f(L)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'appel f([]) renvoie None.`, r`Après l'appel g(L), la liste L vaut $[2, 5, 6]$.`, r`L'appel g(L) renvoie $\dfrac{13}{3}$.`, r`L'appel g(L) renvoie la même valeur que f(L) avant la modification de la liste.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Simplification de l'expression renvoyée par une fonction`, prompt: r`On considère la fonction Python suivante, définie pour tout réel $x$ :
[code]
def f(x):
    a = 2 * x - 3
    b = x + 5
    return a * b - 2 * x * x + 4 * x
[/code]
Donner l'expression développée et réduite de la valeur renvoyée par [code]f(x)[/code] en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "11*x-15", variable: "x" }, difficulty: 4 },
    { title: r`Appels enchaînés et sorties multiples`, prompt: r`On considère les fonctions Python suivantes, définies pour tout entier naturel $n$ :
[code]
def etape(n):
    if n % 3 == 0:
        return n // 3
    if n % 2 == 0:
        return n + 4
    return 2 * n

def trajet(n):
    a = etape(n)
    return etape(a) + etape(n - 4)
[/code]
Quelle valeur renvoie l'appel [code]trajet(9)[/code] ?`, type: "qcm", options: [r`$10$`, r`$13$`, r`$11$`, r`$16$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Effet de bord persistant entre deux appels`, prompt: r`On exécute le programme Python suivant :
[code]
def moyenne(L):
    return sum(L) / len(L)

def ajoute(L, x):
    L.append(x)
    return moyenne(L)

L = [4, 8]
a = ajoute(L, 6)
b = ajoute(L, 10)
[/code]
Quelle est la valeur de $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Chaîne de fonctions et chemin sans return`, prompt: r`On considère les fonctions Python suivantes, définies pour tout entier naturel $n$ :
[code]
def controle(n):
    if n % 2 == 1:
        return n

def filtre(n):
    if n % 2 == 0:
        return controle(n)
    print(n)

def bilan(n):
    if n > 10:
        return filtre(n)
    return filtre(n + 1)
[/code]
Quelle valeur renvoie l'appel [code]bilan(14)[/code] ?`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 5 },
    { title: r`Pureté, effet de bord et appels successifs`, prompt: r`On considère les fonctions Python suivantes et la liste $L = [2, 6]$ :
[code]
def moyenne(L):
    return sum(L) / len(L)

def ajoute(L, x):
    L.append(x)
    return len(L)

def traite(L):
    n = ajoute(L, 10)
    if len(L) > 3:
        return moyenne(L)
    return None
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le premier appel traite(L) renvoie None.`, r`Après le premier appel traite(L), la liste L vaut $[2, 6, 10]$.`, r`La fonction traite est pure car elle ne contient aucune instruction print.`, r`Un second appel immédiat traite(L) renvoie $7$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Moyenne, liste mutable et point fixe`, prompt: r`On exécute le programme Python suivant :
[code]
def moyenne(L):
    return sum(L) / len(L)

def ajoute(L, x):
    L.append(x)
    return moyenne(L)

L = [2, 9]
x = ajoute(L, 10)
y = ajoute(L, x)
z = moyenne(L)
[/code]
Quelle est la valeur de $x + y + z$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 6 },
    { title: r`Bilan d'un programme avec fonction booléenne et affichage`, prompt: r`On considère les fonctions Python suivantes, définies pour tout entier naturel $n$ :
[code]
def est_pair(n):
    return n % 2 == 0

def mystere(n):
    if est_pair(n):
        return n // 2
    print(n)
    return n + 1

def bilan(n):
    a = mystere(n)
    b = mystere(a)
    return a + b
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'appel bilan(6) affiche $3$ à l'écran.`, r`L'appel bilan(6) renvoie $7$.`, r`La fonction mystere renvoie toujours un entier naturel, quelle que soit la parité de n.`, r`La fonction bilan est pure car elle ne contient elle-même aucune instruction print.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "1re-python-p2-s2": [
    { title: r`Lecture d'une variable globale dans une fonction`, prompt: r`On exécute le programme suivant :
[code]
n = 7

def double():
    return 2 * n
[/code]
Quelle valeur renvoie l'appel [code]double()[/code] ?`, type: "qcm", options: [r`$7$`, r`$14$`, r`$21$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Un paramètre masque la variable globale`, prompt: r`On considère le programme :
[code]
n = 12

def ajoute(n):
    return n + 5

r = ajoute(4)
[/code]
Quelle est la valeur de $r$ après l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Une variable locale survit-elle à l'appel ?`, prompt: r`On définit la fonction suivante :
[code]
def f():
    y = 3
    return y
[/code]
Après l'appel [code]f()[/code], la variable $y$ existe-t-elle dans le programme principal ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Valeur renvoyée par une affectation locale`, prompt: r`On exécute le programme suivant :
[code]
n = 12

def fausse_modif():
    n = 45
    return n

r = fausse_modif()
[/code]
Quelle est la valeur de $r$ ?`, type: "qcm", options: [r`$45$`, r`$57$`, r`$12$`, r`$33$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Valeur de la variable globale après l'appel`, prompt: r`On exécute le programme suivant :
[code]
x = 4

def modifie():
    x = 12
    return x

y = modifie()
[/code]
Quelle est la valeur de la variable globale $x$ après ces instructions ?`, type: "qcm", options: [r`$12$`, r`$16$`, r`$4$`, r`$3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Addition d'une valeur locale et d'une valeur globale`, prompt: r`On considère le programme :
[code]
a = 5
b = 2

def calcul(a):
    b = 10
    return a + b

r = calcul(3)
[/code]
Quelle est la valeur de $r$ après l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 2 },
    { title: r`Effets d'une affectation locale dans une fonction`, prompt: r`On exécute le programme suivant :
[code]
n = 5

def test():
    n = 8
    return n * 2

r = test()
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$r$ vaut $16$`, r`Après l'appel, la variable globale $n$ vaut $8$`, r`La variable locale $n$ n'existe que pendant l'exécution de l'appel de la fonction`, r`L'affectation $n = 8$ modifie la variable globale $n$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Erreur levée par une variable locale lue trop tôt`, prompt: r`On définit la fonction suivante :
[code]
n = 4

def f():
    y = n + 1
    n = y
    return n
[/code]
Quelle erreur Python est levée lors de l'appel $f()$ ? Donner le nom exact de l'erreur.`, type: "short", answer: { type: "short", accepted: ["UnboundLocalError"] }, difficulty: 2 },
    { title: r`Variable locale d'une fonction invisible pour une autre`, prompt: r`On exécute le programme suivant :
[code]
n = 3

def f():
    return n + 2

def g():
    n = 10
    return n * f()

r = g()
[/code]
Quelle est la valeur de $r$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 3 },
    { title: r`Effet du mot-clé global sur une variable`, prompt: r`On exécute le programme suivant :
[code]
n = 3

def f():
    global n
    n = n + 4
    return n

r = f()
[/code]
Quelles sont les valeurs de $r$ et de la variable globale $n$ après l'appel [code]f()[/code] ?`, type: "qcm", options: [r`$r=7$ et $n=3$`, r`$r=3$ et $n=7$`, r`$r=4$ et $n=4$`, r`$r=7$ et $n=7$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux appels successifs avec un paramètre modifié`, prompt: r`On exécute le programme suivant :
[code]
x = 5

def mystere(x):
    x = x + 3
    return 2 * x

a = mystere(2)
b = mystere(a)
[/code]
Quelle est la valeur de $b$ à la fin du programme ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 3 },
    { title: r`Effets d'un paramètre de même nom qu'une globale`, prompt: r`On exécute le programme suivant :
[code]
n = 8

def h(n):
    n = n + 1
    return n

m = h(4)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Après l'exécution, $m$ vaut $9$`, r`Après l'exécution, la variable globale $n$ vaut toujours $8$`, r`Le paramètre $n$ de la fonction $h$ est une variable locale qui masque la variable globale $n$`, r`À la fin de l'appel, la variable globale $n$ vaut $5$`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Trois fonctions entre variables locales et globale`, prompt: r`On exécute le programme suivant :
[code]
n = 2

def f():
    n = 5
    return 2 * n

def g():
    return n + f()

def h():
    n = 10
    return n + g()

r = h()
[/code]
Quelle est la valeur de $r$ ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 4 },
    { title: r`Affectation et lecture du même nom dans une fonction`, prompt: r`On considère le programme suivant :
[code]
n = 5

def mystere():
    n = n + 1
    return n
[/code]
Que se passe-t-il lorsqu'on appelle [code]mystere()[/code] ?`, type: "qcm", options: [r`Elle renvoie $6$ et la variable globale $n$ vaut alors $6$`, r`Elle renvoie $6$ et la variable globale $n$ reste égale à $5$`, r`Elle renvoie $5$ et la variable globale $n$ reste égale à $5$`, r`Elle lève une erreur UnboundLocalError`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Analyser l'usage du mot-clé global`, prompt: r`On exécute le programme suivant :
[code]
n = 4

def augmente():
    global n
    n = n + 3
    return n

r = augmente()
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$r$ vaut $7$`, r`La variable globale $n$ vaut $7$ après l'appel`, r`Sans le mot-clé global, cette même fonction lèverait une erreur UnboundLocalError`, r`Déclarer global au début de la fonction est la méthode recommandée pour transmettre un résultat`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nom local à une fonction utilisé dans une autre`, prompt: r`On exécute le programme suivant :
[code]
def f():
    y = 4
    return y

def g():
    return y + 1

r = g()
[/code]
Quelle erreur Python est levée lors de l'appel $g()$ ? Donner le nom exact de l'erreur.`, type: "short", answer: { type: "short", accepted: ["NameError"] }, difficulty: 4 },
    { title: r`Deux appels qui modifient successivement la globale`, prompt: r`On exécute le programme suivant :
[code]
n = 2

def f():
    global n
    n = n + 3
    return n

def g():
    n = 10
    return n + f()

a = g()
b = g()
[/code]
Quelle est la valeur de $b$ à la fin du programme ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 5 },
    { title: r`Portée d'une variable locale entre deux fonctions`, prompt: r`On exécute le programme suivant :
[code]
n = 3

def a():
    n = 5
    return b() + n

def b():
    return n * 2

r = a()
[/code]
Quelle valeur reçoit $r$ ?`, type: "qcm", options: [r`$10$`, r`$11$`, r`$13$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Programme de synthèse avec trois fonctions et une globale`, prompt: r`On exécute le programme suivant :
[code]
n = 1

def ajoute(n):
    return n + 2

def modifie():
    global n
    n = ajoute(n) + 1
    return n

def calcule(n):
    n = modifie() + n
    return n

a = ajoute(10)
b = modifie()
c = calcule(5)
[/code]
Quelle est la valeur de $c$ à la fin du programme ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Bilan d'un programme mêlant globale et paramètres`, prompt: r`On exécute le programme suivant :
[code]
compteur = 2

def incremente():
    global compteur
    compteur = compteur + 1
    return compteur

def double(compteur):
    compteur = 2 * compteur
    return compteur

x = double(compteur)
y = incremente()
z = incremente()
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$x$ vaut $4$`, r`Après l'appel de la fonction double, la variable globale compteur vaut $4$`, r`$y$ vaut $3$`, r`À la fin du programme, $z$ vaut $4$ et la variable globale compteur vaut $4$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-python-p2-s3": [
    { title: r`Rôle du paramètre dans le contrat d'une fonction`, prompt: r`On considère la fonction écrite en Python :
[code]
def moyenne(L):
    return sum(L) / len(L)
[/code]
Dans le contrat de cette fonction, que désigne la lettre $L$ ?`, type: "qcm", options: [r`la valeur renvoyée à la fin de la fonction`, r`un paramètre, c'est-à-dire une entrée`, r`un effet de bord provoqué par un affichage`, r`le programme principal qui enchaîne les appels`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur renvoyée par la fonction moyenne`, prompt: r`On dispose de la fonction :
[code]
def moyenne(L):
    return sum(L) / len(L)
[/code]
Un élève a obtenu les $4$ notes $8$, $12$, $14$ et $10$, rangées dans la liste [code]notes = [8, 12, 14, 10][/code]. Quelle valeur renvoie l'appel [code]moyenne(notes)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Valeur d'une variable après un appel sans return`, prompt: r`On définit la fonction suivante :
[code]
def affiche(x):
    print(x)
[/code]
On exécute ensuite [code]y = affiche(5)[/code]. Que contient la variable $y$ ?`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 1 },
    { title: r`Intérêts de la décomposition en fonctions`, prompt: r`Parmi les affirmations suivantes sur la décomposition d'un problème en fonctions, lesquelles sont vraies ?`, type: "multi", options: [r`Elle permet de tester chaque sous-problème séparément.`, r`Elle oblige à réécrire toutes les fonctions dès que le calcul d'une seule change.`, r`Elle rend le programme principal plus lisible, car celui-ci se contente d'enchaîner les appels.`, r`Elle permet de réutiliser une même fonction dans plusieurs programmes.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Appel de reussite avec un seuil`, prompt: r`On considère les deux fonctions :
[code]
def moyenne(L):
    return sum(L) / len(L)

def reussite(L, seuil):
    if moyenne(L) >= seuil:
        return True
    return False
[/code]
Avec [code]notes = [12, 15, 9, 17, 11][/code] et un seuil fixé à $14$, quel est le résultat de l'appel [code]reussite(notes, 14)[/code] ?`, type: "qcm", options: [r`True, car la moyenne vaut presque 14`, r`12,8`, r`None`, r`False`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Fonction qui appelle une autre fonction`, prompt: r`On considère le programme :
[code]
def carre(x):
    return x * x

def somme_carres(a, b):
    return carre(a) + carre(b)
[/code]
Pour $a = 3$ et $b = 4$, quelle valeur renvoie l'appel [code]somme_carres(3, 4)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Expression de la composée de deux fonctions`, prompt: r`On définit deux fonctions en Python :
[code]
def f(x):
    return 2 * x + 1

def g(x):
    return x * x
[/code]
Pour un réel $x$, on note $g(f(x))$ la valeur renvoyée par l'appel [code]g(f(x))[/code]. Donner l'expression de $g(f(x))$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(2*x+1)^2", variable: "x" }, difficulty: 2 },
    { title: r`Modification de la moyenne et fonctions dépendantes`, prompt: r`Dans le programme d'étude des résultats d'une classe, on note $m$ la moyenne des notes. On remplace la moyenne simple de la fonction [code]moyenne[/code] par une moyenne pondérée, en gardant le même nom de fonction et la même façon de l'appeler. Vrai ou faux : il faut aussi réécrire les fonctions [code]reussite[/code] et [code]bulletin[/code], qui utilisent la moyenne. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Utiliser une variable locale hors de la fonction`, prompt: r`On exécute le programme suivant :
[code]
def calcul(x):
    y = x + 1
    return y * 2

z = calcul(5)
print(y)
[/code]
Que se passe-t-il à l'exécution de la dernière ligne ?`, type: "qcm", options: [r`Le programme affiche 6.`, r`Le programme affiche 12.`, r`NameError, car y est une variable locale.`, r`Le programme affiche None, car y n'est pas global.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Ordre d'évaluation d'appels imbriqués`, prompt: r`On considère les fonctions :
[code]
def double(x):
    return 2 * x

def ajoute_un(x):
    return x + 1
[/code]
On pose $a = \text{double}(\text{ajoute\_un}(3))$ et $b = \text{ajoute\_un}(\text{double}(3))$. Quelle est la valeur de $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Erreurs fréquentes dans une fonction`, prompt: r`Parmi les situations suivantes, lesquelles provoquent une erreur ou un comportement incorrect du programme ?`, type: "multi", options: [r`Utiliser, hors de la fonction, une variable qui a été créée localement dans cette fonction.`, r`Placer une instruction return mal indentée dans le corps d'une fonction.`, r`Oublier return dans une fonction dont on attend un résultat numérique.`, r`Faire circuler les données vers une fonction par ses paramètres.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Masquage d'une variable globale par un paramètre`, prompt: r`On exécute le programme suivant :
[code]
a = 4

def g(a):
    return a * 2

b = g(10)
[/code]
Que vaut la variable $a$ à la fin de l'exécution ?`, type: "short", answer: { type: "short", accepted: ["4"] }, difficulty: 3 },
    { title: r`Adapter un programme modulaire à une moyenne pondérée`, prompt: r`Dans le programme d'étude des résultats d'une classe, on remplace la moyenne simple par une moyenne pondérée en modifiant uniquement le corps de la fonction [code]moyenne[/code], sans changer la façon dont elle est appelée. Que faut-il faire des fonctions [code]reussite[/code] et [code]bulletin[/code], qui appellent [code]moyenne[/code] ?`, type: "qcm", options: [r`Il faut les réécrire entièrement, car elles contenaient l'ancien calcul de la moyenne.`, r`Aucune : elles appellent moyenne et s'adaptent seules.`, r`Il faut recopier le nouveau calcul de la moyenne dans chacune des deux fonctions.`, r`Il faut les supprimer, car une fonction ne peut pas appeler une autre fonction.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Prix total calculé par plusieurs fonctions`, prompt: r`Un magasin calcule le prix d'une commande avec les fonctions suivantes :
[code]
def prix_ht(quantite, pu):
    return quantite * pu

def remise(montant, taux):
    return montant * (1 - taux)

def tva(montant):
    return montant * 0.2

def total(quantite, pu, taux):
    ht = remise(prix_ht(quantite, pu), taux)
    return ht + tva(ht)
[/code]
Pour une quantité $q = 5$, un prix unitaire de $30$ € et un taux de remise $t = 0{,}1$, quel prix total en euros renvoie l'appel [code]total(5, 30, 0.1)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 162 }, difficulty: 4 },
    { title: r`Analyser deux fonctions qui communiquent`, prompt: r`On considère les fonctions :
[code]
def est_majeur(age):
    return age >= 18

def peut_conduire(age, permis):
    return est_majeur(age) and permis
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`peut_conduire(17, True) renvoie False.`, r`peut_conduire(20, False) renvoie False.`, r`peut_conduire(20, False) renvoie True, car la personne est majeure.`, r`La fonction peut_conduire refait le test age >= 18 au lieu d'appeler est_majeur.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Simplifier l'expression renvoyée par une fonction`, prompt: r`On définit les fonctions suivantes :
[code]
def h(x):
    return (x - 1) * (x + 1)

def f(x):
    return h(x + 2) - x * x
[/code]
Donner l'expression développée et réduite de $f(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "4*x+3", variable: "x" }, difficulty: 4 },
    { title: r`Itérations d'une fonction composée`, prompt: r`On considère les fonctions :
[code]
def f(x):
    return x + 3

def g(x):
    return 2 * f(x)

def h(x, n):
    for i in range(n):
        x = g(x) - 6
    return x
[/code]
Pour $x = 1$ et $n = 3$, quelle valeur renvoie l'appel [code]h(1, 3)[/code] ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Valeur renvoyée par un programme principal`, prompt: r`On considère le programme :
[code]
def etape1(x):
    return x * x - 1

def etape2(x):
    if x < 0:
        return -x
    return x + 10

def programme(x):
    y = etape1(x)
    return etape2(y) + x
[/code]
Que vaut [code]programme(-2)[/code] ?`, type: "qcm", options: [r`11`, r`13`, r`15`, r`3`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Différence de deux appels successifs d'une même fonction`, prompt: r`On définit les fonctions suivantes :
[code]
def f(x):
    return x * x - 2 * x + 3

def difference(x):
    return f(x + 1) - f(x)
[/code]
Donner l'expression développée et réduite de $difference(x)$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x-1", variable: "x" }, difficulty: 6 },
    { title: r`Écart moyen calculé par un programme décomposé`, prompt: r`On considère les fonctions :
[code]
def moyenne(L):
    return sum(L) / len(L)

def ecart_absolu(x, m):
    return abs(x - m)

def dispersion(L):
    m = moyenne(L)
    total = 0
    for note in L:
        total = total + ecart_absolu(note, m)
    return total / len(L)
[/code]
Pour la liste $L = [7, 11, 14, 10]$ de $4$ notes, quelle valeur renvoie l'appel [code]dispersion([7, 11, 14, 10])[/code] ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "1re-python-p3-s0": [
    { title: r`Terme d'une suite définie explicitement`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier naturel $n$ par $u_n = n^2 + 3n$. Quelle est la valeur de $u_5$ ?`, type: "qcm", options: [r`$25$`, r`$40$`, r`$64$`, r`$80$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quatre pas d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 3$ et, pour tout entier naturel $n$, $u_{n+1} = 2u_n - 1$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 1 },
    { title: r`Nom de la variable qui cumule les termes`, prompt: r`Dans un algorithme qui calcule la somme $S_N = u_0 + u_1 + \dots + u_N$, on utilise une variable $S$ initialisée à $0$, élément neutre de l'addition, à laquelle on ajoute chaque terme dès qu'il est connu. Comment appelle-t-on ce type de variable ?`, type: "short", answer: { type: "short", accepted: ["accumulateur", "un accumulateur", "variable accumulateur"] }, difficulty: 1 },
    { title: r`Initialisation de l'accumulateur d'une somme`, prompt: r`On veut calculer $S_N = u_0 + u_1 + \dots + u_N$ avec une boucle qui parcourt les entiers $k$ de $0$ à $N$ et ajoute $u_k$ à la variable $S$ à chaque passage. À quelle valeur faut-il initialiser $S$ avant la boucle ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$u_0$`, r`$N$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Trace d'une boucle avec accumulateur`, prompt: r`On exécute le programme Python suivant :
[code]
u = 1
S = 0
for k in range(3):
    u = 2 * u + 3
    S = S + u
[/code]
Quelle est la valeur de $S$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 47 }, difficulty: 2 },
    { title: r`Effet d'un ajout avant la mise à jour du terme`, prompt: r`On exécute le programme Python suivant :
[code]
u = 1
S = 1
for k in range(1, 4):
    S = S + u
    u = 2 * u + 1
[/code]
Quelle est la valeur de $S$ à la fin de l'exécution ?`, type: "qcm", options: [r`$26$`, r`$12$`, r`$15$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Forme explicite d'une suite arithmétique`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = u_n + 4$. Exprimer $u_n$ en fonction de $n$ pour tout entier naturel $n$.`, type: "expression", answer: { type: "expression", expected: "4*n+5", variable: "n" }, difficulty: 2 },
    { title: r`Nature du résultat renvoyé par return u, S`, prompt: r`En Python, une fonction se termine par l'instruction « return u, S », qui renvoie les deux variables $u$ et $S$ séparées par une virgule. Quel type d'objet Python cette instruction renvoie-t-elle ?`, type: "short", answer: { type: "short", accepted: ["tuple", "un tuple"] }, difficulty: 2 },
    { title: r`Somme des premiers entiers impairs par une boucle`, prompt: r`On considère la fonction Python suivante :
[code]
def somme(N):
    S = 0
    for k in range(N + 1):
        S = S + 2 * k + 1
    return S
[/code]
On pose $N = 10$. Que renvoie l'appel somme(10) ?`, type: "numeric", answer: { type: "numeric", value: 121 }, difficulty: 3 },
    { title: r`Boucle bornée par range(1, N)`, prompt: r`On considère la fonction Python suivante :
[code]
def calcul(N):
    u = 1
    S = 1
    for k in range(1, N):
        u = 2 * u + 1
        S = S + u
    return u, S
[/code]
Que renvoie l'appel calcul(4) ?`, type: "qcm", options: [r`$(31, 57)$`, r`$(15, 25)$`, r`$(15, 26)$`, r`$(7, 11)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés d'un algorithme itératif de somme`, prompt: r`On considère l'algorithme itératif qui calcule $S_N = u_0 + u_1 + \dots + u_N$ en réutilisant à chaque tour la valeur précédente du terme. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il doit stocker tous les termes $u_0, u_1, \dots, u_N$ en mémoire pour calculer $S_N$.`, r`Une boucle for suffit, car le nombre d'itérations $N$ est connu à l'avance.`, r`Il faut mettre à jour le terme $u$ avant de l'ajouter à la somme $S$.`, r`Si la boucle ajoute aussi $u_0$, l'accumulateur $S$ doit être initialisé à $0$, élément neutre de l'addition.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Trace d'une suite couplée à sa somme`, prompt: r`On exécute le programme Python suivant :
[code]
def calcul():
    u = 4
    S = 0
    for k in range(1, 5):
        u = u + k * k
        S = S + u
    return S
[/code]
On note $S$ la somme calculée par la fonction. Que renvoie l'appel calcul() ?`, type: "numeric", answer: { type: "numeric", value: 66 }, difficulty: 3 },
    { title: r`Forme explicite d'une suite récurrente affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout entier naturel $n$, $u_{n+1} = 3u_n + 2$. Exprimer $u_n$ en fonction de $n$ pour tout entier naturel $n$.`, type: "expression", answer: { type: "expression", expected: "2*3^n-1", variable: "n" }, difficulty: 4 },
    { title: r`Retrouver N à partir de la somme renvoyée`, prompt: r`On considère la fonction Python suivante :
[code]
def terme_et_somme(N):
    u = 2
    S = 2
    for k in range(1, N + 1):
        u = 2 * u + 1
        S = S + u
    return u, S
[/code]
Lors d'un appel terme_et_somme(N), la fonction renvoie un couple dont la deuxième valeur, la somme $S$, vaut $88$. Quelle valeur de $N$ a été utilisée ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Comparer deux algorithmes de somme`, prompt: r`On considère les deux fonctions Python suivantes :
[code]
def A(N):
    S = 0
    for k in range(N + 1):
        S = S + (2 * k + 1)
    return S

def B(N):
    S = 0
    u = 1
    for k in range(N + 1):
        S = S + u
        u = u + 2
    return S
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier naturel $N$, les deux fonctions renvoient la même valeur.`, r`La fonction A renvoie $N^2$ pour tout entier naturel $N$.`, r`La fonction B calcule $u_0 + u_1 + \dots + u_N$ pour la suite définie par $u_0 = 1$ et $u_{n+1} = u_n + 2$.`, r`Pour $N = 4$, la fonction A renvoie $16$ et la fonction B renvoie $25$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Somme d'une suite récurrente affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 5$ et, pour tout entier naturel $n$, $u_{n+1} = 2u_n - 3$. On note $S_4 = u_0 + u_1 + u_2 + u_3 + u_4$. Quelle est la valeur de $S_4$ ?`, type: "numeric", answer: { type: "numeric", value: 77 }, difficulty: 4 },
    { title: r`Formule générale d'une somme partielle`, prompt: r`On considère la fonction Python suivante :
[code]
def mystere(N):
    u = 3
    S = 0
    for k in range(N):
        S = S + u
        u = 2 * u - 1
    return S
[/code]
Pour tout entier naturel $N \ge 1$, quelle expression donne la valeur renvoyée par mystere(N) ?`, type: "qcm", options: [r`$2^{N+1}-2$`, r`$2^{N+2}+N-3$`, r`$2^{N}+N-1$`, r`$2^{N+1}+N-2$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Somme des carrés par récurrence`, prompt: r`On considère la fonction Python suivante :
[code]
def f(N):
    u = 1
    S = 1
    for k in range(1, N + 1):
        u = u + 2 * k + 1
        S = S + u
    return S
[/code]
Pour $N = 9$, que renvoie l'appel f(9) ?`, type: "numeric", answer: { type: "numeric", value: 385 }, difficulty: 5 },
    { title: r`Analyse complète d'un programme terme et somme`, prompt: r`On considère la fonction Python suivante :
[code]
def calcul(N):
    u = 2
    S = 2
    for k in range(1, N + 1):
        u = 3 * u - 2
        S = S + u
    return u, S
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`À la fin de l'exécution de calcul(4), la variable $S$ vaut $44$.`, r`L'appel calcul(4) renvoie le couple $(82, 126)$.`, r`L'appel calcul(4) renvoie le couple $(82, 124)$.`, r`Pour tout entier naturel $N$, la fonction renvoie $u_N = 3^N + 1$ et $S_N = \dfrac{3^{N+1}-1}{2} + N + 1$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 6 },
    { title: r`Production totale d'une entreprise sur douze mois`, prompt: r`Une entreprise fabrique $200$ pièces le premier mois. Chaque mois, sa production augmente de $15$ pièces par rapport au mois précédent. On note $u_n$ la production du mois de rang $n$, avec $u_0 = 200$, et $S_{11} = u_0 + u_1 + \dots + u_{11}$ la production totale sur les douze premiers mois. Un algorithme itératif calcule $S_{11}$ en réutilisant la valeur précédente. Quelle est la valeur de $S_{11}$ ?`, type: "numeric", answer: { type: "numeric", value: 3390 }, difficulty: 6 },
  ],
  "1re-python-p3-s1": [
    { title: r`Condition d'une boucle de recherche de seuil`, prompt: r`On cherche le plus petit entier $n$ tel que $u_n \ge M$, où $M$ est un seuil fixé et $(u_n)$ une suite croissante qui finit par dépasser $M$. Après avoir initialisé $n = 0$ et $u = u_0$, quelle condition doit-on écrire dans l'instruction while pour que la boucle s'arrête dès que le seuil est atteint ?`, type: "qcm", options: [r`$u > M$`, r`$u \ge M$`, r`$u < M$`, r`$u \le M$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Trace d'une boucle de doublement`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n$, ainsi que la fonction Python suivante :
[code]
def rang():
    n = 0
    u = 1
    while u < 20:
        u = 2 * u
        n = n + 1
    return n
[/code]
Quelle valeur renvoie l'appel rang() ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Vrai ou faux sur l'égalité au seuil`, prompt: r`Vrai ou faux : dans une boucle qui répète le traitement tant que $u < M$, si la variable $u$ vaut exactement $M$ au moment d'évaluer la condition, le corps de la boucle est encore exécuté une fois. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Dérouler une boucle de soustraction`, prompt: r`On exécute le programme suivant :
[code]
n = 0
u = 5
while u > 1:
    u = u - 2
    n = n + 1
[/code]
Quelle est la valeur de $n$ à la fin de l'exécution ?`, type: "qcm", options: [r`$1$`, r`$2$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Seuil d'une suite arithmétique`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = u_n + 4$ pour tout $n \in \mathbb{N}$. On exécute le programme suivant :
[code]
n = 0
u = 0
while u < 100:
    u = u + 4
    n = n + 1
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Terminaison et arrêt d'une boucle while`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Dans une boucle répétée tant que $u < M$, si $u = M$, le corps de la boucle n'est pas exécuté.`, r`Pour chercher le plus petit rang $n$ tel que $u_n > M$, on peut répéter la boucle tant que $u \le M$.`, r`Si $(u_n)$ est strictement croissante et non majorée, une boucle répétée tant que $u < M$ s'arrête au bout d'un nombre fini d'itérations.`, r`Si $(u_n)$ est croissante et majorée par $10$, une boucle répétée tant que $u < 100$ s'arrête forcément.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Seuil d'une suite géométrique décroissante`, prompt: r`On considère la suite $(v_n)$ définie par $v_0 = 1$ et $v_{n+1} = 0{,}8\,v_n$. On veut déterminer le plus petit entier $n$ tel que $v_n \le 0{,}1$. Après avoir écrit $n = 0$ et $v = 1$, quelle condition doit-on mettre dans l'instruction while ?`, type: "qcm", options: [r`$v \ge 0{,}1$`, r`$v < 0{,}1$`, r`$v > 0{,}1$`, r`$v \le 0{,}1$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Rang du premier terme dépassant 2000`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. On exécute :
[code]
n = 0
u = 1
while u <= 2000:
    u = 2 * u + 1
    n = n + 1
[/code]
Quelle valeur de $n$ obtient-on à la sortie ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Seuil d'une suite arithmétique de raison 5`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = u_n + 5$ pour tout $n \in \mathbb{N}$. On cherche le plus petit entier $n$ tel que $u_n \ge 915$. Quelle est cette valeur de $n$ ?`, type: "numeric", answer: { type: "numeric", value: 183 }, difficulty: 3 },
    { title: r`Recherche de seuil sur une suite géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 2$ et $u_{n+1} = 2u_n$ pour tout $n \in \mathbb{N}$. On veut déterminer le plus petit entier $n$ tel que $u_n > 200$. Quelle est cette valeur de $n$ ?`, type: "qcm", options: [r`$6$`, r`$7$`, r`$8$`, r`$9$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Somme des entiers impairs et seuil`, prompt: r`On exécute le programme suivant :
[code]
n = 0
S = 0
while S < 100:
    S = S + 2 * n + 1
    n = n + 1
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Rôle d'une condition d'arrêt de sécurité`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 100$ et $u_{n+1} = u_n - 4$, et la fonction Python suivante :
[code]
def seuil():
    n = 0
    u = 100
    while u > 50 and n < 10:
        u = u - 4
        n = n + 1
    if u <= 50:
        return n
    return -1
[/code]
Quelle valeur renvoie l'appel seuil() ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Analyse d'une fonction de recherche de seuil`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, et la fonction Python suivante :
[code]
def rang(M):
    n = 0
    u = 1
    while u <= M:
        u = 2 * u + 1
        n = n + 1
    return n
[/code]
Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'appel rang(1000) renvoie $9$.`, r`L'appel rang(1) renvoie $0$.`, r`Pour $M = 1000$, le dernier terme $u$ calculé dans la boucle vaut $1023$.`, r`Pour tout réel $M \ge 1$, la fonction renvoie le plus petit entier $n$ tel que $u_n > M$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Capital placé à intérêts composés`, prompt: r`Un capital de $1\,000$ euros est placé à intérêts composés au taux annuel de $5\,\%$. On note $C_n$ le capital disponible après $n$ années : $C_0 = 1000$ et $C_{n+1} = 1{,}05\,C_n$. Quelle est la plus petite valeur de $n$ pour laquelle $C_n > 1\,500$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Boucle while sur une somme cumulée`, prompt: r`On exécute le programme suivant :
[code]
n = 0
u = 0
while u < 220:
    n = n + 1
    u = u + n
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "qcm", options: [r`$21$`, r`$20$`, r`$22$`, r`$231$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Nombre de doublements pour dépasser 4 milliards`, prompt: r`On considère la suite $(u_n)$ définie par $u_n = 2^n$ pour tout $n \in \mathbb{N}$. On exécute le programme suivant :
[code]
n = 0
u = 1
while u <= 4000000000:
    u = 2 * u
    n = n + 1
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 4 },
    { title: r`Itérations avant de passer sous un millième`, prompt: r`On considère la suite $(v_n)$ définie par $v_0 = 1$ et $v_{n+1} = 0{,}8\,v_n$ pour tout $n \in \mathbb{N}$. On exécute le programme suivant :
[code]
n = 0
v = 1
while v >= 0.001:
    v = 0.8 * v
    n = n + 1
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "qcm", options: [r`$30$`, r`$29$`, r`$32$`, r`$31$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Somme des carrés et franchissement d'un seuil`, prompt: r`On exécute le programme suivant :
[code]
n = 0
S = 0
while S < 30000:
    n = n + 1
    S = S + n * n
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 5 },
    { title: r`Suite arithmético-géométrique et seuil`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \frac{1}{2}u_n + 1$ pour tout $n \in \mathbb{N}$. Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La suite $(u_n)$ est strictement croissante et majorée par $2$.`, r`Pour tout entier $n$, $u_n = 2 - 2^{1-n}$.`, r`Le plus petit entier $n$ tel que $u_n \ge 1{,}9$ est $n = 5$.`, r`Une boucle qui répète tant que $u < 1{,}9$ puis s'arrête avec $n = 4$ donne le plus petit rang cherché.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Seuil strict d'une suite rationnelle`, prompt: r`On considère la suite $(u_n)$ définie pour tout $n \in \mathbb{N}$ par $u_n = \frac{n}{n+1}$. On exécute le programme suivant :
[code]
n = 0
u = 0
while u <= 0.999:
    n = n + 1
    u = n / (n + 1)
[/code]
Quelle valeur de $n$ obtient-on à la sortie de la boucle ?`, type: "qcm", options: [r`$999$`, r`$1001$`, r`$998$`, r`$1000$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "1re-python-p3-s2": [
    { title: r`Valeur de la factorielle $5!$`, prompt: r`La factorielle $n!$ est le produit des entiers de $1$ à $n$. Quelle est la valeur de $5!$ ?`, type: "qcm", options: [r`$15$`, r`$24$`, r`$120$`, r`$720$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Quotient des factorielles $6!$ sur $4!$`, prompt: r`Calculer le quotient $\dfrac{6!}{4!}$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 1 },
    { title: r`Convention de la factorielle nulle`, prompt: r`Vrai ou faux : par convention, $0! = 0$ car le produit ne contient aucun facteur. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Initialisation d'un accumulateur multiplicatif`, prompt: r`Pour calculer $n!$ avec un accumulateur multiplicatif, par quelle valeur faut-il initialiser le produit $P$ ?`, type: "qcm", options: [r`$P = 0$`, r`$P = 1$`, r`$P = n$`, r`$P = -1$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Différence entre $5!$ et le produit $3! \times 4!$`, prompt: r`Calculer $5! - 3! \times 4!$.`, type: "numeric", answer: { type: "numeric", value: -24 }, difficulty: 2 },
    { title: r`Valeur finale d'un produit dans une boucle for`, prompt: r`On exécute le programme Python suivant :
[code]
P = 1
for k in range(2, 6):
    P = P * k
[/code]
À la fin de l'exécution, la valeur de $P$ est :`, type: "qcm", options: [r`$120$`, r`$24$`, r`$720$`, r`$10$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Alignements de quatre livres distincts`, prompt: r`Combien y a-t-il de façons d'aligner $4$ livres tous distincts sur une étagère ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`Vraies affirmations sur la factorielle`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$2! = 2$`, r`$10! = 3\,628\,800$`, r`Pour calculer $n!$, on initialise le produit à $0$.`, r`$5! = 110$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Simplification du quotient $n!$ sur $(n-2)!$`, prompt: r`Pour tout entier $n \ge 2$, simplifier le quotient $\dfrac{n!}{(n-2)!}$ et donner l'expression développée obtenue en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n^2-n", variable: "n" }, difficulty: 3 },
    { title: r`Relations entre factorielles successives`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies pour tout entier $n$ indiqué ?`, type: "multi", options: [r`$(n+1)! = (n+1) \times n!$ pour tout $n \ge 1$.`, r`$(n+1)! = n! + (n+1)$ pour tout $n \ge 0$.`, r`$6! = 6 \times 5!$`, r`$0! + 1! = 2!$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Valeur renvoyée par une fonction avec range(1, n)`, prompt: r`On considère la fonction Python suivante :
[code]
def g(n):
    P = 1
    for k in range(1, n):
        P = P * k
    return P
[/code]
Que renvoie l'appel $g(5)$ ?`, type: "qcm", options: [r`$120$`, r`$5$`, r`$24$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des inverses des factorielles jusqu'à $4!$`, prompt: r`Calculer $S = 1 + \dfrac{1}{1!} + \dfrac{1}{2!} + \dfrac{1}{3!} + \dfrac{1}{4!}$, puis donner $S$ arrondi au millième.`, type: "numeric", answer: { type: "numeric", value: 2.708, tolerance: 0.0005 }, difficulty: 3 },
    { title: r`Grandes factorielles, entiers et flottants en Python`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`En Python, $100!$ se calcule exactement car les entiers ont une taille arbitraire.`, r`$20! \approx 2{,}43 \times 10^{18}$.`, r`Convertir $171!$ en flottant dépasse la capacité des flottants usuels.`, r`Les flottants Python ont une taille arbitraire, donc $171!$ y est représenté exactement.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Trace d'une fonction sommant des factorielles partielles`, prompt: r`On considère la fonction Python suivante, où $n$ est un entier naturel :
[code]
def calcul(n):
    P = 1
    S = 0
    for k in range(2, n + 1):
        P = P * k
        S = S + P
    return S
[/code]
Que renvoie l'appel $calcul(5)$ ?`, type: "numeric", answer: { type: "numeric", value: 152 }, difficulty: 4 },
    { title: r`Quotient $(n+2)!$ sur $n!$ en fonction de $n$`, prompt: r`Pour tout entier $n \ge 1$, simplifier le quotient $\dfrac{(n+2)!}{n!}$ et donner l'expression développée obtenue en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n^2+3*n+2", variable: "n" }, difficulty: 4 },
    { title: r`Alignements de cinq livres où le dictionnaire n'est pas à une extrémité`, prompt: r`On aligne $5$ livres distincts sur une étagère, dont un dictionnaire. Combien d'alignements le dictionnaire n'occupe-t-il ni la première ni la dernière place ?`, type: "numeric", answer: { type: "numeric", value: 72 }, difficulty: 4 },
    { title: r`Somme des $k \times k!$ pour $k$ de 1 à 10`, prompt: r`Calculer la somme $S = 1 \times 1! + 2 \times 2! + \cdots + 10 \times 10!$. Donner sa valeur exacte.`, type: "numeric", answer: { type: "numeric", value: 39916799 }, difficulty: 5 },
    { title: r`Chiffre des unités de la somme des factorielles de 1 à 10`, prompt: r`Quel est le chiffre des unités de la somme $1! + 2! + 3! + \cdots + 10!$ ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$5$`, r`$3$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Seuil 2,718 atteint par une somme d'inverses de factorielles`, prompt: r`On considère la fonction Python suivante, où $n$ désigne un entier naturel non nul :
[code]
def approx_e(n):
    P = 1
    S = 1
    for k in range(1, n + 1):
        P = P * k
        S = S + 1 / P
    return S
[/code]
Déterminer le plus petit entier $n$ tel que la valeur renvoyée par la fonction soit strictement supérieure à $2{,}718$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
    { title: r`Seuil dépassé par la suite $n!$ sur $2^n$`, prompt: r`Pour tout entier $n \ge 1$, on pose $u_n = \dfrac{n!}{2^n}$. Déterminer le plus petit entier $n$ tel que $u_n > 100$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "1re-python-p3-s3": [
    { title: r`Valeur du sixième terme de Fibonacci`, prompt: r`La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour tout $n \ge 0$. Quelle est la valeur de $F_6$ ?`, type: "qcm", options: [r`$5$`, r`$8$`, r`$13$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Neuvième terme de la suite de Fibonacci`, prompt: r`On définit la suite de Fibonacci par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour tout $n \ge 0$. Que vaut $F_9$ ?`, type: "numeric", answer: { type: "numeric", value: 34 }, difficulty: 1 },
    { title: r`Nombre d'étapes de Syracuse pour douze`, prompt: r`La suite de Syracuse part de $u_0 = 12$ et pose $u_{n+1} = u_n / 2$ si $u_n$ est pair, $u_{n+1} = 3u_n + 1$ sinon. En combien d'étapes cette suite atteint-elle $1$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Effet d'une affectation simultanée`, prompt: r`En Python, avant l'instruction a, b = b, a + b, on a $a = 3$ et $b = 5$. Quelles sont les valeurs de $a$ et $b$ après cette instruction ?`, type: "qcm", options: [r`$a = 5$ et $b = 8$`, r`$a = 5$ et $b = 5$`, r`$a = 8$ et $b = 5$`, r`$a = 3$ et $b = 8$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Propriétés des premiers termes de Fibonacci`, prompt: r`La suite de Fibonacci vérifie $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$ pour tout $n \ge 0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$F_0 = 0$ et $F_1 = 1$.`, r`$F_5 = 8$.`, r`$F_7 = 13$.`, r`$F_{n+2} = F_{n+1} + F_n$ pour tout $n \ge 0$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Altitude maximale de la suite de Syracuse partant de trois`, prompt: r`Pour $u_0 = 3$, la suite de Syracuse est définie par $u_{n+1} = u_n / 2$ si $u_n$ est pair et $u_{n+1} = 3u_n + 1$ sinon. Quelle est la plus grande valeur atteinte par cette suite avant d'arriver à $1$ ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Pourquoi la division entière dans Syracuse`, prompt: r`Dans la fonction syracuse, on écrit u = u // 2 lorsque u est pair. Pourquoi utilise-t-on la division entière // plutôt que la division / ?`, type: "qcm", options: [r`Pour arrondir le résultat à l'entier supérieur.`, r`Parce que l'opérateur / renvoie toujours un entier.`, r`Pour que les termes restent des entiers et ne deviennent pas des flottants.`, r`Pour éviter que la boucle while ne s'exécute.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Nombre d'exécutions de la boucle pour u égal à un`, prompt: r`Dans la fonction syracuse, la condition de la boucle while est u != 1. Vrai ou faux : lorsque $u = 1$ au départ, le corps de cette boucle s'exécute exactement une fois. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Quinzième terme de la suite de Fibonacci`, prompt: r`Pour $n \ge 0$, on pose $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$. On rappelle que $F_{10} = 55$ et $F_{12} = 144$. Que vaut $F_{15}$ ?`, type: "numeric", answer: { type: "numeric", value: 610 }, difficulty: 3 },
    { title: r`Nombre d'étapes de Syracuse pour vingt-six`, prompt: r`On appelle suite de Syracuse avec $u_0 = 26$ la suite définie par $u_{n+1} = u_n/2$ si $u_n$ est pair et $u_{n+1} = 3u_n+1$ sinon. Combien d'étapes faut-il pour atteindre $1$ ?`, type: "qcm", options: [r`$9$`, r`$11$`, r`$12$`, r`$10$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Analyser des affirmations sur Syracuse`, prompt: r`On considère la fonction syracuse qui compte les étapes nécessaires pour atteindre $1$ à partir de $u_0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Avec $u_0 = 6$, la fonction renvoie $8$.`, r`Avec $u_0 = 4$, la suite atteint $1$ en $2$ étapes.`, r`Avec $u_0 = 7$, l'altitude maximale vaut $40$.`, r`La conjecture de Syracuse a été démontrée : toute suite atteint $1$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Expression de b après deux affectations simultanées`, prompt: r`On part de $a = x$ et $b = 2x$, où $x$ est un nombre réel. On exécute deux fois l'instruction a, b = b, a + b. Exprimer en fonction de $x$ la valeur de $b$ à la fin des deux exécutions.`, type: "expression", answer: { type: "expression", expected: "5*x", variable: "x" }, difficulty: 3 },
    { title: r`Identité de Cassini au rang dix`, prompt: r`Pour tout $n \ge 0$, la suite de Fibonacci vérifie $F_{n+1}^2 - F_n F_{n+2} = (-1)^n$. Calculer la valeur exacte de $F_{10}^2 - F_9 \times F_{11}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Somme des dix premiers termes non nuls de Fibonacci`, prompt: r`On pose $S = F_1 + F_2 + \cdots + F_{10}$, où $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$. Calculer $S$.`, type: "numeric", answer: { type: "numeric", value: 143 }, difficulty: 4 },
    { title: r`Parité des termes de rang multiple de trois`, prompt: r`Vrai ou faux : pour tout entier $n \ge 0$, le terme $F_{3n}$ de la suite de Fibonacci est un nombre pair. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 4 },
    { title: r`Nombre d'étapes de Syracuse pour neuf`, prompt: r`La suite de Syracuse part de $u_0 = 9$ avec $u_{n+1} = u_n/2$ si $u_n$ est pair et $u_{n+1} = 3u_n + 1$ sinon. Combien d'étapes sont nécessaires pour atteindre $1$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 4 },
    { title: r`Somme des termes de Fibonacci de rang impair`, prompt: r`Pour $n \ge 1$, on note $S_n = F_1 + F_3 + F_5 + \cdots + F_{2n-1}$ la somme des termes de Fibonacci de rang impair jusqu'au rang $2n-1$. Calculer $S_{10}$.`, type: "numeric", answer: { type: "numeric", value: 6765 }, difficulty: 5 },
    { title: r`Entiers de départ les plus longs entre un et dix`, prompt: r`On considère la suite de Syracuse partant d'un entier $u_0$ tel que $1 \le u_0 \le 10$. Parmi les entiers $3$, $6$, $7$ et $9$, lesquels atteignent $1$ en au moins $15$ étapes ?`, type: "multi", options: [r`$u_0 = 3$`, r`$u_0 = 6$`, r`$u_0 = 7$`, r`$u_0 = 9$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 5 },
    { title: r`Programme erroné avec deux affectations successives`, prompt: r`Un élève veut calculer $F_{10}$ mais écrit les deux affectations l'une après l'autre :

[code]
def fibonacci(n):
    a = 0
    b = 1
    for k in range(n):
        a = b
        b = a + b
    return a
[/code]

Que renvoie l'appel fibonacci(10) ?`, type: "qcm", options: [r`$512$`, r`$55$`, r`$1024$`, r`$89$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Combinaison des fonctions fibonacci et syracuse`, prompt: r`On considère les deux fonctions suivantes :

[code]
def f(n):
    a = 0
    b = 1
    for k in range(n):
        a, b = b, a + b
    return a

def g(u):
    etapes = 0
    while u != 1:
        if u % 2 == 0:
            u = u // 2
        else:
            u = 3 * u + 1
        etapes = etapes + 1
    return etapes
[/code]

Que vaut $f(12) + g(7)$ ?`, type: "numeric", answer: { type: "numeric", value: 160 }, difficulty: 6 },
  ],
  "1re-python-p4-s0": [
    { title: r`Longueur d'une liste de termes`, prompt: r`On construit la liste $L$ des termes $u_0, u_1, \dots, u_7$ d'une suite. Quelle est la longueur de la liste $L$ ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$9$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Valeur d'un terme par compréhension`, prompt: r`On considère la suite $(u_n)$ définie pour tout entier $n \ge 0$ par $u_n = 2n + 3$. On construit la liste $L$ des termes $u_0$ à $u_5$ à l'aide de la liste en compréhension qui parcourt les indices de $0$ à $5$. Quelle est la valeur de $L[4]$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Méthode pour ajouter un terme à une liste`, prompt: r`Pour construire la liste des termes d'une suite définie par la relation de récurrence $u_{n+1} = 3u_n - 1$, on place les termes un à un dans une liste initialement vide. Quel est le nom de la méthode Python qui ajoute un élément à la fin d'une liste ?`, type: "short", answer: { type: "short", accepted: ["append", "la methode append", "methode append"] }, difficulty: 1 },
    { title: r`Calcul d'un terme par récurrence`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 4$ et $u_{n+1} = 2u_n - 1$ pour tout entier $n \ge 0$. Quelle est la valeur de $u_3$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Analyser une fonction de construction par récurrence`, prompt: r`On considère la fonction Python suivante, qui construit les termes d'une suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$ :
[code]
def termes(N) :
    L = []
    u = 1
    L.append(u)
    for k in range(N) :
        u = 2 * u + 3
        L.append(u)
    return L
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste renvoyée par termes(3) est $[1, 5, 13, 29]$.`, r`La boucle for s'exécute $N+1$ fois.`, r`Pour tout entier $k$ tel que $0 \le k \le N$, on a $L[k] = u_k$.`, r`La liste renvoyée contient $N+1$ termes.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Borne correcte d'une liste en compréhension`, prompt: r`On considère la suite $(v_n)$ définie pour tout entier $n \ge 0$ par $v_n = n^2 + 1$. Pour construire par compréhension la liste des termes $v_0, v_1, \dots, v_{12}$, quelle instruction range faut-il utiliser ?`, type: "qcm", options: [r`range(13)`, r`range(12)`, r`range(14)`, r`range(11)`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Lire un élément renvoyé par une fonction`, prompt: r`On considère la fonction Python suivante :
[code]
def termes(N) :
    L = []
    u = 1
    L.append(u)
    for k in range(N) :
        u = 3 * u + 2
        L.append(u)
    return L
[/code]
On exécute termes(4) et on note $L$ la liste renvoyée. Quelle est la valeur de $L[3]$ ?`, type: "numeric", answer: { type: "numeric", value: 53 }, difficulty: 2 },
    { title: r`Choisir N pour obtenir un nombre de termes fixé`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 4$ et $u_{n+1} = 2u_n - 1$. La fonction termes(N) ajoute d'abord $u_0$ à une liste vide, puis répète $N$ fois le calcul du terme suivant et son ajout à la liste. Pour que la liste $L = [u_0, u_1, \dots, u_N]$ contienne exactement $12$ termes, quelle valeur faut-il donner à $N$ ?`, type: "short", answer: { type: "short", accepted: ["11"] }, difficulty: 2 },
    { title: r`Repérer ce qui manque dans une fonction`, prompt: r`On considère la fonction Python suivante, destinée à construire les termes de la suite définie par $u_0 = 3$ et $u_{n+1} = 2u_n - 1$ :
[code]
def termes(N) :
    L = []
    u = 3
    for k in range(N) :
        u = 2 * u - 1
        L.append(u)
    return L
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste renvoyée par termes(3) est $[3, 5, 9, 17]$.`, r`La liste renvoyée contient exactement $N$ termes.`, r`La liste renvoyée ne contient pas $u_0$.`, r`En ajoutant l'instruction L.append(u) juste avant la boucle, sans rien changer d'autre, la liste contient alors $u_0$ puis $u_1, \dots, u_N$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Retrouver un indice à partir d'une valeur`, prompt: r`Soit $(u_n)$ la suite définie pour tout entier $n \ge 0$ par $u_n = n^2 + 2n + 3$. On construit la liste $L$ des termes $u_0$ à $u_8$ par une liste en compréhension. Quelle est la valeur de l'indice $k$ tel que $L[k] = 27$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Effet d'une borne trop grande dans la boucle`, prompt: r`On considère la fonction Python suivante :
[code]
def termes(N) :
    L = []
    u = 2
    L.append(u)
    for k in range(N + 1) :
        u = 2 * u + 1
        L.append(u)
    return L
[/code]
Que renvoie l'appel termes(3) ?`, type: "qcm", options: [r`$[2, 5, 11, 23]$`, r`$[5, 11, 23, 47]$`, r`$[2, 5, 11, 23, 47, 95]$`, r`$[2, 5, 11, 23, 47]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Dernier terme produit par range(15)`, prompt: r`On considère la suite $(v_n)$ définie pour tout entier $n \ge 0$ par $v_n = n^2 + 1$. On construit une liste $L$ par la liste en compréhension qui parcourt range(15). Quel est le dernier terme de la liste obtenue ?`, type: "short", answer: { type: "short", accepted: ["197"] }, difficulty: 3 },
    { title: r`Terme de rang 10 d'une récurrence avec n`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et $u_{n+1} = u_n + 2n + 3$ pour tout entier $n \ge 0$. On construit la liste $L = [u_0, u_1, \dots, u_N]$ par récurrence. Quelle est la valeur de $L[10]$ ?`, type: "numeric", answer: { type: "numeric", value: 121 }, difficulty: 4 },
    { title: r`Exprimer le terme général d'une récurrence`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 3$ et $u_{n+1} = 2u_n$ pour tout entier $n \ge 0$. En observant les premiers termes obtenus par construction de la liste, exprimer $u_n$ en fonction de $n$. On notera $x$ la variable dans la réponse.`, type: "expression", answer: { type: "expression", expected: "3*2^x", variable: "x" }, difficulty: 4 },
    { title: r`Mémoire et nombre de termes`, prompt: r`On construit la liste $L = [u_0, u_1, \dots, u_N]$ des termes d'une suite définie par récurrence. Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`La liste $L$ occupe une place en mémoire indépendante de $N$.`, r`Pour calculer $u_N$ sans construire la liste, il faut nécessairement conserver tous les termes précédents.`, r`Stocker les termes jusqu'au rang $N$ occupe une mémoire proportionnelle à $N$, tandis que le calcul d'un seul terme se contente d'une variable.`, r`La liste $L$ contient $N$ termes puisque la boucle s'exécute $N$ fois.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Plus petit rang dépassant un seuil`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$ pour tout entier $n \ge 0$. On construit la liste $L = [u_0, u_1, \dots, u_N]$. Quel est le plus petit entier $N$ tel que le dernier terme $u_N$ de la liste soit strictement supérieur à $1000$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Trouver l'expression explicite d'une récurrence affine`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 5$ pour tout entier $n \ge 0$. On admet que $u_n$ s'écrit sous la forme $u_n = a \times 2^n + b$ pour deux constantes réelles $a$ et $b$. Déterminer $a$ et $b$, puis exprimer $u_n$ en fonction de $n$. On notera $x$ la variable dans la réponse.`, type: "expression", answer: { type: "expression", expected: "6*2^x-5", variable: "x" }, difficulty: 5 },
    { title: r`Analyser une boucle qui ajoute avant de calculer`, prompt: r`On considère la fonction Python suivante, qui construit des termes d'une suite définie par $u_0 = 2$ et $u_{n+1} = 3u_n - 2$ :
[code]
def mystere(N) :
    L = []
    u = 2
    for k in range(N + 1) :
        L.append(u)
        u = 3 * u - 2
    return L
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $N = 3$, la liste renvoyée est $[2, 4, 10, 28]$.`, r`La liste renvoyée contient $N+2$ termes.`, r`Après la boucle, la valeur finale de la variable $u$ est $u_{N+1}$.`, r`Pour tout entier $k$ tel que $0 \le k \le N$, on a $L[k] = u_k$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Valeur d'un terme éloigné d'une suite récurrente`, prompt: r`Soit $(u_n)$ la suite définie par $u_0 = 7$ et $u_{n+1} = 2u_n - 9$ pour tout entier $n \ge 0$. La fonction termes(N) ajoute $u_0$ à une liste vide, puis répète $N$ fois le calcul du terme suivant et son ajout à la liste, avant de renvoyer la liste $L$. Quelle est la valeur de $L[10]$ ?`, type: "numeric", answer: { type: "numeric", value: -2039 }, difficulty: 6 },
    { title: r`Tracer une boucle qui met à jour avec l'indice`, prompt: r`On considère la fonction Python suivante :
[code]
def termes(N) :
    L = []
    u = 1
    for k in range(N + 1) :
        u = 2 * u + k
        L.append(u)
    return L
[/code]
Que renvoie l'appel termes(4) ?`, type: "qcm", options: [r`$[2, 5, 12, 27, 58]$`, r`$[1, 2, 5, 12, 27, 58]$`, r`$[1, 2, 5, 12, 27]$`, r`$[2, 5, 12, 27]$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-python-p4-s1": [
    { title: r`Coefficient directeur d'une sécante pour la fonction carré`, prompt: r`On considère la fonction $f$ définie par $f(x)=x^2$, le réel $a=1$ et le pas $h=0{,}5$. Pour $k=3$, le point $M_3$ de la courbe a pour abscisse $a+kh$. Calculer le coefficient directeur $t_3=\dfrac{f(a+kh)-f(a)}{kh}$ de la sécante $(AM_3)$.`, type: "numeric", answer: { type: "numeric", value: 3.5 }, difficulty: 1 },
    { title: r`Forme simplifiée du coefficient directeur pour la fonction carré`, prompt: r`On considère $f(x)=x^2$, $a=3$ et $h=0{,}2$. Pour tout entier $k\ge 1$, le coefficient directeur de la sécante $(AM_k)$ est
$$t_k=\frac{(3+0{,}2k)^2-9}{0{,}2k}.$$
Quelle est l'expression simplifiée de $t_k$ ?`, type: "qcm", options: [r`$6+0{,}04k$`, r`$6+0{,}2k$`, r`$3+0{,}1k$`, r`$6+0{,}2k^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Erreur Python lorsque la boucle commence à k = 0`, prompt: r`Dans la fonction Python qui construit la liste des coefficients directeurs $t_k=\dfrac{f(a+kh)-f(a)}{kh}$, la boucle doit partir de $k=1$. Si elle partait de $k=0$, le dénominateur $kh$ serait nul. Quelle erreur Python serait alors levée ? Répondre par le nom de cette erreur.`, type: "short", answer: { type: "short", accepted: ["ZeroDivisionError", "zero division error"] }, difficulty: 1 },
    { title: r`Liste renvoyée par un appel à secantes pour la fonction carré`, prompt: r`On définit la fonction Python suivante, où carre désigne la fonction $x \mapsto x^2$.

[code]
def secantes(f, a, h, n):
    return [(f(a + k * h) - f(a)) / (k * h) for k in range(1, n + 1)]
[/code]

Que renvoie exactement l'appel secantes(carre, 1, 0.5, 3) ?`, type: "qcm", options: [r`$[2{,}5\,;\,3\,;\,3{,}5]$`, r`$[2\,;\,2{,}5\,;\,3]$`, r`$[2{,}5\,;\,3]$`, r`$[3\,;\,3{,}5\,;\,4]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Sécante pour la fonction cube avec un pas de 0,1`, prompt: r`Soit $f(x)=x^3$. On pose $a=1$ et $h=0{,}1$. Le point $M_2$ de la courbe a pour abscisse $a+2h$. Calculer le coefficient directeur $t_2=\dfrac{f(a+2h)-f(a)}{2h}$ de la sécante $(AM_2)$.`, type: "numeric", answer: { type: "numeric", value: 3.64 }, difficulty: 2 },
    { title: r`Expression développée de t_k en fonction de k pour la fonction carré`, prompt: r`On considère $f(x)=x^2$, $a=2$ et $h=0{,}25$. Pour tout entier $k\ge 1$, on note $t_k=\dfrac{f(a+kh)-f(a)}{kh}$ le coefficient directeur de la sécante $(AM_k)$. Exprimer $t_k$ en fonction de $k$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "4+0.25*k", variable: "k" }, difficulty: 2 },
    { title: r`Propriétés des sécantes et de la fonction Python secantes`, prompt: r`Parmi les affirmations suivantes sur les sécantes de la courbe de $f$ et sur la fonction Python secantes(f, a, h, n) du cours, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient directeur de $(AM_k)$ vaut $\dfrac{f(a+kh)-f(a)}{h}$.`, r`La liste renvoyée par secantes(f, a, h, n) contient $n$ coefficients directeurs.`, r`Pour $k=0$, la liste en compréhension lèverait une ZeroDivisionError.`, r`La droite $(AM_k)$ passe par les deux points de la courbe d'abscisses $a$ et $a+kh$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Limite des coefficients directeurs quand le pas h tend vers 0`, prompt: r`Soit $f(x)=x^2$ et $a=2$. Pour $h>0$ et pour tout entier $k\ge 1$, on pose $t_k=\dfrac{f(2+kh)-f(2)}{kh}$, ce qui donne après simplification $t_k=4+kh$. Quand $h$ tend vers $0$, le coefficient directeur $t_k$ tend vers :`, type: "qcm", options: [r`$0$`, r`$2$`, r`$4$`, r`$+\infty$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des coefficients directeurs renvoyés par un appel`, prompt: r`On considère $f(x)=x^2$, $a=1$ et $h=0{,}1$. Pour tout entier $k$ tel que $1\le k\le 10$, le coefficient directeur de la sécante $(AM_k)$ vaut $t_k=2+0{,}1k$. La fonction secantes(carre, 1, 0.1, 10) renvoie la liste $[t_1, t_2, \ldots, t_{10}]$. Quelle est la somme des dix éléments de cette liste ?`, type: "numeric", answer: { type: "numeric", value: 25.5 }, difficulty: 3 },
    { title: r`Retrouver le rang k pour un coefficient directeur imposé`, prompt: r`Soit $f(x)=x^2$, $a=1$ et $h=0{,}1$. Pour tout entier $k\ge 1$, le coefficient directeur de la sécante $(AM_k)$ est $t_k=2+kh$. Pour quel rang $k$ la sécante $(AM_k)$ a-t-elle un coefficient directeur égal à $4{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Analyser un appel à secantes avec la fonction carré`, prompt: r`On reprend la fonction Python du cours, où carre désigne la fonction $x \mapsto x^2$.

[code]
def secantes(f, a, h, n):
    return [(f(a + k * h) - f(a)) / (k * h) for k in range(1, n + 1)]
[/code]

Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'appel secantes(carre, 2, 0.5, 5) renvoie une liste de six éléments.`, r`Le premier élément de la liste renvoyée correspond au rang $k=0$.`, r`L'appel secantes(carre, 2, 0.5, 4) renvoie la liste $[4{,}5\,;\,5\,;\,5{,}5\,;\,6]$.`, r`Le dernier élément de l'appel secantes(carre, 2, 0.5, 4) vaut $6$.`], answer: { type: "multi", correct: [2, 3] }, difficulty: 3 },
    { title: r`Liste des coefficients directeurs pour la fonction inverse`, prompt: r`On considère la fonction $f$ définie par $f(x)=\dfrac{1}{x}$ sur $]0\,;\,+\infty[$, et l'appel secantes(inverse, 1, 1, 3), où la fonction secantes est celle du cours. La liste renvoyée est :`, type: "qcm", options: [r`$[-0{,}5\,;\,-0{,}25\,;\,-0{,}2]$`, r`$[0{,}5\,;\,\dfrac{1}{3}\,;\,0{,}25]$`, r`$[-0{,}5\,;\,-\dfrac{1}{2}\,;\,-0{,}25]$`, r`$[-0{,}5\,;\,-\dfrac{1}{3}\,;\,-0{,}25]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver le point de départ A connaissant un coefficient directeur`, prompt: r`Soit $f(x)=x^2$ et $h=0{,}5$. Pour un réel $a$ et pour tout entier $k\ge 1$, on note $t_k=\dfrac{f(a+kh)-f(a)}{kh}$ le coefficient directeur de la sécante $(AM_k)$. On sait que $t_2=7$. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Plus petit rang dont la sécante dépasse une pente donnée`, prompt: r`Soit $f(x)=x^3$, $a=1$ et $h=0{,}1$. Pour tout entier $k\ge 1$, le coefficient directeur de la sécante $(AM_k)$ est $t_k=3+0{,}3k+0{,}01k^2$. Quel est le plus petit entier $k$ tel que $t_k>5$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Lecture critique d'un script avec arrondi sur la fonction carré`, prompt: r`On considère le script Python suivant, où carre désigne la fonction $x \mapsto x^2$.

[code]
def secantes(f, a, h, n):
    return [(f(a + k * h) - f(a)) / (k * h) for k in range(1, n + 1)]

L = secantes(carre, 1, 0.1, 5)
print([round(t, 6) for t in L])
[/code]

Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste affichée par le script est $[2{,}1\,;\,2{,}2\,;\,2{,}3\,;\,2{,}4\,;\,2{,}5]$.`, r`Sans l'appel à round, le premier terme calculé par Python est exactement $2{,}1$ en affichage.`, r`Pour $k=1$, le calcul de $t_1$ effectué par le script donne un dénominateur nul.`, r`Si l'on remplace $h=0{,}1$ par $h=0{,}2$, les coefficients théoriques deviennent $t_k=2+0{,}2k$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Choisir la bonne boucle range pour la fonction secantes`, prompt: r`Dans la fonction secantes(f, a, h, n), on souhaite calculer la liste des coefficients directeurs $t_k=\dfrac{f(a+kh)-f(a)}{kh}$ pour $k$ allant de $1$ à $n$ inclus, sans division par zéro. Parmi ces instructions de boucle, laquelle est correcte ?`, type: "qcm", options: [r`range(n) : $k$ varie de $0$ à $n-1$`, r`range(1, n) : $k$ varie de $1$ à $n-1$`, r`range(0, n + 1) : $k$ varie de $0$ à $n$`, r`range(1, n + 1) : $k$ varie de $1$ à $n$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Expression de t_k pour la fonction cube avec a = 2`, prompt: r`Soit $f(x)=x^3$, $a=2$ et $h=0{,}1$. Pour tout entier $k\ge 1$, on note $t_k=\dfrac{f(a+kh)-f(a)}{kh}$ le coefficient directeur de la sécante $(AM_k)$. Exprimer $t_k$ en fonction de $k$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "12+0.6*k+0.01*k^2", variable: "k" }, difficulty: 5 },
    { title: r`Limite quand h tend vers 0 pour la fonction racine carrée`, prompt: r`Soit $f(x)=\sqrt{x}$ définie sur $[0\,;\,+\infty[$, et $a=4$. Pour $h>0$ et pour tout entier $k\ge 1$, on note $t_k=\dfrac{f(a+kh)-f(a)}{kh}$. En multipliant le numérateur et le dénominateur par l'expression conjuguée $\sqrt{4+kh}+\sqrt{4}$, montrer que $t_k=\dfrac{1}{\sqrt{4+kh}+2}$, puis déterminer la limite de $t_k$ quand $h$ tend vers $0$ (le rang $k$ restant fixé).`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 5 },
    { title: r`Synthèse d'un script complet de sécantes avec affichage arrondi`, prompt: r`On considère le script Python suivant, où carre désigne la fonction $x \mapsto x^2$.

[code]
def secantes(f, a, h, n):
    return [(f(a + k * h) - f(a)) / (k * h) for k in range(1, n + 1)]

for t in secantes(carre, 1, 0.1, 5):
    print(round(t, 6))
[/code]

Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le script affiche cinq nombres.`, r`Le script affiche exactement $2{,}1$, $2{,}2$, $2{,}3$, $2{,}4$ et $2{,}5$ (un par ligne).`, r`Sans l'appel à round, le premier nombre affiché serait 2.100000000000002.`, r`Le script correspondrait aux rangs $k$ allant de $0$ à $4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver l'abscisse a pour la fonction cube avec un coefficient donné`, prompt: r`Soit $f(x)=x^3$ et $h=0{,}1$. Pour un réel $a$ et pour $k=1$, le coefficient directeur de la sécante $(AM_1)$ vaut $t_1=\dfrac{f(a+h)-f(a)}{h}$. On sait que $t_1=3{,}31$. Déterminer la valeur positive de $a$ vérifiant cette égalité.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "1re-python-p4-s2": [
    { title: r`Trace de la recherche du maximum`, prompt: r`On applique l'algorithme de recherche du maximum par comparaison stricte ($L[i] > \text{meilleur}$) à la liste $L = [6, 3, 9, 4, 9]$, en parcourant les indices $i$ de $1$ à $4$. Que renvoie l'algorithme, sous la forme (valeur du maximum, indice) ?`, type: "qcm", options: [r`$(9, 4)$`, r`$(9, 2)$`, r`$(6, 0)$`, r`$(9, 0)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de comparaisons pour huit valeurs`, prompt: r`On applique l'algorithme de recherche du maximum à la liste $L = [12, 5, 19, 7, 19, 3, 8, 15]$ de longueur $n = 8$. Combien de comparaisons $L[i] > \text{meilleur}$ sont effectuées pendant le parcours ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Maximum d'une liste de nombres négatifs`, prompt: r`On applique l'algorithme de recherche du maximum à la liste $L = [-7, -3, -9, -3, -5]$, composée uniquement de nombres négatifs. Quelle valeur du maximum l'algorithme renvoie-t-il ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Première ou dernière occurrence du maximum`, prompt: r`Dans l'algorithme de recherche du maximum, on remplace la comparaison stricte $L[i] > \text{meilleur}$ par la comparaison large $L[i] \ge \text{meilleur}$. Lorsque le maximum est atteint plusieurs fois dans la liste, quelle occurrence l'algorithme renvoie-t-il : la première ou la dernière ?`, type: "short", answer: { type: "short", accepted: ["derniere", "la derniere"] }, difficulty: 1 },
    { title: r`Recherche du minimum par inégalité inversée`, prompt: r`On exécute l'algorithme de recherche du minimum, qui compare $L[i] < \text{meilleur}$, sur la liste $L = [5, 1, 4, 1, 6]$. Que renvoie l'algorithme sous la forme (valeur du minimum, indice) ?`, type: "qcm", options: [r`$(1, 3)$`, r`$(5, 0)$`, r`$(1, 1)$`, r`$(6, 4)$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum échantillonné d'une fonction du second degré`, prompt: r`On échantillonne $f(x) = x^2 - 6x + 5$ sur $[1\,;\,5]$ avec le pas $h = 0{,}5$ : les valeurs $f(1), f(1{,}5), \dots, f(5)$ forment une liste $L$ de $9$ nombres. L'algorithme de recherche du minimum renvoie l'indice $i$ du minimum de $L$. Quelle valeur de $x$, égale à $1 + 0{,}5\,i$, ce minimum permet-il d'atteindre ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Propriétés de l'algorithme de recherche du maximum`, prompt: r`Parmi les affirmations suivantes sur l'algorithme de recherche du maximum d'une liste non vide $L$ de longueur $n$, lesquelles sont vraies ?`, type: "multi", options: [r`L'initialisation $\text{meilleur} = L[0]$ permet de traiter correctement une liste ne contenant que des nombres négatifs.`, r`Avec la comparaison stricte, si le maximum est atteint plusieurs fois, l'algorithme renvoie le dernier indice.`, r`La boucle effectue $n - 1$ comparaisons pour une liste de longueur $n$.`, r`L'algorithme compare chaque élément à tous les autres éléments de la liste.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Abscisse d'un point d'indice i sur une grille`, prompt: r`On échantillonne une fonction $f$ sur l'intervalle $[1\,;\,9]$ avec le pas $h = 0{,}25$. Les points sont numérotés par leur indice $i$ à partir de $0$ : le point d'indice $i$ a pour abscisse $x_i = a + i \times h$, où $a$ est l'extrémité gauche de l'intervalle. Exprimer $x_i$ en fonction de $i$.`, type: "expression", answer: { type: "expression", expected: "1+0.25*i", variable: "i" }, difficulty: 2 },
    { title: r`Erreur d'initialisation sur une liste négative`, prompt: r`On considère la fonction Python suivante :

[code]
def maximum(L):
    meilleur = 0
    indice = 0
    for i in range(len(L)):
        if L[i] > meilleur:
            meilleur = L[i]
            indice = i
    return meilleur, indice
[/code]

Que renvoie cette fonction pour la liste $L = [-4, -1, -6]$ ?`, type: "qcm", options: [r`$(0, 0)$`, r`$(-1, 1)$`, r`$(-4, 0)$`, r`$(-6, 2)$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Écart entre comparaison stricte et comparaison large`, prompt: r`On applique successivement l'algorithme de recherche du maximum à la liste $L = [5, -2, 9, 4, 9, 9, 1]$ avec la comparaison stricte, puis avec la comparaison large. Quelle est la différence entre l'indice renvoyé par la version large et l'indice renvoyé par la version stricte ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 3 },
    { title: r`Écart entre minimum échantillonné et minimum exact`, prompt: r`On échantillonne $f(x) = (x - 1{,}3)^2 + 2$ sur l'intervalle $[0\,;\,2]$ avec le pas $h = 0{,}5$, et on range les valeurs obtenues dans une liste $L$. Quelle est la différence entre le minimum de la liste $L$ et le minimum exact de $f$ sur $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.04 }, difficulty: 3 },
    { title: r`Lecture d'un échantillonnage et des deux versions du maximum`, prompt: r`On échantillonne $g(x) = x^2 - 4x + 1$ sur $[0\,;\,4]$ avec le pas $h = 1$ : les valeurs $g(0), g(1), \dots, g(4)$ forment une liste $L$ de $5$ nombres. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Avec la comparaison stricte, le maximum est renvoyé à l'indice $4$.`, r`Le minimum de la liste est $-3$, atteint à l'indice $2$.`, r`Avec la comparaison large, le maximum est renvoyé à l'indice $0$.`, r`Le maximum de la liste vaut $1$ et il est atteint deux fois, aux indices $0$ et $4$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Effet d'une indentation mal placée`, prompt: r`On considère la fonction Python suivante :

[code]
def mystere(L):
    meilleur = L[0]
    indice = 0
    for i in range(1, len(L)):
        if L[i] < meilleur:
            meilleur = L[i]
        indice = i
    return meilleur, indice
[/code]

Que renvoie mystere(L) pour la liste $L = [7, 3, 8, 1, 5]$ ?`, type: "qcm", options: [r`$(1, 3)$`, r`$(1, 0)$`, r`$(5, 4)$`, r`$(1, 4)$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Vérifier des résultats renvoyés par l'algorithme`, prompt: r`Dans chacune des quatre situations suivantes, on applique l'algorithme de recherche du maximum à la liste $L$ indiquée. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Pour $L = [-5, -2, -8]$, la version stricte renvoie $(-2, 1)$.`, r`Pour $L = [3, 7, 7, 2, 7]$, la version stricte renvoie $(7, 4)$.`, r`Pour $L = [3, 7, 7, 2, 7]$, la version large renvoie $(7, 4)$.`, r`Pour $L = [-1, -1, -3]$, la version large renvoie $(-1, 1)$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Forme canonique pour valider un minimum échantillonné`, prompt: r`On échantillonne $f(x) = x^2 - 12x + 32$ sur $[0\,;\,12]$ avec le pas $h = 1$. Pour montrer que le minimum de la liste échantillonnée est bien le minimum exact de $f$, on écrit $f(x)$ sous forme canonique. Donner l'expression de cette forme canonique en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "(x-6)^2-4" }, difficulty: 4 },
    { title: r`Minimum échantillonné exact ou non`, prompt: r`On échantillonne $g(x) = x^2 - 8x + 15$ sur l'intervalle $[0\,;\,6]$ avec le pas $h = 1{,}5$ : les valeurs $g(0), g(1{,}5), \dots, g(6)$ forment une liste $L$. Le minimum de la liste $L$ est-il le minimum exact de $g$ sur $\mathbb{R}$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Nombre d'améliorations du meilleur candidat`, prompt: r`Soit $L$ une liste de $n \ge 2$ nombres. On exécute l'algorithme de recherche du maximum par comparaison stricte (boucle de $i = 1$ à $n - 1$) et on note $r$ le nombre de fois où l'affectation $\text{meilleur} = L[i]$ est exécutée. Laquelle des affirmations suivantes est vraie pour toute liste $L$ ?`, type: "qcm", options: [r`$r$ est toujours égal à $n - 1$.`, r`$r \le n - 1$, et $r = 0$ si et seulement si $L[0]$ est le maximum de $L$.`, r`$r = 0$ si et seulement si $L[0]$ est le minimum de $L$.`, r`$r \ge 1$ pour toute liste $L$ de longueur $n \ge 2$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Coût d'une recherche simultanée du minimum et du maximum`, prompt: r`On parcourt une liste $L$ de longueur $n \ge 1$ pour déterminer à la fois son maximum et son minimum. Après avoir initialisé $\text{maxi} = L[0]$ et $\text{mini} = L[0]$, on parcourt les indices $i$ de $1$ à $n - 1$ et, à chaque tour, on effectue systématiquement les deux comparaisons $L[i] > \text{maxi}$ puis $L[i] < \text{mini}$. Exprimer, en fonction de $n$, le nombre total de comparaisons effectuées.`, type: "expression", answer: { type: "expression", expected: "2*n-2", variable: "n" }, difficulty: 5 },
    { title: r`Étude complète d'un échantillonnage par pas de 0,5`, prompt: r`On échantillonne $f(x) = x^2 - 9x + 14$ sur $[0\,;\,9]$ avec le pas $h = 0{,}5$. Les $19$ valeurs $f(0), f(0{,}5), \dots, f(9)$ forment une liste $L$ indexée de $0$ à $18$. On applique à $L$ l'algorithme de recherche du minimum (comparaison stricte) et l'algorithme de recherche du maximum (comparaisons stricte et large). Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`Le minimum de la liste est $-6{,}25$, atteint à l'indice $9$, et il coïncide avec le minimum exact de $f$.`, r`Le maximum de la liste est atteint une seule fois, à l'indice $18$.`, r`La version stricte du maximum renvoie l'indice $18$, soit $x = 9$.`, r`L'algorithme de recherche du minimum effectue $19$ comparaisons.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Bilan d'un échantillonnage sur l'intervalle [-1 ; 9]`, prompt: r`On échantillonne $f(x) = x^2 - 8x + 7$ sur $[-1\,;\,9]$ avec le pas $h = 0{,}5$. Les valeurs obtenues forment une liste $L$ de $n$ nombres, indexée de $0$ à $n - 1$. On note $i_{\min}$ l'indice renvoyé par la recherche du minimum, $i_1$ l'indice renvoyé par la recherche du maximum avec la comparaison stricte et $i_2$ l'indice renvoyé avec la comparaison large. Calculer $i_{\min} + i_1 + i_2$.`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 6 },
  ],
  "1re-python-p4-s3": [
    { title: r`Calcul du milieu de l'intervalle`, prompt: r`Dans l'algorithme de dichotomie appliqué à un intervalle $[a\,;\,b]$, comment calcule-t-on le milieu $m$ de l'intervalle ?`, type: "qcm", options: [r`$m = \dfrac{b-a}{2}$`, r`$m = \dfrac{a+b}{2}$`, r`$m = a+b$`, r`$m = 2(b-a)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nouvelle borne après une étape de dichotomie`, prompt: r`On applique une étape de dichotomie à la fonction $f(x) = x^2 - 2$ sur l'intervalle $[1\,;\,2]$. On a $f(1) = -1 < 0$ et $f(2) = 2 > 0$. On pose $m = \frac{a+b}{2}$ avec $a=1$ et $b=2$, puis on calcule $f(m)$. Comme $f(1)f(m) \le 0$, on remplace $b$ par $m$. Quelle est la nouvelle valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 1 },
    { title: r`Théorème des valeurs intermédiaires et signe`, prompt: r`Soit $f$ une fonction continue sur $[a\,;\,b]$ telle que $f(a)f(b) \le 0$. Que garantit le théorème des valeurs intermédiaires ?`, type: "qcm", options: [r`$f$ est strictement monotone sur $[a\,;\,b]$`, r`L'équation $f(x)=0$ admet exactement une solution dans $[a\,;\,b]$`, r`L'équation $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$`, r`On a nécessairement $f(a) = f(b)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Unicité de la solution et monotonie stricte`, prompt: r`Vrai ou faux : si $f$ est continue et strictement monotone sur $[a\,;\,b]$ et si $f(a)f(b) \le 0$, alors l'équation $f(x) = 0$ admet une unique solution dans $[a\,;\,b]$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Largeur de l'intervalle après cinq itérations`, prompt: r`On applique l'algorithme de dichotomie à partir d'un intervalle $[a\,;\,b]$ de largeur $b - a = 3$. Après $5$ itérations, quelle est la largeur de l'intervalle obtenu ?`, type: "numeric", answer: { type: "numeric", value: 0.09375 }, difficulty: 2 },
    { title: r`Intervalle obtenu après deux itérations`, prompt: r`On applique la dichotomie à $f(x) = x^2 - 2$ sur $[1\,;\,2]$. On rappelle que $f(1) = -1 < 0$ et $f(2) = 2 > 0$. Quel intervalle obtient-on après deux itérations complètes de l'algorithme ?`, type: "qcm", options: [r`$[1{,}25\,;\,1{,}5]$`, r`$[1\,;\,1{,}25]$`, r`$[1{,}5\,;\,2]$`, r`$[1{,}25\,;\,2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Propriétés de la boucle de dichotomie`, prompt: r`Parmi les affirmations suivantes sur l'algorithme de dichotomie, lesquelles sont vraies ?`, type: "multi", options: [r`Chaque passage dans la boucle divise la largeur de l'intervalle par $2$.`, r`L'algorithme conserve toujours la moitié gauche de l'intervalle.`, r`Si $f(a)f(m) \le 0$, on remplace $b$ par $m$.`, r`La boucle s'arrête lorsque la largeur $b-a$ devient inférieure ou égale à $eps$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Nombre d'itérations pour une précision donnée`, prompt: r`Vrai ou faux : pour obtenir une largeur d'intervalle inférieure ou égale à $10^{-3}$ en partant de $[1\,;\,4]$, $11$ itérations de dichotomie suffisent. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Encadrement après trois itérations pour $x^3+2x-5$`, prompt: r`On applique la dichotomie à $f(x) = x^3 + 2x - 5$ sur $[1\,;\,2]$. On vérifie que $f(1) = -2 < 0$ et $f(2) = 7 > 0$. Quel intervalle obtient-on après trois itérations complètes ?`, type: "qcm", options: [r`$[1{,}25\,;\,1{,}5]$`, r`$[1\,;\,1{,}375]$`, r`$[1{,}375\,;\,1{,}5]$`, r`$[1{,}25\,;\,1{,}375]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Itérations nécessaires sur un intervalle de largeur cinq`, prompt: r`On cherche une racine d'une fonction continue $f$ sur $[2\,;\,7]$ avec la méthode de dichotomie et la précision $\varepsilon = 0{,}05$. Quel est le nombre minimal d'itérations pour que la largeur de l'intervalle final soit inférieure ou égale à $\varepsilon$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Invariants conservés au fil des itérations`, prompt: r`Soit $f$ une fonction continue et strictement croissante sur $[a\,;\,b]$, avec $f(a) < 0 < f(b)$. On note $\alpha$ l'unique solution de $f(x)=0$ dans $[a\,;\,b]$ et on applique la dichotomie. Quelles propriétés sont conservées à chaque itération ?`, type: "multi", options: [r`L'intervalle courant contient toujours $\alpha$.`, r`Aux bornes de l'intervalle courant, on a toujours $f(a)f(b) \le 0$.`, r`Le milieu $m$ est toujours une racine exacte de $f$.`, r`La largeur de l'intervalle courant est divisée par $4$ à chaque itération.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Milieu calculé à la quatrième itération`, prompt: r`On applique la dichotomie à $f(x) = x^2 - 3$ sur l'intervalle $[1\,;\,2]$. Quelle est la valeur de $m$ calculée à la quatrième itération, c'est-à-dire le milieu de l'intervalle obtenu après trois itérations ?`, type: "numeric", answer: { type: "numeric", value: 1.6875 }, difficulty: 3 },
    { title: r`Itérations supplémentaires selon la largeur initiale`, prompt: r`Léa et Hugo appliquent la dichotomie avec la même précision $\varepsilon = 10^{-2}$. Léa part de l'intervalle $[0\,;\,1]$ et Hugo part de l'intervalle $[0\,;\,5]$. Combien d'itérations supplémentaires Hugo doit-il effectuer au minimum par rapport à Léa ?`, type: "qcm", options: [r`une seule itération supplémentaire`, r`deux itérations supplémentaires`, r`trois itérations supplémentaires`, r`quatre itérations supplémentaires`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Largeur finale après le nombre minimal d'itérations`, prompt: r`On applique la dichotomie à $f(x) = x^3 - 2x - 5$ sur $[2\,;\,3]$ avec $\varepsilon = 0{,}03$. On effectue le nombre minimal d'itérations garantissant une largeur finale inférieure ou égale à $\varepsilon$. Quelle est alors la largeur exacte de l'intervalle obtenu ?`, type: "numeric", answer: { type: "numeric", value: 0.015625 }, difficulty: 4 },
    { title: r`Pourquoi la boucle de dichotomie se termine`, prompt: r`Soit $f$ continue sur $[a\,;\,b]$ avec $f(a)f(b) \le 0$, et $\varepsilon > 0$. Pourquoi l'algorithme de dichotomie s'arrête-t-il toujours au bout d'un nombre fini d'itérations ?`, type: "qcm", options: [r`Parce que $f$ est strictement monotone sur $[a\,;\,b]$.`, r`Parce que la largeur est divisée par $2$ à chaque passage et tend vers $0$.`, r`Parce que le nombre d'itérations est fixé à $10$ dans l'algorithme.`, r`Parce que le milieu $m$ finit toujours par être une racine exacte de la fonction $f$ sur $[a\,;\,b]$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Borne inférieure de l'intervalle final`, prompt: r`On applique la dichotomie à $f(x) = x^2 - 2$ sur $[1\,;\,2]$ avec $\varepsilon = 0{,}2$. On effectue le nombre minimal d'itérations pour que la largeur finale soit inférieure ou égale à $0{,}2$. Quelle est la borne inférieure de l'intervalle final ?`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 4 },
    { title: r`Quand le milieu est une racine exacte`, prompt: r`On applique la dichotomie à $f(x) = x^2 + x - 2$ sur $[0\,;\,2]$ avec $\varepsilon = 0{,}1$. On effectue le nombre minimal d'itérations pour que la largeur finale soit inférieure ou égale à $0{,}1$. Quelle est la valeur de $a$ renvoyée par l'algorithme ?`, type: "numeric", answer: { type: "numeric", value: 0.9375 }, difficulty: 5 },
    { title: r`Retrouver la borne initiale à partir de l'arrêt`, prompt: r`Une fonction continue $f$ vérifie $f(1)f(b) < 0$ et on lui applique la dichotomie sur $[1\,;\,b]$ avec une précision $\varepsilon > 0$. L'algorithme s'arrête après exactement $6$ itérations et la largeur de l'intervalle final vaut exactement $0{,}25$. Quelle est la valeur de $b$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`Étude complète de $x^3+2x-1$ sur $[0\,;\,1]$`, prompt: r`On considère la fonction $f(x) = x^3 + 2x - 1$ sur $[0\,;\,1]$, qui vérifie $f(0) = -1$ et $f(1) = 2$. On note $\alpha$ l'unique solution de $f(x)=0$ dans $[0\,;\,1]$. On applique la dichotomie avec $\varepsilon = 0{,}1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f$ est strictement croissante sur $[0\,;\,1]$, ce qui garantit l'unicité de $\alpha$.`, r`Il faut exactement $4$ itérations pour que la largeur de l'intervalle devienne inférieure ou égale à $0{,}1$.`, r`Après ces $4$ itérations, l'intervalle final est $[0{,}375\,;\,0{,}5]$.`, r`Après ces $4$ itérations, on a $0{,}4375 \le \alpha \le 0{,}5$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Dichotomie sur une fonction strictement décroissante`, prompt: r`On applique la dichotomie à $f(x) = 5 - x^2$ sur $[0\,;\,3]$ avec $\varepsilon = 0{,}125$. On effectue le nombre minimal d'itérations pour que la largeur finale soit inférieure ou égale à $0{,}125$. Quelle est la borne inférieure $a$ de l'intervalle final ?`, type: "numeric", answer: { type: "numeric", value: 2.15625 }, difficulty: 6 },
  ],
  "1re-python-p4-s4": [
    { title: r`Première itération de Newton pour x au carré moins 3`, prompt: r`On applique la méthode de Newton à la fonction $f$ définie par $f(x)=x^2-3$, en partant de $x_0=2$. On rappelle que $f'(x)=2x$. Calculer $x_1$.`, type: "numeric", answer: { type: "numeric", value: 1.75 }, difficulty: 1 },
    { title: r`Équation de la tangente utilisée par la méthode de Newton`, prompt: r`Soit $f$ une fonction dérivable et $x_n$ un réel. La tangente à la courbe de $f$ au point d'abscisse $x_n$ a pour équation :`, type: "qcm", options: [r`$y=f'(x_n)(x-x_n)$`, r`$y=f(x_n)+f'(x_n)(x-x_n)$`, r`$y=f'(x_n)+f(x_n)(x-x_n)$`, r`$y=f(x_n)-f'(x_n)(x-x_n)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nom de la convergence de la méthode de Newton`, prompt: r`Pour une fonction $f$ dérivable, la suite de Newton est définie par $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$. Lorsqu'elle converge, chaque itération double à peu près le nombre de décimales exactes. Comment qualifie-t-on ce type de convergence ? Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["quadratique"] }, difficulty: 1 },
    { title: r`Itération de Newton pour la fonction cube`, prompt: r`Soit $f(x)=x^3$. En utilisant la formule de Newton $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$, exprimer $x_{n+1}$ en fonction de $x_n$ sous forme simplifiée.`, type: "expression", answer: { type: "expression", expected: "2*x/3", variable: "x" }, difficulty: 1 },
    { title: r`Fonction d'itération de Newton pour un trinôme`, prompt: r`Soit $f(x)=x^2-4x$. On définit la fonction d'itération de Newton par $g(x)=x-\frac{f(x)}{f'(x)}$. Exprimer $g(x)$ sous la forme d'un quotient simplifié.`, type: "expression", answer: { type: "expression", expected: "x^2/(2*x-4)", variable: "x" }, difficulty: 2 },
    { title: r`Newton appliqué à x au carré plus 1`, prompt: r`On applique la méthode de Newton à $f(x)=x^2+1$, qui ne s'annule sur aucun réel, en partant de $x_0=1$. Que se passe-t-il ?`, type: "qcm", options: [r`La suite converge vers $0$.`, r`Le calcul échoue dès la première itération car $f'(1)=0$.`, r`On obtient $x_1=0$, puis le calcul échoue car $f'(0)=0$.`, r`La suite converge vers $\sqrt{-1}$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Affirmations vraies sur la méthode de Newton`, prompt: r`Parmi les affirmations suivantes concernant la méthode de Newton, lesquelles sont vraies ?`, type: "multi", options: [r`La méthode converge pour tout point de départ $x_0$.`, r`À chaque étape, il faut que $f'(x_n)$ soit non nul.`, r`On peut arrêter les itérations lorsque $\lvert f(x_n)\rvert \le \varepsilon$.`, r`La méthode exige de connaître la dérivée de $f$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Lecture d'un programme de Newton pour un cube`, prompt: r`On considère la fonction Python ci-dessous, où $f(x)=x^3-2$ et $df(x)=3x^2$.

[code]
def newton(f, df, x0, n):
    approx = [x0]
    for k in range(n):
        x = approx[-1]
        approx.append(x - f(x) / df(x))
    return approx
[/code]

On appelle newton(f, df, 1, 2). Quelle est la valeur de approx[-1], arrondie au centième ?`, type: "numeric", answer: { type: "numeric", value: 1.26, tolerance: 0.005 }, difficulty: 2 },
    { title: r`Deuxième itération de Newton pour racine de 5`, prompt: r`On applique la méthode de Newton à $f(x)=x^2-5$ en partant de $x_0=2$. Calculer $x_2$ et donner sa valeur arrondie au dix-millième.`, type: "numeric", answer: { type: "numeric", value: 2.2361, tolerance: 0.00005 }, difficulty: 3 },
    { title: r`Newton ou dichotomie : quelle comparaison ?`, prompt: r`On compare la méthode de Newton et la méthode de dichotomie pour approcher une racine d'une fonction $f$ dérivable. Quelle affirmation est correcte ?`, type: "qcm", options: [r`La dichotomie converge toujours plus vite que Newton.`, r`Newton gagne un seul bit par étape, tandis que la dichotomie double le nombre de décimales exactes.`, r`Newton n'a besoin que du signe de $f$ aux bornes de l'intervalle.`, r`Newton est locale et exige la dérivée ; la dichotomie converge toujours sous l'hypothèse de changement de signe.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Situations où la méthode de Newton échoue`, prompt: r`Dans laquelle ou lesquelles des situations suivantes la méthode de Newton peut-elle échouer ou ne pas s'appliquer ?`, type: "multi", options: [r`$f'(x_n)=0$ à une étape du calcul.`, r`$f$ n'admet aucune racine réelle.`, r`Le point de départ $x_0$ est trop éloigné de la racine cherchée.`, r`$f$ est dérivable et $f'(x_0)\ne 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Liste trop longue à cause de range n plus 1`, prompt: r`Un élève veut obtenir la liste des termes $x_0, x_1, \dots, x_3$ avec la méthode de Newton. Il écrit le programme ci-dessous.

[code]
def newton(f, df, x0, n):
    approx = [x0]
    for k in range(n + 1):
        x = approx[-1]
        approx.append(x - f(x) / df(x))
    return approx
[/code]

Il appelle newton(f, df, 2, 3). Combien de termes la liste renvoyée contient-elle ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Erreur d'itération de Newton pour racine de a`, prompt: r`Soit $a>0$, $f(x)=x^2-a$ et la suite de Newton $x_{n+1}=\frac{1}{2}\left(x_n+\frac{a}{x_n}\right)$ avec $x_n\ne 0$. On pose $e_n=x_n-\sqrt{a}$. Quelle égalité est vraie pour tout $n$ ?`, type: "qcm", options: [r`$e_{n+1}=\dfrac{e_n^2}{2x_n}$`, r`$e_{n+1}=\dfrac{e_n}{2}$`, r`$e_{n+1}=\dfrac{e_n^2}{2\sqrt{a}}$`, r`$e_{n+1}=e_n^2-\sqrt{a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Deuxième itération de Newton pour un polynôme cubique`, prompt: r`On applique la méthode de Newton à $f(x)=x^3-x-1$ en partant de $x_0=1$. Calculer $x_2$ et donner sa valeur arrondie au dix-millième.`, type: "numeric", answer: { type: "numeric", value: 1.3478, tolerance: 0.00005 }, difficulty: 4 },
    { title: r`Fonction d'itération de Newton pour x cube moins 3x plus 1`, prompt: r`Soit $f(x)=x^3-3x+1$. La fonction d'itération de Newton est $g(x)=x-\frac{f(x)}{f'(x)}$. Exprimer $g(x)$ sous la forme d'un quotient de polynômes.`, type: "expression", answer: { type: "expression", expected: "(2*x^3-1)/(3*x^2-3)", variable: "x" }, difficulty: 4 },
    { title: r`Propriétés des itérées de Newton pour racine de 7`, prompt: r`Soit $f(x)=x^2-7$ et $x_0=3$. On pose $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$x_1=\frac{8}{3}$.`, r`$x_2=\frac{127}{48}$.`, r`Pour tout $n$, $x_n>\sqrt{7}$.`, r`La suite $(x_n)$ est croissante.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Un cycle de période 2 pour la méthode de Newton`, prompt: r`On applique la méthode de Newton à $f(x)=x^3-2x+2$ en partant de $x_0=0$. On note $x_n$ les termes successifs. Calculer $x_1$ et $x_2$, puis en déduire la valeur de $x_{2026}$.`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Nombre d'itérations pour atteindre une précision donnée`, prompt: r`On applique la méthode de Newton à $f(x)=x^2-2$ en partant de $x_0=2$. On arrête les calculs dès que $\lvert f(x_n)\rvert \le 10^{-6}$. Combien d'itérations faut-il effectuer pour atteindre ce seuil pour la première fois ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Étude complète et deuxième itération de Newton`, prompt: r`Soit $f(x)=x^3+x-1$ définie sur $\mathbb{R}$. 1. Justifier que $f$ est strictement croissante sur $\mathbb{R}$ et que l'équation $f(x)=0$ admet une unique solution $\alpha$ dans $]0\,;\,1[$. 2. On applique la méthode de Newton avec $x_0=1$. Calculer $x_1$, puis $x_2$ sous forme de fraction irréductible. Donner la valeur exacte de $x_2$.`, type: "numeric", answer: { type: "numeric", value: 0.686046511627907, tolerance: 0.0005 }, difficulty: 6 },
    { title: r`Newton contre dichotomie : écart du nombre d'itérations`, prompt: r`On veut approcher $\alpha=\sqrt{2}$, racine de $f(x)=x^2-2$ sur $[1\,;\,2]$. D'une part, on applique la méthode de Newton avec $x_0=1$ et on s'arrête dès que $\lvert f(x_n)\rvert \le 10^{-3}$. D'autre part, on applique la dichotomie sur $[1\,;\,2]$ jusqu'à obtenir un intervalle de largeur inférieure ou égale à $10^{-3}$. De combien d'itérations la dichotomie a-t-elle besoin de plus que la méthode de Newton ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "1re-python-p5-s0": [
    { title: r`Intervalle de random.random()`, prompt: r`La fonction random.random() renvoie un réel $U$ dans $[0\,;\,1[$. Quelle est la probabilité que $U$ appartienne à l'intervalle $[0{,}3\,;\,0{,}8[$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 1 },
    { title: r`Valeurs renvoyées par random.randint(1, 4)`, prompt: r`En Python, que renvoie l'appel random.randint(1, 4) ?`, type: "qcm", options: [r`un entier pair choisi uniformément parmi $2$ et $4$`, r`un entier choisi uniformément parmi $1, 2, 3, 4$`, r`un réel choisi uniformément dans l'intervalle $[1\,;\,4]$`, r`un entier choisi uniformément parmi $1, 2, 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Rôle de la graine fixée par random.seed`, prompt: r`On fixe la graine grâce à l'instruction random.seed(42), puis on exécute deux fois le même programme qui affiche les valeurs $U_1, U_2, \ldots$ issues de random.random(). Obtient-on la même suite de nombres ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Tirage uniforme avec random.choice`, prompt: r`On considère la liste $L = [4, 7, 9, 12, 15]$. Quelle est la probabilité que l'appel random.choice(L) renvoie l'entier $9$ ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 1 },
    { title: r`Simuler un événement et son complément`, prompt: r`On simule un événement $A$ de probabilité $0{,}65$ par le test random.random() < 0.65. Quelle est la probabilité que $A$ ne se réalise pas ?`, type: "numeric", answer: { type: "numeric", value: 0.35 }, difficulty: 2 },
    { title: r`Lire une branche elif dans un tirage à seuils`, prompt: r`On considère le programme suivant :
[code]
def simule():
    u = random.random()
    if u < 0.3:
        return 2
    elif u < 0.8:
        return 4
    else:
        return 9
[/code]
Quelle est la probabilité que simule() renvoie 4 ?`, type: "qcm", options: [r`$0{,}8$`, r`$0{,}3$`, r`$0{,}5$`, r`$0{,}2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Espérance d'une variable simulée par seuils`, prompt: r`Le programme suivant simule une variable aléatoire $X$ :
[code]
def simule_X():
    u = random.random()
    if u < 0.1:
        return -2
    elif u < 0.55:
        return 3
    else:
        return 8
[/code]
Calculer l'espérance $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 4.75 }, difficulty: 2 },
    { title: r`Somme de deux dés simulés par random.randint`, prompt: r`On note $D_1$ et $D_2$ les résultats de deux appels indépendants à random.randint(1, 6), et on pose $X = D_1 + D_2$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$X$ peut prendre les valeurs $2, 3, \ldots, 12$.`, r`La probabilité que $X = 2$ vaut $\dfrac{1}{36}$.`, r`La probabilité que $X = 7$ vaut $\dfrac{1}{12}$.`, r`La probabilité que $X$ soit un nombre pair vaut $\dfrac{1}{2}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Loi d'un tirage par random.choice avec répétitions`, prompt: r`On considère la liste $L = [1, 1, 2, 3, 3, 3]$. On exécute random.choice(L) et on note $X$ la valeur obtenue. Quelle est la loi de $X$ ?`, type: "qcm", options: [r`$P(X=1)=\dfrac{1}{6}$, $P(X=2)=\dfrac{1}{6}$, $P(X=3)=\dfrac{1}{2}$`, r`$P(X=1)=\dfrac{1}{3}$, $P(X=2)=\dfrac{1}{6}$, $P(X=3)=\dfrac{1}{2}$`, r`$P(X=1)=\dfrac{1}{3}$, $P(X=2)=\dfrac{1}{3}$, $P(X=3)=\dfrac{1}{3}$`, r`$P(X=1)=\dfrac{1}{2}$, $P(X=2)=\dfrac{1}{6}$, $P(X=3)=\dfrac{1}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trouver un seuil à partir de l'espérance`, prompt: r`Soit $a$ un réel tel que $0{,}2 \le a \le 1$. Le programme suivant simule une variable aléatoire $X$ :
[code]
def simule_X():
    u = random.random()
    if u < 0.2:
        return 2
    elif u < a:
        return 5
    else:
        return 11
[/code]
On sait que $E(X) = 6{,}2$. Déterminer la valeur de $a$.`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 3 },
    { title: r`Comparer plusieurs façons de simuler un événement`, prompt: r`On souhaite simuler un événement $A$ de probabilité $0{,}4$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le test random.random() < 0.4 simule $A$.`, r`Le test random.random() >= 0.6 simule aussi $A$.`, r`La probabilité que $A$ ne se réalise pas vaut $0{,}6$.`, r`Le test random.randint(0, 4) == 0 simule $A$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Deux tirages indépendants distincts`, prompt: r`On note $X_1$ et $X_2$ deux entiers obtenus par deux appels indépendants à random.randint(1, 4). Quelle est la probabilité que $X_1$ et $X_2$ soient distincts ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 3 },
    { title: r`Choisir une liste pour random.choice`, prompt: r`On veut simuler une variable $X$ prenant les valeurs $2$, $5$ et $9$ avec les probabilités respectives $\dfrac{1}{4}$, $\dfrac{1}{2}$ et $\dfrac{1}{4}$ à l'aide de random.choice(L), où $L$ est une liste de $8$ éléments. Quelle liste convient ?`, type: "qcm", options: [r`$[2, 2, 2, 5, 5, 9, 9, 9]$`, r`$[2, 5, 5, 5, 9, 9, 9, 9]$`, r`$[2, 2, 5, 5, 5, 5, 9, 9]$`, r`$[2, 2, 5, 5, 9, 9, 9, 9]$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Analyser un programme à quatre issues`, prompt: r`Le programme suivant simule une variable aléatoire $X$ :
[code]
def simule():
    u = random.random()
    if u < 0.2:
        return -1
    elif u < 0.45:
        return 0
    elif u < 0.8:
        return 2
    else:
        return 5
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(X=0) = 0{,}45$`, r`$P(X=2) = 0{,}35$`, r`$E(X) = 1{,}5$`, r`$P(X \le 0) = 0{,}45$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Espérance en fonction d'un seuil variable`, prompt: r`Soit $p$ un réel tel que $0{,}2 \le p \le 1$. Le programme suivant simule une variable aléatoire $X$ :
[code]
def simule_X():
    u = random.random()
    if u < 0.2:
        return -3
    elif u < p:
        return 4
    else:
        return 9
[/code]
Exprimer $E(X)$ en fonction de $p$.`, type: "expression", answer: { type: "expression", expected: "7.6-5*p", variable: "p" }, difficulty: 4 },
    { title: r`Probabilité conditionnelle avec deux dés simulés`, prompt: r`On simule deux dés indépendants à l'aide de deux appels à random.randint(1, 6), et on note $S$ la somme des deux résultats. Sachant que $S \ge 10$, quelle est la probabilité que $S = 12$ ? Donner l'arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 0.17, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Tirage en deux étapes dépendantes`, prompt: r`On tire d'abord un entier $N$ avec random.randint(1, 3), puis on tire un entier $M$ avec random.randint(1, N). Quelle est la probabilité que $M = 1$ ? Donner l'arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 0.61, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Écart entre deux dés simulés`, prompt: r`On pose $D = \lvert D_1 - D_2 \rvert$, où $D_1$ et $D_2$ sont deux entiers indépendants tirés par random.randint(1, 6). Calculer l'espérance $E(D)$ et donner l'arrondi au centième.`, type: "numeric", answer: { type: "numeric", value: 1.94, tolerance: 0.005 }, difficulty: 5 },
    { title: r`Analyser un programme de simulation complet`, prompt: r`Le programme suivant simule une variable aléatoire $X$ :
[code]
def simule():
    u = random.random()
    if u < 0.15:
        return 1
    elif u < 0.4:
        return 2
    elif u < 0.75:
        return 5
    else:
        return 8
[/code]
Quelle affirmation est vraie ?`, type: "qcm", options: [r`$E(X) = 4{,}4$ et $P(X=2) = 0{,}25$`, r`$P(X=5) = 0{,}75$ et $E(X) = 4{,}4$`, r`$P(X \le 2) = 0{,}4$ et $E(X) = 4{,}15$`, r`$P(X \ge 5) = 0{,}35$ et $E(X) = 4{,}4$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Synthèse : seuils, espérance et graine`, prompt: r`On note $X$ la valeur renvoyée par la fonction simule() du programme suivant :
[code]
import random
random.seed(2026)

def simule():
    u = random.random()
    if u < 0.1:
        return -2
    elif u < 0.6:
        return 1
    elif u < 0.85:
        return 4
    else:
        return 7
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$P(X = 1) = 0{,}6$`, r`$P(X \ge 4) = 0{,}4$`, r`$E(X) = 2{,}35$`, r`Deux exécutions complètes du programme avec la même graine donnent la même valeur de $X$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
  ],
  "1re-python-p5-s1": [
    { title: r`Moyenne empirique d'un échantillon de cinq valeurs`, prompt: r`On a observé l'échantillon suivant : $(4\,;\,8\,;\,6\,;\,10\,;\,7)$. Calculer la moyenne empirique $\bar{x}$ de cet échantillon.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Espérance de la moyenne de 50 variables`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)=2{,}5$. On note $\bar{X}_{50}$ la moyenne de $50$ variables aléatoires indépendantes et de même loi que $X$. Que vaut $E(\bar{X}_{50})$ ?`, type: "qcm", options: [r`$0{,}05$`, r`$2{,}5$`, r`$50$`, r`$125$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Taille de l'échantillon pour diviser l'erreur par dix`, prompt: r`Les fluctuations de la moyenne empirique $\bar{X}_n$ autour de $E(X)$ sont de l'ordre de $\frac{\sigma}{\sqrt{n}}$, où $\sigma$ est l'écart type de $X$. Par quel nombre faut-il multiplier la taille $n$ de l'échantillon pour que l'erreur typique $\frac{\sigma}{\sqrt{n}}$ soit divisée par $10$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Moyenne empirique nécessairement égale à l'espérance ?`, prompt: r`Vrai ou faux : pour une variable $X$ telle que $E(X)=3{,}2$, la moyenne empirique $\bar{x}$ d'un échantillon de taille $5$ est nécessairement égale à $3{,}2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Moyenne calculée par un programme Python`, prompt: r`On considère le programme Python suivant :

[code]
L = [k**2 for k in range(1, 5)]
m = sum(L) / len(L)
[/code]

Quelle valeur prend la variable $m$ ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 2 },
    { title: r`Retrouver la somme des valeurs à partir de la moyenne`, prompt: r`Un échantillon de $40$ valeurs a pour moyenne empirique $12{,}5$. Quelle est la somme de ces $40$ valeurs ?`, type: "qcm", options: [r`$0{,}3125$`, r`$52{,}5$`, r`$480$`, r`$500$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Propriétés de la moyenne des variables X_k`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)$ et $X_1,\dots,X_n$ des variables indépendantes de même loi que $X$. On note $\bar{X}_n=\frac{1}{n}\sum_{k=1}^{n}X_k$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$E(\bar{X}_n)=E(X)$ pour tout entier $n\ge 1$.`, r`La variable $\bar{X}_n$ est toujours égale à $E(X)$.`, r`La moyenne empirique $\bar{x}$ est une estimation sans biais de $E(X)$.`, r`La moyenne théorique $E(X)$ dépend de l'échantillon simulé.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Écart typique de la moyenne de 100 lancers d'un dé`, prompt: r`On lance $100$ fois de suite un dé équilibré, de façon indépendante, et on note $\bar{X}_{100}$ la moyenne des résultats obtenus. Pour un dé équilibré, $E(X)=3{,}5$ et $\sigma=\sqrt{\frac{35}{12}}\approx 1{,}71$. Donner une valeur approchée de l'écart typique $\frac{\sigma}{\sqrt{100}}$ arrondie au millième.`, type: "numeric", answer: { type: "numeric", value: 0.171, tolerance: 0.0005 }, difficulty: 2 },
    { title: r`Effet de la multiplication de la taille par neuf`, prompt: r`Soit $X$ une variable aléatoire d'écart type $\sigma>0$. On note $\bar{X}_n$ la moyenne de $n$ variables indépendantes de même loi que $X$. On remplace la taille $n$ de l'échantillon par $9n$. L'écart typique $\frac{\sigma}{\sqrt{n}}$ est alors :`, type: "qcm", options: [r`divisé par $9$`, r`multiplié par $3$`, r`divisé par $3$`, r`divisé par $81$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Moyenne empirique d'un dé à partir des effectifs`, prompt: r`On simule $250$ lancers indépendants d'un dé à six faces. Les effectifs observés sont : $34$ fois le $1$, $40$ fois le $2$, $45$ fois le $3$, $45$ fois le $4$, $45$ fois le $5$ et $41$ fois le $6$. Calculer la moyenne empirique $\bar{x}$ de cet échantillon.`, type: "numeric", answer: { type: "numeric", value: 3.6 }, difficulty: 3 },
    { title: r`Moyenne d'un échantillon dépendant d'un paramètre`, prompt: r`Soit $t$ un nombre réel. On considère l'échantillon $(3t\,;\,5t-6\,;\,t+8\,;\,3t+2)$. Exprimer la moyenne empirique de cet échantillon en fonction de $t$.`, type: "expression", answer: { type: "expression", expected: "3*t+1", variable: "t" }, difficulty: 3 },
    { title: r`Loi des grands nombres et fluctuations`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)$ et d'écart type $\sigma$. Pour $n$ grand, on considère la moyenne $\bar{X}_n$ de $n$ variables indépendantes de même loi que $X$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $n$ très grand, $\bar{X}_n$ est exactement égale à $E(X)$.`, r`Les fluctuations de $\bar{X}_n$ autour de $E(X)$ sont de l'ordre de $\frac{\sigma}{\sqrt{n}}$.`, r`La moyenne théorique $E(X)$ dépend de la taille $n$ de l'échantillon.`, r`Quand $n$ devient grand, $\bar{X}_n$ se rapproche de $E(X)$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Taille minimale pour une erreur typique donnée`, prompt: r`Un jeu attribue à chaque partie un nombre de points $X$ d'espérance $E(X)=50$ et d'écart type $\sigma=4$. Un joueur enregistre la moyenne $\bar{X}_n$ de $n$ parties indépendantes. On veut que l'écart typique $\frac{\sigma}{\sqrt{n}}$ soit inférieur ou égal à $0{,}1$. Quel est le plus petit entier $n$ qui convient ?`, type: "numeric", answer: { type: "numeric", value: 1600 }, difficulty: 4 },
    { title: r`Interpréter une simulation qui se stabilise`, prompt: r`On dispose d'une fonction Python qui simule $n$ valeurs indépendantes d'une variable $X$ de loi inconnue, puis renvoie leur moyenne. Trois appels donnent : $3{,}12$ pour $n=100$, $3{,}29$ pour $n=1\,000$ et $3{,}318$ pour $n=10\,000$. Quelle conclusion est la plus pertinente ?`, type: "qcm", options: [r`La moyenne empirique se stabilise vers $3{,}3$ environ, ce qui est une estimation de $E(X)$.`, r`On a $E(X)=3{,}12$ car c'est la valeur obtenue pour le plus petit échantillon.`, r`La moyenne empirique diminue nettement quand $n$ augmente.`, r`On ne peut rien dire car la loi de $X$ est inconnue.`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Moyenne en degrés Fahrenheit`, prompt: r`Un relevé de températures en degrés Celsius a pour moyenne $\bar{x}$. Chaque température $x_i$ est convertie en degrés Fahrenheit par la formule $f_i=1{,}8\,x_i+32$. Exprimer la moyenne $\bar{f}$ des températures en degrés Fahrenheit en fonction de $\bar{x}$.`, type: "expression", answer: { type: "expression", expected: "1.8*x+32", variable: "x" }, difficulty: 4 },
    { title: r`Analyser un programme d'estimation`, prompt: r`On considère la fonction Python suivante :

[code]
def estimation(n):
    L = [simule_X() for k in range(n)]
    return sum(L) / len(L)
[/code]

Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La fonction renvoie la moyenne empirique d'un échantillon de taille $n$.`, r`La valeur renvoyée est une estimation de $E(X)$.`, r`La valeur renvoyée est toujours égale à $E(X)$.`, r`Si l'on augmente $n$, la valeur renvoyée a tendance à se stabiliser vers $E(X)$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Espérance d'un estimateur pondéré`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)=7$ et $X_1,X_2,X_3,X_4$ des variables indépendantes de même loi que $X$. On pose $T=\frac{1}{10}\sum_{k=1}^{4}k\,X_k$. Calculer $E(T)$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Moyenne après retrait d'une valeur`, prompt: r`Un échantillon de $5$ valeurs a pour moyenne empirique $\bar{x}$. On retire de cet échantillon une valeur égale à $2\bar{x}$. Exprimer la moyenne empirique des $4$ valeurs restantes en fonction de $\bar{x}$.`, type: "expression", answer: { type: "expression", expected: "0.75*x", variable: "x" }, difficulty: 5 },
    { title: r`Masse moyenne de deux lots réunis`, prompt: r`Une usine contrôle deux lots de pièces. Le lot A comporte $120$ pièces de masse moyenne $51{,}2$ g ; le lot B comporte $80$ pièces de masse moyenne $48{,}7$ g. On réunit les deux lots pour former un échantillon unique. Calculer la masse moyenne, en grammes, de l'échantillon réuni.`, type: "numeric", answer: { type: "numeric", value: 50.2 }, difficulty: 6 },
    { title: r`Estimateur divisé par n moins un`, prompt: r`Soit $X$ une variable aléatoire d'espérance $E(X)=5$ et $X_1,\dots,X_n$ des variables indépendantes de même loi que $X$, avec $n\ge 2$. On pose $T_n=\frac{1}{n-1}\sum_{k=1}^{n}X_k$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$T_n$ est sans biais pour tout $n\ge 2$.`, r`$T_n$ est sans biais uniquement pour $n=2$.`, r`$E(T_n)=\frac{n}{n-1}\times 5$, donc $T_n$ surestime $E(X)$ en moyenne.`, r`$E(T_n)=\frac{n-1}{n}\times 5$, donc $T_n$ sous-estime $E(X)$ en moyenne.`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-python-p5-s2": [
    { title: r`Principe de la méthode de Monte-Carlo`, prompt: r`Pour estimer une grandeur déterministe $I$ par la méthode de Monte-Carlo, on l'écrit comme une espérance $I = E(Y)$ d'une variable aléatoire $Y$ que l'on sait simuler. On approxime alors $I$ par :`, type: "qcm", options: [r`la somme $Y_1 + Y_2 + \cdots + Y_n$ des $n$ copies`, r`la moyenne $\dfrac{1}{n}\sum_{k=1}^{n} Y_k$ des $n$ copies indépendantes`, r`le produit $Y_1 \times Y_2 \times \cdots \times Y_n$ des $n$ copies`, r`la valeur exacte $E(Y)$ sans effectuer de tirage`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Estimer pi avec 2000 points`, prompt: r`On tire $n = 2000$ points indépendants et uniformes dans le carré $[0\,;\,1]^2$. On constate que $N = 1575$ de ces points vérifient $x^2 + y^2 \le 1$. Quelle estimation de $\pi$ obtient-on par la méthode de Monte-Carlo ?`, type: "numeric", answer: { type: "numeric", value: 3.15 }, difficulty: 1 },
    { title: r`Probabilité de tomber dans le quart de disque`, prompt: r`On tire un point $(X\,;\,Y)$ uniformément et indépendamment dans le carré $[0\,;\,1]^2$. Quelle est la probabilité que ce point appartienne au quart de disque $x^2 + y^2 \le 1$ ?`, type: "qcm", options: [r`$\dfrac{\pi}{2}$`, r`$\dfrac{1}{4}$`, r`$\pi$`, r`$\dfrac{\pi}{4}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Fonction à moyenne pour intégrer x au cube`, prompt: r`Pour estimer $I = \int_0^1 x^3\,dx$ par la méthode de Monte-Carlo, on tire $U$ suivant la loi uniforme sur $[0\,;\,1[$ et on calcule la moyenne des $f(U_i)$. Quelle fonction $f(x)$ doit-on évaluer ? Donner l'expression de $f(x)$.`, type: "expression", answer: { type: "expression", expected: "x^3", variable: "x" }, difficulty: 1 },
    { title: r`Estimer pi avec 8000 points`, prompt: r`Une simulation de Monte-Carlo tire $n = 8000$ points indépendants et uniformes dans $[0\,;\,1]^2$. Exactement $N = 6280$ points tombent dans le quart de disque. Quelle estimation de $\pi$ cette simulation fournit-elle ?`, type: "numeric", answer: { type: "numeric", value: 3.14 }, difficulty: 2 },
    { title: r`Ordre de grandeur de l'erreur typique`, prompt: r`Lorsqu'on estime une grandeur par la méthode de Monte-Carlo avec $n$ tirages indépendants, l'erreur typique de l'estimation est de l'ordre de :`, type: "qcm", options: [r`$n$`, r`$\dfrac{1}{n}$`, r`$\dfrac{1}{\sqrt{n}}$`, r`$\sqrt{n}$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Les bons réflexes de l'algorithme d'estimation de pi`, prompt: r`Dans l'algorithme de Monte-Carlo qui estime $\pi$ avec $n$ points tirés dans $[0\,;\,1]^2$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Il faut tirer $x$ et $y$ par deux appels distincts à random.random().`, r`On peut écrire x = random.random() puis y = x sans modifier le résultat.`, r`Le point est dans le quart de disque si et seulement si $x \times x + y \times y \le 1$.`, r`La fonction estimation_pi(n) renvoie $4 \times \text{compteur} / n$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Réutiliser le même tirage pour x et y`, prompt: r`Vrai ou faux : pour estimer $\pi$, on peut se contenter d'un seul appel x = random.random() par point et poser $y = x$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Compléter la fonction d'estimation de pi`, prompt: r`On considère la fonction Python suivante, où random.random() renvoie un réel uniforme dans $[0\,;\,1[$ :

[code]
def estimation_pi(n):
    compteur = 0
    for k in range(n):
        x = random.random()
        y = random.random()
        if x*x + y*y <= 1:
            compteur = compteur + 1
    return ...
[/code]

Quelle instruction faut-il écrire à la place des pointillés pour que la fonction renvoie une estimation de $\pi$ ?`, type: "qcm", options: [r`$\text{return 4 * compteur / n}$`, r`$\text{return compteur / n}$`, r`$\text{return 4 * n / compteur}$`, r`$\text{return compteur / (4 * n)}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Estimer l'intégrale de la fonction exponentielle`, prompt: r`On estime $I = \int_0^1 e^x\,dx$ par la méthode de Monte-Carlo : on tire $n = 2000$ valeurs indépendantes $U_1, \dots, U_{2000}$ de loi uniforme sur $[0\,;\,1[$ et l'on calcule la moyenne des $e^{U_i}$. La simulation donne $\sum_{k=1}^{2000} e^{U_k} = 3435$. Quelle estimation de $I$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 1.7175 }, difficulty: 3 },
    { title: r`Estimer une intégrale par la moyenne des f(U_i)`, prompt: r`Soit $U$ une variable aléatoire de loi uniforme sur $[0\,;\,1[$ et $f$ une fonction continue. On tire $n$ valeurs indépendantes $U_1, \dots, U_n$ et on calcule la moyenne des $f(U_i)$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour $f(x)=x^2$, la moyenne des $f(U_i)$ estime $\dfrac{1}{3}$.`, r`La méthode donne la valeur exacte de l'intégrale dès que $n \ge 1000$.`, r`Pour $f(x)=e^x$, la moyenne des $f(U_i)$ estime $e-1$.`, r`La moyenne des $f(U_i)$ estime $\int_0^1 f(x)\,dx$ pour toute loi de $U$, pas seulement la loi uniforme.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Loi suivie par random.random()`, prompt: r`La fonction random.random() de Python renvoie une valeur $U$ appartenant à l'intervalle $[0\,;\,1[$. Quelle loi de probabilité suit $U$ ? Répondre en un mot.`, type: "short", answer: { type: "short", accepted: ["uniforme", "loi uniforme"] }, difficulty: 3 },
    { title: r`Nombre de tirages pour une erreur de 0,0005`, prompt: r`L'erreur typique d'une estimation de Monte-Carlo à $n$ tirages est de l'ordre de $1/\sqrt{n}$. Pour $n = 10\,000$ tirages, elle est d'environ $0{,}016$. Combien de tirages faut-il prévoir pour que l'erreur typique descende à environ $0{,}0005$ ?`, type: "numeric", answer: { type: "numeric", value: 10240000 }, difficulty: 4 },
    { title: r`Fonction à moyenne pour intégrer deux racine de x`, prompt: r`Pour estimer $I = \int_0^1 2\sqrt{x}\,dx$ par la méthode de Monte-Carlo, on tire $U$ suivant la loi uniforme sur $[0\,;\,1[$ et on calcule la moyenne des $f(U_i)$ pour $n$ tirages indépendants. Donner l'expression de la fonction $f(x)$ à évaluer.`, type: "expression", answer: { type: "expression", expected: "2*sqrt(x)", variable: "x" }, difficulty: 4 },
    { title: r`Diviser l'erreur typique par deux`, prompt: r`L'erreur typique d'une estimation de Monte-Carlo à $n$ tirages est de l'ordre de $1/\sqrt{n}$. Pour diviser cette erreur typique par $2$, par combien faut-il multiplier le nombre de tirages $n$ ?`, type: "qcm", options: [r`$2$`, r`$8$`, r`$100$`, r`$4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Analyser une simulation de pi avec 500 points`, prompt: r`Lors d'une simulation de la méthode de Monte-Carlo pour estimer $\pi$, on tire $n = 500$ points indépendants et uniformes dans le carré $[0\,;\,1]^2$. On observe que $N = 392$ points tombent dans le quart de disque. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'estimation de $\pi$ vaut $4 \times 392 / 500 = 3{,}136$.`, r`La fréquence des points tombés dans le quart de disque vaut $0{,}784$.`, r`L'estimation de $\pi$ vaut $392 / 500 = 0{,}784$.`, r`La fréquence $0{,}784$ est une estimation de $\dfrac{\pi}{4}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Erreur de tirage : poser y égal à x`, prompt: r`Dans la fonction d'estimation de $\pi$, on commet l'erreur de poser $y = x$ au lieu de tirer deux coordonnées indépendantes. Chaque point est donc de la forme $(x\,;\,x)$, où $x$ est tiré uniformément sur $[0\,;\,1]$. Vers quelle valeur l'estimation $4N/n$ converge-t-elle ? Donner l'arrondi au millième.`, type: "numeric", answer: { type: "numeric", value: 2.828, tolerance: 0.0005 }, difficulty: 5 },
    { title: r`Variante de Monte-Carlo avec le test x plus y inférieur à 1`, prompt: r`Dans une variante de la méthode de Monte-Carlo, on tire $n$ points $(X_i\,;\,Y_i)$ indépendants et uniformes dans $[0\,;\,1]^2$, et on compte ceux qui vérifient $X_i + Y_i \le 1$ au lieu de $X_i^2 + Y_i^2 \le 1$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Remplacer le test $x^2+y^2\le 1$ par $x+y\le 1$ revient à remplacer le quart de disque par un triangle d'aire $\dfrac{1}{2}$.`, r`Avec ce test, l'estimation $4N/n$ converge vers $2$.`, r`Avec ce test, l'estimation $4N/n$ converge toujours vers $\pi$.`, r`Le quart de disque et ce triangle ont la même aire.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Retrouver le nombre de points dans le quart de disque`, prompt: r`On exécute la fonction Python suivante avec $n = 5000$ tirages :

[code]
def estimation_pi(n):
    compteur = 0
    for k in range(n):
        x = random.random()
        y = random.random()
        if x*x + y*y <= 1:
            compteur = compteur + 1
    return 4 * compteur / n
[/code]

L'exécution renvoie $3{,}1456$. Combien de points sont tombés dans le quart de disque ?`, type: "numeric", answer: { type: "numeric", value: 3932 }, difficulty: 6 },
    { title: r`Précision et nombre de tirages : vrai ou faux`, prompt: r`On rappelle que pour $n = 10\,000$ tirages, l'erreur typique d'une estimation de Monte-Carlo de $\pi$ est d'environ $0{,}016$. Vrai ou faux : pour $n = 100$ tirages, l'erreur typique est d'environ $0{,}16$, et il suffit de $400$ tirages pour la diviser par $2$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 6 },
  ],
  "1re-python-p5-s3": [
    { title: r`Relation de récurrence de la méthode d'Euler`, prompt: r`Dans la méthode d'Euler appliquée à $y' = y$ avec $y(0) = 1$ et un pas $h$, quelle relation relie $y_{k+1}$ à $y_k$ ?`, type: "qcm", options: [r`$y_{k+1} = y_k + h$`, r`$y_{k+1} = y_k + y_k$`, r`$y_{k+1} = y_k + h\,y_k$`, r`$y_{k+1} = y_k - h\,y_k$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Premier pas d'Euler pour l'exponentielle`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ et un pas $h = 0{,}1$. On note $y_1$ la première valeur approchée obtenue après un pas. Quelle est la valeur exacte de $y_1$ ?`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 1 },
    { title: r`Nature géométrique de la suite d'Euler`, prompt: r`Vrai ou faux : dans la méthode d'Euler appliquée à $y' = y$ avec $y(0) = 1$ et un pas $h$, la suite $(y_k)$ est géométrique de raison $1 + h$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Expression explicite des valeurs d'Euler`, prompt: r`On considère la suite définie par $y_0 = 1$ et $y_{k+1} = (1 + h)y_k$. Quelle est l'expression de $y_k$ en fonction de $k$ et de $h$ ?`, type: "qcm", options: [r`$y_k = 1 + kh$`, r`$y_k = (1 + h)^k$`, r`$y_k = (1 + h)^k - 1$`, r`$y_k = (1 + k)h$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deuxième pas d'Euler avec un pas de 0,5`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ et un pas $h = 0{,}5$. On part de $y_0 = 1$, puis on calcule $y_1 = y_0 + h\,y_0$ et $y_2 = y_1 + h\,y_1$. Quelle est la valeur exacte de $y_2$ ?`, type: "numeric", answer: { type: "numeric", value: 2.25 }, difficulty: 2 },
    { title: r`Propriétés de la suite d'Euler sur l'intervalle [0, 1]`, prompt: r`On approche $e$ par la méthode d'Euler appliquée à $y' = y$ avec $y(0) = 1$ sur $[0, 1]$, avec $N$ pas de longueur $h = \frac{1}{N}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La valeur approchée finale est $y_N = \left(1 + \frac{1}{N}\right)^N$.`, r`Pour $N = 1000$, l'erreur $e - y_N$ vaut environ $0{,}0014$.`, r`Doubler le nombre de pas $N$ divise l'erreur par $4$.`, r`La ligne brisée d'Euler comporte $N + 1$ valeurs $y_0, y_1, \dots, y_N$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Valeur approchée de e avec dix pas`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ sur $[0, 1]$ en utilisant $N = 10$ pas égaux. Quelle valeur approchée de $e$ obtient-on ?`, type: "qcm", options: [r`$2{,}59$`, r`$2{,}72$`, r`$2{,}49$`, r`$2{,}67$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Troisième pas d'Euler avec un pas de 0,2`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ et un pas $h = 0{,}2$. La suite vérifie $y_0 = 1$ et $y_{k+1} = (1 + h)y_k$. Quelle est la valeur exacte de $y_3$ ?`, type: "numeric", answer: { type: "numeric", value: 1.728 }, difficulty: 2 },
    { title: r`Quatre pas d'Euler sur l'intervalle [0, 2]`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ sur l'intervalle $[0, 2]$, découpé en $N = 4$ pas égaux de longueur $h = 0{,}5$. Quelle est la valeur exacte de $y_4$ ?`, type: "numeric", answer: { type: "numeric", value: 5.0625 }, difficulty: 3 },
    { title: r`Comparaison de valeurs approchées de e`, prompt: r`Parmi les valeurs suivantes, laquelle est la plus proche de $\left(1 + \frac{1}{4}\right)^4$ ?`, type: "qcm", options: [r`$2{,}4883$`, r`$2{,}5937$`, r`$2{,}4414$`, r`$2{,}3704$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Erreur de la méthode d'Euler sur [0, 2]`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ sur $[0, 2]$ avec $N = 4$ pas égaux, et on note $y_4$ la valeur approchée finale. Sachant que $e^2 \approx 7{,}3891$, quelle est l'erreur $e^2 - y_4$ arrondie au centième ?`, type: "numeric", answer: { type: "numeric", value: 2.33, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Nombre de points et de segments de la ligne brisée d'Euler`, prompt: r`Sur un intervalle $[0, T]$, la méthode d'Euler avec $N$ pas construit une ligne brisée passant par les points $(x_k, y_k)$ pour $k = 0, 1, \dots, N$. Combien de points et de segments comporte cette ligne brisée ?`, type: "qcm", options: [r`$N$ points et $N$ segments`, r`$N$ points et $N - 1$ segments`, r`$N + 1$ points et $N + 1$ segments`, r`$N + 1$ points et $N$ segments`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Interprétation géométrique de la méthode d'Euler`, prompt: r`On approche la solution de $y' = y$ avec $y(0) = 1$ sur $[0, 1]$ par la méthode d'Euler avec $N$ pas. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La pente du segment reliant $(x_k, y_k)$ à $(x_{k+1}, y_{k+1})$ est égale à $y_k$.`, r`La ligne brisée d'Euler reste située sous la courbe de l'exponentielle.`, r`Lorsque $N$ tend vers l'infini, l'écart entre $y_N$ et $e$ tend vers $0$.`, r`La méthode donne la valeur exacte de $e$ dès que $N \ge 1000$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Erreur relative de la méthode d'Euler en pourcentage`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ sur $[0, 2]$ avec $N = 4$ pas égaux. On sait que $e^2 \approx 7{,}3891$ et que $y_4 = 5{,}0625$. Quelle est l'erreur relative $\frac{e^2 - y_4}{e^2}$ exprimée en pourcentage et arrondie à l'unité ?`, type: "numeric", answer: { type: "numeric", value: 31, tolerance: 0.5 }, difficulty: 4 },
    { title: r`Simuler un lancer de dé avec le module random`, prompt: r`En Python, on importe le module $\texttt{random}$ sans alias. Quelle instruction simule le lancer d'un dé équilibré à six faces et renvoie un entier compris entre $1$ et $6$ inclus ?`, type: "qcm", options: [r`$\texttt{random.randint(0, 6)}$`, r`$\texttt{random.randint(1, 6)}$`, r`$\texttt{random.randrange(6)}$`, r`$\texttt{random.random(1, 6)}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Quatre pas d'Euler sur l'intervalle [0, 3]`, prompt: r`On applique la méthode d'Euler à $y' = y$ avec $y(0) = 1$ sur l'intervalle $[0, 3]$, découpé en $N = 4$ pas égaux de longueur $h = 0{,}75$. Quelle est la valeur exacte de $y_4$ ?`, type: "numeric", answer: { type: "numeric", value: 9.37890625 }, difficulty: 4 },
    { title: r`Évolution de l'erreur quand on multiplie le nombre de pas par dix`, prompt: r`Pour la méthode d'Euler appliquée à $y' = y$ sur un intervalle fixé $[0, T]$, comment évolue l'erreur $e^T - y_N$ lorsqu'on multiplie le nombre de pas $N$ par $10$ ?`, type: "qcm", options: [r`Elle est multipliée par $10$.`, r`Elle est divisée par $100$.`, r`Elle reste inchangée.`, r`Elle est divisée par environ $10$.`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Méthode d'Euler pour l'équation y' = -y`, prompt: r`On applique la méthode d'Euler à l'équation différentielle $y' = -y$ avec la condition initiale $y(0) = 1$ et un pas $h = 0{,}25$. La suite vérifie $y_0 = 1$ et $y_{k+1} = y_k + h(-y_k)$. Quelle est la valeur exacte de $y_4$ ?`, type: "numeric", answer: { type: "numeric", value: 0.31640625 }, difficulty: 5 },
    { title: r`Propriétés générales de la méthode d'Euler sur [0, T]`, prompt: r`On approche $e^T$ par la méthode d'Euler appliquée à $y' = y$ avec $y(0) = 1$ sur $[0, T]$, avec $N$ pas égaux et $T > 0$ fixé. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La valeur approchée finale s'écrit $y_N = \left(1 + \frac{T}{N}\right)^N$.`, r`La suite $(y_k)$ est géométrique de raison $1 + \frac{T}{N}$.`, r`L'erreur $e^T - y_N$ tend vers $0$ lorsque $N$ tend vers l'infini.`, r`La méthode d'Euler donne la valeur exacte de $e^T$ pour tout entier $N \ge 1$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Simulation d'une expérience à trois issues`, prompt: r`En Python, $\texttt{random.random()}$ renvoie un réel $u$ de $[0, 1[$. On souhaite simuler une expérience à trois issues de probabilités respectives $0{,}2$, $0{,}3$ et $0{,}5$. La première issue est simulée lorsque $u < 0{,}2$. Quelle condition simule la deuxième issue, de probabilité $0{,}3$ ?`, type: "qcm", options: [r`$u < 0{,}3$`, r`$0{,}3 \le u < 0{,}5$`, r`$0{,}2 \le u < 0{,}5$`, r`$0{,}2 \le u < 0{,}3$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "1re-python-p6-s0": [
    { title: r`Accès valide sur une liste de longueur 5`, prompt: r`On considère la liste $L = [10, 20, 30, 40, 50]$, de longueur $5$. Parmi les accès suivants, lequel est valide et ne lève pas d'IndexError ?`, type: "qcm", options: [r`L[5]`, r`L[-5]`, r`L[-6]`, r`L[100]`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de valeurs engendrées par range(len(L))`, prompt: r`Soit la liste $L = [4, 9, 2, 7, 5, 1, 8, 3, 6]$. Combien de valeurs l'instruction range(len(L)) engendre-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Erreur levée par un indice égal à la longueur`, prompt: r`Soit $L$ une liste de longueur $n \ge 1$. Que provoque à l'exécution l'accès $L[n]$ ? Répondre par le nom de l'erreur.`, type: "short", answer: { type: "short", accepted: ["IndexError", "index error"] }, difficulty: 1 },
    { title: r`Dernière valeur de range(1, 10, 2)`, prompt: r`On considère l'instruction range(1, 10, 2). Elle engendre les entiers de la forme $1 + 2k$ strictement inférieurs à $10$. Quelle est la dernière valeur engendrée ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Effet d'une tranche dont la borne dépasse la taille`, prompt: r`On considère la liste $L = [6, 1, 9, 4]$. Que fait l'instruction $L[0:100]$ ?`, type: "qcm", options: [r`elle lève une IndexError, car la borne $100$ dépasse la taille de $L$`, r`elle renvoie une liste vide, car la borne $100$ est hors limites`, r`elle renvoie $[6, 1, 9, 4]$ sans lever d'erreur`, r`elle renvoie seulement le premier élément $6$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Somme des éléments d'indices 1 à 3`, prompt: r`On exécute le programme suivant :
[code]
L = [2, 5, 3, 8, 7]
s = 0
for i in range(1, 4):
    s = s + L[i]
[/code]
Quelle est la valeur de $s$ à la fin de l'exécution ?`, type: "numeric", answer: { type: "numeric", value: 16 }, difficulty: 2 },
    { title: r`Parcours complet et comparaison avec l'élément suivant`, prompt: r`Soit $L$ une liste de longueur $n$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour parcourir tous les indices de $L$, on écrit for i in range(len(L)).`, r`Pour comparer $L[i]$ à $L[i+1]$, on peut utiliser range(len(L)).`, r`Avec $n = 6$, range(len(L) - 1) engendre $0, 1, 2, 3, 4$.`, r`Avec $n = 6$, range(len(L) + 1) engendre $0, 1, \dots, 5$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Affichage d'une boucle for sur une liste vide`, prompt: r`La liste $L$ est vide. Qu'affiche exactement le programme suivant à l'exécution ? Répondre par le mot affiché.
[code]
L = []
for x in L:
    print(x)
print("fin")
[/code]`, type: "short", answer: { type: "short", accepted: ["fin"] }, difficulty: 2 },
    { title: r`Dernière valeur affichée avant une IndexError`, prompt: r`On exécute le programme suivant, où $L$ est une liste de quatre entiers :
[code]
L = [10, 20, 30, 40]
for i in range(1, len(L) + 1):
    print(L[i])
[/code]
Quelle est la dernière valeur affichée avant l'apparition d'une éventuelle erreur ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 3 },
    { title: r`Somme d'une tranche tronquée à la fin de la liste`, prompt: r`On exécute le programme suivant, dans lequel $M$ est une tranche de $L$. Quelle valeur est affichée ?
[code]
L = [5, 2, 8, 4, 7, 1]
M = L[1:100]
s = 0
for x in M:
    s = s + x
print(s)
[/code]`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 3 },
    { title: r`Instruction sans erreur sur une liste vide`, prompt: r`On considère une liste vide $L = []$. Parmi les instructions suivantes, laquelle s'exécute sans lever d'erreur ?`, type: "qcm", options: [r`for x in L: print(x)`, r`min(L)`, r`max(L)`, r`L.pop()`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Comparaison des éléments voisins dans une boucle`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 9, 2, 7, 5]
c = 0
for i in range(len(L) - 1):
    if L[i] < L[i + 1]:
        c = c + 1
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La boucle utilise successivement les indices $i = 0, 1, 2, 3$.`, r`Lorsque $i = 3$, l'instruction $L[i + 1]$ accède au dernier élément de $L$.`, r`À la fin de la boucle, la variable $c$ vaut $4$.`, r`Avec range(len(L)), la dernière itération provoquerait une IndexError.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Instruction fautive dans une branche non exécutée`, prompt: r`On exécute le programme suivant :
[code]
L = [4, 9, 6, 11, 3]
if L[0] > 10:
    print(L[5])
print(L[-1])
[/code]
Que fait ce programme ?`, type: "qcm", options: [r`le programme n'affiche rien`, r`le programme lève une IndexError`, r`le programme affiche 11 puis 3`, r`le programme affiche seulement 3`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Fonction fautive jamais appelée`, prompt: r`On considère le programme suivant. Parmi les affirmations suivantes, lesquelles sont vraies ?
[code]
def dernier(L):
    return L[-1]

def hors_bornes(L):
    return L[len(L) + 1]

L = [7, 2, 9]
a = dernier(L)
b = len(L)
[/code]`, type: "multi", options: [r`L'appel dernier(L) renvoie $9$.`, r`La définition de hors_bornes provoque une IndexError.`, r`Tant que hors_bornes n'est pas appelée, le programme s'exécute sans IndexError.`, r`L'appel hors_bornes(L) renvoie $0$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Produits d'indices opposés dans une boucle`, prompt: r`On exécute le programme suivant, où $L$ est une liste de sept entiers. Quelle valeur est affichée ?
[code]
L = [4, 1, 7, 3, 9, 2, 8]
s = 0
for k in range(1, 4):
    s = s + L[-k] * L[k]
print(s)
[/code]`, type: "numeric", answer: { type: "numeric", value: 49 }, difficulty: 4 },
    { title: r`Tranche, longueur et indices négatifs`, prompt: r`On considère le programme suivant. Parmi les affirmations suivantes, lesquelles sont vraies ?
[code]
L = [3, 8, 5, 2]
M = L[1:100]
i = len(L)
j = -len(L)
[/code]`, type: "multi", options: [r`$M = [8, 5, 2]$.`, r`$L[i]$ est un accès valide.`, r`$L[j]$ est un accès valide et vaut $3$.`, r`$M[-1]$ lève une IndexError, car $M$ est plus courte que $L$.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Nombre de valeurs de range(1, n, 3) pour n = 2026`, prompt: r`Soit $L$ une liste de longueur $n = 2026$. Combien de valeurs l'instruction range(1, n, 3) engendre-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 675 }, difficulty: 5 },
    { title: r`Compter les affichages avant l'IndexError`, prompt: r`On exécute le programme suivant :
[code]
L = [2, 5, 8, 11, 14]
for i in range(len(L) - 1):
    print(L[i])
for i in range(len(L)):
    print(L[i + 1])
[/code]
Combien de valeurs sont affichées avant l'IndexError ?`, type: "qcm", options: [r`$4$`, r`$5$`, r`$8$`, r`$9$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse : tranche, descentes et indice hors limites`, prompt: r`On exécute le programme suivant. Quelle est la valeur de la variable $s$ calculée par la boucle avant l'arrêt éventuel du programme ?
[code]
L = [9, 4, 7, 2, 8, 5, 3]
M = L[2:100]
s = 0
for i in range(len(M) - 1):
    if M[i] > M[i + 1]:
        s = s + M[i] - M[i + 1]
print(s)
print(M[-1])
print(M[len(M)])
[/code]`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Synthèse sur les indices, les tranches et les listes vides`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour une liste $L$ de longueur $n \ge 1$, les indices valides sont $-n, \ldots, -1$ et $0, \ldots, n - 1$.`, r`Si une fonction contient l'instruction L[len(L)] mais n'est jamais appelée, le programme lève quand même une IndexError.`, r`Sur une liste vide $L = []$, la boucle for x in L s'exécute zéro fois et ne lève pas d'erreur.`, r`Sur une liste vide $L = []$, l'instruction L[0:100] lève une IndexError.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "1re-python-p6-s1": [
    { title: r`Somme des éléments par parcours par valeur`, prompt: r`On considère la liste $L = [3, 7, 2, 8]$ et le programme suivant :
[code]
s = 0
for x in L:
    s = s + x
print(s)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "qcm", options: [r`$6$`, r`$20$`, r`$10$`, r`$3$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des indices dans une boucle range(len(L))`, prompt: r`On considère la liste $L = [5, 1, 4, 2, 6]$ et le programme suivant :
[code]
s = 0
for x in range(len(L)):
    s = s + x
print(s)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Erreur levée par for i in L sur des valeurs`, prompt: r`On considère la liste $L = [4, 9, 16]$ et la boucle suivante :
[code]
for i in L:
    print(L[i])
[/code]
Quelle erreur Python est levée lors de l'exécution ? Répondre par le nom exact de l'erreur, en un seul mot (par exemple TypeError ou NameError).`, type: "short", answer: { type: "short", accepted: ["IndexError"] }, difficulty: 1 },
    { title: r`Effet de x = x + 1 dans une boucle par valeur`, prompt: r`On considère la liste $L = [2, 5, 3]$ et le programme suivant :
[code]
for x in L:
    x = x + 1
print(L)
[/code]
Qu'affiche ce programme ?`, type: "qcm", options: [r`$[3, 6, 4]$`, r`$[2, 6, 3]$`, r`$[2, 5, 3]$`, r`$[3, 5, 4]$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Modification en place par les indices`, prompt: r`On considère la liste $L = [4, 0, 7, 2]$ et le programme suivant :
[code]
for i in range(len(L)):
    L[i] = L[i] * 2
print(L)
[/code]
Quelle est la somme des éléments de $L$ après l'exécution du programme ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 2 },
    { title: r`Comptage des éléments pairs par valeur`, prompt: r`On considère la liste $L = [7, 12, 5, 18, 20, 9]$ et le programme suivant :
[code]
c = 0
for x in L:
    if x % 2 == 0:
        c = c + 1
print(c)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Sortie de enumerate sur une liste`, prompt: r`On exécute le programme suivant avec la liste $L = [6, 8, 10]$ :
[code]
for i, x in enumerate(L):
    print(i, x)
[/code]
Quelles sont les trois lignes affichées, dans l'ordre ?`, type: "qcm", options: [r`$0$ et $6$ ; $1$ et $8$ ; $2$ et $10$`, r`$6$ et $0$ ; $8$ et $1$ ; $10$ et $2$`, r`$6$ et $6$ ; $8$ et $8$ ; $10$ et $10$`, r`$1$ et $6$ ; $2$ et $8$ ; $3$ et $10$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Programmes équivalents pour la somme des valeurs`, prompt: r`On considère une liste non vide $L$ de $n$ nombres. Parmi les programmes suivants, lesquels calculent la somme des valeurs de $L$ (et non la somme de leurs indices) ?`, type: "multi", options: [r`$s = 0$ puis boucle for x in L : s = s + x`, r`$s = 0$ puis boucle for i in range(len(L)) : s = s + i`, r`$s = 0$ puis boucle for i in range(len(L)) : s = s + L[i]`, r`$s = 0$ puis boucle for i, x in enumerate(L) : s = s + x`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Accumuler la valeur et l'indice avec enumerate`, prompt: r`On considère la liste $L = [10, 11, 12, 13, 14]$ et le programme suivant :
[code]
s = 0
t = 0
for i, x in enumerate(L):
    s = s + x
    t = t + i
print(s - t)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 3 },
    { title: r`Compter les montées entre voisins par indice`, prompt: r`On considère la liste $L = [3, 8, 5, 9, 2, 7]$ et le programme suivant :
[code]
c = 0
for i in range(len(L) - 1):
    if L[i] < L[i + 1]:
        c = c + 1
print(c)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "qcm", options: [r`$2$`, r`$3$`, r`$4$`, r`$5$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Suppression pendant le parcours et somme restante`, prompt: r`On considère la liste $L = [1, 2, 3, 6, 8]$ et le programme suivant :
[code]
for x in L:
    if x % 2 == 0:
        L.remove(x)
print(L)
[/code]
Quelle est la somme des éléments de la liste affichée ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 3 },
    { title: r`Somme des indices en fonction de la taille`, prompt: r`Soit $L$ une liste de $n$ éléments, avec $n \ge 1$. On exécute le programme suivant :
[code]
s = 0
for i in range(len(L)):
    s = s + i
print(s)
[/code]
Exprimer la valeur finale de $s$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n*(n-1)/2", variable: "n" }, difficulty: 3 },
    { title: r`Diagnostic d'une boucle qui additionne les indices`, prompt: r`On considère la liste $L = [2, 4, 6, 8]$ et le programme suivant :
[code]
s = 0
for i in range(len(L)):
    s = s + i
print(s)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le programme affiche $6$.`, r`Le programme affiche $20$, la somme des éléments de $L$.`, r`La variable i prend successivement les valeurs $0, 1, 2, 3$.`, r`Pour obtenir la somme des éléments, il faut remplacer s = s + i par s = s + L[i].`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Position du maximum et somme des valeurs affichées`, prompt: r`On considère la liste $L = [4, 9, 2, 9, 7]$ et le programme suivant :
[code]
i_max = 0
for i in range(1, len(L)):
    if L[i] > L[i_max]:
        i_max = i
print(i_max, L[i_max])
[/code]
Quelle est la somme des deux valeurs affichées par ce programme ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Filtrer les impairs sans modifier pendant le parcours`, prompt: r`On considère la liste $L = [2, 4, 5, 7, 8, 6, 9]$ et on veut obtenir une liste contenant exactement $[5, 7, 9]$, sans modifier $L$ pendant qu'on le parcourt. Parmi les programmes suivants, lesquels donnent ce résultat ?`, type: "multi", options: [r`M = [x for x in L if x % 2 != 0]`, r`M = [x for x in L if x % 2 == 1]`, r`for x in L : si x % 2 == 0, alors L.remove(x)`, r`M = L[:] puis parcourir M et retirer de L chaque élément pair`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Copie par tranche et modification en place`, prompt: r`On considère la liste $L = [6, 1, 8, 3]$ et le programme suivant :
[code]
M = L[:]
for i in range(len(M)):
    M[i] = M[i] + i
s = 0
for x in L:
    s = s + x
print(s)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 4 },
    { title: r`Suppression d'éléments pairs et compteur de tours`, prompt: r`On considère la liste $L = [3, 4, 5, 6, 7, 8]$ et le programme suivant :
[code]
c = 0
for x in L:
    c = c + 1
    if x % 2 == 0:
        L.remove(x)
print(c, len(L))
[/code]
Quelle est la valeur de la somme $c + \mathrm{len}(L)$ à la fin du programme ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Mise à jour en chaîne par indices`, prompt: r`On considère la liste $L = [2, 6, 5, 3, 7]$ et le programme suivant :
[code]
for i in range(1, len(L)):
    if L[i] > L[i - 1]:
        L[i] = L[i] - L[i - 1]
s = 0
for x in L:
    s = s + x
print(s)
[/code]
Quelle valeur ce programme affiche-t-il ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 5 },
    { title: r`Suppression de valeurs et cumul pendant le parcours`, prompt: r`On considère la liste $L = [4, 2, 7, 2, 9]$ et le programme suivant :
[code]
s = 0
for x in L:
    if x == 2:
        L.remove(x)
    else:
        s = s + x
print(L, s)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le programme affiche la liste [4, 7, 9] et la valeur s = 4.`, r`Le programme affiche la liste [4, 7, 9] et la valeur s = 20.`, r`La boucle effectue exactement 3 itérations.`, r`Sans aucune suppression, un parcours par valeur de L donnerait la somme s = 24.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Coïncidence des valeurs et des indices dans deux boucles`, prompt: r`On considère la liste $L = [2, 2, 0]$ et le programme suivant :
[code]
s = 0
for i in L:
    s = s + L[i]
t = 0
for i in range(len(L)):
    t = t + i
print(s, t)
[/code]
Quelle affirmation décrit correctement l'exécution de ce programme ?`, type: "qcm", options: [r`Le programme affiche 2 3 sans erreur.`, r`Le programme affiche 4 3 sans erreur.`, r`Le programme s'arrête sur une IndexError.`, r`Le programme affiche 2 4 sans erreur.`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-python-p6-s2": [
    { title: r`Modifier un alias`, prompt: r`On exécute le programme Python suivant :
[code]
L = [3, 7, 2]
M = L
M[0] = 10
[/code]
Que vaut la liste $L$ après l'exécution ?`, type: "qcm", options: [r`[3, 7, 2]`, r`[10, 3, 7, 2]`, r`[10, 7, 2]`, r`[3, 10, 2]`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Copie par tranche complète`, prompt: r`On exécute le programme Python suivant :
[code]
L = [5, 8, 1]
M = L[:]
M[1] = 4
M.append(9)
[/code]
On pose $S = L[0] + L[1] + L[2]$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Vocabulaire des références partagées`, prompt: r`Lorsque l'on écrit $M = L$ où $L$ est une liste, les deux noms $M$ et $L$ désignent le même objet en mémoire. Comment appelle-t-on ainsi les deux noms $M$ et $L$ ?`, type: "short", answer: { type: "short", accepted: ["alias", "des alias", "un alias", "deux alias"] }, difficulty: 1 },
    { title: r`Valeur renvoyée par la méthode sort`, prompt: r`On exécute les deux instructions $L = [3, 1, 2]$ puis $M = L.sort()$. Que vaut la variable $M$ ?`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 1 },
    { title: r`Réaffectation par addition`, prompt: r`On exécute le programme Python suivant :
[code]
L = [3, 7, 2]
M = L
M = M + [4]
M[0] = 10
[/code]
On pose $S = L[0] + M[0] + L[2] + M[3]$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 2 },
    { title: r`Affectation augmentée sur un alias`, prompt: r`On exécute le programme Python suivant :
[code]
L = [3, 7, 2]
M = L
M += [4]
[/code]
Que vaut la liste $L$ après l'exécution ?`, type: "qcm", options: [r`[3, 7, 2]`, r`[3, 7, 2, 4]`, r`[3, 7, 2, [4]]`, r`[4, 3, 7, 2]`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Fonction qui modifie une copie`, prompt: r`On exécute le programme Python suivant :
[code]
def ajouter(L, x):
    L.append(x)

L = [2, 5]
M = L.copy()
ajouter(L, 9)
ajouter(M, 4)
[/code]
On note $S$ la somme des éléments de $L$ ajoutée à la somme des éléments de $M$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 2 },
    { title: r`Effets d'une fonction et tri de liste`, prompt: r`Parmi les affirmations suivantes sur les listes en Python, lesquelles sont vraies ?`, type: "multi", options: [r`Si une fonction exécute L.append(x) sur une liste reçue en argument, la liste de l'appelant est modifiée.`, r`Si M = L puis que la fonction exécute L.append(x), alors M est modifiée.`, r`L'instruction sorted(L) trie la liste L en place et la modifie.`, r`L'instruction L.sort() trie L en place et renvoie None.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Copie superficielle d'une liste de listes`, prompt: r`On exécute le programme Python suivant :
[code]
L = [[1, 2], [3, 4]]
M = L[:]
M[0][0] = 9
[/code]
Que vaut la liste $L$ après l'exécution ?`, type: "qcm", options: [r`[[1, 2], [3, 4]]`, r`[[1, 2], [9, 4]]`, r`[[9, 2], [9, 4]]`, r`[[9, 2], [3, 4]]`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Copie en profondeur par compréhension`, prompt: r`On exécute le programme Python suivant :
[code]
L = [[1, 2], [3, 4]]
M = [ligne[:] for ligne in L]
M[0][0] = 9
M[1].append(5)
[/code]
On note $S$ la somme de tous les éléments de $L$ et de tous les éléments de $M$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 3 },
    { title: r`Réaffectation ou modification dans une fonction`, prompt: r`On exécute le programme Python suivant :
[code]
def f(L):
    L = L + [4]

def g(L):
    L += [4]

M = [1, 2]
f(M)
g(M)
[/code]
À la fin de l'exécution, la liste $M$ vaut-elle $[1, 2, 4]$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Analyse d'une copie ligne par ligne`, prompt: r`On considère le programme Python suivant :
[code]
L = [[1, 2], [3, 4]]
M = [ligne[:] for ligne in L]
M[0].append(5)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'instruction M[0].append(5) modifie la liste L.`, r`Après l'exécution, M vaut [[1, 2, 5], [3, 4]].`, r`Après l'exécution, L vaut [[1, 2], [3, 4]].`, r`Si l'on remplaçait la copie par M = L[:], alors L resterait égale à [[1, 2], [3, 4]].`], answer: { type: "multi", correct: [1, 2] }, difficulty: 3 },
    { title: r`Alias, tranche et fonction modificatrice`, prompt: r`On exécute le programme Python suivant :
[code]
def modifier(L):
    L.append(10)
    L[0] = L[0] + 1

A = [1, 2]
B = A
C = A[:]
modifier(B)
modifier(C)
C.append(99)
[/code]
On note $S$ la somme des éléments de $A$ ajoutée à la somme des éléments de $C$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 127 }, difficulty: 4 },
    { title: r`Piège de l'affectation du résultat de sort`, prompt: r`On exécute le programme Python suivant :
[code]
L = [5, 2, 8]
M = L
L = L.sort()
N = M[:]
[/code]
Quelles sont les valeurs de $L$ et de $N$ après l'exécution ?`, type: "qcm", options: [r`L = [2, 5, 8] et N = [2, 5, 8]`, r`L = None et N = [5, 2, 8]`, r`L = None et N = [2, 5, 8]`, r`L = [2, 5, 8] et N = [5, 2, 8]`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Fonction qui renvoie une nouvelle liste`, prompt: r`On exécute le programme Python suivant :
[code]
def traitement(L):
    L = L + [4]
    return L

A = [1, 2]
B = traitement(A)
B.append(5)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Après l'appel, la liste A vaut [1, 2].`, r`Après l'appel, la liste B vaut [1, 2, 4, 5].`, r`Après l'appel, la liste A vaut [1, 2, 4].`, r`Si l'on remplaçait L = L + [4] par L += [4], alors A vaudrait [1, 2, 4, 5] à la fin.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Copie list et partage des lignes`, prompt: r`On exécute le programme Python suivant :
[code]
L = [[1, 2], [3, 4]]
M = list(L)
M.append([5, 6])
M[1][0] = 9
M[1] = [7, 8]
[/code]
On note $S$ la somme de tous les éléments de $L$ et de tous les éléments de $M$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 45 }, difficulty: 4 },
    { title: r`Échange de références dans une fonction`, prompt: r`On exécute le programme Python suivant :
[code]
def melange(L, M):
    L[0] = M
    M.append(5)
    L = M

A = [1]
B = [2]
melange(A, B)
A.append(9)
[/code]
On pose $S = A[0][1] + B[1] + A[1]$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 5 },
    { title: r`Tri en place et copie de surface`, prompt: r`On exécute le programme Python suivant :
[code]
def ranger(L):
    L.sort()
    return L[:]

A = [[3, 1], [2, 4]]
B = [ligne[:] for ligne in A]
B[0].sort()
C = ranger(A)
C[0][0] = 99
[/code]
Que vaut la liste $A$ après l'exécution ?`, type: "qcm", options: [r`[[99, 4], [3, 1]]`, r`[[3, 1], [2, 4]]`, r`[[2, 4], [3, 1]]`, r`[[99, 4], [2, 4]]`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Synthèse : alias, copie et tri`, prompt: r`On exécute le programme Python suivant :
[code]
def ajouter(L, x):
    L += [x]
    return L

L = [3, 1]
M = L[:]
N = L
ajouter(M, 4)
N.append(2)
P = sorted(L)
L.sort()
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`À la fin, la liste M vaut [3, 1, 4].`, r`À la fin, la liste N vaut [1, 2, 3].`, r`À la fin, N et L désignent la même liste.`, r`À la fin, P et L désignent la même liste.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Synthèse complète : copies, fonctions et tri`, prompt: r`On exécute le programme Python suivant :
[code]
def copier(L):
    return [ligne[:] for ligne in L]

def ajouter(L, x):
    L.append(x)
    return L

A = [[4, 3], [1, 2]]
B = A[:]
C = copier(A)
B[0].append(7)
ajouter(C[1], 8)
D = A[:]
D.sort()
[/code]
On pose $S = A[0][2] + C[1][2] + D[1][0] + D[0][1]$. Que vaut $S$ ?`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 6 },
  ],
  "1re-python-p6-s3": [
    { title: r`Quotient entier de 17 par 5`, prompt: r`En Python, que vaut l'expression $17 // 5$ ?`, type: "qcm", options: [r`$3$`, r`$3.4$`, r`$2$`, r`$4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Reste de -17 modulo 5`, prompt: r`En Python, que vaut l'expression $(-17) \% 5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Erreur d'une division par zéro`, prompt: r`En Python, l'évaluation de l'expression $5 // 0$ déclenche une erreur. Donner le nom exact de cette erreur, en respectant les majuscules.`, type: "short", answer: { type: "short", accepted: ["ZeroDivisionError"] }, difficulty: 1 },
    { title: r`Résultat de divmod(200, 45)`, prompt: r`En Python, que renvoie l'appel $\texttt{divmod(200, 45)}$ ?`, type: "qcm", options: [r`$(20, 4)$`, r`$(4, 20)$`, r`$(4.44, 20)$`, r`$(5, -25)$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Quotient entier de -17 par 4`, prompt: r`En Python, que vaut l'expression $(-17) // 4$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 2 },
    { title: r`Reste de 7 modulo -3`, prompt: r`En Python, que vaut l'expression $7 \% (-3)$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Analyser le quotient et le reste de -12 par 5`, prompt: r`On pose $a = -12$ et $b = 5$. Parmi les affirmations suivantes, lesquelles sont vraies en Python ?`, type: "multi", options: [r`$a // b$ vaut $-3$.`, r`$a \% b$ vaut $3$.`, r`$a // b$ vaut $-2$.`, r`$a \% b$ vaut $-2$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Parité d'un entier négatif`, prompt: r`En Python, on pose $n = -7$. Vrai ou faux : l'expression $n \% 2$ vaut $1$, ce qui confirme que $n$ est impair. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Divmod de deux entiers négatifs`, prompt: r`En Python, que renvoie l'appel $\texttt{divmod(-7, -2)}$ ?`, type: "qcm", options: [r`$(4, 1)$`, r`$(3, 1)$`, r`$(-1, 3)$`, r`$(3, -1)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des chiffres de 4073`, prompt: r`On considère la fonction suivante :
[code]
def somme_chiffres(n):
    s = 0
    while n > 0:
        s = s + n % 10
        n = n // 10
    return s
[/code]
Que renvoie l'appel de cette fonction avec $n = 4073$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 3 },
    { title: r`Règles du quotient et du reste en Python`, prompt: r`Pour des entiers $a$ et $b \ne 0$, quelles affirmations sont vraies en Python ?`, type: "multi", options: [r`Pour $b > 0$, le reste $r = a \% b$ vérifie $0 \le r < b$.`, r`Pour $b \ne 0$, le quotient $q = a // b$ est le quotient arrondi vers zéro.`, r`Pour $b < 0$, le reste $r = a \% b$ est négatif ou nul.`, r`Pour tous entiers $a$ et $b \ne 0$, $a = b \times (a // b) + a \% b$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Convertir 500 minutes avec divmod`, prompt: r`Un film dure $500$ minutes. En Python, on calcule $\texttt{divmod(500, 60)}$ pour obtenir le nombre d'heures entières et le nombre de minutes restantes. Combien de minutes restent-elles ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 3 },
    { title: r`Suite de divisions entières par 2`, prompt: r`On définit la suite d'entiers $(u_n)$ par $u_0 = -31$ et $u_{k+1} = u_k // 2$ pour tout entier $k \ge 0$, où $//$ désigne la division entière de Python. Que vaut $u_5$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Compter les divisions par 10 jusqu'à 1`, prompt: r`On considère la fonction suivante :
[code]
def etapes(n):
    c = 0
    while n >= 10:
        n = n // 10
        c = c + 1
    return c
[/code]
Que renvoie l'appel de cette fonction avec $n = 10^{2026}$ ?`, type: "numeric", answer: { type: "numeric", value: 2026 }, difficulty: 4 },
    { title: r`Boucle qui ne se termine jamais`, prompt: r`On considère la fonction suivante :
[code]
def mystere(n):
    c = 0
    while n != 0:
        n = n // 2
        c = c + 1
    return c
[/code]
Que se passe-t-il lorsqu'on appelle cette fonction avec $n = -25$ ?`, type: "qcm", options: [r`La fonction renvoie $5$.`, r`La fonction renvoie $6$.`, r`La fonction ne s'arrête jamais (boucle infinie).`, r`La fonction lève une ZeroDivisionError.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Analyser une fonction avec divmod`, prompt: r`On considère la fonction suivante :
[code]
def f(a, b):
    q, r = divmod(a, b)
    return q + r
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$f(17, 5) = 5$`, r`$f(-17, 5) = -5$`, r`$f(-17, 5) = -1$`, r`$f(17, -5) = -7$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Somme de puissances de 10 modulo 7`, prompt: r`En Python, on pose $N = 1 + 10 + 10^2 + \cdots + 10^{2025}$, puis on calcule $N \% 7$. Quelle valeur obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Flottants et test d'égalité en Python`, prompt: r`Parmi les affirmations suivantes sur les nombres flottants en Python, lesquelles sont vraies ?`, type: "multi", options: [r`$0.1 + 0.2 == 0.3$ vaut True.`, r`$0.1 + 0.2$ vaut $0.30000000000000004$.`, r`$7.0 // 2$ vaut $3.0$.`, r`Pour tester si un flottant $x$ vaut $0.3$, on peut utiliser $\lvert x - 0.3 \rvert < 10^{-9}$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 5 },
    { title: r`Tracer un calcul mêlant // et %`, prompt: r`On considère la fonction suivante :
[code]
def calcul(a, b):
    q = a // b
    r = a % b
    return 2 * r - q
[/code]
Que renvoie l'appel de cette fonction avec $a = -47$ et $b = 6$ ?`, type: "qcm", options: [r`$-3$`, r`$10$`, r`$-6$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Compter les nombres à exactement deux 7`, prompt: r`On considère la fonction suivante :
[code]
def nb_sept(n):
    c = 0
    while n > 0:
        if n % 10 == 7:
            c = c + 1
        n = n // 10
    return c
[/code]
Combien d'entiers $n$ tels que $1 \le n \le 2026$ donnent à cette fonction la valeur $2$ ?`, type: "numeric", answer: { type: "numeric", value: 54 }, difficulty: 6 },
  ],
  "1re-python-p6-s4": [
    { title: r`Reconnaître une boucle while sans terminaison`, prompt: r`On considère quatre boucles while écrites en Python, où $i$, $n$ et $k$ sont des entiers. Laquelle ne s'arrête jamais ?`, type: "qcm", options: [r`$i$ part de $0$, condition $i<5$, corps $i=i+1$.`, r`$i$ part de $0$, condition $i<5$, corps $i=i-1$.`, r`$n$ part de $5$, condition $n\ne1$, corps $n=n-2$.`, r`$k$ part de $0$, condition $k<3$, corps $k=k+1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nombre de tours d'une boucle qui descend de 2 en 2`, prompt: r`On exécute le script Python suivant, où $n$ est un entier :
[code]
n = 5
while n != 1:
    n = n - 2
[/code]
Combien de tours la boucle effectue-t-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Boucle qui saute la valeur d'arrêt`, prompt: r`On exécute le script Python suivant, où $n$ est un entier qui part de la valeur $4$ :
[code]
n = 4
while n != 1:
    n = n - 2
[/code]
La boucle s'arrête-t-elle ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Condition sûre pour parcourir une liste par indice`, prompt: r`On parcourt une liste $L$ par indice avec une boucle while et on veut éviter toute erreur d'indice. Quelle condition de poursuite est sûre ?`, type: "qcm", options: [r`$i \le \text{len}(L)$`, r`$i > 0$`, r`$i < \text{len}(L)$`, r`$L[i] \ne 0$ and $i < \text{len}(L)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur finale d'une variable après dépassement du seuil`, prompt: r`On exécute le script Python suivant, où $n$ est un entier :
[code]
n = 10
while n > 0:
    n = n - 3
[/code]
Que vaut $n$ à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Diagnostic d'une boucle qui saute sa valeur d'arrêt`, prompt: r`On exécute le script Python suivant, où $n$ est un entier :
[code]
n = 4
while n != 1:
    n = n - 2
[/code]
Que se passe-t-il ?`, type: "qcm", options: [r`La boucle s'arrête après 2 tours avec $n=1$.`, r`La boucle s'arrête après 3 tours avec $n=-2$.`, r`La boucle s'arrête avec $n=0$.`, r`La boucle ne s'arrête jamais : $n$ prend les valeurs $4, 2, 0, -2, \ldots$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Quotient entier de moins sept par deux`, prompt: r`En Python, que vaut l'expression $-7 // 2$ ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["-4"] }, difficulty: 2 },
    { title: r`Effet du compteur de sécurité sur une suite géométrique`, prompt: r`On exécute le script Python suivant, où $u$ est un réel positif et $k$ un entier :
[code]
u = 10
k = 0
while u < 100 and k < 5:
    u = 2 * u
    k = k + 1
[/code]
Que vaut $k$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`Pourquoi une condition sur un flottant ne devient jamais fausse`, prompt: r`On exécute le script Python suivant, où $x$ est un flottant :
[code]
x = 1.0
while x != 0:
    x = x - 0.1
[/code]
Pourquoi cette boucle ne s'arrête-t-elle jamais ?`, type: "qcm", options: [r`Parce que $x$ n'est jamais modifié dans le corps de la boucle.`, r`Parce que $0{,}1$ n'a pas de représentation binaire exacte : les arrondis successifs empêchent $x$ d'atteindre exactement $0$.`, r`Parce que $x$ devient négatif dès le premier tour.`, r`Parce que la condition $x\ne0$ n'est jamais évaluée.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Arrêt d'un parcours de liste sur un zéro`, prompt: r`On exécute le script Python suivant, où $L$ est une liste d'entiers :
[code]
L = [4, 7, 0, 9, 2]
i = 0
while i < len(L) and L[i] != 0:
    i = i + 1
[/code]
Que vaut $i$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Valeur renvoyée par la méthode sort`, prompt: r`En Python, que renvoie l'appel $L.\text{sort}()$ sur une liste $L$ non vide ? Répondre par le mot-clé correspondant.`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 3 },
    { title: r`Boucles while qui s'arrêtent ou non`, prompt: r`Parmi les boucles while suivantes, lesquelles s'arrêtent lorsqu'elles sont exécutées avec les valeurs initiales indiquées ?`, type: "multi", options: [r`$i=0$ ; while $i<10$ : $i=i-1$.`, r`$n=5$ ; while $n\ne1$ : $n=n-2$.`, r`$x=1{,}0$ ; while $x\ne0$ : $x=x-0{,}1$.`, r`$n=12$ ; while $n>0$ : $n=n-5$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 3 },
    { title: r`Mauvaise variable modifiée dans le corps de la boucle`, prompt: r`On exécute le script Python suivant, où $i$ et $j$ sont des entiers :
[code]
i = 0
j = 0
while i < 5:
    j = j + 1
[/code]
Que se passe-t-il ?`, type: "qcm", options: [r`La boucle s'arrête après 5 tours.`, r`La boucle ne s'arrête jamais car $i$ n'est jamais modifié.`, r`La boucle ne s'arrête jamais car $j$ n'est jamais modifié.`, r`La boucle s'arrête après 1 tour car $j$ dépasse $i$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Comptage des divisions successives par 10`, prompt: r`On exécute le script Python suivant, où $n$ est un entier strictement positif :
[code]
n = 2027
c = 0
while n > 0:
    n = n // 10
    c = c + 1
[/code]
Que vaut $c$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Arrêt par le garde-fou avant le seuil`, prompt: r`On exécute le script Python suivant, où $u$ est un réel positif et $k$ un entier :
[code]
u = 1
k = 0
while u < 1000 and k < 3:
    u = 3 * u
    k = k + 1
[/code]
Que vaut $u$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 4 },
    { title: r`Ordre des conditions et erreur d'indice`, prompt: r`On parcourt une liste non vide $L$ avec le code suivant, où $i$ est un entier initialisé à $0$ :
[code]
while L[i] != 0 and i < len(L):
    i = i + 1
[/code]
Que se passe-t-il si tous les éléments de $L$ sont non nuls ?`, type: "qcm", options: [r`La boucle s'arrête normalement dès que $i=\text{len}(L)$.`, r`La boucle s'arrête à $i=\text{len}(L)-1$.`, r`L'accès $L[i]$ est évalué avant le test $i<\text{len}(L)$ : une IndexError survient quand $i=\text{len}(L)$.`, r`Une boucle infinie se produit car $i$ n'est jamais modifié.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Somme des entiers impairs dans une boucle while`, prompt: r`On exécute le script Python suivant, où $n$ est un entier naturel non nul :
[code]
s = 0
i = 0
while i < n:
    s = s + (2 * i + 1)
    i = i + 1
[/code]
Exprimer la valeur finale de $s$ en fonction de $n$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "n^2", variable: "n" }, difficulty: 5 },
    { title: r`Propriétés de terminaison des boucles while`, prompt: r`Parmi les affirmations suivantes sur la terminaison d'une boucle while et son compteur $k$, lesquelles sont vraies ?`, type: "multi", options: [r`La boucle $i=0$ ; while $i<5$ : $i=i-1$ s'arrête après $5$ tours.`, r`Ajouter un compteur de sécurité avec while condition and $k<n_{\max}$ et $k=k+1$ dans le corps garantit l'arrêt en au plus $n_{\max}$ tours.`, r`Dans while $i<\text{len}(L)$ and $L[i]\ne0$, échanger les deux conditions ne change pas le comportement.`, r`La boucle $n=4$ ; while $n\ne1$ : $n=n-2$ ne s'arrête jamais.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 5 },
    { title: r`Somme des chiffres d'un entier par boucle while`, prompt: r`On exécute le script Python suivant, où $n$ est un entier strictement positif :
[code]
n = 2027
s = 0
while n > 0:
    s = s + n % 10
    n = n // 10
[/code]
Que vaut $s$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 6 },
    { title: r`Deux variables qui se rapprochent jusqu'à l'arrêt`, prompt: r`On exécute le script Python suivant, où $i$ et $j$ sont des entiers :
[code]
i = 0
j = 10
while i < j:
    i = i + 1
    j = j - 1
[/code]
Que valent $i$ et $j$ à la sortie de la boucle ?`, type: "qcm", options: [r`$i=5$ et $j=5$`, r`$i=6$ et $j=4$`, r`$i=4$ et $j=6$`, r`$i=10$ et $j=0$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "1re-python-formulaire-s0": [
    { title: r`Accès par indice positif et indice négatif`, prompt: r`On considère la liste $L = [12, 15, 9, 21]$. Quelle est la valeur de $L[1] + L[-1]$ ?`, type: "qcm", options: [r`$27$`, r`$36$`, r`$30$`, r`$33$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Effet de append puis insert sur les indices`, prompt: r`On considère la liste $L = [4, 8, 15]$. On exécute successivement L.append(16) puis L.insert(1, 23). Quelle est la valeur de $L[2]$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Méthode qui supprime et renvoie le dernier élément`, prompt: r`Sur une liste $L$ non vide, quelle méthode supprime et renvoie le dernier élément de $L$ ? Répondre par le nom de la méthode, sans parenthèses.`, type: "short", answer: { type: "short", accepted: ["pop", "L.pop()"] }, difficulty: 1 },
    { title: r`Liste vide, agrégation et tranche hors bornes`, prompt: r`Parmi les affirmations suivantes sur les listes Python, lesquelles sont vraies ?`, type: "multi", options: [r`La longueur de la liste vide est len([]) = 0.`, r`L'appel sum([]) lève une erreur ValueError.`, r`L'appel min([]) lève une erreur ValueError.`, r`La tranche L[10:15] de la liste $L = [1, 2, 3]$ lève une IndexError.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 1 },
    { title: r`Tranche avec des bornes négatives`, prompt: r`On considère la liste $L = [1, 2, 3, 4, 5, 6]$. Quelle est la valeur de la tranche $L[-3:-1]$ ?`, type: "qcm", options: [r`$[3, 4]$`, r`$[4, 5, 6]$`, r`$[5, 6]$`, r`$[4, 5]$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Remove, count et index sur une liste`, prompt: r`On considère la liste $L = [4, 7, 4, 9, 4, 7, 4]$. On exécute L.remove(4). Que vaut alors $L.\text{count}(4) + L.\text{index}(9)$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Méthodes en place et listes neuves`, prompt: r`Parmi les affirmations suivantes sur les listes Python, lesquelles sont vraies ?`, type: "multi", options: [r`L.append(x) ajoute x en fin de liste et modifie L en place.`, r`sorted(L) renvoie une nouvelle liste triée sans modifier L.`, r`L.sort() renvoie la liste L triée.`, r`L + M modifie L en ajoutant les éléments de M à sa suite.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Copie par tranche et somme des éléments`, prompt: r`On exécute le script Python suivant :
[code]
L = [2, 5, 8]
M = L[:]
M.append(11)
L[0] = 0
[/code]
Que vaut $\operatorname{sum}(L) + \operatorname{sum}(M)$ ?`, type: "numeric", answer: { type: "numeric", value: 39 }, difficulty: 2 },
    { title: r`Enchaînement de pop, insert, del et append`, prompt: r`On exécute le script Python suivant :
[code]
L = [5, 2, 8, 2, 9]
x = L.pop(1)
L.insert(2, 7)
del L[0]
L.append(x)
[/code]
Que vaut la liste $L$ à la fin ?`, type: "qcm", options: [r`$[8, 7, 2, 9, 2]$`, r`$[8, 7, 2, 9]$`, r`$[8, 2, 7, 9, 2]$`, r`$[5, 8, 7, 2, 9, 2]$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Somme d'une liste après pop et append`, prompt: r`On considère un réel $x$. On exécute le script Python suivant :
[code]
L = [x, 2*x + 1, x - 3, 5]
L.pop(1)
L.append(3*x)
[/code]
Exprimer en fonction de $x$ la somme des éléments de la liste $L$ obtenue.`, type: "expression", answer: { type: "expression", expected: "5*x+2", variable: "x" }, difficulty: 3 },
    { title: r`IndexError d'un indice et sécurité d'une tranche`, prompt: r`On considère la liste $L = [2, 4, 6]$. Parmi les deux expressions $L[3]$ et $L[1:9]$, laquelle lève une erreur en Python ? Répondre par « la première » ou « la seconde ».`, type: "short", answer: { type: "short", accepted: ["la premiere", "premiere"] }, difficulty: 3 },
    { title: r`Valeurs renvoyées par pop et somme finale`, prompt: r`On exécute le script Python suivant :
[code]
L = [6, 2, 9, 4, 7]
a = L.pop()
b = L.pop(1)
L.insert(0, a)
L.remove(9)
[/code]
Que vaut $a + b + \operatorname{sum}(L)$ ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 3 },
    { title: r`Alias, copie par tranche et tri en place`, prompt: r`On exécute le script Python suivant :
[code]
L = [4, 1, 3, 2]
M = L
N = L[:]
M.sort()
N.append(0)
L.reverse()
[/code]
Que vaut la liste $N$ à la fin ?`, type: "qcm", options: [r`$[0, 1, 2, 3, 4]$`, r`$[4, 3, 2, 1, 0]$`, r`$[4, 1, 3, 2, 0]$`, r`$[1, 2, 3, 4, 0]$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Analyse d'un script avec alias, copie et extend`, prompt: r`On exécute le script Python suivant :
[code]
L = [2, 5, 1, 5]
M = L
N = L.copy()
M.remove(5)
N.extend([3, 2])
L.insert(0, 5)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste L vaut [5, 2, 1, 5] à la fin.`, r`La liste M vaut [2, 1, 5] à la fin.`, r`N.count(2) vaut 2 à la fin.`, r`La liste N contient 4 éléments à la fin.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Trajectoire d'un élément déplacé dans une liste`, prompt: r`On exécute le script Python suivant :
[code]
L = [1, 2, 3, 4, 5, 6]
a = L.pop(0)
L.append(a)
b = L.pop(-2)
L.insert(2, b)
L.remove(a)
c = L[-1]
L.extend([c, a])
[/code]
Que vaut $\operatorname{sum}(L)$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 26 }, difficulty: 4 },
    { title: r`Tranche négative, extend et pop sur une liste paramétrée`, prompt: r`On considère un réel $x$. On exécute le script Python suivant :
[code]
L = [x, 2*x, x + 4, 3*x - 1]
M = L[-2:]
L.extend(M)
L.pop(1)
[/code]
Exprimer en fonction de $x$ la somme des éléments de la liste $L$ obtenue.`, type: "expression", answer: { type: "expression", expected: "9*x+6", variable: "x" }, difficulty: 4 },
    { title: r`Valeur renvoyée par sort et dernier élément`, prompt: r`On exécute le script Python suivant :
[code]
L = [5, 3, 8, 1]
a = L.sort()
L.append(a)
L.insert(0, 10)
[/code]
Que vaut $L[-1]$ à la fin ?`, type: "short", answer: { type: "short", accepted: ["none"] }, difficulty: 5 },
    { title: r`Suivi complet d'une liste après six opérations`, prompt: r`On exécute le script Python suivant :
[code]
L = [6, 3, 8, 1, 5, 2]
a = L.pop(1)
L.insert(2, a)
b = L.pop()
L.extend(L[-2:])
L.remove(3)
L.reverse()
[/code]
Que vaut $L.\text{index}(8) + L.\text{count}(1)$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 5 },
    { title: r`Synthèse bac : alias, copie, extend et pop`, prompt: r`On exécute le script Python suivant :
[code]
L = [3, 8, 1, 8, 5, 2]
M = L[:]
N = M
M.remove(8)
M.append(7)
N.insert(0, 2)
L.extend(M[-2:])
L.pop(3)
[/code]
Que vaut la liste $L$ à la fin ?`, type: "qcm", options: [r`$[2, 3, 1, 8, 5, 2, 7]$`, r`$[3, 8, 1, 8, 5, 2, 2, 7]$`, r`$[3, 1, 5, 2, 2, 7]$`, r`$[3, 8, 1, 5, 2, 2, 7]$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Synthèse bac : tri d'une copie et alias`, prompt: r`On exécute le script Python suivant :
[code]
L = [4, 2, 7, 2, 9]
M = L[:]
M.sort()
N = L
L.append(M[0])
N.pop(3)
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La liste L vaut [4, 2, 7, 9, 2] à la fin.`, r`La liste M vaut [2, 2, 4, 7, 9] à la fin.`, r`Les listes L et N sont deux listes distinctes.`, r`À la fin, N.index(9) vaut 3.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "1re-python-formulaire-s1": [
    { title: r`Valeur de la compréhension k fois k pour k dans range de 4`, prompt: r`En Python, que vaut la liste en compréhension suivante ?
[code]
[k*k for k in range(4)]
[/code]`, type: "qcm", options: [r`$[0, 1, 4, 9, 16]$`, r`$[0, 1, 4, 9]$`, r`$[1, 4, 9, 16]$`, r`$[0, 1, 2, 3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Somme des entiers engendrés par range pas de 3`, prompt: r`On exécute le script Python suivant :
[code]
s = 0
for k in range(1, 11, 3):
    s = s + k
[/code]
Que vaut $s$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 22 }, difficulty: 1 },
    { title: r`Valeur renvoyée par une fonction sans return`, prompt: r`On considère la fonction Python $f$ suivante :
[code]
def f(x):
    x + 2
[/code]
Que renvoie l'appel $f(5)$ ? Répondre par le mot-clé Python correspondant.`, type: "short", answer: { type: "short", accepted: ["None"] }, difficulty: 1 },
    { title: r`Quotient entier et reste de 17 par 5`, prompt: r`En Python, que vaut le couple (17 // 5, 17 % 5) ?`, type: "qcm", options: [r`$(2, 3)$`, r`$(3, 0)$`, r`$(3, 2)$`, r`$(3.4, 2)$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Somme d'une liste en compréhension filtrée`, prompt: r`On exécute le script Python suivant :
[code]
L = [2*x for x in range(1, 6) if x % 2 == 1]
s = sum(L)
[/code]
Que vaut $s$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 2 },
    { title: r`Mot-clé pour passer au tour suivant`, prompt: r`Dans une boucle Python qui parcourt des entiers $k$, quelle instruction permet de passer immédiatement au tour suivant sans exécuter la suite du corps de la boucle ? Répondre par le mot-clé, sans parenthèses.`, type: "short", answer: { type: "short", accepted: ["continue"] }, difficulty: 2 },
    { title: r`Initialisation d'un accumulateur produit`, prompt: r`On veut calculer le produit des éléments d'une liste non vide $L$ à l'aide du script suivant, où $P$ est initialisé avant la boucle :
[code]
for x in L:
    P = P * x
[/code]
Quelle valeur faut-il donner à $P$ avant la boucle ?`, type: "qcm", options: [r`$P = 0$`, r`$P = 1$`, r`$P = L[0]$`, r`$P = \text{len}(L)$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Produit des entiers de 1 à 4 par accumulateur`, prompt: r`On exécute le script Python suivant :
[code]
P = 1
for k in range(1, 5):
    P = P * k
[/code]
Que vaut $P$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 2 },
    { title: r`Liste en compréhension avec choix conditionnel`, prompt: r`Que vaut la liste Python suivante ?
[code]
[x if x % 2 == 0 else -x for x in [1, 2, 3, 4]]
[/code]`, type: "qcm", options: [r`$[1, -2, 3, -4]$`, r`$[2, 4]$`, r`$[-1, -2, -3, -4]$`, r`$[-1, 2, -3, 4]$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Somme des multiples de 3 dans une fonction`, prompt: r`On considère la fonction Python suivante, où $n$ désigne un entier naturel non nul :
[code]
def mystere(n):
    s = 0
    for k in range(1, n + 1):
        if k % 3 == 0:
            s = s + k
    return s
[/code]
Que renvoie mystere(12) ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 3 },
    { title: r`Visibilité d'une variable locale hors de la fonction`, prompt: r`On considère la fonction $f$ définie par def f(): x = 3. Après un appel de $f$, la variable $x$ existe-t-elle dans le programme principal ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Propriétés de range avec pas positif ou négatif`, prompt: r`Parmi les affirmations suivantes sur l'instruction range de Python, lesquelles sont vraies ?`, type: "multi", options: [r`range(0, 9, 2) engendre les entiers 0, 2, 4, 6, 8.`, r`range(9, 0, -2) engendre les entiers 9, 7, 5, 3, 1.`, r`range(8, 0, 2) engendre un itérable vide.`, r`range(0, 8, 2) engendre les entiers 0, 2, 4, 6, 8.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Effet de break dans une boucle while`, prompt: r`On exécute le script Python suivant :
[code]
i = 0
s = 0
while i < 10:
    i = i + 2
    if i == 6:
        break
    s = s + i
[/code]
Que vaut $s$ à la fin ?`, type: "qcm", options: [r`$6$`, r`$12$`, r`$2$`, r`$30$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Variable globale et paramètre local de même nom`, prompt: r`On exécute le script Python suivant :
[code]
x = 5
def f(x):
    x = x + 1
    return x
y = f(2)
[/code]
Que valent $x$ et $y$ à la fin ?`, type: "qcm", options: [r`$x = 3$ et $y = 3$`, r`$x = 5$ et $y = 6$`, r`$x = 5$ et $y = 3$`, r`$x = 6$ et $y = 6$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Expression de la somme des n premiers entiers impairs`, prompt: r`On considère la fonction Python suivante :
[code]
def S(n):
    s = 0
    for k in range(1, n + 1):
        s = s + 2*k - 1
    return s
[/code]
Pour $n\ge1$, donner l'expression de S(n) en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "n^2", variable: "n" }, difficulty: 4 },
    { title: r`Nombre d'itérations de la suite de Syracuse pour 6`, prompt: r`On exécute le script Python suivant :
[code]
a = 6
c = 0
while a > 1:
    if a % 2 == 0:
        a = a // 2
    else:
        a = 3 * a + 1
    c = c + 1
[/code]
Que vaut $c$ à la fin ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Nombre de divisions entières par 2 pour atteindre 1`, prompt: r`On considère la fonction Python suivante, où $n$ est un entier strictement positif :
[code]
def f(n):
    c = 0
    while n > 1:
        n = n // 2
        c = c + 1
    return c
[/code]
Que renvoie f(2027) ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Compréhensions, range et instruction break`, prompt: r`Parmi les affirmations suivantes sur les boucles et compréhensions en Python, lesquelles sont vraies ?`, type: "multi", options: [r`La liste en compréhension [x for x in range(3)] vaut [0, 1, 2].`, r`L'instruction range(5, 0, -2) engendre 5, 3, 1.`, r`L'instruction range(4, 1) engendre 4, 3, 2, 1.`, r`Dans une boucle for, l'instruction break interrompt immédiatement la boucle.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Compréhension avec filtre et choix conditionnel imbriqués`, prompt: r`Que vaut la liste Python suivante ?
[code]
[k if k % 2 == 0 else 10 - k for k in range(1, 6) if k != 3]
[/code]`, type: "qcm", options: [r`$[1, 2, 4, 5]$`, r`$[9, 2, 7, 4, 5]$`, r`$[9, 2, 4, 5]$`, r`$[9, 2, 4, 5, 0]$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Comptage des itérations de deux boucles imbriquées`, prompt: r`On considère la fonction Python suivante, où $n$ est un entier naturel non nul :
[code]
def h(n):
    c = 0
    for i in range(1, n + 1):
        for j in range(i, n + 1):
            c = c + 1
    return c
[/code]
Que renvoie h(5) ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
  ],
  "1re-python-formulaire-s2": [
    { title: r`Liste des premiers termes par compréhension`, prompt: r`On considère la suite $(u_n)$ définie pour tout entier $n \ge 0$ par $u_n = 3n - 1$. On exécute en Python la compréhension suivante :
[code]
[3*n - 1 for n in range(5)]
[/code]
Quelle liste obtient-on ?`, type: "qcm", options: [r`$[-1, 2, 5, 8, 11]$`, r`$[-1, 2, 5, 8, 11, 14]$`, r`$[2, 5, 8, 11, 14]$`, r`$[0, 3, 6, 9, 12]$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Terme de rang 4 par récurrence`, prompt: r`On construit en Python la liste des termes d'une suite $(u_n)$ par le programme suivant :
[code]
u = [3]
for k in range(4):
    u.append(2*u[-1] - 1)
[/code]
La liste ainsi obtenue contient $u_0, u_1, \ldots, u_4$. Quelle est la valeur de $u_4$ ?`, type: "numeric", answer: { type: "numeric", value: 33 }, difficulty: 1 },
    { title: r`Suite de Fibonacci par affectation simultanée`, prompt: r`On exécute le programme Python suivant :
[code]
a, b = 0, 1
for k in range(5):
    a, b = b, a + b
[/code]
Quelle est la valeur de la variable $a$ à la fin de l'exécution ?`, type: "qcm", options: [r`$3$`, r`$5$`, r`$8$`, r`$13$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Accumulateur d'une somme géométrique`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 3u_n$. On exécute le programme suivant :
[code]
u = 1
S = 0
for k in range(4):
    u = 3*u
    S = S + u
[/code]
Que vaut la variable $S$ à la fin de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 1 },
    { title: r`Seuil d'une suite avec une boucle while`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. On exécute le programme suivant :
[code]
u = 1
n = 0
while u < 100:
    u = 2*u + 1
    n = n + 1
[/code]
Que vaut la variable $n$ à la sortie de la boucle ? C'est le plus petit entier $n$ tel que $u_n \ge 100$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Indice du maximum avec un test strict`, prompt: r`On considère la liste $L = [4, 6, 2, 9, 5]$ et le programme Python suivant :
[code]
L = [4, 6, 2, 9, 5]
m = L[0]
i = 0
for k in range(1, len(L)):
    if L[k] > m:
        m = L[k]
        i = k
[/code]
Que vaut la variable $i$ à la fin de l'exécution ?`, type: "qcm", options: [r`$0$`, r`$1$`, r`$3$`, r`$4$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Propriétés d'un algorithme de maximum`, prompt: r`On recherche le maximum d'une liste non vide $L$ en un seul parcours, sans tri préalable. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On initialise le maximum avec le premier élément de la liste.`, r`Avec un test strict, on obtient l'indice de la dernière occurrence du maximum.`, r`Avec un test large, on obtient l'indice de la dernière occurrence du maximum.`, r`Il faut trier la liste au préalable pour trouver le maximum en un seul parcours.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Coefficient directeur d'une sécante`, prompt: r`Soit $f(x) = x^2$, $a = 1$ et $h = 0{,}1$. Pour tout entier $k \ge 1$, on pose
$$t_k = \dfrac{f(a + kh) - f(a)}{kh}.$$
Exprimer $t_k$ en fonction de $k$ sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "2+0.1*k", variable: "k" }, difficulty: 2 },
    { title: r`Nombre d'itérations de la suite de Syracuse`, prompt: r`On applique l'algorithme de Syracuse au nombre entier $u = 6$ :
[code]
u = 6
n = 0
while u != 1:
    if u % 2 == 0:
        u = u // 2
    else:
        u = 3*u + 1
    n = n + 1
[/code]
Combien de fois le corps de la boucle s'exécute-t-il, c'est-à-dire que vaut $n$ à la sortie ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Plus petite factorielle dépassant 1000`, prompt: r`Pour un entier $n \ge 2$, on calcule la factorielle $P = 1 \times 2 \times \cdots \times n$ avec le programme suivant :
[code]
P = 1
for k in range(2, n + 1):
    P = P * k
[/code]
Quelle est la plus petite valeur de $n$ pour laquelle $P > 1000$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Nombre d'itérations pour une dichotomie`, prompt: r`On applique l'algorithme de dichotomie à une fonction continue sur l'intervalle $[a\,;\,b] = [1\,;\,2]$. À chaque itération, la largeur de l'intervalle est divisée par $2$. Combien d'itérations au minimum faut-il pour que la largeur finale soit inférieure ou égale à $\varepsilon = 10^{-2}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Qualité de la convergence de Newton`, prompt: r`Soit $f$ une fonction deux fois dérivable au voisinage d'une racine $r$ telle que $f(r) = 0$ et $f'(r) \ne 0$. La méthode de Newton, définie par $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$, converge localement vers $r$. Comment qualifie-t-on cette convergence ?`, type: "short", answer: { type: "short", accepted: ["quadratique", "convergence quadratique"] }, difficulty: 3 },
    { title: r`Coûts des algorithmes classiques`, prompt: r`Parmi les affirmations suivantes sur le coût des algorithmes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour une liste de longueur $n = 1000$, le parcours qui cherche le maximum effectue environ $1000$ comparaisons, soit un coût $O(n)$.`, r`Pour $\varepsilon = 10^{-6}$ et un intervalle de largeur $1$, la dichotomie nécessite au moins $20$ itérations, ce qui est cohérent avec $O(\log_2(1/\varepsilon))$.`, r`La méthode de Newton converge pour tout point de départ $x_0$, même très loin d'une racine simple.`, r`Un parcours de liste est de coût $O(2^n)$, car il faut examiner toutes les paires d'éléments.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Initialisation fautive d'un maximum`, prompt: r`On exécute le programme Python suivant :
[code]
L = [-5, -2, -8]
m = 0
for x in L:
    if x > m:
        m = x
[/code]
Que vaut la variable $m$ à la fin de l'exécution ?`, type: "qcm", options: [r`$-2$`, r`$-8$`, r`$-5$`, r`$0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Trace d'une dichotomie sur un intervalle`, prompt: r`On considère $f(x) = x^3 - x - 1$, continue sur $[1\,;\,2]$, avec $f(1) = -1$ et $f(2) = 5$. On exécute l'algorithme suivant :
[code]
a = 1
b = 2
while b - a > 0.1:
    m = (a + b)/2
    if f(a)*f(m) <= 0:
        b = m
    else:
        a = m
[/code]
Quelle est la valeur de $b$ à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 1.375 }, difficulty: 4 },
    { title: r`Sécantes d'une fonction cubique`, prompt: r`Soit $f(x) = x^3$, $a = 1$ et $h = 0{,}1$. Pour tout entier $k \ge 1$, on pose
$$t_k = \dfrac{f(a + kh) - f(a)}{kh}.$$
Exprimer $t_k$ en fonction de $k$ sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "3+0.3*k+0.01*k^2", variable: "k" }, difficulty: 4 },
    { title: r`Itérations de Newton pour racine carrée de 2`, prompt: r`On considère $f(x) = x^2 - 2$ et on exécute le programme Python suivant :
[code]
x = 2
n = 0
while abs(x*x - 2) > 10**(-6):
    x = x - (x*x - 2)/(2*x)
    n = n + 1
[/code]
Combien de fois l'instruction qui modifie $x$ est-elle exécutée ? Autrement dit, que vaut $n$ à la sortie de la boucle ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Erreur et positivité de la suite de Newton`, prompt: r`On applique la méthode de Newton à $f(x) = x^2 - 2$ en partant de $x_0 = 2$. Pour tout $n \ge 0$ tel que $f'(x_n) \ne 0$, on pose $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout entier $n$, $x_n > \sqrt{2}$.`, r`$x_{n+1} - \sqrt{2} = \dfrac{(x_n - \sqrt{2})^2}{2x_n}$.`, r`Chaque itération double le nombre de décimales exactes, ce qui traduit une convergence linéaire.`, r`Le test d'arrêt $\lvert f(x_n) \rvert \le \varepsilon$ ne peut jamais être atteint, car $f$ ne s'annule pas sur $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Convergence de Newton pour x au cube`, prompt: r`On applique la méthode de Newton à $f(x) = x^3$ en partant de $x_0 = 1$, avec $x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}$. La suite $(x_n)$ converge vers $0$. Sa convergence vers $0$ est-elle quadratique ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
    { title: r`Synthèse : suite, boucle while et seuil`, prompt: r`On considère la suite $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = \dfrac{u_n + 3}{2}$. On exécute le programme suivant :
[code]
u = 5
n = 0
while u - 3 > 0.1:
    u = (u + 3)/2
    n = n + 1
[/code]
Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$u_n = 3 + 2^{1-n}$ pour tout entier $n \ge 0$.`, r`À la sortie de la boucle, on a $n = 4$.`, r`À la sortie de la boucle, on a $u = 3.0625$.`, r`La boucle s'arrête dès que $u - 3 \le 0.1$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
  ],
  "1re-python-formulaire-s3": [
    { title: r`Domaine de valeurs de random.randint(1, 6)`, prompt: r`En Python, l'appel random.randint(1, 6) renvoie un entier choisi uniformément parmi les valeurs de l'ensemble :`, type: "qcm", options: [r`$\{0;1;\dots;6\}$`, r`$\{1;2;\dots;6\}$`, r`$\{1;2;\dots;5\}$`, r`$[1;6[$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Deuxième itération d'Euler pour y' = y`, prompt: r`On applique la méthode d'Euler à l'équation $y'=y$ avec la condition initiale $y(0)=1$ et le pas $h=0{,}2$. On note $y_k$ la valeur approchée de $y(kh)$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 1.44 }, difficulty: 1 },
    { title: r`Valeur 1 possible pour random.random()`, prompt: r`On tire un nombre $u$ avec l'instruction Python random.random(). Vrai ou faux : la valeur $u=1$ peut être obtenue exactement. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Estimation de pi par la fréquence des points`, prompt: r`Dans la méthode de Monte-Carlo pour estimer $\pi$, on tire $n$ points $(X_i,Y_i)$ uniformément dans $[0;1]^2$ et on note $f$ la fréquence des points tels que $X_i^2+Y_i^2\le 1$. Exprimer l'estimation de $\pi$ en fonction de $f$.`, type: "expression", answer: { type: "expression", expected: "4*f", variable: "f" }, difficulty: 1 },
    { title: r`Valeurs renvoyées par random.choice`, prompt: r`On considère la liste $L=[3,5,8,10]$ et l'instruction Python random.choice(L). Quelle affirmation est exacte ?`, type: "qcm", options: [r`random.choice(L) renvoie un réel uniforme sur $[3\,;\,10]$.`, r`random.choice(L) renvoie un entier uniforme sur $\{0\,;\,1\,;\,2\,;\,3\}$.`, r`random.choice(L) renvoie chacun des quatre éléments de $L$ avec la probabilité $\frac14$.`, r`random.choice(L) renvoie toujours le dernier élément $10$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Deuxième itération d'Euler avec condition initiale 2`, prompt: r`On applique la méthode d'Euler à l'équation $y'=y$ avec la condition initiale $y(0)=2$ et le pas $h=0{,}1$. On note $y_k$ la valeur approchée de $y(kh)$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 2.42 }, difficulty: 2 },
    { title: r`Nombre de valeurs distinctes de random.randint`, prompt: r`On note $N$ le nombre de valeurs distinctes que peut renvoyer l'appel Python random.randint(1, 20). Que vaut $N$ ? Répondre par un entier.`, type: "short", answer: { type: "short", accepted: ["20"] }, difficulty: 2 },
    { title: r`Vrai ou faux sur les tirages aléatoires en Python`, prompt: r`Parmi les affirmations suivantes sur les tirages aléatoires avec $u=\text{random.random}()$, lesquelles sont vraies ?`, type: "multi", options: [r`random.random() peut renvoyer exactement la valeur $1$.`, r`random.randint(1, 6) peut renvoyer la valeur $6$.`, r`random.choice([2, 4, 6]) peut renvoyer la valeur $4$.`, r`random.random() renvoie un réel uniforme sur $[0\,;\,1[$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Espérance d'une variable simulée par seuils`, prompt: r`On simule une variable aléatoire $X$ à valeurs dans $\{2\,;\,5\,;\,9\}$ par le script suivant :
[code]
u = random.random()
if u < 0.3:
    x = 2
elif u < 0.8:
    x = 5
else:
    x = 9
[/code]
Calculer l'espérance $E(X)$.`, type: "numeric", answer: { type: "numeric", value: 4.9 }, difficulty: 3 },
    { title: r`Espérance et comportement de la moyenne empirique`, prompt: r`On prélève un échantillon de taille $n$ d'une variable $X$ d'espérance $E(X)=12$ et d'écart type $\sigma=3$. On note $\bar{X}_n$ la moyenne empirique de l'échantillon. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$E(\bar{X}_n)$ augmente avec $n$.`, r`$\bar{X}_n$ est toujours égale à $12$, quelle que soit la taille de l'échantillon.`, r`$E(\bar{X}_n)=12$ pour tout $n\ge1$, et $\bar{X}_n$ se rapproche de $12$ quand $n$ grandit.`, r`Quand $n$ grandit, $\bar{X}_n$ s'éloigne de $12$.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Estimation de pi par Monte-Carlo sur 10 000 points`, prompt: r`Dans la méthode de Monte-Carlo pour estimer $\pi$, on tire $n=10\,000$ points dans $[0\,;\,1[^2$. Sur ces $10\,000$ points, $7\,850$ vérifient $x^2+y^2\le 1$. Donner l'estimation de $\pi$ obtenue.`, type: "numeric", answer: { type: "numeric", value: 3.14 }, difficulty: 3 },
    { title: r`Propriétés de la méthode d'Euler pour y' = y`, prompt: r`On applique la méthode d'Euler à l'équation $y'=y$ avec $y(0)=1$, un pas $h=\frac{T}{N}$ et $N$ itérations sur $[0\,;\,T]$. Lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$y_{k+1}=y_k+h\,y_k=(1+h)y_k$.`, r`$y_k=(1+h)^k$ pour tout entier $k$ compris entre $0$ et $N$.`, r`$y_N=\left(1+\frac{T}{N}\right)^N$ tend vers $e^T$ quand $N$ tend vers $+\infty$.`, r`La méthode d'Euler donne la solution exacte pour cette équation car $y'=y$ est linéaire.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taille d'échantillon pour une fluctuation donnée`, prompt: r`On estime une probabilité $p$ par la fréquence $F_n$ observée sur un échantillon de taille $n$. L'écart type de $F_n$ vaut $\sigma=\frac{\sqrt{p(1-p)}}{\sqrt n}$. Pour $p=0{,}5$, quelle est la plus petite taille $n$, multiple de $100$, telle que $\sigma\le0{,}01$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 4 },
    { title: r`Intervalles de simulation d'une loi discrète`, prompt: r`On veut simuler une variable $X$ à valeurs dans $\{1\,;\,2\,;\,3\,;\,4\}$ de loi $(0{,}1\,;\,0{,}2\,;\,0{,}3\,;\,0{,}4)$ à partir de $u=\text{random.random}()$. Quelle découpe de $[0\,;\,1[$ simule correctement $X$ ?`, type: "qcm", options: [r`$[0\,;\,0{,}1[\to1$, $[0{,}1\,;\,0{,}3[\to2$, $[0{,}3\,;\,0{,}6[\to3$, $[0{,}6\,;\,1[\to4$`, r`$[0\,;\,0{,}1[\to1$, $[0{,}1\,;\,0{,}2[\to2$, $[0{,}2\,;\,0{,}3[\to3$, $[0{,}3\,;\,1[\to4$`, r`$[0\,;\,0{,}4[\to4$, $[0{,}4\,;\,0{,}7[\to3$, $[0{,}7\,;\,0{,}9[\to2$, $[0{,}9\,;\,1[\to1$`, r`$[0\,;\,0{,}1[\to1$, $[0{,}1\,;\,0{,}3[\to3$, $[0{,}3\,;\,0{,}6[\to2$, $[0{,}6\,;\,1[\to4$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Méthode d'Euler pour une équation non autonome`, prompt: r`On applique la méthode d'Euler avec le pas $h=0{,}5$ à l'équation $y'=x+y$ avec $y(0)=1$ sur $[0\,;\,1]$. On pose $x_k=kh$ et $y_{k+1}=y_k+h(x_k+y_k)$. Calculer $y_2$.`, type: "numeric", answer: { type: "numeric", value: 2.5 }, difficulty: 4 },
    { title: r`Valeur approchée de e par Euler en n pas`, prompt: r`On applique la méthode d'Euler à $y'=y$ avec $y(0)=1$ sur $[0\,;\,1]$ en $n$ pas de longueur $h=\frac1n$. Exprimer la valeur approchée $y_n$ de $y(1)$ en fonction de $n$.`, type: "expression", answer: { type: "expression", expected: "(1+1/n)^n", variable: "n" }, difficulty: 4 },
    { title: r`Variance d'une variable simulée par seuils`, prompt: r`On simule une variable aléatoire $X$ à valeurs dans $\{0\,;\,1\,;\,2\,;\,3\}$ par le script suivant :
[code]
u = random.random()
if u < 0.15:
    x = 0
elif u < 0.4:
    x = 1
elif u < 0.75:
    x = 2
else:
    x = 3
[/code]
Calculer la variance $V(X)$.`, type: "numeric", answer: { type: "numeric", value: 1.01 }, difficulty: 5 },
    { title: r`Comportement de l'approximation d'Euler de e`, prompt: r`On applique la méthode d'Euler à $y'=y$ avec $y(0)=1$ sur $[0\,;\,1]$ en $N$ pas de pas $h=\frac1N$. La valeur approchée de $e$ obtenue est $y_N=\left(1+\frac1N\right)^N$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Pour $N=100$, $y_N$ est exactement égal à $e$.`, r`$y_N$ est toujours supérieur à $e$ et converge vers $e$ quand $N$ tend vers $+\infty$.`, r`$y_N$ est toujours inférieur à $e$ et converge vers $e$ quand $N$ tend vers $+\infty$.`, r`$y_N$ converge vers $2$ quand $N$ tend vers $+\infty$.`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Fluctuation typique d'une moyenne Monte-Carlo`, prompt: r`On estime $I=\int_0^1 x^2\,dx$ par la méthode de Monte-Carlo en calculant la moyenne de $n=10\,000$ variables $U_k^2$, où les $U_k$ sont indépendantes et uniformes sur $[0\,;\,1[$. On admet que l'écart type de $U^2$ vaut $\sigma=0{,}298$. Donner la valeur exacte de la fluctuation typique $\frac{\sigma}{\sqrt n}$ de la moyenne obtenue.`, type: "numeric", answer: { type: "numeric", value: 0.00298 }, difficulty: 6 },
    { title: r`Simulation d'une probabilité et loi des grands nombres`, prompt: r`Une variable $X$ à valeurs dans $\{1\,;\,2\,;\,3\,;\,4\}$ a pour loi $(0{,}15\,;\,0{,}35\,;\,0{,}3\,;\,0{,}2)$. On simule $n$ expériences indépendantes et on note $F_n$ la fréquence des fois où $X\ge3$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$F_n$ est exactement égale à $p=P(X\ge3)$ pour tout $n\ge1$.`, r`Une simulation avec un très grand nombre $n$ démontre rigoureusement que $p=0{,}5$.`, r`Quand $n$ augmente, $F_n$ s'éloigne de $p$ en probabilité.`, r`On a $p=P(X\ge3)=0{,}5$ et, quand $n$ grandit, $F_n$ se rapproche de $p$ selon la loi des grands nombres.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "1re-python-p0-s0": [
    r`**Étape 1 — Se rappeler le départ des indices.**
En Python, le premier élément d'une liste porte l'indice $0$. Ainsi, pour $L = [8, 3, 14, 25, 6]$, on a $L[0] = 8$, puis $L[1] = 3$, $L[2] = 14$, $L[3] = 25$ et $L[4] = 6$.

**Étape 2 — Éliminer les distracteurs.**
La proposition A donne $8$, qui est $L[0]$ et non $L[1]$. La proposition B donne $14$, qui est $L[2]$ : c'est l'erreur consistant à lire l'élément de rang $2$ à l'indice $2$. La proposition D donne $25$, qui est $L[3]$.

**Étape 3 — Conclure.**
La valeur de $L[1]$ est bien $3$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Comprendre la notion de longueur.**
La longueur d'une liste est le nombre d'éléments qu'elle contient, séparés par des virgules au premier niveau des crochets. Ici les éléments sont de types différents : un entier, un flottant, une chaîne de caractères, un booléen et un entier.

**Étape 2 — Compter les éléments.**
On compte un par un : $4$ (indice $0$), $2.5$ (indice $1$), la chaîne 'sept' (indice $2$), le booléen True (indice $3$) et $8$ (indice $4$). Il y a donc $5$ éléments, et le dernier indice est $4$.

**Étape 3 — Vérifier.**
On a bien $\operatorname{len}(L) = 5$, et les indices valides vont de $0$ à $4$, soit $5$ indices.

> **Conclusion.** La longueur de la liste est $\boxed{5}$.`,
    r`**Étape 1 — Relire la définition.**
Une liste est une suite finie et ordonnée d'éléments. Une liste de longueur nulle ne possède aucun élément : elle s'écrit avec une paire de crochets vide, $[]$, et vérifie $\operatorname{len}([]) = 0$.

**Étape 2 — Nommer l'objet.**
Dans le vocabulaire Python et dans le cours, une liste qui ne contient aucun élément est appelée la liste vide. Ce n'est pas une liste contenant le nombre zéro : $[0]$ contient un élément et a pour longueur $1$.

**Étape 3 — Répondre.**
La réponse attendue est donc « liste vide » (le mot seul « vide » est aussi accepté).

> **Conclusion.** La réponse est « liste vide ».`,
    r`**Étape 1 — Vérifier la proposition A.**
La liste $[3, 1, 4]$ contient trois éléments, donc sa longueur vaut $3$ : la proposition A est vraie.

**Étape 2 — Réfuter la proposition B.**
Les indices commencent à $0$ : le premier élément d'une liste $L$ s'obtient par $L[0]$, et non par $L[1]$, qui donne le deuxième élément. La proposition B est fausse.

**Étape 3 — Vérifier les propositions C et D.**
La liste $[10, 20, 30, 40]$ possède quatre éléments : C est vraie. Enfin, une liste peut mélanger entiers, flottants, chaînes, booléens ou d'autres listes : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste $[3, 1, 4]$ contient trois éléments. », la proposition C : « $\operatorname{len}([10, 20, 30, 40])$ vaut $4$. » et la proposition D : « Une liste peut contenir des éléments de types différents. ».`,
    r`**Étape 1 — Déterminer la longueur de la liste.**
La liste $L = [6, 14, 3, 18, 9, 21, 12, 5]$ contient $8$ éléments : on vérifie que $\operatorname{len}(L) = 8$.

**Étape 2 — Utiliser la règle des indices.**
Pour une liste de longueur $n$, les indices valides sont $0, 1, \ldots, n-1$. Ici $n = 8$, donc le dernier indice est
$$8 - 1 = 7.$$

**Étape 3 — Vérifier.**
En comptant : $L[0] = 6$, $L[1] = 14$, $L[2] = 3$, $L[3] = 18$, $L[4] = 9$, $L[5] = 21$, $L[6] = 12$ et $L[7] = 5$. Le dernier élément $5$ est bien à l'indice $7$.

> **Conclusion.** L'indice du dernier élément de $L$ est $\boxed{7}$.`,
    r`**Étape 1 — Lire les valeurs nécessaires.**
Dans $L = [4, 9, 2, 7]$, on a $L[2] = 2$ et $L[0] = 4$.

**Étape 2 — Calculer puis affecter.**
L'instruction calcule d'abord $L[2] + L[0] = 2 + 4 = 6$, puis remplace l'élément d'indice $2$ par $6$. La liste devient $[4, 9, 6, 7]$ ; les autres éléments ne changent pas et la longueur reste égale à $4$.

**Étape 3 — Éliminer les autres propositions.**
B modifie $L[0]$ au lieu de $L[2]$ ; C ajoute un élément à la fin, ce qui changerait la longueur, contrairement à une affectation indicée ; D modifie $L[3]$ en lui ajoutant $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $[4, 9, 6, 7]$ ».`,
    r`**Étape 1 — Écrire les indices valides.**
Pour une liste $L$ de longueur $n$, les indices valides sont les entiers de $0$ à $n-1$ inclus. Ici $n = 5$, donc les seuls indices valides sont $0, 1, 2, 3, 4$.

**Étape 2 — Identifier le cinquième élément.**
Le cinquième élément est l'élément de rang $5$, c'est-à-dire d'indice $5 - 1 = 4$ : on l'obtient par $L[4]$.

**Étape 3 — Conclure sur l'écriture $L[5]$.**
L'indice $5$ n'existe pas pour une liste de longueur $5$ : l'écriture $L[5]$ ne donne pas accès au cinquième élément. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer la nouvelle valeur.**
Dans $L = [5, 8, 12]$, on a $L[1] = 8$ et $L[2] = 12$, donc $L[1] + L[2] = 20$. L'élément d'indice $1$ est remplacé par $20$ : la liste devient $[5, 20, 12]$.

**Étape 2 — Vérifier les affirmations vraies.**
La nouvelle liste est bien $[5, 20, 12]$ : A est vraie. L'élément d'indice $1$ est le deuxième de la liste et vaut maintenant $20$ : C et D sont vraies.

**Étape 3 — Réfuter la proposition B.**
Une affectation indicée remplace un élément sans en ajouter : la longueur reste égale à $3$ et ne passe pas à $4$. B est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La nouvelle liste est $[5, 20, 12]$. », la proposition C : « La valeur de $L[1]$ vaut maintenant $20$. » et la proposition D : « Le deuxième élément de $L$ est remplacé par $20$. ».`,
    r`**Étape 1 — Première affectation.**
Dans $L = [3, 7, 2, 9, 5]$, on a $L[1] = 7$ et $L[0] = 3$. Donc $L[1]$ devient $7 + 3 = 10$ et la liste devient $[3, 10, 2, 9, 5]$.

**Étape 2 — Deuxième affectation.**
Les indices $4$ et $2$ n'ont pas été modifiés : $L[4] = 5$ et $L[2] = 2$. Donc $L[3]$ devient $5 - 2 = 3$ et la liste devient $[3, 10, 2, 3, 5]$.

**Étape 3 — Calculer la somme demandée.**
On a $L[1] = 10$ et $L[3] = 3$, donc
$$L[1] + L[3] = 10 + 3 = 13.$$

> **Conclusion.** La valeur demandée est $\boxed{13}$.`,
    r`**Étape 1 — Exécuter la première affectation.**
Dans $L = [4, 6, 8, 10]$, on a $L[3] = 10$. L'instruction [code]L[0] = L[3][/code] remplace donc l'élément d'indice $0$ par $10$ : la liste devient $[10, 6, 8, 10]$.

**Étape 2 — Exécuter la deuxième affectation.**
L'ancienne valeur $4$ a été perdue. Maintenant $L[0] = 10$, donc [code]L[3] = L[0][/code] affecte $10$ à l'indice $3$. La liste reste $[10, 6, 8, 10]$.

**Étape 3 — Éliminer les distracteurs.**
A suppose un échange réussi, B suppose que rien ne bouge, C inverse l'ordre des deux instructions en croyant que $L[0]$ vaut encore $4$. Seule D correspond à la liste obtenue.

> **Conclusion.** La bonne réponse est la proposition D : « $[10, 6, 8, 10]$ ».`,
    r`**Étape 1 — Rappeler la règle des indices.**
Pour une liste de longueur $n$, les indices valides sont $0, 1, \ldots, n-1$ : l'indice du dernier élément vaut toujours « longueur moins $1$ ».

**Étape 2 — Appliquer avec la longueur $3n+1$.**
Ici la longueur est $3n+1$, donc l'indice du dernier élément est
$$(3n+1) - 1 = 3n.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 2$, la liste contient $3 \times 2 + 1 = 7$ éléments, d'indices $0$ à $6$, et le dernier indice vaut $6 = 3 \times 2$. La formule $3n$ est cohérente.

> **Conclusion.** L'indice du dernier élément est $\boxed{3n}$.`,
    r`**Étape 1 — Calculer la nouvelle valeur.**
Dans $L = [8, 5, 3, 7]$, l'indice $1$ correspond au deuxième élément, qui vaut $5$. L'instruction [code]L[1] = 20[/code] remplace cette valeur par $20$ : la liste devient $[8, 20, 3, 7]$.

**Étape 2 — Déterminer la longueur.**
Une affectation indicée remplace un élément par un autre sans en ajouter ni en supprimer. La liste contient donc toujours $4$ éléments : $\operatorname{len}(L) = 4$.

**Étape 3 — Répondre à la question.**
La longueur de $L$ reste égale à $4$, et non à $5$. La réponse à la question posée est donc non.

> **Conclusion.** La longueur de $L$ n'est pas égale à $5$ : la réponse est « non ».`,
    r`**Étape 1 — Lire les éléments imbriqués.**
La liste $L$ contient trois éléments, qui sont eux-mêmes des listes : $L[0] = [3, 5]$, $L[1] = [8, 1, 4]$ et $L[2] = [7, 2]$.

**Étape 2 — Calculer $a$ et $b$.**
La liste $L[1] = [8, 1, 4]$ contient $3$ éléments, donc $a = \operatorname{len}(L[1]) = 3$. Dans $L[2] = [7, 2]$, l'élément d'indice $1$ est $2$, donc $b = L[2][1] = 2$.

**Étape 3 — Calculer l'expression.**
Enfin $L[0][1] = 5$, d'où
$$a \times b + L[0][1] = 3 \times 2 + 5 = 6 + 5 = 11.$$

> **Conclusion.** La valeur de l'expression est $\boxed{11}$.`,
    r`**Étape 1 — Première affectation.**
Dans $L = [4, 9, 2, 7, 5]$, on a $L[0] = 4$ et $L[4] = 5$. Donc $L[0]$ devient $4 + 5 = 9$ et la liste devient $[9, 9, 2, 7, 5]$.

**Étape 2 — Deuxième affectation.**
On utilise la valeur mise à jour $L[0] = 9$ et $L[1] = 9$. Donc $L[2]$ devient $9 - 9 = 0$ : la liste finale est $[9, 9, 0, 7, 5]$.

**Étape 3 — Vérifier les affirmations.**
A est vraie car $L[0] = 9$. B est fausse : $L[2]$ vaut $0$, pas $-5$, valeur que l'on obtiendrait avec l'ancien $L[0] = 4$. C est vraie : la longueur reste $5$. D est fausse car $L[0]$ a changé.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À la fin, $L[0]$ vaut $9$. » et la proposition C : « La longueur de la liste reste égale à $5$. ».`,
    r`**Étape 1 — Première instruction.**
Dans $L = [1, 3, 5, 7]$, on a $L[0] = 1$. Donc [code]L[3] = L[0][/code] remplace l'élément d'indice $3$ par $1$ : la liste devient $[1, 3, 5, 1]$.

**Étape 2 — Deuxième et troisième instructions.**
Ensuite $L[0]$ prend la valeur de $L[2]$, soit $5$ : la liste devient $[5, 3, 5, 1]$. Enfin $L[2]$ prend la valeur de $L[3]$, qui vaut maintenant $1$ : la liste finale est $[5, 3, 1, 1]$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à la première instruction seule, D aux deux premières seules, C utilise l'ancienne valeur $7$ de $L[3]$ pour $L[0]$. Seule B donne la liste finale.

> **Conclusion.** La bonne réponse est la proposition B : « $[5, 3, 1, 1]$ ».`,
    r`**Étape 1 — Relier indice et rang.**
Dans la liste $L = [7, 14, 21, \ldots, 7n]$, l'élément de rang $k+1$ est le multiple $7(k+1)$ et se trouve à l'indice $k$. Autrement dit, $L[k] = 7(k+1)$.

**Étape 2 — Remplacer $k$ par $n-1$.**
L'élément d'indice $n-1$ est le $n$-ième élément de la liste, c'est-à-dire le $n$-ième multiple non nul de $7$ :
$$L[n-1] = 7 \times ((n-1) + 1) = 7n.$$

**Étape 3 — Vérifier.**
Pour $n = 3$, la liste est $[7, 14, 21]$ et $L[3-1] = L[2] = 21 = 7 \times 3$. La formule est correcte.

> **Conclusion.** La valeur de l'élément d'indice $n-1$ est $\boxed{7n}$.`,
    r`**Étape 1 — Première et deuxième affectations.**
Dans $L = [5, 12, 8, 3, 17, 9]$, [code]L[0] = L[5][/code] donne $L[0] = 9$, puis [code]L[5] = L[4][/code] donne $L[5] = 17$. La liste est $[9, 12, 8, 3, 17, 17]$.

**Étape 2 — Troisième et quatrième affectations.**
Ensuite [code]L[4] = L[0][/code] donne $L[4] = 9$, puis [code]L[1] = L[3] + L[2][/code] donne $L[1] = 3 + 8 = 11$. La liste finale est $[9, 11, 8, 3, 9, 17]$.

**Étape 3 — Calculer la somme.**
$$9 + 11 + 8 + 3 + 9 + 17 = 57.$$

> **Conclusion.** La somme des éléments de la liste finale est $\boxed{57}$.`,
    r`**Étape 1 — Suivre la première affectation.**
Avant toute modification, notons $a = L[1]$ et $b = L[3]$. La première instruction [code]L[1] = L[3][/code] écrase $L[1]$ : désormais $L[1] = b$. L'ancienne valeur $a$ est perdue.

**Étape 2 — Suivre la deuxième affectation.**
La seconde instruction [code]L[3] = L[1][/code] lit la valeur actuelle de $L[1]$, qui est $b$, et l'affecte à $L[3]$. On obtient donc $L[3] = b$ : les deux éléments valent $b$, l'ancienne valeur de $L[3]$.

**Étape 3 — Éliminer les distracteurs.**
A décrit l'échange souhaité, qui n'a pas eu lieu ; B est faux puisque $L[1]$ a changé ; D correspondrait à l'ordre inverse des deux instructions.

> **Conclusion.** La bonne réponse est la proposition C : « $L[1]$ et $L[3]$ valent désormais tous les deux l'ancienne valeur de $L[3]$. ».`,
    r`**Étape 1 — Les deux premières instructions.**
Dans $L = [7, 2, 5, 1, 8, 4, 9, 3]$, on calcule $L[0] + L[1] = 7 + 2 = 9$, donc $L[2] = 9$. Puis $L[7] = L[2] \times L[3] = 9 \times 1 = 9$. La liste est $[7, 2, 9, 1, 8, 4, 9, 9]$.

**Étape 2 — Les deux dernières instructions.**
La liste contient toujours $8$ éléments, donc $\operatorname{len}(L) = 8$ et $L[1] = 8$. Puis $L[5] = L[6] - L[1] = 9 - 8 = 1$. La liste finale est $[7, 8, 9, 1, 8, 1, 9, 9]$.

**Étape 3 — Sommer les éléments.**
$$7 + 8 + 9 + 1 + 8 + 1 + 9 + 9 = 52.$$

> **Conclusion.** La somme des éléments de la liste finale est $\boxed{52}$.`,
    r`**Étape 1 — Les deux premières instructions.**
Dans $L = [6, 4, 9, 2, 7]$, on a $L[4] = L[0] + L[3] = 6 + 2 = 8$, puis $L[0] = L[4] - L[1] = 8 - 4 = 4$. La liste devient $[4, 4, 9, 2, 8]$.

**Étape 2 — Troisième instruction.**
On calcule $L[2] = L[2] + L[0] = 9 + 4 = 13$. La liste finale est $[4, 4, 13, 2, 8]$, de longueur $5$.

**Étape 3 — Vérifier les affirmations.**
A est vraie : $L[0] = 4$ et $L[4] = 8$. B est vraie : $L[2] = 13$. C est fausse : la longueur reste $5$ et ne vaut pas $6$. D est vraie : $4 + 4 + 13 + 2 + 8 = 31$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À la fin, $L[0]$ vaut $4$ et $L[4]$ vaut $8$. », la proposition B : « À la fin, $L[2]$ vaut $13$. » et la proposition D : « La somme des éléments de la liste finale vaut $31$. ».`,
  ],
  "1re-python-p0-s1": [
    r`**Étape 1 — Comprendre la notation L[-k].**
Pour une liste de longueur $n$, l'indice négatif $-k$ désigne l'élément de rang $n-k+1$, et l'on a $L[-k] = L[n-k]$. Ici $n = 6$ et $k = 2$.

**Étape 2 — Calculer l'indice positif associé.**
$$L[-2] = L[6-2] = L[4].$$
Or $L[4]$ est le cinquième élément de la liste : $L[0]=4$, $L[1]=8$, $L[2]=15$, $L[3]=16$, $L[4]=23$. Donc $L[-2] = 23$.

**Étape 3 — Éliminer les autres propositions.**
A donne $15 = L[2]$ (confusion avec l'indice positif $2$) ; C donne $16 = L[-3]$ ; D donne $42 = L[-1]$, le dernier élément.

> **Conclusion.** La bonne réponse est la proposition B : « $23$ ».`,
    r`**Étape 1 — Appliquer la relation entre indices négatifs et positifs.**
La liste $L = [3, 1, 4, 1, 5, 9, 2, 6]$ a pour longueur $n = 8$. Pour tout entier $k$ tel que $1 \le k \le n$,
$$L[-k] = L[n-k].$$
Avec $k = 3$, on obtient $L[-3] = L[8-3] = L[5]$.

**Étape 2 — Vérifier l'accès dans la liste.**
En comptant à partir de $0$ : $L[0]=3$, $L[1]=1$, $L[2]=4$, $L[3]=1$, $L[4]=5$, $L[5]=9$. Par ailleurs, $L[-3]$ est le troisième élément en partant de la fin : $6$, puis $2$, puis $9$. On a bien $L[-3] = 9 = L[5]$.

**Étape 3 — Conclure.**
L'indice positif cherché est donc $5$, et il est bien valide car $0 \le 5 \le 7$.

> **Conclusion.** L'indice positif cherché est $\boxed{5}$.`,
    r`**Étape 1 — Déterminer les indices négatifs valides.**
Pour une liste de longueur $n$, les indices négatifs valides sont $-n, -n+1, \ldots, -1$. Ici $n = 9$, donc les indices négatifs valides vont de $-9$ à $-1$.

**Étape 2 — Vérifier l'accès à l'indice $-9$.**
L'entier $-9$ est égal à $-n$ : il est donc valide, car la borne négative $-n$ est incluse. La relation $L[-k] = L[n-k]$ donne ici $L[-9] = L[9-9] = L[0]$, le premier élément de la liste.

**Étape 3 — Écarter la réponse « non ».**
On aurait obtenu une IndexError pour l'indice $-10$, car $-10 < -9 = -n$. L'accès à l'indice $-9$ ne lève donc aucune erreur.

> **Conclusion.** L'accès à l'indice $-9$ est valide : la réponse est « oui ».`,
    r`**Étape 1 — Écrire la relation du cours.**
Pour une liste de longueur $n$, tout entier $k$ tel que $1 \le k \le n$ vérifie
$$L[-k] = L[n-k].$$
Ici $n = 10$ et $1 \le k \le 10$, donc $L[-k] = L[10-k]$.

**Étape 2 — Vérifier que l'indice obtenu est valide.**
Comme $1 \le k \le 10$, on a $0 \le 10-k \le 9$ : l'entier $10-k$ est bien un indice positif valide de la liste. Par exemple, pour $k=1$, $L[-1] = L[9]$ (le dernier élément) ; pour $k=10$, $L[-10] = L[0]$ (le premier élément).

**Étape 3 — Conclure.**
L'indice positif cherché est donc $j = 10-k$.

> **Conclusion.** L'indice positif qui désigne le même élément que $L[-k]$ est $\boxed{10-k}$.`,
    r`**Étape 1 — Effectuer la première affectation.**
La liste $L = [3, 6, 9, 12, 15, 18]$ a pour longueur $n = 6$. L'indice $-3$ correspond à l'indice positif $6-3 = 3$, où se trouve la valeur $12$. Après [code]L[-3] = 0[/code], la liste devient $[3, 6, 9, 0, 15, 18]$.

**Étape 2 — Effectuer la seconde affectation.**
On calcule d'abord le membre de droite : $L[-4]$ désigne l'élément d'indice $6-4 = 2$, soit $9$. Puis $L[-1]$ désigne l'élément d'indice $5$, qui vaut $18$ et reçoit $9$. La liste devient $[3, 6, 9, 0, 15, 9]$.

**Étape 3 — Écarter les autres propositions.**
B oublie la seconde affectation ; C place le $0$ à l'indice $2$ au lieu de l'indice $3$ ; D oublie la première affectation. La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $[3, 6, 9, 0, 15, 9]$ ».`,
    r`**Étape 1 — Caractériser les indices entiers valides.**
Un entier $i$ désigne un élément de $L$ si et seulement si $-n \le i \le n-1$. Ici $n = 7$, donc les indices valides sont les entiers de $-7$ à $6$.

**Étape 2 — Compter les indices négatifs puis les positifs.**
Les indices négatifs valides sont $-7, -6, \ldots, -1$ : il y en a $7$. Les indices positifs ou nuls valides sont $0, 1, \ldots, 6$ : il y en a $7$ aussi, car la borne $7 = n$ est exclue.

**Étape 3 — Additionner et vérifier.**
Le nombre total d'indices entiers valides vaut
$$7 + 7 = 14.$$
Plus généralement, une liste de longueur $n$ admet $2n$ indices entiers valides. On vérifie que $L[-7] = L[0]$ et $L[6] = L[-1]$ sont valides, tandis que $L[-8]$ et $L[7]$ lèvent une IndexError.

> **Conclusion.** Le nombre d'indices entiers valides est $\boxed{14}$.`,
    r`**Étape 1 — Déterminer les indices valides.**
La liste $L = [7, 12, 5, 9, 3]$ a pour longueur $n = 5$. Les indices entiers valides sont donc les entiers $i$ tels que $-5 \le i \le 4$.

**Étape 2 — Tester chaque accès.**
A : $L[-5]$ est valide, car $-5 = -n$ est inclus ; il désigne $L[0] = 7$. B : $L[4]$ est valide, c'est le dernier élément ($3$). C : $L[-6]$ est invalide car $-6 < -5$. D : $L[5]$ est invalide car la borne $5 = n$ est exclue (on s'arrête à $n-1 = 4$).

**Étape 3 — Conclure.**
Seuls les accès A et B ne lèvent pas d'IndexError. Les accès C et D provoquent une IndexError.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L[-5][/code] » et la proposition B : « [code]L[4][/code] ».`,
    r`**Étape 1 — Identifier la longueur de la liste.**
La liste $L$ contient $7$ éléments. Ses indices entiers valides sont donc $-7, -6, \ldots, -1$ et $0, 1, \ldots, 6$.

**Étape 2 — Examiner l'accès à l'indice $7$.**
L'entier $7$ est égal à $n$ : c'est la première valeur interdite du côté positif, car la borne $n$ est exclue. L'accès à l'indice $7$ demande donc un huitième élément qui n'existe pas.

**Étape 3 — Nommer l'erreur.**
Python signale un indice hors limites en levant une IndexError. Ce n'est pas une erreur de type : l'indice $7$ est bien un entier, mais il sort de l'intervalle valide.

> **Conclusion.** L'erreur levée par l'accès à l'indice $7$ est « IndexError ».`,
    r`**Étape 1 — Calculer la première affectation.**
La liste $L = [6, 2, 9, 4, 7, 1, 5, 3]$ a pour longueur $n = 8$. On a $L[-2] = L[6]$ (valeur $5$), $L[-5] = L[3]$ (valeur $4$) et $L[-1] = L[7]$ (valeur $3$). Donc [code]L[-2] = L[-5] + L[-1][/code] donne $4 + 3 = 7$ : la liste devient $[6, 2, 9, 4, 7, 1, 7, 3]$.

**Étape 2 — Calculer la seconde affectation.**
$L[-8] = L[0]$ (valeur $6$) et $L[1] = 2$. L'affectation [code]L[-8] = L[1][/code] remplace donc le premier élément par $2$ : la liste devient $[2, 2, 9, 4, 7, 1, 7, 3]$.

**Étape 3 — Additionner les deux éléments demandés.**
On a $L[-8] = 2$ et $L[-2] = 7$, d'où
$$L[-8] + L[-2] = 2 + 7 = 9.$$

> **Conclusion.** La somme demandée vaut $\boxed{9}$.`,
    r`**Étape 1 — Calculer l'indice demandé.**
On a $i = -3$, donc $i - 4 = -7$. L'accès à évaluer est donc $L[-7]$. La liste $L = [2, 7, 4, 9, 6, 3, 8, 5]$ a pour longueur $n = 8$.

**Étape 2 — Passer à l'indice positif.**
La relation $L[-k] = L[n-k]$ donne, avec $k = 7$ et $n = 8$ :
$$L[-7] = L[8-7] = L[1].$$
Or $L[1] = 7$. Donc $L[i - 4]$ vaut $7$.

**Étape 3 — Éliminer les distracteurs.**
A donne $5 = L[7] = L[-1]$ : on a confondu $-7$ et $7$. B donne $3 = L[5] = L[-3]$ : c'est la valeur de $L[i]$, on a oublié de retrancher $4$. D donne $4 = L[2]$ : on a utilisé la place $8-7+1$ au lieu de l'indice. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Relier indice positif et indice négatif.**
La liste $L$ a pour longueur $n = 15$. La relation du cours $L[-k] = L[n-k]$, valable pour $1 \le k \le n$, s'écrit ici $L[-k] = L[15-k]$.

**Étape 2 — Exprimer l'indice négatif en fonction de $i$.**
On cherche $j$ négatif tel que $L[j]$ désigne le même élément que $L[i]$, avec $0 \le i \le 14$. Posons $j = i - 15$. Alors $j \le 14 - 15 = -1$ et $j \ge 0 - 15 = -15 = -n$ : l'indice $j$ est bien un indice négatif valide. De plus, en posant $k = 15 - i$, on a $1 \le k \le 15$ et $n - k = 15 - (15 - i) = i$, donc $L[j] = L[i]$.

**Étape 3 — Vérifier sur deux exemples.**
Pour $i = 14$ (dernier élément), $j = 14 - 15 = -1$ : c'est bien le dernier élément. Pour $i = 0$ (premier élément), $j = -15$ : c'est bien aussi le premier élément.

> **Conclusion.** L'indice négatif cherché est $\boxed{i-15}$.`,
    r`**Étape 1 — Calculer la valeur de chaque expression d'indice.**
La liste $L = [2, 9, 4, 7, 1, 6]$ a pour longueur $n = 6$, donc les indices valides sont les entiers $i$ tels que $-6 \le i \le 5$.

**Étape 2 — Tester chaque accès.**
A : l'indice est $-6$, égal à $-n$, qui est valide (borne incluse). B : $2 \times 4 - 2 = 6$, or la borne $n = 6$ est exclue : l'accès [code]L[6][/code] lève une IndexError. C : $-3 - 1 = -4$, et $-6 \le -4 \le -1$, donc l'accès [code]L[-4][/code] est valide. D : $4 - 4 = 0$, qui est valide.

**Étape 3 — Conclure.**
Les accès valides sont A, C et D ; seul B est hors limites.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L[-6][/code] », la proposition C : « [code]L[-3-1][/code] » et la proposition D : « [code]L[4-4][/code] ».`,
    r`**Étape 1 — Repérer les éléments égaux à 2.**
La liste $L = [7, 2, 5, 2, 9, 2, 4]$ a pour longueur $n = 7$. En la parcourant : $L[1] = 2$, $L[3] = 2$ et $L[5] = 2$ ; ce sont les seules occurrences de la valeur $2$.

**Étape 2 — Convertir chaque indice positif en indice négatif.**
Pour un élément d'indice positif $p$, l'indice négatif $i$ qui désigne le même élément vérifie $p = n + i$, soit $i = p - 7$. On obtient :
- pour $p = 1$ : $i = 1 - 7 = -6$ ;
- pour $p = 3$ : $i = 3 - 7 = -4$ ;
- pour $p = 5$ : $i = 5 - 7 = -2$.

**Étape 3 — Sommer et vérifier.**
La somme demandée vaut $(-6) + (-4) + (-2) = -12$. Vérification : $L[-6] = L[1] = 2$, $L[-4] = L[3] = 2$ et $L[-2] = L[5] = 2$.

> **Conclusion.** La somme des indices négatifs cherchés est $\boxed{-12}$.`,
    r`**Étape 1 — Vérifier les indices valides.**
Un entier $i$ est valide si et seulement si $-n \le i \le n-1$ : A est vraie. Les indices négatifs valides sont $-n, \ldots, -1$, borne $-n$ incluse : D est fausse, car c'est $L[-n-1]$ qui lève une IndexError.

**Étape 2 — Vérifier B et C.**
Si $0 \le i \le n-1$, alors $-n \le i-n \le -1$ : l'indice $i-n$ est valide, et avec $k = n-i$ on a $L[i-n] = L[-k] = L[n-k] = L[i]$. B est vraie. Une expression entière comme $2k$ définit bien un indice : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les indices valides sont les entiers $i$ tels que $-n \le i \le n-1$. », la proposition B : « Si $i$ est un indice positif valide, $i-n$ est valide et désigne le même élément. » et la proposition C : « Un indice peut être une expression entière, comme [code]L[2*k][/code]. ».`,
    r`**Étape 1 — Identifier les indices concernés.**
La liste $L = [10, 20, 30, 40, 50, 60, 70]$ a pour longueur $n = 7$ et $i = -2$. L'indice $i$ désigne $L[-2] = L[7-2] = L[5]$, qui vaut $60$.

**Étape 2 — Calculer le membre de droite.**
$i - 1 = -3$ désigne $L[-3] = L[4] = 50$, et $i + 1 = -1$ désigne $L[-1] = L[6] = 70$. Le membre de droite vaut donc
$$L[-3] + L[-1] = 50 + 70 = 120.$$
L'affectation remplace $L[5]$ par $120$ : $L = [10, 20, 30, 40, 50, 120, 70]$.

**Étape 3 — Calculer la somme et éliminer les distracteurs.**
La somme vaut $10+20+30+40+50+120+70 = 340$. A ($280$) est la somme initiale, sans tenir compte de l'affectation ; C ($220$) est la somme des six éléments non modifiés ; B ($330$) ne correspond à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition D : « $340$ ».`,
    r`**Étape 1 — Exécuter les deux premières lignes.**
$L = [3, 1, 4, 1, 5, 9]$ a pour longueur $n = 6$. On a $L[-6] = L[0] = 3$, donc [code]L[-1] = L[-6][/code] remplace le dernier élément par $3$ : $L = [3, 1, 4, 1, 5, 3]$. L'affirmation A est vraie.

**Étape 2 — Exécuter la troisième ligne.**
Dans la liste obtenue, $L[-1] = 3$ et $L[-5] = L[6-5] = L[1] = 1$. Donc $L[-2] = 3 + 1 = 4$, et $L$ devient $[3, 1, 4, 1, 4, 3]$. L'affirmation B est vraie.

**Étape 3 — Vérifier C et D.**
$i = -3$ désigne $L[-3] = L[3] = 1$, et non $5$ : C est fausse. La somme des éléments vaut $3+1+4+1+4+3 = 16$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Après exécution, [code]L[-1][/code] vaut $3$. », la proposition B : « Après exécution, [code]L[-2][/code] vaut $4$. » et la proposition D : « La somme des six éléments de [code]L[/code] vaut $16$. ».`,
    r`**Étape 1 — Traduire la double condition.**
La liste $L$ a pour longueur $n = 12$. L'entier $i$ doit vérifier deux conditions :
$$-12 \le i \le 11 \qquad \text{et} \qquad -12 \le 2i \le 11.$$

**Étape 2 — Résoudre la seconde condition.**
En divisant par $2 > 0$ : $-6 \le i \le 5{,}5$. Comme $i$ est entier, cela équivaut à $-6 \le i \le 5$.

**Étape 3 — Confronter les deux conditions.**
Les entiers vérifiant les deux conditions sont ceux de l'intervalle $[-6\,;\,5]$, car cet intervalle est inclus dans $[-12\,;\,11]$. Il y en a $5 - (-6) + 1 = 12$.

**Étape 4 — Vérifier aux bornes.**
Pour $i = -6$, $2i = -12$ est valide (borne incluse) ; pour $i = 5$, $2i = 10$ est valide ; pour $i = 6$, $2i = 12$ est invalide ; pour $i = -7$, $2i = -14$ est invalide.

> **Conclusion.** Il existe $\boxed{12}$ entiers doublement valides.`,
    r`**Étape 1 — Dérouler la boucle pour $i = -2$.**
La liste est $L = [1, 2, 3, 4, 5, 6]$. Pour $i = -2$, on a $L[-2] = L[4] = 5$ et $L[i+1] = L[-1] = L[5] = 6$. Donc $L[-2]$ reçoit $5 + 6 = 11$ : $L = [1, 2, 3, 4, 11, 6]$. Puis $i$ devient $-4$.

**Étape 2 — Dérouler pour $i = -4$.**
$L[-4] = L[2] = 3$ et $L[-3] = L[3] = 4$, donc $L[-4]$ reçoit $3 + 4 = 7$ : $L = [1, 2, 7, 4, 11, 6]$. Puis $i$ devient $-6$.

**Étape 3 — Dérouler pour $i = -6$ puis s'arrêter.**
$L[-6] = L[0] = 1$ et $L[-5] = L[1] = 2$, donc $L[-6]$ reçoit $1 + 2 = 3$ : $L = [3, 2, 7, 4, 11, 6]$. Puis $i$ devient $-8$, qui est strictement inférieur à $-6$ : la boucle s'arrête.

**Étape 4 — Sommer les éléments.**
$$3 + 2 + 7 + 4 + 11 + 6 = 33.$$

> **Conclusion.** La somme des éléments de $L$ à la fin de l'exécution est $\boxed{33}$.`,
    r`**Étape 1 — Comprendre le rôle de chaque ligne.**
La liste $L = [1, 2, 3, 4, 5, 6]$ a pour longueur $6$. [code]dernier[/code] reçoit $L[-1] = L[5] = 6$. La boucle [code]range(-1, -6, -1)[/code] parcourt $-1, -2, -3, -4, -5$ (la borne $-6$ est exclue).

**Étape 2 — Dérouler la boucle.**
- $i = -1$ : $L[-1]$ reçoit $L[-2] = 5$.
- $i = -2$ : $L[-2]$ reçoit $L[-3] = 4$.
- $i = -3, -4, -5$ : de même, $L[-3]$ reçoit $3$, $L[-4]$ reçoit $2$, $L[-5]$ reçoit $L[-6] = 1$.
Après la boucle, $L = [1, 1, 2, 3, 4, 5]$.

**Étape 3 — Terminer et éliminer les distracteurs.**
La dernière ligne [code]L[0] = dernier[/code] place $6$ en tête : $L = [6, 1, 2, 3, 4, 5]$. B oublie cette ligne ; C correspond à une boucle où la valeur $1$ se propage jusqu'à la fin ; D replace $5$ (et non $6$) en tête.

> **Conclusion.** La bonne réponse est la proposition A : « $[6, 1, 2, 3, 4, 5]$ ».`,
    r`**Étape 1 — Comprendre l'effet de la boucle.**
Pour $k$ allant de $1$ à $9$, l'indice $-k$ désigne l'élément d'indice positif $9-k$ : la boucle modifie donc $L[8], L[7], \ldots, L[0]$ dans cet ordre, en ajoutant $2 \times L[k-1]$ à l'ancienne valeur.

**Étape 2 — Traiter les cas $k = 1$ à $5$.**
Pour $k \le 5$, l'élément $L[k-1]$ n'a pas encore été modifié (pour $k=5$, il est lu avant d'être remplacé). On obtient $L[8] = 18 + 20 = 38$, $L[7] = 17 + 22 = 39$, $L[6] = 16 + 24 = 40$, $L[5] = 15 + 26 = 41$, puis $L[4] = 14 + 28 = 42$.

**Étape 3 — Traiter le cas $k = 6$.**
On calcule $L[3]$ : sa valeur actuelle est $13$, mais $L[5]$ a déjà été remplacé par $41$. Ainsi
$$L[3] = 13 + 2 \times 41 = 13 + 82 = 95.$$
Les itérations $k = 7, 8, 9$ ne modifient plus $L[3]$.

> **Conclusion.** À la fin de l'exécution, $L[3]$ vaut $\boxed{95}$.`,
  ],
  "1re-python-p0-s2": [
    r`**Étape 1 — Rappeler le rôle de append.**
La méthode append(x) ajoute l'élément x à la fin de la liste, sans déplacer les éléments déjà présents. La liste $L = [4, 9, 2]$ devient donc $[4, 9, 2, 7]$ et sa longueur passe de $3$ à $4$.

**Étape 2 — Écarter les autres propositions.**
B place $7$ en tête, ce qui correspondrait à insert(0, 7). C insère $7$ entre $9$ et $2$, ce qui correspondrait à insert(2, 7). D oublie l'ajout : la liste reste inchangée.

**Étape 3 — Vérifier.**
Les éléments $4$, $9$ et $2$ ont gardé leurs indices $0$, $1$ et $2$, et $7$ occupe le nouvel indice $3$.

> **Conclusion.** La bonne réponse est la proposition A : « [4, 9, 2, 7] ».`,
    r`**Étape 1 — Comprendre l'insertion.**
La méthode insert(i, x) insère la valeur x avant l'élément qui se trouvait à l'indice i. Ici $i = 2$ et $x = 6$ : le $6$ prend donc l'indice $2$ et l'ancien élément d'indice $2$, qui est $8$, est décalé à l'indice $3$.

**Étape 2 — Écrire la liste obtenue.**
On passe de $[5, 1, 8, 3]$ à $[5, 1, 6, 8, 3]$ : la longueur augmente de $1$ et vaut $5$. L'élément d'indice $2$ de cette nouvelle liste est bien $6$.

**Étape 3 — Vérifier.**
On lit $L[0] = 5$, $L[1] = 1$, $L[2] = 6$, $L[3] = 8$ et $L[4] = 3$. La réponse est cohérente.

> **Conclusion.** La valeur de l'élément d'indice $2$ est $\boxed{6}$.`,
    r`**Étape 1 — Distinguer effet et valeur renvoyée.**
La méthode append(5) modifie la liste en place : $L$ devient $[4, 7, 9, 5]$. Mais une méthode qui modifie une liste en place ne renvoie pas la liste : elle renvoie la valeur spéciale None.

**Étape 2 — Appliquer la règle du cours.**
Toutes les méthodes de modification (append, insert, remove, extend, clear) renvoient None ; seule pop renvoie l'élément supprimé. Ici, l'instruction L.append(5) ne renvoie donc rien d'utilisable, c'est-à-dire None.

**Étape 3 — Vérifier.**
Si l'on écrit x = L.append(5), alors $x$ vaut None et $L$ vaut $[4, 7, 9, 5]$. La valeur renvoyée est bien None.

> **Conclusion.** La valeur renvoyée par l'instruction L.append(5) est None.`,
    r`**Étape 1 — Identifier ce que fait remove.**
La méthode remove(8) supprime la première occurrence de la valeur $8$, c'est-à-dire celle qui se trouve à l'indice $1$, et non toutes les occurrences de $8$.

**Étape 2 — Écrire la liste après suppression.**
La liste $[3, 8, 5, 8, 2]$ devient donc $[3, 5, 8, 2]$ : le second $8$, qui était à l'indice $3$, est conservé et remonte à l'indice $2$. La longueur passe de $5$ à $4$.

**Étape 3 — Vérifier.**
On compte les éléments de $[3, 5, 8, 2]$ : il y en a exactement $4$. Attention, une suppression supprime un seul élément, donc la longueur diminue toujours de $1$.

> **Conclusion.** La longueur de la liste $L$ après l'instruction L.remove(8) est $\boxed{4}$.`,
    r`**Étape 1 — Analyser chaque méthode.**
append(x) ajoute x en fin de liste et renvoie None : la proposition B est vraie. pop() supprime le dernier élément et le renvoie : la proposition D est vraie.

**Étape 2 — Écarter les propositions fausses.**
remove(x) ne supprime que la première occurrence de la valeur x, pas toutes : A est fausse. extend(L2) ajoute les éléments de L2 un par un à la fin de la liste ; c'est append(L2) qui ajouterait L2 comme un seul élément : C est fausse.

**Étape 3 — Vérifier sur un exemple.**
Avec $L = [1, 2]$ et $L2 = [3, 4]$, L.extend(L2) donne $[1, 2, 3, 4]$, alors que L.append(L2) donnerait $[1, 2, [3, 4]]$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La méthode append(x) renvoie None et modifie la liste en place. » et la proposition D : « La méthode pop() renvoie l'élément qu'elle supprime. »`,
    r`**Étape 1 — Premier retrait avec pop(2).**
La méthode pop(2) supprime l'élément d'indice $2$ et le renvoie. Dans $[10, 20, 30, 40, 50]$, l'élément d'indice $2$ est $30$, donc $x = 30$ et $L$ devient $[10, 20, 40, 50]$.

**Étape 2 — Second retrait avec pop().**
Sans argument, pop() supprime et renvoie le dernier élément de la liste. Ici, le dernier élément de $[10, 20, 40, 50]$ est $50$, donc $y = 50$ et $L$ devient $[10, 20, 40]$.

**Étape 3 — Calculer la somme.**
On obtient $x + y = 30 + 50 = 80$. Attention, $x$ vaut l'élément supprimé $30$, et non la nouvelle liste.

> **Conclusion.** $x + y = \boxed{80}$.`,
    r`**Étape 1 — Comparer l'indice demandé à la longueur.**
La liste $L = [7, 5, 4]$ a pour longueur $3$, et ses indices valides sont $0$, $1$ et $2$. L'indice $10$ demandé dépasse la longueur de la liste.

**Étape 2 — Appliquer la règle d'insertion.**
Lorsque l'indice i dépasse la longueur de la liste, insert(i, x) ne provoque pas d'erreur : l'élément x est ajouté en fin de liste. Ainsi $9$ vient s'ajouter après $4$ et $L$ devient $[7, 5, 4, 9]$.

**Étape 3 — Écarter les autres propositions.**
A insère $9$ avant $4$ (indice $2$). B insère $9$ en tête (indice $0$). D supprime l'ajout, comme si l'indice était refusé.

> **Conclusion.** La bonne réponse est la proposition C : « [7, 5, 4, 9] ».`,
    r`**Étape 1 — Rappeler le rôle de extend.**
La méthode extend(L2) ajoute à la fin de la liste tous les éléments de la liste L2, les uns après les autres, sans créer de liste imbriquée.

**Étape 2 — Appliquer extend à L.**
Ici $L = [1, 2]$ et $M = [3, 4, 5]$. Les éléments $3$, $4$ et $5$ sont ajoutés successivement à la fin de $L$, qui devient $[1, 2, 3, 4, 5]$. Sa longueur est donc $5$.

**Étape 3 — Vérifier.**
La longueur finale est la somme des longueurs initiales : $2 + 3 = 5$. La liste $M$ n'est pas modifiée.

> **Conclusion.** La longueur de la liste $L$ après l'instruction L.extend(M) est $\boxed{5}$.`,
    r`**Étape 1 — Remplacer un élément.**
L'instruction L[1] = 6 remplace l'élément d'indice $1$ (la valeur $1$) par $6$, sans changer la longueur. La liste devient $[4, 6, 7, 3, 9]$.

**Étape 2 — Supprimer un élément par del.**
L'instruction del L[2] supprime l'élément d'indice $2$ de la liste actuelle, c'est-à-dire $7$ : les éléments situés après lui se décalent d'un rang. On obtient $[4, 6, 3, 9]$.

**Étape 3 — Écarter les autres propositions.**
A supprime le premier élément ($4$) au lieu de celui d'indice $2$. B supprime l'élément d'indice $3$ ($3$). D oublie le remplacement L[1] = 6.

> **Conclusion.** La bonne réponse est la proposition C : « [4, 6, 3, 9] ».`,
    r`**Étape 1 — Interpréter l'indice négatif.**
Avec insert(i, x), un indice négatif se compte depuis la fin de la liste. L'indice $-1$ désigne la position située juste avant le dernier élément : insert(-1, 25) insère donc $25$ avant $40$, et non après.

**Étape 2 — Écrire la liste obtenue.**
On passe de $[10, 20, 30, 40]$ à $[10, 20, 30, 25, 40]$. L'élément $40$ est décalé à l'indice $4$ et la longueur vaut $5$.

**Étape 3 — Lire l'élément demandé.**
Dans cette liste, $L[3] = 25$. Piège : insert(-1, 25) ne place pas $25$ en dernière position ; pour cela on utiliserait append(25) ou insert(4, 25).

> **Conclusion.** La valeur de l'élément d'indice $3$ est $\boxed{25}$.`,
    r`**Étape 1 — Appliquer remove(5) sur la liste.**
remove(5) supprime la première occurrence de la valeur $5$. Dans $[2, 5, 2, 7, 5, 2]$, la première valeur égale à $5$ est à l'indice $1$ : elle disparaît, et les éléments suivants se décalent. On obtient $[2, 2, 7, 5, 2]$ : la proposition A est vraie.

**Étape 2 — Vérifier la longueur et les occurrences.**
La nouvelle liste comporte $5$ éléments : la proposition C est vraie. Il reste une seule occurrence de $5$, à l'indice $3$, et non deux : la proposition B est fausse.

**Étape 3 — Valeur renvoyée.**
Comme toutes les méthodes de modification sauf pop, remove renvoie None et non la valeur supprimée : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste L devient [2, 2, 7, 5, 2]. » et la proposition C : « La longueur de L vaut 5. »`,
    r`**Étape 1 — Insérer 5 en tête.**
L.insert(0, 5) place $5$ à l'indice $0$ et décale toute la liste : $[6, 2, 9, 4]$ devient $[5, 6, 2, 9, 4]$.

**Étape 2 — Supprimer l'élément d'indice 2.**
L.pop(2) supprime l'élément d'indice $2$ de la liste actuelle, c'est-à-dire $2$, et le renvoie. La liste devient $[5, 6, 9, 4]$.

**Étape 3 — Ajouter 8 en fin et lire l'indice 2.**
L.append(8) ajoute $8$ à la fin : on obtient $[5, 6, 9, 4, 8]$. L'élément d'indice $2$ est donc $9$.

> **Conclusion.** La valeur de l'élément d'indice $2$ de la liste finale est $\boxed{9}$.`,
    r`**Étape 1 — Effet de append avec une liste.**
append([2, 3]) ajoute la liste $[2, 3]$ comme un seul élément, à la fin : $L$ devient $[0, 1, [2, 3]]$, de longueur $3$. La sous-liste $[2, 3]$ n'est pas éclatée.

**Étape 2 — Effet de extend avec une liste.**
extend([4, 5, 6]) ajoute les éléments $4$, $5$ et $6$ un par un à la fin : $L$ devient $[0, 1, [2, 3], 4, 5, 6]$, de longueur $6$.

**Étape 3 — Écarter les autres propositions.**
A éclate les deux listes ajoutées. C ajoute $[4, 5, 6]$ comme un seul élément, comme si extend se comportait comme append. D éclate la première liste mais pas la seconde. Seule B respecte la différence entre append et extend.

> **Conclusion.** La bonne réponse est la proposition B : « [0, 1, [2, 3], 4, 5, 6] ».`,
    r`**Étape 1 — Trois insertions en tête.**
Partant de $[]$, chaque insert(0, k) place $k$ devant les éléments existants : insert(0, 1) donne $[1]$, puis insert(0, 2) donne $[2, 1]$, puis insert(0, 3) donne $[3, 2, 1]$. Les insertions en tête renversent donc l'ordre d'arrivée.

**Étape 2 — Ajout en fin.**
L.append(4) ajoute $4$ à la fin : $L$ devient $[3, 2, 1, 4]$.

**Étape 3 — Insertion avec l'indice négatif -1.**
L.insert(-1, 5) insère $5$ juste avant le dernier élément, qui est $4$ : on obtient $[3, 2, 1, 5, 4]$.

> **Conclusion.** La bonne réponse est la proposition B : « [3, 2, 1, 5, 4] ».`,
    r`**Étape 1 — Ajout en fin de liste.**
append ajoute l'élément après le dernier, sans déplacer les éléments existants : le coût est constant, indépendant de $n$. La proposition A est vraie.

**Étape 2 — Insertion en tête.**
insert(0, x) décale les $n$ éléments déjà présents d'un rang : le coût est proportionnel à $n$. La proposition B est vraie.

**Étape 3 — Suppression en fin ou en tête.**
pop() retire le dernier élément sans rien décaler : la proposition C est fausse. del L[0] retire le premier élément et décale les $n - 1$ autres : le coût est proportionnel à $n$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'ajout en fin de liste avec append se fait en temps constant, indépendant de n. » et la proposition B : « Une insertion en tête avec insert(0, x) décale les éléments déjà présents : le coût est proportionnel à n. »`,
    r`**Étape 1 — Retrait de l'élément d'indice 0.**
L.pop(0) supprime le premier élément et le renvoie : $a = 4$. La liste $L$ devient $[8, 15, 16, 23, 42]$.

**Étape 2 — Retrait de l'élément d'indice 2.**
Dans la nouvelle liste, l'élément d'indice $2$ est $16$ : $b = 16$ et $L$ devient $[8, 15, 23, 42]$.

**Étape 3 — Lire L[1] et additionner.**
On a $L[1] = 15$, donc $a + b + L[1] = 4 + 16 + 15 = 35$. L'erreur classique serait de calculer pop(2) dans la liste initiale, ce qui donnerait $15$ au lieu de $16$.

> **Conclusion.** $a + b + L[1] = \boxed{35}$.`,
    r`**Étape 1 — remove(2), puis pop(1).**
remove(2) supprime le premier $2$ (indice $1$) : $[5, 2, 8, 2, 9, 2, 4]$ devient $[5, 8, 2, 9, 2, 4]$. Ensuite pop(1) retire l'élément d'indice $1$, qui est $8$ : on obtient $[5, 2, 9, 2, 4]$.

**Étape 2 — insert(2, 7), puis append(pop(0)).**
insert(2, 7) place $7$ avant l'élément d'indice $2$ ($9$) : $[5, 2, 7, 9, 2, 4]$. L'expression L.pop(0) est évaluée d'abord : elle retire et renvoie $5$, donc $L$ devient $[2, 7, 9, 2, 4]$ ; append(5) replace ce $5$ en fin : $[2, 7, 9, 2, 4, 5]$.

**Étape 3 — remove(9) et élimination des distracteurs.**
remove(9) retire le $9$ : la liste finale est $[2, 7, 2, 4, 5]$. A échange les deux premiers éléments ($2$ et $7$), B oublie la dernière suppression, C inverse les deux derniers ($4$ et $5$).

> **Conclusion.** La bonne réponse est la proposition D : « [2, 7, 2, 4, 5] ».`,
    r`**Étape 1 — Compter les décalages une à une.**
La première insertion en tête décale les $1\,000$ éléments présents. La liste compte alors $1\,001$ éléments, donc la deuxième insertion décale $1\,001$ éléments. La $k$-ième insertion décale ainsi $1\,000 + (k - 1)$ éléments.

**Étape 2 — Reconnaître une somme arithmétique.**
Pour $k$ allant de $1$ à $1\,000$, le nombre total de décalages vaut
$$S = 1000 + 1001 + \cdots + 1999.$$
C'est la somme de $1\,000$ termes en progression arithmétique, de premier terme $1\,000$ et de dernier terme $1\,999$.

**Étape 3 — Calculer la somme.**
$$S = \frac{1000 \times (1000 + 1999)}{2} = 500 \times 2999 = 1\,499\,500.$$
Le coût est donc de l'ordre de $1{,}5 \times 10^6$ décalages.

> **Conclusion.** Le nombre total de décalages est $\boxed{1499500}$.`,
    r`**Étape 1 — Trois premières instructions.**
On part de $L = [4, 1, 7]$. L.insert(1, 5) insère $5$ avant l'élément d'indice $1$ : $[4, 5, 1, 7]$. Puis L.pop(0) retire et renvoie $4$, donc $L$ devient $[5, 1, 7]$, et L.append(4) donne $[5, 1, 7, 4]$.

**Étape 2 — remove et extend.**
L.remove(4) supprime la première occurrence de la valeur $4$, en fin de liste : $[5, 1, 7]$. L.extend([2, 3]) ajoute $2$ puis $3$ : $[5, 1, 7, 2, 3]$.

**Étape 3 — pop(2), del L[0] et insert(0, x).**
L.pop(2) retire l'élément d'indice $2$, qui est $7$ : $x = 7$ et $L$ devient $[5, 1, 2, 3]$. del L[0] supprime $5$ : $[1, 2, 3]$. Enfin L.insert(0, 7) donne $[7, 1, 2, 3]$. La somme vaut $7 + 1 + 2 + 3 = 13$.

> **Conclusion.** La somme des éléments de la liste affichée est $\boxed{13}$.`,
    r`**Étape 1 — La boucle d'insertions en tête.**
Pour $k = 1, 2, 3, 4, 5$, l'instruction L.insert(0, k) place $k$ en tête. Chaque nouvelle valeur passe devant les précédentes : $L$ vaut successivement $[1]$, $[2, 1]$, $[3, 2, 1]$, $[4, 3, 2, 1]$ puis $[5, 4, 3, 2, 1]$.

**Étape 2 — append(0), remove(3), del L[1].**
L.append(0) donne $[5, 4, 3, 2, 1, 0]$. L.remove(3) supprime la première occurrence de la valeur $3$ : $[5, 4, 2, 1, 0]$. Puis del L[1] supprime l'élément d'indice $1$, qui est $4$ : $[5, 2, 1, 0]$.

**Étape 3 — Dernière insertion.**
L.insert(2, 9) insère $9$ avant l'élément d'indice $2$, qui est $1$ : la liste affichée est $[5, 2, 9, 1, 0]$.

> **Conclusion.** La liste affichée à la fin du programme est « [5, 2, 9, 1, 0] ».`,
  ],
  "1re-python-p0-s3": [
    r`**Étape 1 — Distinguer les deux parcours.**
Un parcours par élément [code]for x in L :[/code] donne à x une copie de chaque valeur : modifier x ne change pas la liste. Pour modifier la liste en place, il faut un parcours par indice [code]for i in range(len(L)) :[/code] et affecter [code]L[i][/code].

**Étape 2 — Valider la bonne boucle.**
Avec [code]for i in range(len(L)) : L[i] = L[i] + 1[/code], les indices parcourus sont $0, 1, 2$ et chaque élément augmente de $1$ : $[2, 5, 8]$ devient $[3, 6, 9]$. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A ne modifie pas L car x est une copie. C parcourt aussi l'indice $3$, or le dernier indice valide est $2$ : cela lève une IndexError. D fait prendre à i les valeurs $2, 5, 8$ au lieu des indices, ce qui conduit aussi à une IndexError.

> **Conclusion.** La bonne réponse est la proposition B : « [code]for i in range(len(L)) : L[i] = L[i] + 1[/code] ».`,
    r`**Étape 1 — Comprendre le parcours.**
La boucle [code]for x in L:[/code] parcourt les valeurs de L dans l'ordre et le test [code]if x > 5:[/code] ne retient que celles strictement supérieures à $5$. L'accumulateur s est initialisé à $0$ avant la boucle.

**Étape 2 — Dérouler les passages.**
Pour $x = 4$, le test est faux. Pour $x = 9$, il est vrai : $s = 0 + 9 = 9$. Pour $x = 2$, il est faux. Pour $x = 7$, il est vrai : $s = 9 + 7 = 16$. Pour $x = 5$, le test $5 > 5$ est faux. Pour $x = 8$, il est vrai : $s = 16 + 8 = 24$.

**Étape 3 — Vérifier.**
Les seules valeurs retenues sont $9$, $7$ et $8$, et $9 + 7 + 8 = 24$.

> **Conclusion.** La valeur de $s$ à la fin de l'exécution est $\boxed{24}$.`,
    r`**Étape 1 — Compter les indices d'une liste.**
Une liste de longueur $n$ possède des indices qui commencent à $0$ et s'arrêtent à $n - 1$. Ici $n = 7$.

**Étape 2 — Calculer le dernier indice.**
Le dernier indice vaut donc $7 - 1 = 6$. Les indices valides sont $0, 1, 2, 3, 4, 5, 6$, soit bien $7$ indices au total. L'accès à l'indice $7$ lèverait une IndexError.

**Étape 3 — Conclure.**
Le dernier indice valide de la liste est $6$.

> **Conclusion.** La réponse est « 6 ».`,
    r`**Étape 1 — Identifier le rôle de chaque variable.**
La boucle [code]for i in range(len(L)):[/code] fait parcourir à i les indices $0, 1, 2, 3$ de la liste $L = [2, 5, 3, 4]$, et [code]L[i][/code] désigne l'élément placé à l'indice i.

**Étape 2 — Dérouler les quatre passages.**
Pour $i = 0$ : $s = 0 + 2 \times 0 = 0$. Pour $i = 1$ : $s = 0 + 5 \times 1 = 5$. Pour $i = 2$ : $s = 5 + 3 \times 2 = 11$. Pour $i = 3$ : $s = 11 + 4 \times 3 = 23$.

**Étape 3 — Vérifier.**
On a additionné $0 + 5 + 6 + 12 = 23$. Le parcours s'arrête bien à l'indice $3$, dernier indice valide de la liste.

> **Conclusion.** La valeur de $s$ à la fin de l'exécution est $\boxed{23}$.`,
    r`**Étape 1 — Analyser la boucle.**
La liste $L = [4, 7, 2]$ a pour longueur $3$. La boucle parcourt donc i dans range(3 + 1), c'est-à-dire les valeurs $0, 1, 2, 3$.

**Étape 2 — Dérouler les passages.**
Pour $i = 0$, $s = 4$ ; pour $i = 1$, $s = 4 + 7 = 11$ ; pour $i = 2$, $s = 11 + 2 = 13$. Au passage $i = 3$, Python évalue [code]L[3][/code], mais le dernier indice valide est $2$ : une IndexError est levée et le programme s'arrête.

**Étape 3 — Éliminer les autres propositions.**
A est fausse puisque la boucle ne se termine pas normalement. B est fausse car la boucle s'exécute bien. D est fausse : Python ne saute pas de lui-même un indice invalide. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Le programme lève une erreur IndexError en tentant d'accéder à L[3]. »`,
    r`**Étape 1 — Comprendre la boucle.**
[code]for x in L:[/code] est un parcours par élément : à chaque passage, x reçoit une copie de la valeur suivante de L, ici $4$, puis $7$, puis $2$. L'instruction [code]x = x + 10[/code] ne modifie que la variable x.

**Étape 2 — Constater le résultat.**
Après la boucle, la liste L vaut toujours $[4, 7, 2]$ : la proposition B est vraie et A est fausse. Comme x ne contient qu'une copie de la valeur, la proposition C est vraie.

**Étape 3 — Modifier réellement la liste.**
Pour ajouter $10$ à chaque élément, il faut atteindre les cases de la liste par leur indice : [code]for i in range(len(L)) : L[i] = L[i] + 10[/code]. La proposition D est vraie. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Après la boucle, la liste L vaut toujours [4, 7, 2]. », la proposition C : « La variable x contient une copie de la valeur de chaque élément parcouru. » et la proposition D : « Pour modifier la liste, il faut un parcours par indice avec [code]L[i] = L[i] + 10[/code]. ».`,
    r`**Étape 1 — Analyser enumerate.**
[code]enumerate(L)[/code] fournit à chaque passage un couple [code](i, x)[/code] où i est l'indice et x la valeur de l'élément. Les couples sont $(0, 5)$, $(1, 2)$, $(2, 6)$ et $(3, 1)$.

**Étape 2 — Appliquer le test et accumuler.**
Pour $(0, 5)$ : $5 > 3$, donc $s = 0 + 0 \times 5 = 0$. Pour $(1, 2)$ : $2 > 3$ est faux. Pour $(2, 6)$ : $6 > 3$, donc $s = 0 + 2 \times 6 = 12$. Pour $(3, 1)$ : $1 > 3$ est faux.

**Étape 3 — Vérifier.**
Seuls les éléments $5$ et $6$ dépassent $3$. Le premier est d'indice $0$, sa contribution est nulle ; le second est d'indice $2$, sa contribution vaut $2 \times 6 = 12$.

> **Conclusion.** La valeur de $s$ à la fin de l'exécution est $\boxed{12}$.`,
    r`**Étape 1 — Identifier les bornes de range.**
La liste $L$ a pour longueur $n$, donc [code]len(L)[/code] vaut $n$. La boucle [code]for i in range(1, len(L)) :[/code] est donc équivalente à [code]for i in range(1, n) :[/code].

**Étape 2 — Lister les valeurs prises par i.**
La fonction range(1, n) engendre les entiers à partir de $1$ et s'arrête avant $n$ : $i$ prend les valeurs $1, 2, \ldots, n - 1$. Le corps de la boucle est donc exécuté pour chaque indice de $1$ à $n - 1$.

**Étape 3 — Compter les passages.**
Il y a $n - 1$ entiers entre $1$ et $n - 1$ inclus. Par exemple, pour $n = 4$, i vaut $1, 2, 3$, soit $3 = 4 - 1$ passages.

> **Conclusion.** Le nombre de passages dans le corps de la boucle est $\boxed{n-1}$.`,
    r`**Étape 1 — Rappeler l'effet de chaque méthode.**
[code]L.remove(x)[/code] supprime la première occurrence de la valeur x, pas toutes les occurrences : A est vraie. [code]L.pop(i)[/code] supprime l'élément placé à l'indice i et [code]del L[i][/code] fait de même : B et D sont vraies.

**Étape 2 — Examiner append.**
[code]L.append(4)[/code] ajoute $4$ en fin de liste mais renvoie None. Écrire [code]L = L.append(4)[/code] remplace donc la liste L par None, ce qui rend la suite du programme inutilisable. La proposition C est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L.remove(5)[/code] supprime la première occurrence de la valeur 5 dans L. », la proposition B : « [code]L.pop(2)[/code] supprime l'élément d'indice 2 de L. » et la proposition D : « [code]del L[2][/code] supprime l'élément d'indice 2 de L. ».`,
    r`**Étape 1 — Dérouler remove.**
La liste initiale est $L = [4, 7, 4, 9, 4]$. L'instruction [code]L.remove(4)[/code] supprime la première occurrence de la valeur $4$, c'est-à-dire celle d'indice $0$. On obtient $L = [7, 4, 9, 4]$.

**Étape 2 — Dérouler pop.**
L'instruction [code]L.pop(1)[/code] supprime l'élément d'indice $1$ de la nouvelle liste, qui est la valeur $4$ placée entre $7$ et $9$. On obtient $L = [7, 9, 4]$.

**Étape 3 — Comparer aux autres propositions.**
B correspondrait à un pop effectué avant le remove. C oublie que le dernier $4$ n'est jamais supprimé par remove. D ne correspond à aucune exécution correcte. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : « [code][7, 9, 4][/code] ».`,
    r`**Étape 1 — Comprendre le parcours.**
La boucle parcourt les indices $i$ de $1$ à $4$, car [code]range(1, len(L))[/code] s'arrête avant $5$. La condition [code]i % 2 == 1[/code] sélectionne les indices impairs, soit $i = 1$ et $i = 3$.

**Étape 2 — Dérouler les modifications.**
Pour $i = 1$ : $L[1] = L[1] + L[0] = 2 + 1 = 3$, donc $L = [1, 3, 3, 4, 5]$. Pour $i = 2$, la condition est fausse. Pour $i = 3$ : $L[3] = L[3] + L[2] = 4 + 3 = 7$, donc $L = [1, 3, 3, 7, 5]$. Pour $i = 4$, la condition est fausse.

**Étape 3 — Calculer la somme finale.**
La somme vaut $1 + 3 + 3 + 7 + 5 = 19$.

> **Conclusion.** La somme des éléments de $L$ à la fin de l'exécution est $\boxed{19}$.`,
    r`**Étape 1 — Compter les indices valides.**
La liste $L$ contient $6$ éléments. Ses indices valides sont donc $0, 1, 2, 3, 4, 5$ : le dernier indice est $n - 1 = 5$.

**Étape 2 — Analyser l'accès L[6].**
L'indice $6$ n'existe pas dans une liste de longueur $6$. Python ne renvoie pas de valeur particulière : l'évaluation de [code]L[6][/code] lève une exception de type IndexError.

**Étape 3 — Formuler la réponse.**
L'exception levée s'écrit IndexError. C'est le piège classique consistant à croire que le dernier indice d'une liste de longueur $n$ est $n$.

> **Conclusion.** L'exception levée est « IndexError ».`,
    r`**Étape 1 — Comprendre le parcours.**
La boucle [code]for i in range(1, len(L)):[/code] compare chaque élément à son prédécesseur : pour chaque indice $i$ de $1$ à $7$, on teste [code]L[i] > L[i - 1][/code]. Le compteur c est initialisé à $0$.

**Étape 2 — Dérouler les comparaisons.**
$i = 1$ : $8 > 3$, vrai, $c = 1$. $i = 2$ : $5 > 8$, faux. $i = 3$ : $9 > 5$, vrai, $c = 2$. $i = 4$ : $9 > 9$, faux (inégalité stricte). $i = 5$ : $2 > 9$, faux. $i = 6$ : $10 > 2$, vrai, $c = 3$. $i = 7$ : $7 > 10$, faux.

**Étape 3 — Vérifier.**
Les seules hausses sont $3 \to 8$, $5 \to 9$ et $2 \to 10$, soit $3$ hausses. Le cas $9 \to 9$ n'est pas compté car l'inégalité est stricte.

> **Conclusion.** La valeur de $c$ à la fin de l'exécution est $\boxed{3}$.`,
    r`**Étape 1 — Analyser enumerate.**
[code]enumerate(L)[/code] fournit les couples $(0, 2)$, $(1, 5)$, $(2, 3)$ et $(3, 8)$. Le test [code]x % 2 == 0[/code] n'est vrai que pour $x = 2$ et $x = 8$. La variable x prend donc bien les valeurs $2, 5, 3, 8$ : B est vraie.

**Étape 2 — Dérouler les modifications.**
Pour $i = 0$, $x = 2$ est pair : $L[0] = 2 // 2 = 1$. Pour $i = 1$, $x = 5$ est impair : rien ne change. Pour $i = 2$, $x = 3$ est impair : rien ne change. Pour $i = 3$, $x = 8$ est pair : $L[3] = 8 // 2 = 4$. La liste finale est $[1, 5, 3, 4]$ : A est vraie et C est fausse.

**Étape 3 — Justifier la modification en place.**
Comme i est l'indice de l'élément courant, l'affectation [code]L[i] = ...[/code] modifie directement la liste : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À la fin, la liste L vaut [1, 5, 3, 4]. », la proposition B : « La variable x prend successivement les valeurs 2, 5, 3 puis 8. » et la proposition D : « Le parcours modifie la liste en place car i est l'indice de l'élément courant. ».`,
    r`**Étape 1 — Identifier les valeurs prises par i.**
La liste $L$ a pour longueur $n$, donc [code]len(L)[/code] vaut $n$. La boucle [code]for i in range(len(L)):[/code] fait prendre à i les valeurs $0, 1, 2, \ldots, n - 1$.

**Étape 2 — Calculer la somme.**
À chaque passage, on ajoute i à s, initialisé à $0$. Ainsi
$$s = 0 + 1 + 2 + \cdots + (n - 1) = \frac{n(n - 1)}{2}.$$
On reconnaît la somme des entiers de $0$ à $n - 1$, soit $n(n - 1)/2$.

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 4$, la boucle additionne $0 + 1 + 2 + 3 = 6$, et $\frac{4 \times 3}{2} = 6$. Pour $n = 1$, la somme vaut $0$, ce que donne aussi la formule.

> **Conclusion.** La valeur de $s$ à la fin de la boucle est $\boxed{n(n-1)/2}$.`,
    r`**Étape 1 — Comprendre le décalage.**
La boucle parcourt les indices $0, 1, 2$ car [code]range(len(L) - 1)[/code] vaut range(3). Chaque case reçoit la valeur de la case suivante, avec $L = [1, 2, 3, 4]$ au départ.

**Étape 2 — Dérouler le parcours.**
Pour $i = 0$ : $L[0] = L[1] = 2$, d'où $[2, 2, 3, 4]$. Pour $i = 1$ : $L[1] = L[2] = 3$, d'où $[2, 3, 3, 4]$. Pour $i = 2$ : $L[2] = L[3] = 4$, d'où $[2, 3, 4, 4]$. Enfin [code]L[len(L) - 1] = 0[/code] remplace le dernier élément : $L = [2, 3, 4, 0]$.

**Étape 3 — Éliminer les autres propositions.**
A est l'état avant la dernière affectation. B et C ne correspondent à aucune étape du déroulement. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « [code][2, 3, 4, 0][/code] ».`,
    r`**Étape 1 — Comprendre la boucle.**
Pour chaque indice $i$ de $1$ à $6$, on compare [code]L[i][/code] à son prédécesseur [code]L[i - 1][/code]. Si [code]L[i][/code] est strictement plus petit, on le remplace par la somme des deux valeurs. Attention : [code]L[i - 1][/code] est la valeur déjà modifiée au passage précédent.

**Étape 2 — Dérouler les passages.**
Départ : $[5, 2, 7, 4, 6, 3, 8]$. $i = 1$ : $2 < 5$, $L[1] = 2 + 5 = 7$. $i = 2$ : $7 < 7$ est faux. $i = 3$ : $4 < 7$, $L[3] = 4 + 7 = 11$. $i = 4$ : $6 < 11$, $L[4] = 6 + 11 = 17$. $i = 5$ : $3 < 17$, $L[5] = 3 + 17 = 20$. $i = 6$ : $8 < 20$, $L[6] = 8 + 20 = 28$. La liste finale est $[5, 7, 7, 11, 17, 20, 28]$.

**Étape 3 — Sommer les indices pairs.**
Les indices pairs sont $0, 2, 4, 6$ : on additionne $5 + 7 + 17 + 28 = 57$.

> **Conclusion.** La somme demandée vaut $\boxed{57}$.`,
    r`**Étape 1 — Analyser l'appel à append.**
La méthode [code]append[/code] modifie la liste en place mais renvoie None. Après [code]L = L.append(2)[/code], la liste initiale a bien reçu $2$, mais la variable L ne désigne plus cette liste : elle vaut None.

**Étape 2 — Analyser la ligne suivante.**
L'instruction [code]L.remove(4)[/code] revient à évaluer [code]None.remove(4)[/code]. L'objet None ne possède pas de méthode remove : Python lève une AttributeError.

**Étape 3 — Éliminer les autres propositions.**
A correspondrait au résultat si L était restée la liste $[4, 1, 4, 7, 2]$ après suppression du premier $4$. B correspondrait à une suppression de tous les $4$. D est fausse : le problème n'est pas l'absence de la valeur $4$ mais le fait que L vaut None. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « Le programme lève une AttributeError à la ligne [code]L.remove(4)[/code] car L vaut None. ».`,
    r`**Étape 1 — Transformer la liste L.**
La première boucle parcourt les indices $0$ à $5$ de $L = [7, 2, 5, 8, 3, 6]$. Les nombres pairs sont divisés par $2$ (division entière) et les impairs augmentent de $1$ : $7 \to 8$, $2 \to 1$, $5 \to 6$, $8 \to 4$, $3 \to 4$, $6 \to 3$. Donc $L = [8, 1, 6, 4, 4, 3]$.

**Étape 2 — Construire la liste M.**
La deuxième boucle est un parcours par élément avec [code]append[/code] : on conserve les valeurs supérieures ou égales à $3$. Ainsi $M = [8, 6, 4, 4, 3]$ ; la valeur $1$ est écartée.

**Étape 3 — Calculer l'accumulateur s.**
La dernière boucle parcourt les indices de $M$ :
$$s = 0 \times 8 + 1 \times 6 + 2 \times 4 + 3 \times 4 + 4 \times 3 = 0 + 6 + 8 + 12 + 12 = 38.$$

> **Conclusion.** La valeur de $s$ à la fin de l'exécution est $\boxed{38}$.`,
    r`**Étape 1 — Dérouler la première boucle.**
La liste est $L = [4, 9, 2, 7, 5]$ et le parcours se fait par indice. Pour $i = 0$, $4 > 4$ est faux. Pour $i = 1$, $9 > 4$ : $L[1] = 9 - 3 = 6$ et $c = 1$. Pour $i = 2$, $2 > 4$ est faux. Pour $i = 3$, $7 > 4$ : $L[3] = 7 - 3 = 4$ et $c = 2$. Pour $i = 4$, $5 > 4$ : $L[4] = 5 - 3 = 2$ et $c = 3$. Donc $L = [4, 6, 2, 4, 2]$ et $c = 3$ : A et B sont vraies.

**Étape 2 — Analyser le second parcours.**
Le parcours [code]for x in L:[/code] est un parcours par élément : x reçoit une copie de chaque valeur et la liste L n'est pas modifiée. D est donc vraie.

**Étape 3 — Calculer s.**
On additionne les éléments de $L$ : $s = 4 + 6 + 2 + 4 + 2 = 18$. La valeur $19$ est fausse : C est fausse. Au total, les propositions A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Après la première boucle, la liste L vaut [4, 6, 2, 4, 2]. », la proposition B : « La variable c vaut 3 à la fin du programme. » et la proposition D : « Le second parcours ne modifie pas la liste L car il utilise un parcours par élément. ».`,
  ],
  "1re-python-p1-s0": [
    r`**Étape 1 — Repérer les indices de la tranche.**
La tranche [code]L[1:4][/code] contient les éléments dont les indices vont de $1$ inclus à $4$ exclu, c'est-à-dire les indices $1$, $2$ et $3$.

**Étape 2 — Lire les éléments correspondants.**
Dans [code]L = [3, 5, 7, 11, 13, 17][/code], on a $L[1] = 5$, $L[2] = 7$ et $L[3] = 11$. Donc
$$L[1:4] = [5, 7, 11].$$
La tranche contient bien $4 - 1 = 3$ éléments.

**Étape 3 — Éliminer les autres propositions.**
A commence à l'indice $0$ (elle oublie que la borne gauche est incluse) ; B inclut l'indice $4$, or la borne droite est exclue ; D s'arrête à l'indice $2$, soit deux éléments au lieu de trois.

> **Conclusion.** La bonne réponse est la proposition C : « [code][5, 7, 11][/code] ».`,
    r`**Étape 1 — Interpréter la borne gauche omise.**
Quand le premier indice est omis, la tranche commence au début de la liste, c'est-à-dire à l'indice $0$. Ainsi [code]L[:4][/code] est exactement [code]L[0:4][/code].

**Étape 2 — Dénombrer les indices retenus.**
La borne gauche $0$ est incluse et la borne droite $4$ est exclue : les indices retenus sont $0$, $1$, $2$ et $3$. La tranche contient donc $4 - 0 = 4$ éléments.

**Étape 3 — Vérifier.**
[code]L[:4][/code] vaut $[2, 3, 5, 7]$, qui compte bien $4$ éléments ; l'élément $L[4] = 11$ n'en fait pas partie.

> **Conclusion.** La tranche [code]L[:4][/code] contient $\boxed{4}$ éléments.`,
    r`**Étape 1 — Calculer la concaténation.**
L'opérateur [code]+[/code] met bout à bout les éléments de [code]L1[/code] puis ceux de [code]L2[/code] :
$$L3 = [1, 2, 3] + [4, 5] = [1, 2, 3, 4, 5].$$
La proposition A est donc vraie.

**Étape 2 — Vérifier que les listes de départ sont inchangées.**
La concaténation crée une nouvelle liste : [code]L1[/code] vaut toujours $[1, 2, 3]$ et [code]L2[/code] vaut toujours $[4, 5]$. La proposition B est fausse et la proposition C est vraie.

**Étape 3 — Distinguer nouvelle liste et alias.**
[code]L3[/code] est une liste distincte de [code]L1[/code] : modifier [code]L3[/code] ne modifierait pas [code]L1[/code]. La proposition D est fausse. Les réponses correctes sont donc A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L3[/code] vaut [code][1, 2, 3, 4, 5][/code]. » et la proposition C : « La concaténation ne modifie ni [code]L1[/code] ni [code]L2[/code]. ».`,
    r`**Étape 1 — Relire la règle sur les bornes trop grandes.**
Une tranche ne lève jamais d'erreur [code]IndexError[/code] pour un dépassement de borne : si la borne droite dépasse la longueur de la liste, Python s'arrête simplement au dernier élément.

**Étape 2 — Appliquer à [code]L[0:100][/code].**
Ici [code]L[/code] a pour indices $0$, $1$, $2$, $3$ et $4$. La tranche [code]L[0:100][/code] sélectionne tous les indices à partir de $0$ jusqu'à $99$ exclu, mais seuls ceux qui existent sont retenus : elle renvoie donc la liste entière [code]L[/code], sans erreur.

**Étape 3 — Comparer avec l'accès indicé.**
C'est l'accès direct [code]L[100][/code] qui lèverait une erreur [code]IndexError[/code], pas la tranche. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Traduire les indices négatifs.**
Dans une liste de longueur $6$, l'indice $-1$ désigne le dernier élément (indice $5$), l'indice $-2$ l'avant-dernier (indice $4$) et l'indice $-3$ l'élément d'indice $3$. Donc [code]L[-3:-1][/code] équivaut à [code]L[3:5][/code].

**Étape 2 — Extraire les éléments.**
La borne gauche $3$ est incluse, la borne droite $5$ est exclue : on garde les indices $3$ et $4$, soit $L[3] = 2$ et $L[4] = 9$. Ainsi [code]L[-3:-1][/code] vaut $[2, 9]$.

**Étape 3 — Éliminer les autres propositions.**
B démarre à l'indice $2$ au lieu de $3$ ; C inclut l'indice $5$ (élément $4$), or la borne droite est exclue ; D correspond à [code]L[-2:][/code].

> **Conclusion.** La bonne réponse est la proposition A : « [code][2, 9][/code] ».`,
    r`**Étape 1 — Comprendre [code]M = L[:][/code].**
La tranche [code]L[:][/code] copie toute la liste [code]L[/code] dans une nouvelle liste. Après cette instruction, [code]M[/code] vaut $[4, 1, 7, 3]$, mais [code]M[/code] et [code]L[/code] sont deux listes distinctes.

**Étape 2 — Modifier [code]M[/code] sans toucher à [code]L[/code].**
L'instruction [code]M[1] = 9[/code] remplace l'élément d'indice $1$ de [code]M[/code] uniquement : [code]M[/code] devient $[4, 9, 7, 3]$, tandis que [code]L[/code] reste $[4, 1, 7, 3]$.

**Étape 3 — Calculer la somme demandée.**
On a $L[1] = 1$ et $M[1] = 9$, donc
$$L[1] + M[1] = 1 + 9 = 10.$$

> **Conclusion.** La valeur demandée est $\boxed{10}$.`,
    r`**Étape 1 — Découper le début de la chaîne.**
Une chaîne se découpe comme une liste. L'indice $3$ est exclu, donc [code]mot[:3][/code] garde les indices $0$, $1$ et $2$, soit les lettres [code]o[/code], [code]r[/code] et [code]d[/code] : on obtient [code]"ord"[/code].

**Étape 2 — Découper la fin de la chaîne.**
L'indice $-3$ désigne l'antépénultième caractère, ici [code]e[/code] (indice $7$). La tranche [code]mot[-3:][/code] donne donc les trois derniers caractères, soit [code]"eur"[/code].

**Étape 3 — Concaténer.**
L'opérateur [code]+[/code] accole les deux chaînes sans modifier [code]mot[/code] :
$$\text{ord} + \text{eur} = \text{ordeur}.$$

> **Conclusion.** La chaîne obtenue est « ordeur ».`,
    r`**Étape 1 — Vérifier A.**
La tranche [code]L[2:8:2][/code] part de l'indice $2$, avance de $2$ en $2$ et s'arrête avant l'indice $8$ : elle retient les indices $2$, $4$ et $6$, donc $[2, 4, 6]$. A est vraie.

**Étape 2 — Vérifier B et C.**
Pour [code]L[::3][/code], les bornes sont omises : on prend les indices $0$, $3$, $6$ puis $9$, soit $[0, 3, 6, 9]$. B est fausse.
Pour [code]L[8:2:-2][/code], on compte à rebours de $8$ inclus jusqu'à $2$ exclu : indices $8$, $6$ et $4$, donc $[8, 6, 4]$. C est vraie.

**Étape 3 — Vérifier D.**
Avec un pas de $-1$, [code]L[::-1][/code] parcourt toute la liste à l'envers et vaut $[9, 8, \ldots, 0]$, qui n'est pas vide. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L[2:8:2][/code] vaut [code][2, 4, 6][/code]. » et la proposition C : « [code]L[8:2:-2][/code] vaut [code][8, 6, 4][/code]. ».`,
    r`**Étape 1 — Rappeler la règle.**
Une tranche [code]L[i:j][/code] est vide lorsque $i \ge j$ : aucune borne ne peut alors être respectée avec $i$ inclus et $j$ exclu. Ici [code]L[/code] a pour longueur $5$.

**Étape 2 — Calculer chaque tranche.**
A : [code]L[1:3][/code] garde les indices $1$ et $2$, soit $[2, 9]$.
B : [code]L[2:2][/code] a $i = j = 2$, donc renvoie $[]$.
C : [code]L[-2:][/code] garde les deux derniers éléments, soit $[4, 7]$.
D : [code]L[:2][/code] garde les indices $0$ et $1$, soit $[6, 2]$.

**Étape 3 — Conclure.**
Seule la proposition B donne une liste vide.

> **Conclusion.** La bonne réponse est la proposition B : « [code]L[2:2][/code] ».`,
    r`**Étape 1 — Calculer [code]A[/code].**
[code]A = L[1:4][/code] garde les indices $1$, $2$ et $3$ : $A = [2, 3, 4]$.

**Étape 2 — Calculer [code]B[/code].**
[code]L[4:][/code] garde les indices $4$ et $5$ : $[5, 6]$. La concaténation avec [code]A[/code] donne
$$B = [5, 6] + [2, 3, 4] = [5, 6, 2, 3, 4].$$
Les listes [code]L[/code] et [code]A[/code] ne sont pas modifiées.

**Étape 3 — Lire les éléments demandés.**
Dans [code]B[/code], l'indice $2$ désigne l'élément $2$ et l'indice $-1$ désigne le dernier élément, $4$. Ainsi
$$B[2] + B[-1] = 2 + 4 = 6.$$

> **Conclusion.** La valeur demandée est $\boxed{6}$.`,
    r`**Étape 1 — Comprendre l'action de [code]extend[/code].**
Contrairement à la concaténation [code]+[/code], qui crée une nouvelle liste, la méthode [code]extend[/code] allonge la liste en place : elle ajoute à la fin de [code]L1[/code] les éléments de [code]L2[/code], un par un.

**Étape 2 — Déterminer l'état final des listes.**
Après l'instruction, [code]L1[/code] vaut $[1, 2, 3, 4, 5]$ : A est vraie et D est vraie. La liste [code]L2[/code] n'est pas modifiée et vaut toujours $[4, 5]$ : B est vraie.

**Étape 3 — Réfuter C.**
[code]L1[/code] est la même liste qu'au départ, simplement allongée : aucune nouvelle liste n'est créée. C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L1[/code] vaut [code][1, 2, 3, 4, 5][/code]. », la proposition B : « [code]L2[/code] vaut toujours [code][4, 5][/code]. » et la proposition D : « Les éléments de [code]L2[/code] ont été ajoutés à la fin de [code]L1[/code]. ».`,
    r`**Étape 1 — Construire [code]T[/code].**
[code]L[-3:][/code] garde les trois derniers éléments de [code]L[/code], soit $[8, 1, 9]$. Une tranche crée une nouvelle liste : [code]T[/code] est donc indépendante de [code]L[/code].

**Étape 2 — Suivre les deux modifications séparément.**
[code]T.append(0)[/code] ajoute $0$ à [code]T[/code], qui devient $[8, 1, 9, 0]$ : elle a pour longueur $4$. De son côté, [code]L.extend([7])[/code] allonge [code]L[/code] en place : [code]L[/code] devient $[5, 2, 8, 1, 9, 7]$, de longueur $6$. Les deux listes étant distinctes, ces opérations ne s'influencent pas.

**Étape 3 — Additionner les longueurs.**
$$\operatorname{len}(L) + \operatorname{len}(T) = 6 + 4 = 10.$$

> **Conclusion.** La valeur demandée est $\boxed{10}$.`,
    r`**Étape 1 — Identifier départ, arrêt et pas.**
Dans [code]L[6:1:-2][/code], le départ est l'indice $6$ (inclus), l'arrêt est l'indice $1$ (exclu) et le pas vaut $-2$ : on recule de $2$ en $2$.

**Étape 2 — Énumérer les indices.**
On part de $6$, puis $6 - 2 = 4$, puis $4 - 2 = 2$. L'indice suivant serait $0$, mais on doit s'arrêter avant l'indice $1$ : comme $0 < 1$, il est exclu. Les indices retenus sont donc $6$, $4$ et $2$.

**Étape 3 — Lire les éléments et éliminer les distracteurs.**
On obtient $[6, 4, 2]$. A va trop loin en incluant l'indice $0$, B lit la tranche à l'endroit, C démarre au dernier indice $7$ au lieu de $6$.

> **Conclusion.** La bonne réponse est la proposition D : « [code][6, 4, 2][/code] ».`,
    r`**Étape 1 — Comprendre la fonction.**
[code]L[1:][/code] donne tous les éléments sauf le premier et [code]L[:1][/code] donne le premier élément sous forme de liste. La concaténation effectue donc une rotation : le premier élément passe à la fin, sans modifier la liste d'origine.

**Étape 2 — Appliquer deux fois la rotation.**
Pour $L = [4, 7, 2, 9, 5]$ :
$$\operatorname{rotation}(L) = [7, 2, 9, 5] + [4] = [7, 2, 9, 5, 4].$$
Puis
$$M = \operatorname{rotation}([7, 2, 9, 5, 4]) = [2, 9, 5, 4] + [7] = [2, 9, 5, 4, 7].$$

**Étape 3 — Lire les éléments demandés.**
$M[0] = 2$ et $M[-1] = 7$, donc $M[0] \times M[-1] = 2 \times 7 = 14$.

**Étape 4 — Vérifier que [code]L[/code] n'a pas été modifiée.**
Chaque appel à [code]rotation[/code] crée une nouvelle liste par concaténation : [code]L[/code] reste $[4, 7, 2, 9, 5]$, ce qui est cohérent avec les deux calculs précédents.

> **Conclusion.** La valeur demandée est $\boxed{14}$.`,
    r`**Étape 1 — Analyser la copie par tranche (A et B).**
La tranche [code]L[:][/code] recopie tous les éléments de [code]L[/code] dans une nouvelle liste : A est vraie. Si [code]M = L[:][/code], alors [code]M.append(7)[/code] modifie [code]M[/code] seulement ; [code]L[/code] reste $[1, 2, 3, 4, 5, 6]$. B est fausse.

**Étape 2 — Analyser la concaténation de tranches (C).**
[code]L[2:5][/code] garde les indices $2$, $3$ et $4$, soit $[3, 4, 5]$, et [code]L[:2][/code] donne $[1, 2]$. Leur concaténation vaut bien $[3, 4, 5, 1, 2]$. C est vraie.

**Étape 3 — Analyser [code]L + [7][/code] (D).**
L'opérateur [code]+[/code] crée une nouvelle liste sans modifier ses opérandes : [code]L + [7][/code] vaut $[1, 2, 3, 4, 5, 6, 7]$ mais [code]L[/code] reste inchangée. Pour allonger [code]L[/code] en place, il faudrait [code]L.extend([7])[/code] ou [code]L.append(7)[/code]. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L[:][/code] crée une nouvelle liste, distincte de [code]L[/code]. » et la proposition C : « [code]L[2:5] + L[:2][/code] vaut [code][3, 4, 5, 1, 2][/code]. ».`,
    r`**Étape 1 — Construire [code]t[/code].**
[code]s[1:][/code] donne [code]"ython"[/code] (les lettres [code]y[/code], [code]t[/code], [code]h[/code], [code]o[/code], [code]n[/code]) et [code]s[0][/code] donne le seul caractère [code]p[/code]. Après concaténation, [code]t[/code] vaut [code]"ythonp"[/code].

**Étape 2 — Renverser avec [code]t[::-1][/code].**
Le pas $-1$ parcourt la chaîne à l'envers : les caractères de [code]"ythonp"[/code] lus de droite à gauche sont [code]p[/code], [code]n[/code], [code]o[/code], [code]h[/code], [code]t[/code], [code]y[/code]. Donc [code]u = "pnohty"[/code].

**Étape 3 — Extraire [code]u[2:5][/code].**
Les indices $2$, $3$ et $4$ de [code]"pnohty"[/code] portent respectivement sur [code]o[/code], [code]h[/code] et [code]t[/code] (l'indice $5$, la lettre [code]y[/code], est exclu). Donc [code]v[/code] vaut [code]"oht"[/code].

> **Conclusion.** La chaîne obtenue est « oht ».`,
    r`**Étape 1 — Déterminer le point de départ.**
Avec un pas négatif, si la borne gauche est omise, le parcours démarre au dernier élément de la liste. Ici [code]L[/code] a pour dernier indice $9$, donc le départ est $9$.

**Étape 2 — Déterminer l'arrêt.**
La borne droite $3$ est exclue. En reculant de $1$ en $1$, on garde tous les indices strictement supérieurs à $3$ : $9, 8, 7, 6, 5, 4$. L'indice $3$ ne fait pas partie de la tranche.

**Étape 3 — Conclure et éliminer les distracteurs.**
On obtient $[9, 8, 7, 6, 5, 4]$. A lit les éléments dans le mauvais ordre, C s'arrête à l'indice $6$ au lieu de $4$, et D est fausse car la tranche contient bien des éléments.

> **Conclusion.** La bonne réponse est la proposition B : « [code][9, 8, 7, 6, 5, 4][/code] ».`,
    r`**Étape 1 — Calculer [code]A[/code].**
[code]L[-4:-1][/code] équivaut à [code]L[2:5][/code] : on garde les indices $2$, $3$ et $4$, donc $A = [30, 40, 50]$.

**Étape 2 — Construire [code]B[/code].**
On a [code]L[:2] = [10, 20][/code], donc
$$B = [10, 20] + [30, 40, 50] = [10, 20, 30, 40, 50].$$
La concaténation crée une nouvelle liste : [code]B[/code] ne dépend pas de [code]A[/code].

**Étape 3 — Tenir compte des modifications.**
[code]A[0] = 0[/code] modifie [code]A[/code] en $[0, 40, 50]$, mais [code]B[/code] n'est pas modifiée car la tranche avait produit une copie. Ensuite [code]L[4:][/code] vaut $[50, 60]$, donc [code]B.extend(L[4:])[/code] allonge [code]B[/code] en place :
$$B = [10, 20, 30, 40, 50, 50, 60].$$

**Étape 4 — Calculer la somme.**
$$10 + 20 + 30 + 40 + 50 + 50 + 60 = 260.$$

> **Conclusion.** La somme des éléments de [code]B[/code] est $\boxed{260}$.`,
    r`**Étape 1 — Vérifier A.**
[code]L[1:5:2][/code] part de l'indice $1$ et avance de $2$ en $2$ avant l'indice $5$ : indices $1$ et $3$, soit $L[1] = 8$ et $L[3] = 6$. A est vraie.

**Étape 2 — Vérifier B.**
[code]L[-2:0:-1][/code] démarre à l'indice $-2$, c'est-à-dire $4$, et recule jusqu'à l'indice $0$ exclu : indices $4$, $3$, $2$, $1$, soit $[4, 6, 1, 8]$. B est vraie.

**Étape 3 — Vérifier C.**
[code]L[2:][/code] vaut $[1, 6, 4, 9]$ et [code]L[:2][/code] vaut $[3, 8]$ ; leur concaténation donne $[1, 6, 4, 9, 3, 8]$. C est vraie. La liste [code]L[/code] n'est pas modifiée par cette opération.

**Étape 4 — Vérifier D.**
[code]L[::-1][/code] vaut $[9, 4, 6, 1, 8, 3]$, donc [code]L[::-1][0][/code] vaut $9$ et non $3$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]L[1:5:2][/code] vaut [code][8, 6][/code]. », la proposition B : « [code]L[-2:0:-1][/code] vaut [code][4, 6, 1, 8][/code]. » et la proposition C : « [code]L[2:] + L[:2][/code] vaut [code][1, 6, 4, 9, 3, 8][/code]. ».`,
    r`**Étape 1 — Extraire les blocs de [code]L[/code].**
Pour $L = [11, 12, 13, 14, 15, 16, 17, 18]$ :
[code]L[2:5][/code] vaut $[13, 14, 15]$ ; [code]L[:2][/code] vaut $[11, 12]$ ; [code]L[5:][/code] vaut $[16, 17, 18]$.

**Étape 2 — Renverser le bloc central.**
[code]bloc[::-1][/code] vaut $[15, 14, 13]$. La liste [code]L[/code] n'est pas modifiée par ces tranches.

**Étape 3 — Concaténer les trois morceaux.**
$$M = [11, 12] + [15, 14, 13] + [16, 17, 18] = [11, 12, 15, 14, 13, 16, 17, 18].$$

**Étape 4 — Calculer la somme demandée.**
[code]M[1:4][/code] garde les indices $1$, $2$ et $3$, soit $[12, 15, 14]$. Leur somme vaut
$$12 + 15 + 14 = 41.$$

> **Conclusion.** La somme des éléments de [code]M[1:4][/code] est $\boxed{41}$.`,
  ],
  "1re-python-p1-s1": [
    r`**Étape 1 — Identifier l'itérable parcouru.**
La liste en compréhension $\texttt{[k*k for k in range(5)]}$ parcourt les valeurs de $\texttt{range(5)}$, c'est-à-dire $0, 1, 2, 3, 4$.

**Étape 2 — Calculer chaque terme.**
Pour chaque valeur de $k$, l'expression $k \times k$ donne successivement $0^2 = 0$, $1^2 = 1$, $2^2 = 4$, $3^2 = 9$ et $4^2 = 16$. La liste obtenue est donc $[0, 1, 4, 9, 16]$.

**Étape 3 — Éliminer les distracteurs.**
B commence à $1^2$ et s'arrête à $5^2$ : c'est la liste des carrés de $1$ à $5$. C ajoute $25$, donc parcourt jusqu'à $5$. D donne les doubles $0, 2, 4, 6, 8$.

> **Conclusion.** La bonne réponse est la proposition A : « $[0, 1, 4, 9, 16]$ ».`,
    r`**Étape 1 — Dresser la liste des valeurs de $k$.**
La liste est construite pour $k$ parcourant $\texttt{range(6)}$, soit $k = 0, 1, 2, 3, 4, 5$.

**Étape 2 — Calculer les termes de $L$.**
L'expression est $2k + 1$ : on obtient donc $1, 3, 5, 7, 9, 11$, et $L = [1, 3, 5, 7, 9, 11]$. Ce sont les six premiers nombres impairs.

**Étape 3 — Additionner.**
On peut regrouper astucieusement : $1 + 11 = 12$, $3 + 9 = 12$ et $5 + 7 = 12$. La somme vaut donc $3 \times 12 = 36$.

**Étape 4 — Vérifier.**
En additionnant dans l'ordre : $1 + 3 = 4$, $4 + 5 = 9$, $9 + 7 = 16$, $16 + 9 = 25$, $25 + 11 = 36$. On retrouve bien le même résultat.

> **Conclusion.** La somme des éléments de la liste $L$ est $\boxed{36}$.`,
    r`**Étape 1 — Relire la règle de portée.**
Dans une liste en compréhension, la variable de parcours, ici $x$, appartient uniquement à la compréhension : elle est créée le temps du parcours et n'écrase pas une éventuelle variable $x$ déjà définie dans le programme.

**Étape 2 — Vérifier sur un exemple.**
Si l'on écrit $x = 10$ puis $\texttt{[x + 2 for x in range(3)]}$, la compréhension utilise ses propres valeurs $0, 1, 2$ et l'on obtient $[2, 3, 4]$ ; après l'instruction, la variable extérieure vaut toujours $10$.

**Étape 3 — Conclure sur le vocabulaire.**
On qualifie cette variable de parcours de variable locale, car son nom n'interfère pas avec celui du programme principal.

> **Conclusion.** La variable de parcours est une variable « locale ».`,
    r`**Étape 1 — Identifier l'itérable.**
Ici, l'itérable est la chaîne de caractères $\texttt{"abc"}$. En Python, parcourir une chaîne revient à parcourir ses caractères un par un : $c$ prend successivement les valeurs "a", puis "b", puis "c".

**Étape 2 — Construire la liste.**
L'expression est simplement $c$ : la liste obtenue est donc $["a", "b", "c"]$. Il y a une valeur par caractère, soit trois éléments.

**Étape 3 — Éliminer les distracteurs.**
A garde la chaîne entière sans la découper. C s'arrête à deux lettres. D donne les rangs $1, 2, 3$ des lettres dans l'alphabet, ce qui n'est pas ce que calcule l'expression.

> **Conclusion.** La bonne réponse est la proposition B : « $["a", "b", "c"]$ ».`,
    r`**Étape 1 — Traduire la boucle en compréhension.**
La liste $L$ est vide au départ, puis on ajoute $k(k+1)$ pour chaque $k$ de $\texttt{range(4)}$. La liste en compréhension équivalente est donc $M = \texttt{[k * (k + 1) for k in range(4)]}$.

**Étape 2 — Calculer les éléments de $M$.**
Pour $k = 0$ : $0 \times 1 = 0$. Pour $k = 1$ : $1 \times 2 = 2$. Pour $k = 2$ : $2 \times 3 = 6$. Pour $k = 3$ : $3 \times 4 = 12$. Ainsi $M = [0, 2, 6, 12]$.

**Étape 3 — Additionner.**
$0 + 2 + 6 + 12 = 20$.

**Étape 4 — Vérifier.**
En déroulant la boucle initiale, on ajoute bien $0$, puis $2$, puis $6$, puis $12$ : on retrouve $M$ et la somme $20$.

> **Conclusion.** La somme des éléments de $M$ est $\boxed{20}$.`,
    r`**Étape 1 — Observer la boucle.**
La boucle parcourt $k$ sur $\texttt{range(3, 7)}$, donc $k$ prend les valeurs $3, 4, 5, 6$ (la borne $7$ est exclue). À chaque tour, elle ajoute $2k - 1$ par append.

**Étape 2 — Écrire la compréhension équivalente.**
La liste en compréhension correspondante est $\texttt{[2*k - 1 for k in range(3, 7)]}$, soit la proposition C. Elle produit $5, 7, 9, 11$.

**Étape 3 — Éliminer les distracteurs.**
A parcourt $0$ à $6$ et ajoute des termes en trop ; B s'arrête à $k = 2$, ce qui donne $-1, 1, 3$ ; D oublie la multiplication par $2$ et calcule $k - 1$ au lieu de $2k - 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\texttt{[2*k - 1 for k in range(3, 7)]}$ ».`,
    r`**Étape 1 — Calculer la liste $L$.**
La compréhension parcourt la liste $notes = [12, 15, 9]$ et ajoute $1$ à chaque élément : $12 + 1 = 13$, $15 + 1 = 16$, $9 + 1 = 10$. Donc $L = [13, 16, 10]$.

**Étape 2 — Étudier l'effet sur $notes$.**
Une liste en compréhension crée toujours une liste neuve : elle lit les valeurs de $notes$ sans jamais les modifier. La liste $notes$ reste donc égale à $[12, 15, 9]$.

**Étape 3 — Comparer avec l'affirmation.**
L'affirmation dit que $notes$ vaut $[13, 16, 10]$ : c'est faux, c'est la liste $L$ qui vaut $[13, 16, 10]$, pas $notes$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Comprendre la construction.**
Pour chaque mot de la liste $["fer", "pluie", "orage"]$, la compréhension place dans $L$ la longueur du mot, c'est-à-dire le nombre de caractères donné par $\texttt{len}$.

**Étape 2 — Calculer chaque longueur.**
Le mot "fer" comporte $3$ lettres, "pluie" en comporte $5$ et "orage" en comporte $5$. Ainsi $L = [3, 5, 5]$.

**Étape 3 — Calculer le produit demandé.**
$3 \times 5 = 15$ puis $15 \times 5 = 75$.

**Étape 4 — Vérifier.**
On peut aussi regrouper : $5 \times 5 = 25$ et $3 \times 25 = 75$. Le produit des éléments de $L$ est bien $75$.

> **Conclusion.** Le produit des éléments de la liste $L$ est $\boxed{75}$.`,
    r`**Étape 1 — Valider les affirmations A et B.**
A est vraie : la variable de parcours d'une compréhension est locale, elle n'écrase pas une variable du même nom définie avant. B est vraie : la compréhension construit une liste neuve et ne modifie jamais l'itérable parcouru.

**Étape 2 — Réfuter C.**
Pour $x = 0, 1, 2, 3$, l'expression $x + 1$ donne $1, 2, 3, 4$ : la liste vaut $[1, 2, 3, 4]$ et non $[0, 1, 2, 3]$. De plus, la variable extérieure $x$ égale à $10$ n'est pas modifiée. C est fausse.

**Étape 3 — Valider D.**
Pour $k = 0, 1, 2$, $2k$ donne $0, 2, 4$. On peut aussi écrire $L = []$ puis ajouter ces valeurs par append dans une boucle. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La variable de parcours d'une compréhension est locale et n'écrase pas une variable du même nom définie avant. » et la proposition B : « Une liste en compréhension construit une liste neuve sans modifier l'itérable parcouru. » et la proposition D : « La liste $\texttt{[2*k for k in range(3)]}$ vaut $[0, 2, 4]$ et peut aussi se construire avec une liste vide et des ajouts par append. ».`,
    r`**Étape 1 — Analyser l'ordre des instructions.**
La variable $x$ vaut d'abord $10$. La compréhension $\texttt{[x + 2 for x in range(3)]}$ utilise sa propre variable $x$, locale, qui prend successivement les valeurs $0$, $1$ et $2$.

**Étape 2 — Calculer $L$.**
On ajoute $2$ à chacune de ces valeurs : $0 + 2 = 2$, $1 + 2 = 3$, $2 + 2 = 4$. Donc $L = [2, 3, 4]$.

**Étape 3 — Déterminer $x$ et éliminer les distracteurs.**
La variable extérieure $x$ n'est pas écrasée par la compréhension : elle vaut toujours $10$. A et B supposent à tort que $x$ est modifiée, et C remplace $x + 2$ par $2x$, ce qui donnerait $[0, 2, 4]$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $x = 10$ et $L = [2, 3, 4]$ ».`,
    r`**Étape 1 — Identifier la liste de référence.**
La boucle ajoute $k^2$ pour $k$ allant de $0$ à $5$ : on obtient $[0, 1, 4, 9, 16, 25]$.

**Étape 2 — Vérifier A et C.**
A parcourt $\texttt{range(6)}$, soit $k = 0, 1, 2, 3, 4, 5$, et calcule $k \times k$ : on retrouve exactement la même liste. C utilise $\texttt{range(0, 6)}$, qui désigne les mêmes entiers de $0$ inclus à $6$ exclu. A et C sont vraies.

**Étape 3 — Réfuter B et D.**
B s'arrête à $k = 4$ et oublie $25$. D calcule $(k+1)^2$ pour $k = 0, \ldots, 5$, ce qui décale tous les carrés : $[1, 4, 9, 16, 25, 36]$. B et D sont fausses.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\texttt{[k * k for k in range(6)]}$ » et la proposition C : « $\texttt{[k * k for k in range(0, 6)]}$ ».`,
    r`**Étape 1 — Calculer la longueur du mot.**
Le mot "maison" comporte six lettres, donc $\texttt{len(mot)} = 6$ et $\texttt{range(len(mot))}$ fait parcourir $k = 0, 1, 2, 3, 4, 5$.

**Étape 2 — Construire $L$.**
L'expression $6 - k$ donne successivement $6 - 0 = 6$, puis $5$, $4$, $3$, $2$ et $1$. Ainsi $L = [6, 5, 4, 3, 2, 1]$.

**Étape 3 — Additionner.**
$6 + 5 + 4 + 3 + 2 + 1 = 21$. On peut vérifier par symétrie : $6 + 1 = 7$, $5 + 2 = 7$, $4 + 3 = 7$, d'où $3 \times 7 = 21$.

> **Conclusion.** La somme des éléments de la liste $L$ est $\boxed{21}$.`,
    r`**Étape 1 — Analyser la première compréhension.**
La liste $L$ parcourt $\texttt{range(3)}$ avec sa propre variable $x$, locale : $x$ prend $0, 1, 2$ et $L = [0, 1, 4]$. La variable $x = 5$ du programme n'est pas modifiée.

**Étape 2 — Analyser la seconde compréhension.**
Dans $M$, la variable de parcours est $j$ et prend $0, 1, 2$. La variable $x$ qui apparaît dans l'expression $x \times j$ désigne donc la variable extérieure, qui vaut toujours $5$.

**Étape 3 — Calculer $M$.**
On obtient $5 \times 0 = 0$, $5 \times 1 = 5$ et $5 \times 2 = 10$, donc $M = [0, 5, 10]$.

> **Conclusion.** La liste $M$ vaut $[0, 5, 10]$, soit la réponse « 0 5 10 ».`,
    r`**Étape 1 — Construire $L$.**
La compréhension $\texttt{[v * 2 for v in t]}$ parcourt $t = [4, 7, 2]$ et double chaque élément : $L = [8, 14, 4]$. Elle ne modifie pas $t$. L'affirmation A est vraie.

**Étape 2 — Suivre la modification de $t$.**
L'instruction $\texttt{t.append(9)}$ ajoute $9$ à la fin de $t$, qui devient $[4, 7, 2, 9]$. La liste $L$ déjà créée reste $[8, 14, 4]$ : B est fausse.

**Étape 3 — Construire $M$.**
La compréhension $\texttt{[v + 1 for v in t]}$ est évaluée après l'ajout : elle parcourt $[4, 7, 2, 9]$ et donne $M = [5, 8, 3, 10]$. C est vraie, D oublie l'élément $9$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste $L$ vaut $[8, 14, 4]$. » et la proposition C : « La liste $M$ vaut $[5, 8, 3, 10]$. ».`,
    r`**Étape 1 — Déterminer l'indice parcouru.**
La liste $notes$ contient quatre éléments, donc $\texttt{len(notes)} = 4$ et $k$ prend les valeurs $0, 1, 2, 3$.

**Étape 2 — Calculer chaque terme de $L$.**
Pour $k = 0$ : $notes[0] + 3 \times 0 = 12$. Pour $k = 1$ : $notes[1] + 3 = 9 + 3 = 12$. Pour $k = 2$ : $notes[2] + 6 = 15 + 6 = 21$. Pour $k = 3$ : $notes[3] + 9 = 8 + 9 = 17$. Donc $L = [12, 12, 21, 17]$.

**Étape 3 — Calculer la moyenne.**
La somme vaut $12 + 12 + 21 + 17 = 62$. La liste $L$ compte quatre éléments, donc la moyenne est $\dfrac{62}{4} = 15.5$.

> **Conclusion.** La moyenne des éléments de la liste $L$ vaut $\boxed{15.5}$.`,
    r`**Étape 1 — Construire $L$.**
Ici $n$ vaut $4$ et la variable de parcours est $k$. Pour $k = 0, 1, 2, 3$, l'expression $2n + k = 8 + k$ donne $8, 9, 10, 11$. Donc $L = [8, 9, 10, 11]$. La variable $n$ n'est pas modifiée : $n = 4$.

**Étape 2 — Construire $M$.**
La seconde compréhension parcourt $\texttt{range(n + 1)} = \texttt{range(5)}$, donc $k = 0, 1, 2, 3, 4$. L'expression $n - k = 4 - k$ donne $4, 3, 2, 1, 0$. Ainsi $M = [4, 3, 2, 1, 0]$.

**Étape 3 — Éliminer les distracteurs.**
B soustrait à tort $5$ au lieu de $4$, C utilise $2n + k$ avec $n$ modifié en $5$, et D oublie la valeur $k = 4$ alors que $\texttt{range(5)}$ s'arrête à $4$ inclus.

> **Conclusion.** La bonne réponse est la proposition A : « $L = [8, 9, 10, 11]$ et $M = [4, 3, 2, 1, 0]$ ».`,
    r`**Étape 1 — Construire $A$.**
La première compréhension parcourt $\texttt{range(4)}$ avec sa variable locale $k$ : $k$ prend $0, 1, 2, 3$ et $k^2$ donne $0, 1, 4, 9$. Donc $A = [0, 1, 4, 9]$, A est vraie, et la variable extérieure $k$ reste égale à $2$.

**Étape 2 — Construire $B$.**
Dans la seconde compréhension, l'itérable $\texttt{range(k)}$ est évalué avant la boucle avec la variable extérieure $k = 2$. La variable locale $k$ parcourt donc $0, 1$ et $B = [0, 1]$. B est fausse, D est vraie.

**Étape 3 — Conclure sur la variable $k$.**
Aucune des deux compréhensions n'écrase $k$ : à la fin du programme, $k = 2$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste $A$ vaut $[0, 1, 4, 9]$. » et la proposition C : « À la fin du programme, la variable $k$ vaut toujours $2$. » et la proposition D : « La liste $B$ vaut $[0, 1]$. ».`,
    r`**Étape 1 — Analyser l'appel.**
On appelle la fonction avec $L = [7, 4, 9, 2]$, donc $x = L[0] = 7$ et $\texttt{len(L)} = 4$.

**Étape 2 — Calculer $M$.**
Pour $k = 0, 1, 2, 3$, l'expression $L[k] - x$ donne $7 - 7 = 0$, $4 - 7 = -3$, $9 - 7 = 2$ et $2 - 7 = -5$. Ainsi $M = [0, -3, 2, -5]$ et $\texttt{len(M)} = 4$.

**Étape 3 — Calculer $N$.**
La variable $x$ n'a pas été modifiée par la compréhension précédente : elle vaut toujours $7$. Pour $k = 0, 1, 2, 3$, $x + k$ donne $N = [7, 8, 9, 10]$.

**Étape 4 — Sommer.**
$7 + 8 + 9 + 10 = 34$.

> **Conclusion.** La somme des éléments de la liste $N$ vaut $\boxed{34}$.`,
    r`**Étape 1 — Construire $L$ et $M$.**
Le mot "paix" comporte quatre lettres, donc $\texttt{len(mot)} = 4$. Avec $x = 2$, l'expression $x \times k$ donne pour $k = 0, 1, 2, 3$ : $L = [0, 2, 4, 6]$. La compréhension sur la chaîne donne les quatre lettres : $M = ["p", "a", "i", "x"]$.

**Étape 2 — Suivre la variable $x$.**
La création de $L$ n'a pas modifié $x$, mais l'instruction $x = x + 3$ porte $x$ à $5$. L'affirmation C, qui annonce $N = [1, 1, 1, 1]$, est donc fausse.

**Étape 3 — Construire $N$.**
Chaque lettre a pour longueur $1$. La compréhension qui calcule $x + \texttt{len(c)}$ pour chaque lettre $c$ de "paix" donne donc $[5 + 1, 5 + 1, 5 + 1, 5 + 1] = [6, 6, 6, 6]$. A, B et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste $L$ vaut $[0, 2, 4, 6]$. » et la proposition B : « La liste $N$ vaut $[6, 6, 6, 6]$. » et la proposition D : « La liste $M$ contient les quatre lettres du mot. ».`,
    r`**Étape 1 — Construire $L$.**
Pour $k = 0, 1, 2, 3, 4$, l'expression $3k - 4$ donne $-4, -1, 2, 5, 8$. Donc $L = [-4, -1, 2, 5, 8]$.

**Étape 2 — Construire $M$.**
La compréhension $\texttt{[v for v in L]}$ recopie les éléments de $L$ dans une liste neuve : $M = [-4, -1, 2, 5, 8]$. L'instruction $\texttt{M.append(100)}$ ajoute $100$ à $M$ seulement, sans modifier $L$.

**Étape 3 — Construire $S$.**
La compréhension parcourt $k = 0, 1, 2, 3, 4$, soit $\texttt{len(L)}$ termes. Pour ces indices, $M[k] = L[k]$, donc $M[k] - L[k] = 0$ et chaque terme de $S$ vaut $k$. Ainsi $S = [0, 1, 2, 3, 4]$.

**Étape 4 — Sommer.**
$0 + 1 + 2 + 3 + 4 = 10$.

> **Conclusion.** La somme des éléments de la liste $S$ vaut $\boxed{10}$, soit la réponse « 10 ».`,
  ],
  "1re-python-p1-s2": [
    r`**Étape 1 — Appliquer le filtre.**
La condition $x \ge 12$ n'est vérifiée que par les éléments $12$, $14$, $16$ et $13$ de la liste. Les valeurs $8$, $11$ et $9$ sont écartées.

**Étape 2 — Écrire le résultat dans l'ordre de la liste.**
Le parcours se fait de gauche à droite et l'expression $x$ est recopiée telle quelle : on obtient $[12, 14, 16, 13]$.

**Étape 3 — Éliminer les distracteurs.**
A oublie $12$ (confusion entre $\ge$ et $>$). C garde les éléments qui ne vérifient pas la condition. D donne les indices (positions) des éléments retenus et non leurs valeurs. La proposition B est donc la seule exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $[12, 14, 16, 13]$ ».`,
    r`**Étape 1 — Comprendre la liste.**
La liste $L$ contient les entiers $k$ de $1$ à $40$ (la borne $41$ est exclue par [code]range(1, 41)[/code]) tels que $k$ soit divisible par $6$.

**Étape 2 — Lister les éléments.**
Les multiples de $6$ rencontrés sont $6$, $12$, $18$, $24$, $30$ et $36$ ; le suivant, $42$, dépasse $40$.

**Étape 3 — Compter.**
Il y a donc $6$ éléments dans $L$. On pouvait aussi calculer le quotient de la division euclidienne de $40$ par $6$ : $40 = 6 \times 6 + 4$, ce qui confirme le résultat.

> **Conclusion.** La liste $L$ contient $\boxed{6}$ éléments.`,
    r`**Étape 1 — Rappeler la syntaxe.**
Une liste en compréhension avec filtre s'écrit [code][expression for x in iterable if condition][/code] : la condition se place toujours après le mot-clé [code]for[/code], même si on la lit en premier.

**Étape 2 — Valider la proposition A.**
[code][x for x in t if x % 2 == 0][/code] garde les éléments $x$ de $t$ dont le reste de la division par $2$ vaut $0$, c'est-à-dire les entiers pairs : la syntaxe est correcte et le résultat est celui attendu.

**Étape 3 — Éliminer B, C et D.**
B place un [code]if[/code] sans [code]else[/code] avant le [code]for[/code] : c'est une erreur de syntaxe. C intercale [code]if[/code] entre [code]for[/code] et l'itérable, ce qui est invalide. D place le [code]if[/code] en tête : la liste ne commence pas par l'expression.

> **Conclusion.** La bonne réponse est la proposition A : « [code][x for x in t if x % 2 == 0][/code] ».`,
    r`**Étape 1 — Filtrer les éléments.**
La condition $x < 10$ est vérifiée par $5$, $8$ et $3$ ; les valeurs $12$ et $15$ sont écartées. L'expression n'est évaluée que pour les éléments conservés.

**Étape 2 — Appliquer la transformation.**
On double chaque élément retenu : $2 \times 5 = 10$, $2 \times 8 = 16$ et $2 \times 3 = 6$. Ainsi $L = [10, 16, 6]$.

**Étape 3 — Calculer la somme.**
$$10 + 16 + 6 = 32.$$
On vérifie que l'on n'a pas doublé $12$ ni $15$, ce qui aurait donné une somme plus grande.

> **Conclusion.** La somme des éléments de $L$ vaut $\boxed{32}$.`,
    r`**Étape 1 — Analyser le filtre de A.**
Dans [code][x for x in t if x > 0][/code], le [code]if[/code] placé après le [code]for[/code] joue le rôle de filtre : seuls les éléments vérifiant $x > 0$ sont conservés. A est vraie.

**Étape 2 — Analyser l'expression conditionnelle de B.**
Dans [code][x if x > 0 else 0 for x in t][/code], le [code]if ... else[/code] est placé dans l'expression, avant le [code]for[/code] : il choisit la valeur produite ($x$ ou $0$) pour chaque élément, sans en écarter aucun. La liste a donc exactement la même longueur que $t$. B est vraie.

**Étape 3 — Réfuter C et D.**
C est fausse : la condition d'un filtre s'écrit toujours après le [code]for[/code]. D est fausse : [code][x > 0 for x in t][/code] ne filtre rien, elle contient un booléen ($True$ ou $False$) pour chaque élément de $t$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Dans [code][x for x in t if x > 0][/code], seuls les éléments strictement positifs de $t$ sont conservés. » et la proposition B : « Dans [code][x if x > 0 else 0 for x in t][/code], la liste obtenue a exactement autant d'éléments que $t$. ».`,
    r`**Étape 1 — Traduire la condition composée.**
Un entier est multiple de $2$ et de $3$ si et seulement s'il est multiple de leur plus petit commun multiple, $6$. La condition [code]k % 2 == 0 and k % 3 == 0[/code] sélectionne donc les multiples de $6$.

**Étape 2 — Délimiter l'intervalle.**
[code]range(1, 41)[/code] parcourt les entiers de $1$ inclus à $41$ exclu, donc de $1$ à $40$.

**Étape 3 — Lister les multiples de 6 et conclure.**
Les multiples de $6$ compris entre $1$ et $40$ sont $6, 12, 18, 24, 30, 36$ : la liste est $[6, 12, 18, 24, 30, 36]$. A ajoute $42$, hors intervalle ; B oublie $6$, $18$ et $30$ ; D ajoute $0$, qui n'est pas dans l'intervalle.

> **Conclusion.** La bonne réponse est la proposition C : « $[6, 12, 18, 24, 30, 36]$ ».`,
    r`**Étape 1 — Comprendre l'ordre des boucles.**
Dans [code][i * j for i in range(1, 4) for j in range(1, 3)][/code], la première boucle fixe $i$ et la seconde, la plus rapide, parcourt $j$. Pour chaque valeur de $i$, $j$ prend successivement les valeurs $1$ puis $2$.

**Étape 2 — Dérouler le parcours.**
Pour $i = 1$ : $1 \times 1 = 1$ puis $1 \times 2 = 2$. Pour $i = 2$ : $2 \times 1 = 2$ puis $2 \times 2 = 4$. Pour $i = 3$ : $3 \times 1 = 3$ puis $3 \times 2 = 6$. La liste complète est donc $L = [1, 2, 2, 4, 3, 6]$.

**Étape 3 — Repérer l'indice 3.**
En numérotant à partir de $0$ : indice $0$ : $1$, indice $1$ : $2$, indice $2$ : $2$, indice $3$ : $4$. L'élément d'indice $3$ vaut $4$.

> **Conclusion.** L'élément d'indice $3$ de la liste $L$ est $\boxed{4}$.`,
    r`**Étape 1 — Identifier le rôle de l'expression conditionnelle.**
Ici, le [code]if ... else[/code] est placé avant le [code]for[/code] : il n'y a aucun filtre. Chaque élément de la liste initiale produit exactement une valeur : $x$ si $x \le 20$, et $20$ sinon.

**Étape 2 — Traiter chaque élément.**
- $12 \le 20$ donne $12$ ;
- $25 > 20$ donne $20$ ;
- $18 \le 20$ donne $18$ ;
- $30 > 20$ donne $20$ ;
- $20 \le 20$ donne $20$.

La liste obtenue est donc $[12, 20, 18, 20, 20]$, de longueur $5$.

**Étape 3 — Éliminer les distracteurs.**
A a filtré les éléments au lieu de les remplacer (liste de longueur $3$). B n'a rien remplacé. D a remplacé $25$ mais a oublié de remplacer $30$.

> **Conclusion.** La bonne réponse est la proposition C : « $[12, 20, 18, 20, 20]$ ».`,
    r`**Étape 1 — Interpréter la liste.**
La liste [code]L = [x >= 12 for x in [9, 15, 11, 14]][/code] ne comporte pas de [code]if[/code] après le [code]for[/code] : il n'y a donc aucun filtre. L'expression évaluée pour chaque élément est la comparaison $x \ge 12$.

**Étape 2 — Évaluer chaque comparaison.**
Pour $x = 9$ : $9 \ge 12$ est faux ; pour $x = 15$ : c'est vrai ; pour $x = 11$ : c'est faux ; pour $x = 14$ : c'est vrai. Ainsi $L = [False, True, False, True]$, qui contient bien $4$ éléments.

**Étape 3 — Identifier le type.**
Les valeurs $True$ et $False$ sont de type booléen (noté [code]bool[/code] en Python). Les éléments de la liste sont donc des booléens.

> **Conclusion.** La réponse est « booléen » (type Python [code]bool[/code]) : les éléments de $L$ sont des booléens.`,
    r`**Étape 1 — Cumuler les deux conditions.**
Les deux [code]if[/code] placés après le [code]for[/code] se cumulent : $x$ est retenu si et seulement si $x$ est divisible par $4$ et par $6$. Comme $4 = 2^2$ et $6 = 2 \times 3$, cela équivaut à être divisible par $12$.

**Étape 2 — Lister les éléments de L.**
[code]range(1, 61)[/code] parcourt les entiers de $1$ à $60$. Les multiples de $12$ sont $12$, $24$, $36$, $48$ et $60$.

**Étape 3 — Calculer la somme.**
$$12 + 24 + 36 + 48 + 60 = 12 \times (1 + 2 + 3 + 4 + 5) = 12 \times 15 = 180.$$

> **Conclusion.** La somme des éléments de $L$ vaut $\boxed{180}$.`,
    r`**Étape 1 — Dérouler la liste.**
Pour $x = 4$ : $100 // 4 = 25$. Pour $x = 0$ : la condition $x \ne 0$ est fausse, l'élément est écarté et la division n'est pas effectuée. Pour $x = 5$ : $100 // 5 = 20$. Pour $x = 2$ : $100 // 2 = 50$. Ainsi $L = [25, 20, 50]$.

**Étape 2 — Valider A et réfuter B.**
A est vraie d'après le calcul ci-dessus. La liste $L$ contient $3$ éléments et non $4$ : B est fausse.

**Étape 3 — Valider C et réfuter D.**
Sans le filtre, l'expression serait évaluée aussi pour $x = 0$, ce qui provoquerait une erreur de division par zéro : C est vraie. Le filtre est donc indispensable et D est fausse. En effet, l'expression n'est évaluée que pour les éléments qui vérifient la condition.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $L = [25, 20, 50]$ » et la proposition C : « Sans le filtre [code]if x != 0[/code], le programme lèverait une erreur de division par zéro. ».`,
    r`**Étape 1 — Parcourir les deux boucles.**
Pour chaque $i$ de $1$ à $4$, la boucle intérieure fait varier $j$ de $1$ à $4$. Le filtre $i + j == 5$ ne conserve que les couples dont la somme vaut $5$ : $(1, 4)$, $(2, 3)$, $(3, 2)$ et $(4, 1)$.

**Étape 2 — Calculer les produits.**
- $i = 1$, $j = 4$ : $1 \times 4 = 4$ ;
- $i = 2$, $j = 3$ : $2 \times 3 = 6$ ;
- $i = 3$, $j = 2$ : $3 \times 2 = 6$ ;
- $i = 4$, $j = 1$ : $4 \times 1 = 4$.

La liste est donc $L = [4, 6, 6, 4]$.

**Étape 3 — Additionner.**
$$4 + 6 + 6 + 4 = 20.$$

> **Conclusion.** La somme des éléments de $L$ vaut $\boxed{20}$.`,
    r`**Étape 1 — Filtrer les valeurs de x.**
[code]range(1, 8)[/code] donne $1, 2, 3, 4, 5, 6, 7$. Le filtre [code]if x != 4[/code] écarte $4$ : il reste $1, 2, 3, 5, 6, 7$.

**Étape 2 — Évaluer l'expression conditionnelle.**
L'expression [code]x // 2 if x % 2 == 0 else 3 * x + 1[/code] choisit la première valeur si $x$ est pair, la seconde si $x$ est impair :
- $x = 1$ (impair) : $3 \times 1 + 1 = 4$ ;
- $x = 2$ (pair) : $2 // 2 = 1$ ;
- $x = 3$ (impair) : $3 \times 3 + 1 = 10$ ;
- $x = 5$ (impair) : $3 \times 5 + 1 = 16$ ;
- $x = 6$ (pair) : $6 // 2 = 3$ ;
- $x = 7$ (impair) : $3 \times 7 + 1 = 22$.

Ainsi $L = [4, 1, 10, 16, 3, 22]$.

**Étape 3 — Sommer les éléments.**
$$4 + 1 + 10 + 16 + 3 + 22 = 56.$$

> **Conclusion.** La somme des éléments de $L$ vaut $\boxed{56}$.`,
    r`**Étape 1 — Identifier les entiers retenus.**
Pour un entier $n \ge 1$, [code]range(1, 2 * n)[/code] parcourt les entiers de $1$ à $2n - 1$. La condition [code]k % 2 == 1[/code] conserve les nombres impairs : $1, 3, 5, \ldots, 2n - 1$. Il y en a exactement $n$.

**Étape 2 — Calculer la somme.**
On regroupe astucieusement les termes :
$$1 + 3 + 5 + \cdots + (2n - 1) = \sum_{j=0}^{n-1} (2j + 1) = n^2.$$
La somme des $n$ premiers entiers impairs est le carré de $n$.

**Étape 3 — Vérifier sur de petites valeurs.**
Pour $n = 1$ : $S(1) = 1 = 1^2$. Pour $n = 2$ : $S(2) = 1 + 3 = 4 = 2^2$. Pour $n = 3$ : $S(3) = 1 + 3 + 5 = 9 = 3^2$. La formule $S(n) = n^2$ est cohérente.

> **Conclusion.** On a $S(n) = \boxed{n^2}$ pour tout entier $n \ge 1$.`,
    r`**Étape 1 — Comprendre les listes en jeu.**
La liste $L$ contient des couples $(i, j)$ avec $i$ et $j$ dans $\{1, 2, 3, 4, 5, 6\}$ tels que $i < j$ et $i + j$ divisible par $3$. Chaque couple n'est produit qu'une seule fois.

**Étape 2 — Recenser les couples.**
- $i = 1$ : $j = 2$ (somme $3$) et $j = 5$ (somme $6$) ;
- $i = 2$ : $j = 4$ (somme $6$) ;
- $i = 3$ : $j = 6$ (somme $9$) ;
- $i = 4$ : $j = 5$ (somme $9$) ;
- $i = 5$ : aucun $j$ strictement supérieur à $5$ ne convient.

Les couples sont $(1,2)$, $(1,5)$, $(2,4)$, $(3,6)$ et $(4,5)$, soit $5$ éléments.

**Étape 3 — Éliminer les distracteurs.**
B ($15$) compte tous les couples $i < j$ sans la condition de somme. C ($10$) est le nombre total de couples $i < j$ pris dans $\{1, \ldots, 5\}$. A ($3$) omet deux couples.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Compter les multiples par inclusion-exclusion.**
Entre $1$ et $100$, il y a $\lfloor 100/3 \rfloor = 33$ multiples de $3$, $\lfloor 100/5 \rfloor = 20$ multiples de $5$, et $\lfloor 100/15 \rfloor = 6$ multiples de $15$ comptés deux fois. La liste $L$ contient donc $33 + 20 - 6 = 47$ éléments : A est vraie, C est fausse.

**Étape 2 — Calculer la somme des éléments.**
Somme des multiples de $3$ : $3 \times \frac{33 \times 34}{2} = 3 \times 561 = 1683$. Somme des multiples de $5$ : $5 \times \frac{20 \times 21}{2} = 5 \times 210 = 1050$. Somme des multiples de $15$ : $15 \times \frac{6 \times 7}{2} = 15 \times 21 = 315$. D'où la somme des éléments de $L$ :
$$1683 + 1050 - 315 = 2418.$$
B est vraie.

**Étape 3 — Réfuter D.**
Une liste en compréhension parcourt chaque élément une seule fois : même si $30$ vérifie les deux conditions, il n'est produit qu'une seule fois. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste $L$ contient $47$ éléments. » et la proposition B : « La somme des éléments de $L$ vaut $2418$. ».`,
    r`**Étape 1 — Interpréter la fonction.**
Pour chaque entier $k$ de $1$ à $n$, la condition [code]n % k == 0[/code] teste si $k$ divise $n$. La liste [code]mystere(n)[/code] contient donc tous les diviseurs positifs de $n$, chacun une seule fois.

**Étape 2 — Décomposer 360 en facteurs premiers.**
$$360 = 36 \times 10 = 2^2 \times 3^2 \times 2 \times 5 = 2^3 \times 3^2 \times 5.$$

**Étape 3 — Compter les diviseurs.**
Un diviseur de $360$ s'écrit $2^a \times 3^b \times 5^c$ avec $a \in \{0, 1, 2, 3\}$ ($4$ choix), $b \in \{0, 1, 2\}$ ($3$ choix) et $c \in \{0, 1\}$ ($2$ choix). Le nombre de diviseurs vaut donc
$$4 \times 3 \times 2 = 24.$$
La liste renvoyée par [code]mystere(360)[/code] contient bien $24$ éléments.

> **Conclusion.** La liste [code]mystere(360)[/code] contient $\boxed{24}$ éléments.`,
    r`**Étape 1 — Séparer les termes pairs et impairs.**
La liste parcourt les entiers de $1$ à $2n$. Les termes pairs sont conservés tels quels, les termes impairs sont remplacés par leur opposé : la somme vaut donc la somme des entiers pairs diminuée de la somme des entiers impairs.

**Étape 2 — Calculer chaque somme.**
Les entiers pairs sont $2, 4, \ldots, 2n$ : leur somme vaut $2(1 + 2 + \cdots + n) = n(n+1)$. Les entiers impairs sont $1, 3, \ldots, 2n-1$ : ils sont au nombre de $n$ et leur somme vaut $n^2$. Ainsi
$$S(n) = n(n+1) - n^2 = n^2 + n - n^2 = n.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 2$ : $S(2) = -1 + 2 - 3 + 4 = 2$. Pour $n = 3$ : $S(3) = -1 + 2 - 3 + 4 - 5 + 6 = 3$. La formule $S(n) = n$ est confirmée.

> **Conclusion.** Pour tout entier $n \ge 1$, on a $S(n) = \boxed{n}$.`,
    r`**Étape 1 — Construire la liste L.**
[code]range(1, 6)[/code] parcourt les entiers de $1$ à $5$. La condition $i + j == 6$ retient les couples $(1, 5)$, $(2, 4)$, $(3, 3)$, $(4, 2)$ et $(5, 1)$. Leurs produits donnent
$$L = [1 \times 5, 2 \times 4, 3 \times 3, 4 \times 2, 5 \times 1] = [5, 8, 9, 8, 5].$$

**Étape 2 — Transformer L en S.**
Aucun filtre ici : chaque élément est conservé, mais les éléments impairs sont doublés et les éléments pairs restent inchangés. Ainsi $5$ donne $2 \times 5 = 10$, $8$ reste $8$ et $9$ donne $2 \times 9 = 18$. On obtient
$$S = [10, 8, 18, 8, 10].$$

**Étape 3 — Éliminer les distracteurs.**
B est la liste $L$ sans transformation. C ne double que le $9$ et laisse $5$ inchangé. D a oublié de doubler $9$. La proposition A correspond exactement au résultat.

> **Conclusion.** La bonne réponse est la proposition A : « $[10, 8, 18, 8, 10]$ ».`,
    r`**Étape 1 — Interpréter la liste.**
La fonction [code]liste(n)[/code] garde les entiers impairs $k$ de $1$ à $n$ et calcule leur carré. La somme $T(n)$ est donc la somme des carrés des entiers impairs inférieurs ou égaux à $n$.

**Étape 2 — Calculer les sommes successives.**
$$1^2 = 1, \quad 1^2 + 3^2 = 10, \quad + 5^2 = 35, \quad + 7^2 = 84, \quad + 9^2 = 165,$$
$$+ 11^2 = 286, \quad + 13^2 = 455, \quad + 15^2 = 680, \quad + 17^2 = 969, \quad + 19^2 = 1330.$$

**Étape 3 — Chercher le seuil.**
Pour $n = 17$, $T(17) = 969 \le 1000$. Pour $n = 18$, la liste est la même que pour $n = 17$ car $18$ est pair, donc $T(18) = 969 \le 1000$. Pour $n = 19$, on ajoute $19^2 = 361$ et $T(19) = 1330 > 1000$. La plus grande valeur convenable est donc $n = 18$.

> **Conclusion.** La plus grande valeur de $n$ telle que la somme soit inférieure ou égale à $1000$ est $\boxed{18}$.`,
  ],
  "1re-python-p1-s3": [
    r`**Étape 1 — Rappeler le rôle de insert.**
La méthode [code]L.insert(i, x)[/code] insère [code]x[/code] dans [code]L[/code] juste avant l'élément situé à l'indice [code]i[/code]. Ici [code]L = [4, 8, 15][/code] et [code]i = 1[/code] : l'élément d'indice $1$ est $8$.

**Étape 2 — Appliquer l'insertion.**
On place donc $16$ avant $8$, sans supprimer aucun élément :
$$[4, 8, 15] \longrightarrow [4, 16, 8, 15].$$
La méthode renvoie [code]None[/code], mais elle modifie la liste en place.

**Étape 3 — Éliminer les autres propositions.**
A place $16$ en tête (indice $0$) ; C donnerait [code][4, 8, 16, 15][/code], soit une insertion avant l'indice $2$ ; D correspond à un [code]append(16)[/code] en fin de liste.

> **Conclusion.** La bonne réponse est la proposition B : « $[4, 16, 8, 15]$ ».`,
    r`**Étape 1 — Identifier le maximum et le minimum.**
La liste [code]T = [5, 11, 8, 14, 9, 12][/code] contient six nombres. Le plus grand est $14$ et le plus petit est $5$.

**Étape 2 — Calculer l'étendue.**
Par définition, l'étendue vaut
$$\max(T) - \min(T) = 14 - 5 = 9.$$

**Étape 3 — Vérifier.**
Toutes les valeurs de $T$ sont comprises entre $5$ et $14$ : l'écart maximal est bien $9$. On ne divise pas par [code]len(T)[/code], car l'étendue est une différence, pas une moyenne.

> **Conclusion.** L'étendue de la série est $\boxed{9}$.`,
    r`**Étape 1 — Comprendre l'appel.**
[code]L.append(5)[/code] est une méthode appelée sur la liste [code]L = [3, 7, 2][/code]. Elle ajoute l'élément $5$ en fin de liste.

**Étape 2 — Distinguer modification et valeur renvoyée.**
[code]append[/code] modifie la liste en place : après l'instruction, [code]L[/code] vaut [code][3, 7, 2, 5][/code]. Mais la méthode ne renvoie rien d'utilisable : sa valeur de retour est [code]None[/code]. Il ne faut donc pas écrire [code]L = L.append(5)[/code], car [code]L[/code] vaudrait alors [code]None[/code].

**Étape 3 — Conclure.**
La valeur renvoyée par l'appel est le mot-clé Python [code]None[/code].

> **Conclusion.** La réponse est « None ».`,
    r`**Étape 1 — Compter les éléments.**
La liste [code]L = [8, 3, 12, 5, 9][/code] contient $5$ éléments, donc [code]len(L)[/code] vaut $5$. L'affirmation A est vraie.

**Étape 2 — Calculer la somme.**
On additionne : $8 + 3 + 12 + 5 + 9 = 37$. Donc [code]sum(L)[/code] vaut $37$ et l'affirmation B est vraie.

**Étape 3 — Déterminer le minimum et le maximum.**
Le plus petit élément est $3$ et le plus grand est $12$. Ainsi [code]min(L)[/code] vaut $3$ et non $12$ : C est fausse. En revanche [code]max(L)[/code] vaut bien $12$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]len(L)[/code] vaut $5$. », la proposition B : « [code]sum(L)[/code] vaut $37$. » et la proposition D : « [code]max(L)[/code] vaut $12$. ».`,
    r`**Étape 1 — Suivre les modifications de la liste.**
On part de [code]L = [2, 5, 3][/code].
- [code]L.append(7)[/code] ajoute $7$ en fin de liste : [code]L = [2, 5, 3, 7][/code].
- [code]L.insert(1, 4)[/code] insère $4$ avant l'élément d'indice $1$, qui est $5$ : [code]L = [2, 4, 5, 3, 7][/code].

**Étape 2 — Utiliser la valeur renvoyée par pop.**
[code]L.pop()[/code] supprime le dernier élément, ici $7$, et le renvoie dans la variable [code]x[/code]. Donc [code]x = 7[/code] et [code]L = [2, 4, 5, 3][/code].

**Étape 3 — Calculer la somme.**
$$\text{sum}(L) = 2 + 4 + 5 + 3 = 14.$$
Le $7$ retiré par [code]pop[/code] ne fait plus partie de la liste : il ne faut pas l'additionner.

> **Conclusion.** La valeur de [code]sum(L)[/code] à la fin est $\boxed{14}$.`,
    r`**Étape 1 — Étudier les listes vides.**
Pour une liste vide, [code]len([])[/code] vaut $0$ et [code]sum([])[/code] vaut $0$ : la somme d'une liste vide est nulle. En revanche, [code]min([])[/code] lève une erreur [code]ValueError[/code], car une liste vide n'a ni minimum ni maximum.

**Étape 2 — Étudier pop sur une liste vide.**
[code][].pop()[/code] cherche à supprimer le dernier élément d'une liste vide : cet élément n'existe pas, donc Python lève une erreur [code]IndexError[/code].

**Étape 3 — Comparer avec les propositions.**
A est fausse car [code]min([])[/code] ne vaut pas $0$ et [code]pop[/code] ne renvoie pas [code]None[/code] ici. B inverse les deux types d'erreurs. D est fausse car [code]sum([])[/code] vaut bien $0$. Seule C donne les trois comportements corrects.

> **Conclusion.** La bonne réponse est la proposition C : « [code]min([])[/code] lève une ValueError, [code]sum([])[/code] vaut $0$ et [code][].pop()[/code] lève une IndexError. ».`,
    r`**Étape 1 — Rappeler la comparaison de chaînes.**
En Python, [code]min[/code] et [code]max[/code] s'appliquent aussi à une liste non vide de chaînes de caractères. Les chaînes sont comparées dans l'ordre alphabétique (ordre lexicographique).

**Étape 2 — Ordonner les mots.**
On range les $4$ mots dans l'ordre alphabétique : "banane", "citron", "fraise", "kiwi". Le plus petit est donc "banane" et le plus grand est "kiwi".

**Étape 3 — Conclure.**
La liste n'est pas vide, donc [code]max[/code] ne lève pas d'erreur et renvoie le mot situé le plus loin dans l'ordre alphabétique, à savoir "kiwi".

> **Conclusion.** La réponse est « kiwi ».`,
    r`**Étape 1 — Construire la liste en compréhension.**
[code]range(1, 5)[/code] parcourt les entiers $1, 2, 3, 4$ (la borne $5$ est exclue). La liste [code][k**2 for k in range(1, 5)][/code] vaut donc $[1, 4, 9, 16]$.

**Étape 2 — Calculer la somme des éléments.**
$$1 + 4 + 9 + 16 = 30.$$

**Étape 3 — Ajouter le second argument de sum.**
La fonction [code]sum(L, a)[/code] renvoie $a + \sum_{x \in L} x$ : elle ajoute le nombre $a$ à la somme des éléments de $L$. Ici $a = 10$, donc la valeur cherchée est
$$30 + 10 = 40.$$

> **Conclusion.** La valeur de l'expression est $\boxed{40}$.`,
    r`**Étape 1 — Identifier les indices de la tranche.**
La tranche [code]L[2:5][/code] contient les éléments d'indices $2$, $3$ et $4$ : la borne droite $5$ est exclue. Avec [code]L = [4, 1, 7, 3, 9, 2, 8][/code], on obtient donc [code]L[2:5] = [7, 3, 9][/code].

**Étape 2 — Additionner les éléments extraits.**
$$\text{sum}(L[2:5]) = 7 + 3 + 9 = 19.$$

**Étape 3 — Éliminer les autres valeurs.**
$21$ correspondrait à [code]sum(L[2:6])[/code] (on ajoute $2$, d'indice $5$) ; $12$ correspond à $3 + 9 = \text{sum}(L[3:5])$ ; $10$ correspond à $7 + 3 = \text{sum}(L[2:4])$. La seule valeur correcte est $19$.

> **Conclusion.** La bonne réponse est la proposition D : « $19$ ».`,
    r`**Étape 1 — Analyser la compréhension sans if.**
Sans [code]if[/code] de filtrage, la compréhension transforme chaque élément en booléen. Pour [code]L = [4, 15, 8, 22, 11][/code], on obtient [code][False, True, False, True, True][/code] : A est vraie. Cette liste contient $5$ booléens, donc [code]len([x > 10 for x in L])[/code] vaut $5$ et non $3$ : D est fausse.

**Étape 2 — Comprendre le filtrage.**
Avec [code]if x > 10[/code], on ne garde que les éléments strictement supérieurs à $10$ : [code][15, 22, 11][/code]. B est vraie.

**Étape 3 — Sommer les éléments filtrés.**
$$15 + 22 + 11 = 48,$$
donc [code]sum([x for x in L if x > 10])[/code] vaut $48$ : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code][x > 10 for x in L][/code] vaut [code][False, True, False, True, True][/code]. », la proposition B : « [code][x for x in L if x > 10][/code] vaut [code][15, 22, 11][/code]. » et la proposition C : « [code]sum([x for x in L if x > 10])[/code] vaut $48$. ».`,
    r`**Étape 1 — Insérer puis retirer en tête.**
On part de [code]L = [6, 2, 9, 4][/code].
- [code]L.insert(2, 5)[/code] place $5$ avant l'élément d'indice $2$, qui est $9$ : [code]L = [6, 2, 5, 9, 4][/code].
- [code]a = L.pop(0)[/code] retire l'élément d'indice $0$, donc [code]a = 6[/code], et [code]L = [2, 5, 9, 4][/code].

**Étape 2 — Ajouter puis retirer au milieu.**
- [code]L.append(a)[/code] ajoute $6$ en fin de liste : [code]L = [2, 5, 9, 4, 6][/code].
- [code]b = L.pop(2)[/code] retire l'élément d'indice $2$, c'est-à-dire $9$ : [code]b = 9[/code] et [code]L = [2, 5, 4, 6][/code].

**Étape 3 — Calculer la somme finale.**
$$\text{sum}(L) = 2 + 5 + 4 + 6 = 17.$$

> **Conclusion.** À la fin de l'exécution, [code]sum(L)[/code] vaut $\boxed{17}$.`,
    r`**Étape 1 — Identifier les éléments de la liste.**
[code]range(1, n + 1)[/code] parcourt les entiers de $1$ à $n$ inclus. La liste en compréhension [code][k for k in range(1, n + 1)][/code] est donc $[1, 2, \ldots, n]$.

**Étape 2 — Calculer la somme.**
La fonction [code]sum[/code] additionne ces $n$ entiers :
$$S = 1 + 2 + \cdots + n.$$
En regroupant les termes deux à deux, $1 + n = 2 + (n - 1) = n + 1$. Si $n$ est pair, il y a $\dfrac{n}{2}$ paires ; si $n$ est impair, il y a $\dfrac{n-1}{2}$ paires plus le terme central $\dfrac{n+1}{2}$. Dans les deux cas,
$$S = \dfrac{n(n+1)}{2}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 4$, la liste vaut $[1, 2, 3, 4]$, de somme $10$, et $\dfrac{4 \times 5}{2} = 10$. La formule est cohérente.

> **Conclusion.** La somme vaut $\boxed{n(n+1)/2}$.`,
    r`**Étape 1 — Suivre les trois modifications.**
On part de [code]notes = [11, 7, 14, 9][/code].
- [code]notes.append(12)[/code] ajoute $12$ en fin : [code][11, 7, 14, 9, 12][/code].
- [code]notes.insert(0, 8)[/code] place $8$ en tête : [code][8, 11, 7, 14, 9, 12][/code].
- [code]notes.pop(2)[/code] supprime l'élément d'indice $2$, qui est $7$ : [code][8, 11, 14, 9, 12][/code].

**Étape 2 — Calculer la moyenne.**
La liste finale contient $5$ notes dont la somme vaut
$$8 + 11 + 14 + 9 + 12 = 54.$$
Ainsi
$$m = \frac{\text{sum}(notes)}{\text{len}(notes)} = \frac{54}{5} = 10.8.$$

**Étape 3 — Vérifier.**
$5 \times 10.8 = 54$ : le calcul est cohérent. Attention, [code]pop(2)[/code] retire bien $7$ et non $14$, car les indices commencent à $0$ : $8$ est à l'indice $0$, $11$ à l'indice $1$ et $7$ à l'indice $2$.

> **Conclusion.** La variable [code]m[/code] vaut $\boxed{10.8}$.`,
    r`**Étape 1 — Traduire la condition.**
On cherche les éléments de [code]L = [12, 7, 15, 9, 21, 10][/code] strictement supérieurs à $10$ : ce sont $12$, $15$ et $21$, soit $3$ éléments.

**Étape 2 — Reconnaître le bon filtrage.**
L'expression [code][x for x in L if x > 10][/code] vaut [code][12, 15, 21][/code], et [code]len[/code] en donne la longueur : [code]len([x for x in L if x > 10])[/code] vaut $3$. La proposition A est correcte.

**Étape 3 — Éliminer les distracteurs.**
B ne filtre pas : elle compte six booléens et vaut $6$. C utilise [code]>=[/code] et compte aussi $10$, donc vaut $4$. D calcule la somme des éléments filtrés : $12 + 15 + 21 = 48$, et non un effectif.

> **Conclusion.** La bonne réponse est la proposition A : « [code]len([x for x in L if x > 10])[/code] ».`,
    r`**Étape 1 — Comparer min et max.**
Soit [code]L[/code] une liste non vide de nombres réels. Par définition, [code]min(L)[/code] est le plus petit élément et [code]max(L)[/code] le plus grand : on a donc toujours [code]min(L) <= max(L)[/code]. A est vraie.

**Étape 2 — Étudier l'étendue.**
Comme [code]max(L) >= min(L)[/code], leur différence est positive ou nulle : [code]max(L) - min(L) >= 0[/code]. B est vraie.

**Étape 3 — Réfuter C et justifier D.**
C est fausse : pour [code]L = [-5, 2][/code], [code]min(L)[/code] vaut $-5$, dont la valeur absolue est $5$, supérieure à $2$. Pour D, chaque élément $x$ vérifie [code]min(L) <= x <= max(L)[/code] ; en sommant puis en divisant par [code]len(L)[/code], qui est strictement positif, la moyenne reste comprise entre [code]min(L)[/code] et [code]max(L)[/code]. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On a toujours [code]min(L) <= max(L)[/code]. », la proposition B : « L'étendue [code]max(L) - min(L)[/code] est toujours positive ou nulle. » et la proposition D : « La moyenne [code]sum(L) / len(L)[/code] est toujours comprise entre [code]min(L)[/code] et [code]max(L)[/code]. ».`,
    r`**Étape 1 — Simplifier chaque terme.**
Pour chaque entier $k$ de $1$ à $n$, on développe :
$$k^2 - (k - 1)^2 = k^2 - (k^2 - 2k + 1) = 2k - 1.$$
La liste [code]L[/code] contient donc les $n$ premiers nombres impairs : $1, 3, 5, \ldots, 2n - 1$.

**Étape 2 — Somme télescopique.**
Dans la somme des termes non simplifiés, tout s'annule deux à deux sauf les extrêmes :
$$\sum_{k=1}^{n}\left(k^2 - (k - 1)^2\right) = n^2 - 0^2 = n^2.$$
On peut aussi écrire $\sum_{k=1}^{n}(2k - 1) = 2 \times \frac{n(n+1)}{2} - n = n^2$.

**Étape 3 — Vérifier.**
Pour $n = 3$, la liste vaut $[1, 3, 5]$ et sa somme vaut $9 = 3^2$. Pour $n = 4$, on obtient $1 + 3 + 5 + 7 = 16 = 4^2$.

> **Conclusion.** Pour tout entier $n \ge 1$, la somme vaut $\boxed{n^2}$.`,
    r`**Étape 1 — Lister les multiples de 7.**
[code]range(1, 101)[/code] parcourt les entiers de $1$ à $100$. Les multiples de $7$ sont $7 \times 1, 7 \times 2, \ldots, 7 \times 14 = 98$ : la liste [code]L[/code] contient $14$ éléments.

**Étape 2 — Retirer le premier élément.**
[code]L.pop(0)[/code] supprime l'élément d'indice $0$, c'est-à-dire $7$. La liste contient alors les $13$ multiples $14, 21, \ldots, 98$.

**Étape 3 — Calculer la moyenne.**
La somme vaut
$$7 \times (2 + 3 + \cdots + 14) = 7 \times \left(\frac{14 \times 15}{2} - 1\right) = 7 \times 104 = 728.$$
Donc
$$m = \frac{728}{13} = 56.$$

**Étape 4 — Vérifier.**
$13 \times 56 = 728$, et $56$ est bien un multiple de $7$ (car $56 = 7 \times 8$), ce qui est cohérent avec une moyenne de multiples de $7$.

> **Conclusion.** La variable $m$ vaut $\boxed{56}$.`,
    r`**Étape 1 — Compter et sommer les multiples de 3.**
De $1$ à $50$, les multiples de $3$ sont $3 \times 1$ à $3 \times 16$ : il y en a $16$, de somme
$$3 \times \frac{16 \times 17}{2} = 3 \times 136 = 408.$$

**Étape 2 — Multiples de 5 et doublons de 15.**
Les multiples de $5$ sont $5 \times 1$ à $5 \times 10$ : $10$ termes, de somme $5 \times 55 = 275$. Ceux qui sont aussi multiples de $3$ sont les multiples de $15$ : $15, 30, 45$, de somme $90$. La liste [code]L[/code] a donc pour effectif et pour somme
$$16 + 10 - 3 = 23 \qquad\text{et}\qquad 408 + 275 - 90 = 593.$$
Elle commence par $3$ et se termine par $50$.

**Étape 3 — Retirer les deux extrémités.**
[code]L.pop(0)[/code] retire $3$ et [code]L.pop()[/code] retire $50$. La somme restante vaut
$$593 - 3 - 50 = 540.$$

> **Conclusion.** La valeur finale de [code]sum(L)[/code] est $\boxed{540}$.`,
    r`**Étape 1 — Dérouler les deux premières instructions.**
On part de [code]L = [7, 2, 9, 4, 6][/code].
- L'argument de [code]insert[/code] est d'abord évalué : [code]L.pop()[/code] retire $6$ en fin de liste, donc [code]L = [7, 2, 9, 4][/code]. Puis [code]L.insert(0, 6)[/code] place $6$ en tête : [code]L = [6, 7, 2, 9, 4][/code].
- [code]L.append(min(L))[/code] ajoute le minimum $2$ en fin : [code]L = [6, 7, 2, 9, 4, 2][/code]. A est vraie.

**Étape 2 — Retirer l'élément d'indice 1.**
Dans [code][6, 7, 2, 9, 4, 2][/code], l'indice $1$ porte sur $7$ : [code]L.pop(1)[/code] supprime donc $7$ et non $2$. B est fausse. On obtient [code]L = [6, 2, 9, 4, 2][/code].

**Étape 3 — Construire M et conclure.**
Les éléments supérieurs ou égaux à $5$ sont $6$ et $9$, donc [code]M = [6, 9][/code] et [code]sum(M) = 15[/code] : C est vraie. Enfin [code]L[/code] contient $5$ éléments et non $6$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Après la deuxième instruction, [code]L[/code] vaut [code][6, 7, 2, 9, 4, 2][/code]. » et la proposition C : « [code]M[/code] vaut [code][6, 9][/code] et [code]sum(M)[/code] vaut $15$. ».`,
    r`**Étape 1 — Suivre la liste à l'intérieur de la fonction.**
Pour [code]mystere([4, 1, 7])[/code], la liste [code]L[/code] est d'abord [code][4, 1, 7][/code]. On a [code]sum(L) = 12[/code], donc [code]L.append(sum(L))[/code] donne [code][4, 1, 7, 12][/code].

**Étape 2 — Poursuivre le calcul.**
[code]L.pop(0)[/code] supprime le premier élément, $4$, donc [code]L = [1, 7, 12][/code]. Le maximum vaut $12$ et le minimum vaut $1$ : la fonction renvoie $12 - 1 = 11$.

**Étape 3 — Tenir compte de la modification en place.**
[code]append[/code] et [code]pop[/code] modifient la liste en place : la liste passée à l'appel devient elle-même [code][1, 7, 12][/code], donc C est fausse. A et B donnent un mauvais nombre : $6 = 7 - 1$ oublie l'élément ajouté, et $8 = 12 - 4$ utilise l'ancien minimum $4$ qui a été retiré.

> **Conclusion.** La bonne réponse est la proposition D : « $11$, et la liste est devenue [code][1, 7, 12][/code]. ».`,
  ],
  "1re-python-p2-s0": [
    r`**Étape 1 — Identifier les paramètres et les arguments.**
La définition comporte deux paramètres formels, longueur et largeur. L'appel [code]perimetre(9, 4)[/code] fournit deux arguments dans le même ordre : longueur vaut $9$ et largeur vaut $4$.

**Étape 2 — Exécuter le corps de la fonction.**
On calcule d'abord la somme $9+4=13$, puis on la multiplie par $2$ :
$$2 \times (9+4) = 2 \times 13 = 26.$$
L'instruction return renvoie donc $26$.

**Étape 3 — Vérifier.**
Un rectangle de dimensions $9$ et $4$ a pour périmètre $2 \times 9 + 2 \times 4 = 18 + 8 = 26$, ce qui confirme le résultat.

> **Conclusion.** L'appel [code]perimetre(9, 4)[/code] renvoie $\boxed{26}$.`,
    r`**Étape 1 — Reconnaître les paramètres formels.**
Dans l'en-tête [code]def ecart(a, b):[/code], les noms $a$ et $b$ sont les paramètres formels : ce sont les variables qui recevront les valeurs lors de chaque appel.

**Étape 2 — Reconnaître les arguments.**
Lors de l'appel [code]ecart(17, 5)[/code], les valeurs $17$ et $5$ sont les arguments transmis : $a$ reçoit $17$ et $b$ reçoit $5$. La fonction renvoie alors $17-5=12$.

**Étape 3 — Éliminer les autres propositions.**
A et D inversent les rôles ou confondent le nom écrit dans la définition avec un argument : $a$ et $b$ ne sont pas des arguments. B met tout sur le même plan alors que $17$ et $5$ n'apparaissent pas dans la définition. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $a$ et $b$ sont les paramètres formels, $17$ et $5$ sont les arguments. »`,
    r`**Étape 1 — Rappeler le rôle du mot-clé def.**
Définir une fonction, c'est associer un nom à un bloc d'instructions paramétré. Écrire [code]def carre(x):[/code] puis [code]    return x * x[/code] crée seulement la fonction : Python mémorise le bloc, mais ne l'exécute pas.

**Étape 2 — Comprendre quand le calcul a lieu.**
Le corps n'est exécuté qu'au moment d'un appel. C'est l'appel [code]carre(5)[/code] qui donne la valeur $x=5$ au paramètre, puis calcule $5 \times 5 = 25$ et renvoie $25$. Sans aucun appel, rien n'est calculé.

**Étape 3 — Conclure sur l'affirmation.**
L'affirmation selon laquelle la définition suffirait à calculer immédiatement $5^2$ est donc fausse.

> **Conclusion.** La réponse est « faux » : définir ne calcule rien, seul un appel déclenche l'exécution.`,
    r`**Étape 1 — Associer chaque argument à son paramètre.**
La définition [code]def soustraire(a, b):[/code] attend deux arguments, dans l'ordre $a$ puis $b$. L'appel [code]soustraire(6, 15)[/code] affecte donc $a=6$ et $b=15$.

**Étape 2 — Exécuter le calcul.**
Le corps renvoie $a-b$, soit
$$6-15=-9.$$
Le résultat est bien un entier négatif : on retire $15$ de $6$.

**Étape 3 — Éviter la confusion d'ordre.**
L'appel [code]soustraire(15, 6)[/code] aurait donné $15-6=9$, résultat opposé. L'ordre des arguments est donc essentiel pour cette fonction.

> **Conclusion.** L'appel [code]soustraire(6, 15)[/code] renvoie $\boxed{-9}$.`,
    r`**Étape 1 — Évaluer l'appel intérieur.**
La fonction $f$ renvoie $x \times x + 1$. Pour [code]f(f(2))[/code], on commence par l'appel le plus à l'intérieur : [code]f(2)[/code] vaut
$$2 \times 2 + 1 = 4 + 1 = 5.$$

**Étape 2 — Réinjecter le résultat.**
L'appel extérieur devient [code]f(5)[/code], qui vaut
$$5 \times 5 + 1 = 25 + 1 = 26.$$

**Étape 3 — Vérifier.**
On a bien exécuté la fonction deux fois : d'abord avec l'argument $2$, puis avec l'argument $5$. L'ordre des calculs est imposé par les parenthèses de [code]f(f(2))[/code].

> **Conclusion.** L'appel [code]f(f(2))[/code] renvoie $\boxed{26}$.`,
    r`**Étape 1 — Identifier les arguments.**
L'appel [code]calcul(4, 3)[/code] affecte $a=4$ et $b=3$ dans cet ordre.

**Étape 2 — Respecter les parenthèses.**
Le corps renvoie $a \times (b+1)$. On calcule d'abord la parenthèse :
$$b+1 = 3+1 = 4, \qquad a \times (b+1) = 4 \times 4 = 16.$$

**Étape 3 — Éliminer les autres propositions.**
A ($13$) correspond à $4 \times 3 + 1$, où la parenthèse a été oubliée. D ($12$) oublie le $+1$. C ($20$) remplace le calcul par $(4+1)(3+1)$. Seule B donne $16$.

> **Conclusion.** La bonne réponse est la proposition B : « $16$ ».`,
    r`**Étape 1 — Attribuer l'argument au paramètre.**
La fonction $f$ possède un paramètre formel $t$. Dans l'appel [code]f(x - 1)[/code], le paramètre $t$ reçoit la valeur $x-1$.

**Étape 2 — Remplacer t par x - 1.**
Le corps renvoie $t \times t + 3$, donc l'appel renvoie
$$(x-1)^2 + 3.$$

**Étape 3 — Développer et réduire.**
On utilise $(x-1)^2 = x^2 - 2x + 1$, d'où
$$x^2 - 2x + 1 + 3 = x^2 - 2x + 4.$$

**Étape 4 — Vérifier sur un exemple.**
Pour $x=3$, l'appel [code]f(2)[/code] vaut $2^2+3=7$, et $3^2-2 \times 3+4 = 9-6+4=7$.

> **Conclusion.** L'appel [code]f(x - 1)[/code] renvoie $\boxed{x^2-2x+4}$.`,
    r`**Étape 1 — Compter les paramètres.**
La fonction prix possède exactement deux paramètres formels, quantite et prix_unitaire. Tout appel valide doit donc fournir exactement deux arguments.

**Étape 2 — Analyser chaque appel.**
A : [code]prix(3, 2.5)[/code] fournit deux arguments, la fonction renvoie $3 \times 2.5 = 7.5$ ; pas d'erreur. B : [code]prix(3)[/code] ne fournit qu'un seul argument pour deux paramètres : Python lève une TypeError. C : [code]prix(4, 2, 1)[/code] fournit trois arguments pour deux paramètres : Python lève aussi une TypeError. D : [code]prix(5, 4)[/code] fournit deux arguments et renvoie $20$ ; pas d'erreur.

**Étape 3 — Conclure.**
Seuls B et C ont un nombre d'arguments différent du nombre de paramètres.

> **Conclusion.** Les bonnes réponses sont la proposition B : « [code]prix(3)[/code] » et la proposition C : « [code]prix(4, 2, 1)[/code] ».`,
    r`**Étape 1 — Calculer a.**
L'appel [code]f(3)[/code] affecte $x=3$ au paramètre et renvoie $2 \times 3 - 1 = 6 - 1 = 5$. Donc $a=5$.

**Étape 2 — Calculer b.**
L'appel [code]f(a)[/code] utilise la valeur $a=5$ : il renvoie $2 \times 5 - 1 = 10 - 1 = 9$. Donc $b=9$.

**Étape 3 — Calculer c.**
L'appel [code]f(b)[/code] utilise $b=9$ : il renvoie $2 \times 9 - 1 = 18 - 1 = 17$. Ainsi $c=17$.

**Étape 4 — Vérifier.**
Chaque appel réutilise la valeur renvoyée par l'appel précédent : la suite des résultats est $5$, puis $9$, puis $17$.

> **Conclusion.** À la fin de l'exécution, $c$ vaut $\boxed{17}$.`,
    r`**Étape 1 — Calculer mystere(5, 3).**
L'appel affecte $a=5$ et $b=3$. Le corps renvoie $2a-b$ :
$$2 \times 5 - 3 = 10 - 3 = 7.$$

**Étape 2 — Calculer mystere(3, 5).**
Cette fois $a=3$ et $b=5$, donc
$$2 \times 3 - 5 = 6 - 5 = 1.$$

**Étape 3 — Comparer les propositions.**
Les deux résultats sont $7$ et $1$ : ils ne sont pas égaux, donc A est fausse. B inverse les deux valeurs et C utilise $2a+b=13$ au lieu de $2a-b$. D donne exactement $7$ puis $1$.

> **Conclusion.** La bonne réponse est la proposition D : « [code]mystere(5, 3)[/code] vaut $7$ et [code]mystere(3, 5)[/code] vaut $1$. »`,
    r`**Étape 1 — Identifier les deux arguments.**
La fonction $h$ a deux paramètres formels $a$ et $b$. Dans l'appel [code]h(x, x + 1)[/code], on a $a=x$ et $b=x+1$.

**Étape 2 — Remplacer dans le corps.**
Le corps renvoie $a \times b + 2a$, donc l'appel renvoie
$$x(x+1) + 2x.$$

**Étape 3 — Développer et réduire.**
On développe $x(x+1)=x^2+x$, puis on ajoute $2x$ :
$$x^2 + x + 2x = x^2 + 3x.$$

**Étape 4 — Vérifier.**
Pour $x=2$, l'appel [code]h(2, 3)[/code] vaut $2 \times 3 + 2 \times 2 = 10$, et $2^2 + 3 \times 2 = 4 + 6 = 10$.

> **Conclusion.** L'appel [code]h(x, x + 1)[/code] renvoie $\boxed{x^2+3x}$.`,
    r`**Étape 1 — Calculer f(2).**
La fonction $f$ renvoie $x^2-1$. Pour $x=2$ :
$$f(2) = 2^2 - 1 = 4 - 1 = 3.$$

**Étape 2 — Calculer f(f(2)).**
On remplace l'appel intérieur par $3$ : [code]f(f(2))[/code] devient [code]f(3)[/code], qui vaut
$$3^2 - 1 = 9 - 1 = 8.$$

**Étape 3 — Appliquer g au résultat.**
La fonction $g$ renvoie $2x+3$. Pour $x=8$ :
$$g(8) = 2 \times 8 + 3 = 16 + 3 = 19.$$

**Étape 4 — Vérifier l'ordre.**
L'écriture [code]g(f(f(2)))[/code] impose de calculer de l'intérieur vers l'extérieur : d'abord $f(2)$, puis $f$ du résultat, puis $g$.

> **Conclusion.** L'appel [code]g(f(f(2)))[/code] renvoie $\boxed{19}$.`,
    r`**Étape 1 — Traduire l'appel imbriqué.**
La fonction $f$ renvoie $3x-2$. Pour calculer [code]f(f(x))[/code], on applique $f$ une première fois à $x$, puis on applique $f$ au résultat obtenu.

**Étape 2 — Écrire le calcul.**
L'appel extérieur renvoie $3 \times f(x) - 2$, c'est-à-dire
$$f(f(x)) = 3(3x-2) - 2.$$

**Étape 3 — Développer et réduire.**
On distribue le $3$ :
$$3(3x-2)-2 = 9x - 6 - 2 = 9x - 8.$$

**Étape 4 — Vérifier sur un exemple.**
Pour $x=4$ : $f(4)=3 \times 4-2=10$, puis $f(10)=3 \times 10-2=28$ ; or $9 \times 4-8=36-8=28$.

> **Conclusion.** L'appel [code]f(f(x))[/code] renvoie $\boxed{9x-8}$.`,
    r`**Étape 1 — Traduire les deux appels en équations.**
La fonction $f$ renvoie $ax+b$. Les renseignements [code]f(2) = 7[/code] et [code]f(5) = 16[/code] donnent
$$2a + b = 7 \qquad\text{et}\qquad 5a + b = 16.$$

**Étape 2 — Déterminer a puis b.**
En soustrayant la première équation à la seconde, $b$ s'élimine :
$$3a = 16 - 7 = 9, \quad \text{donc } a = 3.$$
Puis $2 \times 3 + b = 7$ donne $b = 7 - 6 = 1$. Ainsi $f(x) = 3x+1$.

**Étape 3 — Calculer f(10).**
L'appel [code]f(10)[/code] renvoie $3 \times 10 + 1 = 31$.

**Étape 4 — Vérifier.**
$f(2)=6+1=7$, $f(5)=15+1=16$ et $f(10)=31$.

> **Conclusion.** L'appel [code]f(10)[/code] renvoie $\boxed{31}$.`,
    r`**Étape 1 — Identifier l'argument transmis.**
La fonction $f$ possède un paramètre formel $x$. Dans l'appel [code]f(1 - x)[/code], ce paramètre reçoit l'expression $1-x$.

**Étape 2 — Remplacer dans le corps.**
Le corps renvoie $x^2-x$, donc l'appel renvoie
$$(1-x)^2 - (1-x).$$

**Étape 3 — Développer et réduire.**
On a $(1-x)^2 = 1 - 2x + x^2$, d'où
$$1 - 2x + x^2 - 1 + x = x^2 - x.$$
On retrouve l'expression de $f(x)$ : pour tout réel $x$, $f(1-x)=f(x)$.

**Étape 4 — Vérifier.**
Pour $x=3$ : [code]f(-2)[/code] vaut $(-2)^2-(-2)=4+2=6$, et $3^2-3=6$.

> **Conclusion.** L'appel [code]f(1 - x)[/code] renvoie $\boxed{x^2-x}$.`,
    r`**Étape 1 — Tester l'affirmation A.**
[code]f(3)[/code] vaut $3^2-2=9-2=7$ : A est vraie.

**Étape 2 — Tester l'affirmation B.**
On calcule d'abord [code]f(2)[/code] : $2^2-2=4-2=2$. Puis [code]g(2)[/code] vaut $3 \times 2+1=7$, et non $5$ : B est fausse.

**Étape 3 — Tester l'affirmation C.**
On calcule [code]g(1)[/code] : $3 \times 1+1=4$. Puis [code]f(4)[/code] vaut $4^2-2=16-2=14$ : C est vraie.

**Étape 4 — Tester l'affirmation D.**
[code]g(0)[/code] vaut $3 \times 0+1=1$, puis [code]g(1)[/code] vaut $3 \times 1+1=4$, et non $7$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « [code]f(3)[/code] vaut $7$. » et la proposition C : « [code]f(g(1))[/code] vaut $14$. »`,
    r`**Étape 1 — Écrire f(f(x)) comme un quotient.**
Pour $x \neq 1$, l'appel [code]f(x)[/code] vaut $\dfrac{x+1}{x-1}$. En appliquant à nouveau $f$, on remplace $x$ par cette valeur :
$$f(f(x)) = \frac{\dfrac{x+1}{x-1}+1}{\dfrac{x+1}{x-1}-1}.$$

**Étape 2 — Simplifier numérateur et dénominateur.**
En réduisant au même dénominateur $x-1$ :
$$\frac{x+1}{x-1}+1 = \frac{x+1+x-1}{x-1} = \frac{2x}{x-1},$$
$$\frac{x+1}{x-1}-1 = \frac{x+1-(x-1)}{x-1} = \frac{2}{x-1}.$$

**Étape 3 — Diviser les deux fractions.**
$$f(f(x)) = \frac{2x}{x-1} \times \frac{x-1}{2} = x.$$

**Étape 4 — Vérifier.**
Pour $x=2$ : [code]f(2)[/code] vaut $3$, puis [code]f(3)[/code] vaut $\dfrac{4}{2}=2$. On retrouve bien $x=2$.

> **Conclusion.** Pour $x \neq 1$, l'appel [code]f(f(x))[/code] renvoie $\boxed{x}$.`,
    r`**Étape 1 — Traduire l'égalité demandée.**
L'appel [code]g(f(x))[/code] signifie que l'on calcule d'abord $f(x)=2x-3$, puis que l'on applique $g$ à ce résultat :
$$g(f(x)) = (2x-3)^2 + 1.$$

**Étape 2 — Résoudre l'équation.**
On cherche $x$ tel que $(2x-3)^2+1=26$, soit
$$(2x-3)^2 = 25.$$
Ainsi $2x-3=5$ ou $2x-3=-5$, ce qui donne $x=4$ ou $x=-1$.

**Étape 3 — Vérifier les deux solutions.**
Pour $x=4$ : $f(4)=5$ et $g(5)=25+1=26$. Pour $x=-1$ : $f(-1)=-5$ et $g(-5)=25+1=26$. Les deux conviennent, mais une seule est positive.

> **Conclusion.** La valeur positive cherchée est $\boxed{4}$.`,
    r`**Étape 1 — Traduire la condition.**
Les appels [code]f(x)[/code] et [code]g(x)[/code] renvoient la même valeur lorsque
$$x^2 - 4x + 3 = 2x - 2.$$

**Étape 2 — Ramener à une équation du second degré.**
En passant tous les termes à gauche :
$$x^2 - 6x + 5 = 0.$$

**Étape 3 — Résoudre.**
Le discriminant vaut $\Delta = (-6)^2 - 4 \times 1 \times 5 = 36 - 20 = 16$, donc
$$x_1 = \frac{6-4}{2} = 1 \qquad\text{et}\qquad x_2 = \frac{6+4}{2} = 5.$$

**Étape 4 — Vérifier par les appels.**
Pour $x=1$ : $f(1)=0$ et $g(1)=0$. Pour $x=5$ : $f(5)=25-20+3=8$ et $g(5)=10-2=8$. Le plus grand est $5$.

> **Conclusion.** Le plus grand nombre $x$ tel que [code]f(x)[/code] et [code]g(x)[/code] renvoient la même valeur est $\boxed{5}$.`,
    r`**Étape 1 — Identifier les trois arguments.**
La fonction mystere possède trois paramètres formels $a$, $b$ et $c$. Dans l'appel [code]mystere(x, x + 1, x - 1)[/code], on a $a=x$, $b=x+1$ et $c=x-1$.

**Étape 2 — Simplifier l'expression générale.**
Avant de remplacer, développons le corps :
$$a(b+c) - b(a-c) = ab + ac - ab + bc = ac + bc = c(a+b).$$

**Étape 3 — Substituer les expressions en x.**
On obtient
$$(x-1)(x + (x+1)) = (x-1)(2x+1).$$
En développant :
$$2x^2 + x - 2x - 1 = 2x^2 - x - 1.$$

**Étape 4 — Vérifier.**
Pour $x=2$, [code]mystere(2, 3, 1)[/code] vaut $2 \times 4 - 3 \times 1 = 5$ et $2 \times 2^2 - 2 - 1 = 8 - 3 = 5$.

> **Conclusion.** L'appel [code]mystere(x, x + 1, x - 1)[/code] renvoie $\boxed{2x^2-x-1}$.`,
  ],
  "1re-python-p2-s1": [
    r`**Étape 1 — Repérer l'ordre d'exécution des instructions.**
La fonction [code]g[/code] commence par évaluer l'expression $n + 1$ avec $n = 4$, ce qui donne $4 + 1 = 5$. L'instruction [code]return[/code] renvoie immédiatement cette valeur à l'appelant.

**Étape 2 — En déduire le sort de la seconde instruction.**
L'affectation [code]n = n + 10[/code] qui suit le [code]return[/code] n'est jamais exécutée : l'exécution de la fonction est terminée dès que le [code]return[/code] a été rencontré. Les valeurs $14$ et $15$ supposent à tort que cette ligne est exécutée.

**Étape 3 — Éliminer les autres propositions.**
Les propositions B et C utilisent l'affectation inatteignable. La proposition D confond absence de valeur renvoyée et fin de fonction : ici une valeur, $5$, est bien renvoyée.

> **Conclusion.** La bonne réponse est la proposition A : « $5$ ».`,
    r`**Étape 1 — Tester la première condition.**
On appelle [code]signe(-7)[/code], donc $x = -7$. La première condition $x > 0$ est fausse car $-7$ n'est pas strictement positif ; le premier [code]return[/code] n'est pas exécuté.

**Étape 2 — Tester la deuxième condition.**
La condition suivante, $x < 0$, est vraie puisque $-7 < 0$. L'instruction [code]return -1[/code] est donc exécutée : la fonction s'arrête immédiatement et renvoie $-1$.

**Étape 3 — Vérifier la troisième instruction.**
Le dernier [code]return 0[/code] n'est atteint que si $x = 0$ ; il n'est pas exécuté ici. Chaque appel exécute donc exactement un seul des trois [code]return[/code].

> **Conclusion.** L'appel signe(-7) renvoie $\boxed{-1}$.`,
    r`**Étape 1 — Suivre l'exécution de la fonction.**
Pour $x = 4$, la fonction [code]f[/code] calcule $y = 2 \times 4 + 1 = 9$ et affecte cette valeur à la variable locale $y$. Aucune valeur n'est affichée ni renvoyée à ce stade.

**Étape 2 — Constater l'absence de return.**
Le corps de la fonction se termine après cette affectation, sans rencontrer d'instruction [code]return[/code]. En Python, une fonction qui atteint la fin de son corps sans [code]return[/code] renvoie automatiquement la valeur spéciale [code]None[/code].

**Étape 3 — Ne pas confondre avec l'affichage.**
La valeur $9$ existe seulement dans la variable locale $y$ : elle n'est ni imprimée ni transmise à l'appelant. La valeur de retour de [code]f(4)[/code] est donc bien [code]None[/code], et non $9$.

> **Conclusion.** La valeur de retour de l'appel est « None ».`,
    r`**Étape 1 — Analyser l'instruction print.**
Avec $n = 5$, l'instruction [code]print(n * n)[/code] calcule $5 \times 5 = 25$ et affiche cette valeur dans la console. L'instruction [code]print[/code] ne renvoie rien à l'appelant : elle affiche seulement.

**Étape 2 — Analyser l'instruction return.**
L'instruction [code]return n + n[/code] calcule ensuite $5 + 5 = 10$ et transmet cette valeur à l'appelant. C'est cette valeur, et non celle qui a été affichée, qui constitue le résultat de l'appel [code]mystere(5)[/code].

**Étape 3 — Éliminer les autres propositions.**
Les propositions A et D inversent les rôles de [code]print[/code] et de [code]return[/code] ($10$ n'est jamais affiché). La proposition C oublie que [code]return[/code] transmet bien une valeur : la fonction ne renvoie pas [code]None[/code].

> **Conclusion.** La bonne réponse est la proposition B : « Il affiche $25$ et renvoie $10$. »`,
    r`**Étape 1 — Traduire le programme en expression algébrique.**
La variable $y$ reçoit $x + 2$, donc l'instruction [code]return y * y - 4[/code] renvoie l'expression $(x + 2)^2 - 4$.

**Étape 2 — Développer le carré.**
On utilise l'identité $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 2$ :
$$(x+2)^2 - 4 = (x^2 + 4x + 4) - 4 = x^2 + 4x.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 3$ : le programme calcule $y = 5$ puis renvoie $5^2 - 4 = 21$ ; l'expression $x^2 + 4x$ donne $3^2 + 4 \times 3 = 9 + 12 = 21$. Les deux résultats coïncident.

> **Conclusion.** La valeur renvoyée est $\boxed{x^2+4x}$.`,
    r`**Étape 1 — Calculer l'appel intérieur.**
On commence par évaluer [code]f(10)[/code]. Comme $10 = 2 \times 5$, le reste de la division euclidienne de $10$ par $2$ est $0$ : la condition [code]n % 2 == 0[/code] est vraie. La fonction renvoie donc $10 // 2 = 5$.

**Étape 2 — Calculer l'appel extérieur.**
Il reste à évaluer [code]f(5)[/code]. Cette fois $5$ est impair, donc la condition [code]n % 2 == 0[/code] est fausse. L'exécution passe au second [code]return[/code] et renvoie $3 \times 5 + 1 = 16$.

**Étape 3 — Vérifier.**
On a bien [code]f(f(10)) = f(5) = 16[/code]. Le premier [code]return[/code] n'est exécuté que pour l'appel intérieur avec l'entier pair $10$ ; pour $5$, seul le second [code]return[/code] est atteint.

> **Conclusion.** L'appel f(f(10)) renvoie $\boxed{16}$.`,
    r`**Étape 1 — Analyser l'appel h(5).**
Pour $x = 5$, la condition $x > 2$ est vraie. La fonction exécute [code]return x * 2[/code] et renvoie $5 \times 2 = 10$ sans passer par [code]print[/code]. L'affirmation A est vraie.

**Étape 2 — Analyser l'appel h(1).**
Pour $x = 1$, la condition $x > 2$ est fausse : le [code]return[/code] du [code]if[/code] est ignoré. La fonction exécute alors [code]print(x)[/code], qui affiche $1$, puis atteint la fin de son corps sans autre [code]return[/code]. Elle renvoie donc [code]None[/code]. Les affirmations B et D sont vraies, tandis que C est fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'appel h(5) renvoie $10$. », la proposition B : « L'appel h(1) affiche $1$ puis renvoie None. » et la proposition D : « L'appel h(1) atteint la fin du corps sans exécuter de return. ».`,
    r`**Étape 1 — Identifier la précondition.**
La fonction calcule [code]sum(L) / len(L)[/code]. Pour que cette division soit définie, il faut que [code]len(L)[/code] soit non nul, donc que $L$ contienne au moins un élément ; il faut aussi que ses éléments soient des nombres pour que [code]sum(L)[/code] ait un sens. La précondition est donc « $L$ est une liste non vide de nombres » : A est vraie. C est fausse, car une liste vide provoque une [code]ZeroDivisionError[/code].

**Étape 2 — Identifier la postcondition.**
Lorsque la précondition est vérifiée, la fonction renvoie la somme des éléments de $L$ divisée par leur effectif, c'est-à-dire leur moyenne : B est vraie.

**Étape 3 — Éliminer D.**
En Python, l'opérateur [code]/[/code] effectue une division exacte qui renvoie un flottant : par exemple, [code]moyenne([5])[/code] vaut $5.0$. La valeur renvoyée n'est donc pas toujours un entier : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une précondition est que $L$ soit une liste non vide de nombres. » et la proposition B : « La postcondition est que la valeur renvoyée soit la somme des éléments de $L$ divisée par leur effectif. ».`,
    r`**Étape 1 — Analyser la fonction booléenne.**
La fonction [code]est_multiple(a, b)[/code] renvoie directement le résultat du test [code]a % b == 0[/code] : c'est un booléen, [code]True[/code] ou [code]False[/code]. Ce booléen s'utilise directement dans la condition [code]if est_multiple(a, b)[/code].

**Étape 2 — Calculer l'appel intérieur.**
Pour [code]g(13, 5)[/code], on teste si $13$ est divisible par $5$. Le reste est $13 - 2 \times 5 = 3 \neq 0$, donc [code]est_multiple(13, 5)[/code] vaut [code]False[/code]. La fonction renvoie alors $a + b = 13 + 5 = 18$.

**Étape 3 — Calculer l'appel extérieur.**
Il reste [code]g(18, 3)[/code]. Comme $18 = 6 \times 3$, le reste est nul : [code]est_multiple(18, 3)[/code] vaut [code]True[/code]. La fonction exécute [code]return a // b[/code] et renvoie $18 // 3 = 6$.

> **Conclusion.** L'appel g(g(13, 5), 3) renvoie $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la définition d'une fonction pure.**
Une fonction est pure lorsque sa valeur de retour ne dépend que de ses arguments et qu'elle ne modifie pas son environnement : ni affichage, ni modification des objets reçus en argument.

**Étape 2 — Observer l'effet de la fonction sur la liste.**
Ici, l'instruction [code]L[0] = L[0] + 1[/code] modifie directement la liste $L$ reçue en argument : le premier élément est augmenté de $1$. La liste de l'appelant est donc changée après l'appel, même si la fonction renvoie aussi une valeur.

**Étape 3 — Conclure.**
Cette modification d'un objet extérieur est un effet de bord : la fonction n'est pas pure. Par exemple, avec $L = [3, 8]$, l'appel [code]f(L)[/code] renvoie $4$ et transforme $L$ en $[3+1, 8] = [4, 8]$.

> **Conclusion.** La fonction n'est pas pure : la réponse est « non ».`,
    r`**Étape 1 — Évaluer les deux termes du quotient.**
Pour la liste vide $L = []$, la fonction commence par calculer [code]sum([])[/code], qui vaut $0$ (la somme d'une liste vide est nulle), puis [code]len([])[/code], qui vaut $0$.

**Étape 2 — Identifier l'erreur provoquée.**
L'expression évaluée est donc $0 / 0$. En Python, la division par zéro lève toujours une exception de type [code]ZeroDivisionError[/code] ; la fonction ne peut pas renvoyer de valeur dans ce cas. C'est précisément pourquoi la précondition « $L$ est non vide » est indispensable.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $0 / 0$ n'est pas défini, Python ne renvoie pas $0$. B est fausse : aucune valeur, pas même [code]None[/code], n'est renvoyée puisque l'exécution est interrompue par l'exception. C cite le mauvais type d'exception.

> **Conclusion.** La bonne réponse est la proposition D : « Elle lève une ZeroDivisionError, car len(L) vaut $0$. »`,
    r`**Étape 1 — Calculer tarif(8).**
Pour $n = 8$, la première condition $n < 10$ est vraie. La fonction renvoie donc $5 \times 8 = 40$.

**Étape 2 — Calculer tarif(15).**
Pour $n = 15$, on a $15 \ge 10$ puis $15 < 20$ : la deuxième condition est vraie. La fonction renvoie $4 \times 15 + 10 = 60 + 10 = 70$.

**Étape 3 — Calculer tarif(25) puis la somme.**
Pour $n = 25$, les deux conditions $n < 10$ et $n < 20$ sont fausses. Le troisième [code]return[/code] renvoie $3 \times 25 + 30 = 75 + 30 = 105$. En réutilisant la même fonction pour les trois commandes, on obtient
$$40 + 70 + 105 = 215.$$

> **Conclusion.** La valeur obtenue est $\boxed{215}$.`,
    r`**Étape 1 — Étudier la fonction f.**
Si $L$ est vide, [code]len(L) == 0[/code] est vrai et [code]f[/code] renvoie explicitement [code]None[/code] : l'affirmation A est vraie. Sinon, elle renvoie la moyenne des éléments de $L$.

**Étape 2 — Suivre l'appel g(L).**
La fonction [code]g[/code] commence par exécuter [code]L.append(6)[/code] : la liste $L$ initialement égale à $[2, 5]$ devient $[2, 5, 6]$. L'affirmation B est vraie. Elle appelle ensuite [code]f(L)[/code].

**Étape 3 — Calculer la valeur renvoyée.**
La liste contient maintenant trois éléments dont la somme vaut $2 + 5 + 6 = 13$. Donc [code]f(L)[/code] renvoie $\frac{13}{3}$ : C est vraie. Avant la modification, [code]f(L)[/code] valait $\frac{2+5}{2} = \frac{7}{2} \neq \frac{13}{3}$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'appel f([]) renvoie None. », la proposition B : « Après l'appel g(L), la liste L vaut $[2, 5, 6]$. » et la proposition C : « L'appel g(L) renvoie $\dfrac{13}{3}$. ».`,
    r`**Étape 1 — Traduire la fonction en expression algébrique.**
Les variables $a$ et $b$ valent $a = 2x - 3$ et $b = x + 5$. La valeur renvoyée est donc
$$(2x - 3)(x + 5) - 2x^2 + 4x.$$

**Étape 2 — Développer le produit.**
On développe :
$$(2x - 3)(x + 5) = 2x^2 + 10x - 3x - 15 = 2x^2 + 7x - 15.$$

**Étape 3 — Réduire l'expression complète.**
En reportant dans l'expression de départ :
$$2x^2 + 7x - 15 - 2x^2 + 4x = 11x - 15.$$
Les termes en $x^2$ s'annulent : la valeur renvoyée est bien affine.

**Étape 4 — Vérifier sur un exemple.**
Pour $x = 1$ : le programme calcule $a = -1$, $b = 6$, puis renvoie $(-1) \times 6 - 2 \times 1^2 + 4 \times 1 = -6 - 2 + 4 = -4$. Or $11 \times 1 - 15 = -4$. Le calcul est confirmé.

> **Conclusion.** La valeur renvoyée est $\boxed{11x-15}$.`,
    r`**Étape 1 — Calculer etape(9).**
On a $9 = 3 \times 3$, donc le reste de $9$ par $3$ est nul : la première condition est vraie et [code]etape(9)[/code] renvoie $9 // 3 = 3$. Ainsi $a = 3$ dans [code]trajet(9)[/code].

**Étape 2 — Calculer etape(a), c'est-à-dire etape(3).**
Comme $3$ est divisible par $3$, la première condition est encore vraie : [code]etape(3)[/code] renvoie $3 // 3 = 1$. Le premier [code]if[/code] est testé avant celui sur la parité, donc on n'utilise pas la deuxième règle.

**Étape 3 — Calculer etape(9 - 4), c'est-à-dire etape(5).**
Pour $n = 5$, le reste de $5$ par $3$ vaut $2$ et $5$ est impair : les deux conditions sont fausses. La fonction renvoie $2 \times 5 = 10$.

**Étape 4 — Additionner.**
[code]trajet(9)[/code] renvoie $1 + 10 = 11$.

> **Conclusion.** La bonne réponse est la proposition C : « $11$ ».`,
    r`**Étape 1 — Premier appel ajoute(L, 6).**
La liste $L$ vaut initialement $[4, 8]$. L'instruction [code]L.append(6)[/code] la modifie sur place : $L$ devient $[4, 8, 6]$. La fonction renvoie alors [code]moyenne(L)[/code], soit
$$\frac{4 + 8 + 6}{3} = \frac{18}{3} = 6.$$
Ainsi $a = 6$.

**Étape 2 — Deuxième appel ajoute(L, 10).**
Important : [code]append[/code] modifie la liste elle-même, donc le deuxième appel part de $L = [4, 8, 6]$ et non de la liste initiale. Après [code]L.append(10)[/code], on a $L = [4, 8, 6, 10]$, de somme $28$ et de longueur $4$. Donc
$$b = \frac{28}{4} = 7.$$

**Étape 3 — Calculer la somme demandée.**
On obtient $a + b = 6 + 7 = 13$.

> **Conclusion.** La valeur de $a + b$ est $\boxed{13}$.`,
    r`**Étape 1 — Dérouler bilan(14).**
Pour $n = 14$, la condition $n > 10$ est vraie. La fonction [code]bilan[/code] exécute donc [code]return filtre(14)[/code] : sa valeur de retour est exactement celle de [code]filtre(14)[/code].

**Étape 2 — Dérouler filtre(14).**
Comme $14$ est pair, la condition [code]n % 2 == 0[/code] est vraie. [code]filtre(14)[/code] renvoie donc [code]controle(14)[/code], sans passer par [code]print[/code].

**Étape 3 — Dérouler controle(14).**
Dans [code]controle[/code], la condition [code]n % 2 == 1[/code] est fausse pour $n = 14$, qui est pair. Aucun [code]return[/code] n'est exécuté et le corps de la fonction se termine : [code]controle(14)[/code] renvoie [code]None[/code]. Par chaînage, [code]bilan(14)[/code] renvoie aussi [code]None[/code], sans rien afficher.

> **Conclusion.** L'appel bilan(14) renvoie « None ».`,
    r`**Étape 1 — Premier appel traite(L).**
Initialement $L = [2, 6]$. [code]traite[/code] appelle [code]ajoute(L, 10)[/code], qui exécute [code]L.append(10)[/code] : la liste devient $[2, 6, 10]$ et [code]len(L)[/code] vaut $3$. La variable $n$ reçoit donc $3$. La condition [code]len(L) > 3[/code] est fausse ($3$ n'est pas strictement supérieur à $3$) : [code]traite(L)[/code] renvoie [code]None[/code]. A et B sont vraies.

**Étape 2 — Étudier la pureté de traite.**
La fonction [code]traite[/code] modifie la liste $L$ de l'appelant, par l'intermédiaire de [code]ajoute[/code] et de [code]append[/code]. C'est un effet de bord : l'absence de [code]print[/code] ne suffit pas à rendre une fonction pure. C est fausse.

**Étape 3 — Second appel immédiat traite(L).**
La liste est maintenant $[2, 6, 10]$. Le nouvel appel ajoute $10$, d'où $L = [2, 6, 10, 10]$, de longueur $4$. Cette fois $4 > 3$, donc [code]traite(L)[/code] renvoie [code]moyenne(L)[/code] :
$$\frac{2 + 6 + 10 + 10}{4} = \frac{28}{4} = 7.$$
D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le premier appel traite(L) renvoie None. », la proposition B : « Après le premier appel traite(L), la liste L vaut $[2, 6, 10]$. » et la proposition D : « Un second appel immédiat traite(L) renvoie $7$. ».`,
    r`**Étape 1 — Calculer x = ajoute(L, 10).**
La liste $L$ vaut initialement $[2, 9]$. [code]ajoute[/code] commence par [code]L.append(10)[/code] : la liste devient $[2, 9, 10]$, de somme $2 + 9 + 10 = 21$ et de longueur $3$. Donc
$$x = \frac{21}{3} = 7.$$
La liste $L$ reste modifiée pour la suite du programme.

**Étape 2 — Calculer y = ajoute(L, x).**
Comme $x = 7$, l'appel ajoute $7$ à la liste déjà modifiée : $L = [2, 9, 10, 7]$. La somme vaut $2 + 9 + 10 + 7 = 28$ et la longueur vaut $4$, donc
$$y = \frac{28}{4} = 7.$$

**Étape 3 — Calculer z puis la somme.**
La fonction [code]moyenne[/code] ne modifie pas la liste : $z = \frac{28}{4} = 7$. Finalement,
$$x + y + z = 7 + 7 + 7 = 21.$$

> **Conclusion.** La valeur de $x + y + z$ est $\boxed{21}$.`,
    r`**Étape 1 — Calculer le premier appel mystere(6).**
La fonction [code]est_pair[/code] renvoie le booléen [code]n % 2 == 0[/code]. Pour $n = 6$, ce test est vrai, donc [code]mystere(6)[/code] exécute [code]return n // 2[/code] et renvoie $6 // 2 = 3$, sans affichage. Ainsi $a = 3$.

**Étape 2 — Calculer le second appel mystere(3).**
Pour $n = 3$, impair, [code]est_pair(3)[/code] vaut [code]False[/code]. La fonction exécute [code]print(3)[/code], qui affiche $3$, puis [code]return n + 1[/code], qui renvoie $4$. Ainsi $b = 4$ et l'affichage se limite à $3$.

**Étape 3 — Bilan et pureté.**
[code]bilan(6)[/code] renvoie $a + b = 3 + 4 = 7$ : A et B sont vraies. Pour tout entier $n$, [code]mystere(n)[/code] renvoie $n // 2$ si $n$ est pair et $n + 1$ si $n$ est impair : c'est toujours un entier naturel, donc C est vraie. Enfin, [code]bilan[/code] appelle [code]mystere[/code], qui affiche une valeur lorsque son argument est impair : [code]bilan[/code] produit donc un effet de bord et n'est pas pure. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'appel bilan(6) affiche $3$ à l'écran. », la proposition B : « L'appel bilan(6) renvoie $7$. » et la proposition C : « La fonction mystere renvoie toujours un entier naturel, quelle que soit la parité de n. ».`,
  ],
  "1re-python-p2-s2": [
    r`**Étape 1 — Repérer les variables en jeu.**
La variable $n = 7$ est affectée dans le programme principal, hors de toute fonction : c'est une variable globale, visible dans tout le module. La fonction [code]double[/code] ne contient aucune affectation de $n$ et n'a pas de paramètre.

**Étape 2 — Appliquer la règle de recherche.**
Dans la fonction, Python cherche d'abord une variable locale nommée $n$ ; il n'en trouve pas, puis lit la variable globale $n = 7$. Le calcul donne donc $2 \times 7 = 14$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($7$) donnerait $n$ sans le doubler ; C ($21$) correspondrait à $3 \times 7$ ; D ($9$) à $7 + 2$. Aucune ne correspond à $2n$.

> **Conclusion.** La bonne réponse est la proposition B : « $14$ ».`,
    r`**Étape 1 — Identifier le rôle du paramètre.**
La variable globale $n$ vaut $12$, mais la fonction [code]ajoute[/code] possède un paramètre lui aussi nommé $n$. Un paramètre est une variable locale : il masque donc la variable globale pendant tout l'appel.

**Étape 2 — Calculer la valeur renvoyée.**
Lors de l'appel [code]ajoute(4)[/code], le $n$ local reçoit la valeur $4$. La fonction renvoie $4 + 5 = 9$. La variable globale $n$ reste égale à $12$.

**Étape 3 — Conclure sur $r$.**
La variable $r$ reçoit la valeur renvoyée par l'appel, donc $r = 9$.

> **Conclusion.** La valeur de $r$ est $\boxed{9}$.`,
    r`**Étape 1 — Distinguer variable locale et variable globale.**
La variable $y$ est affectée à l'intérieur de la fonction [code]f[/code] : elle est donc locale. Elle n'existe que pendant l'exécution de l'appel [code]f()[/code], dans la portée locale de la fonction.

**Étape 2 — Analyser l'après-appel.**
La fonction renvoie bien $3$, mais une fois l'appel terminé, la variable locale $y$ est détruite. Dans le programme principal, aucun nom $y$ n'a été défini : $y$ n'existe pas en dehors de la fonction.

**Étape 3 — Vérifier.**
Si l'on tentait d'afficher $y$ après l'appel, Python lèverait une erreur NameError. La variable $y$ n'existe donc pas dans le programme principal.

> **Conclusion.** La réponse attendue est « non ».`,
    r`**Étape 1 — Repérer l'affectation locale.**
Dans la fonction [code]fausse_modif[/code], l'instruction $n = 45$ est une affectation : elle crée une variable locale $n$, distincte de la variable globale $n = 12$. La variable locale masque la globale pendant tout l'appel.

**Étape 2 — Calculer la valeur renvoyée.**
La fonction renvoie son $n$ local, qui vaut $45$. La variable $r$ reçoit donc la valeur $45$.

**Étape 3 — Éliminer les autres propositions.**
La proposition B ($57$) correspondrait à tort à la somme $45 + 12$ ; la proposition C ($12$) est la valeur de la variable globale, qui n'a pas été modifiée ; la proposition D ($33$) correspond à la différence $45 - 12$.

> **Conclusion.** La bonne réponse est la proposition A : « $45$ ».`,
    r`**Étape 1 — Analyser l'affectation dans la fonction.**
L'instruction $x = 12$ se trouve dans le corps de la fonction [code]modifie[/code] : elle crée une variable locale $x$, qui masque la variable globale $x = 4$ pendant l'appel.

**Étape 2 — Suivre l'exécution.**
L'appel [code]modifie()[/code] renvoie $12$, donc la variable $y$ vaut $12$. En revanche, la variable globale $x$ n'est pas modifiée : elle reste égale à $4$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($12$) est la valeur de la variable locale, confondue avec la globale ; B ($16$) correspond à l'addition $4 + 12$ ; D ($3$) au quotient $12 / 4$. Seule la valeur $4$ est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Étudier le paramètre $a$.**
La variable globale $a$ vaut $5$, mais la fonction [code]calcul[/code] a un paramètre nommé $a$ : c'est une variable locale qui masque la globale. À l'appel [code]calcul(3)[/code], le $a$ local vaut donc $3$.

**Étape 2 — Étudier la variable $b$.**
La fonction contient l'affectation $b = 10$ : ce $b$ est local et masque la variable globale $b = 2$. Dans la fonction, $b$ vaut donc $10$.

**Étape 3 — Calculer le résultat.**
La fonction renvoie $a + b$ avec les valeurs locales : $3 + 10 = 13$. Les variables globales $a$ et $b$ restent inchangées, égales à $5$ et $2$.

> **Conclusion.** La valeur de $r$ est $\boxed{13}$.`,
    r`**Étape 1 — Analyser l'appel [code]test()[/code].**
Dans le corps de [code]test[/code], l'affectation $n = 8$ crée une variable locale $n$ qui masque la globale $n = 5$. La fonction renvoie $n \times 2 = 8 \times 2 = 16$, donc $r = 16$ : la proposition A est vraie.

**Étape 2 — Étudier la variable globale.**
La variable globale $n$ n'est pas modifiée par l'appel : elle reste égale à $5$. Les propositions B et D sont donc fausses.

**Étape 3 — Statuer sur la variable locale.**
La variable locale $n$ n'existe que pendant l'exécution de l'appel : elle disparaît ensuite. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r$ vaut $16$ » et la proposition C : « La variable locale $n$ n'existe que pendant l'exécution de l'appel de la fonction ».`,
    r`**Étape 1 — Repérer la variable locale.**
La fonction [code]f[/code] contient l'affectation $n = y$. En Python, une affectation dans le corps d'une fonction crée une variable locale pour tout l'appel, même si une variable globale du même nom existe. Ici, $n$ est donc locale à [code]f[/code] pendant toute son exécution.

**Étape 2 — Analyser la première ligne.**
À la ligne $y = n + 1$, Python doit lire $n$ avant de l'avoir affecté : la variable locale $n$ n'a encore aucune valeur. Python lève alors l'erreur UnboundLocalError, qui signale une variable locale référencée avant affectation.

**Étape 3 — Écarter les autres erreurs.**
Ce n'est pas une NameError, car le nom $n$ est bien reconnu comme local ; ce n'est pas non plus une erreur de type. L'erreur exacte est UnboundLocalError.

> **Conclusion.** La réponse attendue est « UnboundLocalError ».`,
    r`**Étape 1 — Analyser la fonction [code]f[/code].**
La fonction [code]f[/code] ne contient aucune affectation ni paramètre nommé $n$ : elle lit donc la variable globale $n = 3$ et renvoie $3 + 2 = 5$.

**Étape 2 — Analyser la fonction [code]g[/code].**
Dans [code]g[/code], l'affectation $n = 10$ crée une variable locale $n$. C'est cette valeur locale que [code]g[/code] utilise pour calculer $n \times f()$. La variable locale de [code]g[/code] n'est pas visible depuis [code]f[/code] : [code]f[/code] continue de lire la variable globale $n = 3$.

**Étape 3 — Calculer $r$.**
On obtient $r = 10 \times 5 = 50$. La variable globale $n$ reste égale à $3$.

> **Conclusion.** La valeur de $r$ est $\boxed{50}$.`,
    r`**Étape 1 — Comprendre le mot-clé [code]global[/code].**
La ligne [code]global n[/code] indique que le nom $n$ utilisé dans la fonction [code]f[/code] désigne la variable globale, et non une variable locale. L'affectation $n = n + 4$ modifie donc réellement la variable globale.

**Étape 2 — Calculer.**
La variable globale vaut initialement $3$, donc $n$ devient $3 + 4 = 7$. La fonction renvoie cette valeur : $r = 7$. La variable globale $n$ vaut elle aussi $7$ après l'appel.

**Étape 3 — Éliminer les autres propositions.**
La proposition A ($r = 7$ et $n = 3$) oublie que la globale est modifiée ; B ($r = 3$ et $n = 7$) échange les deux valeurs ; C ($r = 4$ et $n = 4$) estime à tort que $n$ prend la valeur ajoutée $4$.

> **Conclusion.** La bonne réponse est la proposition D : « $r=7$ et $n=7$ ».`,
    r`**Étape 1 — Premier appel.**
La variable globale $x$ vaut $5$, mais le paramètre $x$ de [code]mystere[/code] est local et le masque. Pour [code]mystere(2)[/code], le $x$ local vaut $2$, puis $x = 2 + 3 = 5$ et la fonction renvoie $2 \times 5 = 10$. Ainsi $a = 10$ et la variable globale $x$ reste égale à $5$.

**Étape 2 — Second appel.**
Pour [code]mystere(a)[/code], c'est-à-dire [code]mystere(10)[/code], le paramètre local $x$ vaut $10$, puis $x = 10 + 3 = 13$. La fonction renvoie $2 \times 13 = 26$.

**Étape 3 — Conclure.**
On a donc $b = 26$ ; la variable globale $x$ n'a jamais été modifiée.

> **Conclusion.** La valeur de $b$ est $\boxed{26}$.`,
    r`**Étape 1 — Analyser l'appel [code]h(4)[/code].**
Le paramètre $n$ de [code]h[/code] est une variable locale qui masque la variable globale $n = 8$. Il reçoit la valeur $4$, puis l'instruction $n = n + 1$ le porte à $5$. La fonction renvoie $5$, donc $m = 5$ : la proposition A est fausse.

**Étape 2 — Étudier la variable globale.**
La variable globale $n$ n'est pas modifiée par l'appel : elle reste égale à $8$. La proposition B est vraie et la proposition D est fausse.

**Étape 3 — Statuer sur le paramètre.**
Le paramètre $n$ est bien une variable locale qui masque la globale : la proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Après l'exécution, la variable globale $n$ vaut toujours $8$ » et la proposition C : « Le paramètre $n$ de la fonction $h$ est une variable locale qui masque la variable globale $n$ ».`,
    r`**Étape 1 — Analyser la fonction [code]f[/code].**
La fonction [code]f[/code] contient l'affectation $n = 5$ : son $n$ est donc local et vaut $5$. Elle renvoie $2 \times 5 = 10$. La variable globale $n$ reste égale à $2$.

**Étape 2 — Analyser la fonction [code]g[/code].**
La fonction [code]g[/code] ne contient aucune affectation de $n$ : elle lit donc la variable globale $n = 2$. En appelant [code]f()[/code], elle obtient $10$, donc [code]g[/code] renvoie $2 + 10 = 12$.

**Étape 3 — Analyser la fonction [code]h[/code] et calculer $r$.**
Dans [code]h[/code], l'affectation $n = 10$ crée une variable locale $n$ égale à $10$ ; elle ne change ni la globale ni les variables locales de [code]f[/code] ou [code]g[/code]. Ainsi [code]h[/code] renvoie $10 + 12 = 22$, donc $r = 22$.

> **Conclusion.** La valeur de $r$ est $\boxed{22}$.`,
    r`**Étape 1 — Repérer la règle de portée.**
La fonction [code]mystere[/code] contient une affectation $n = n + 1$. Une affectation dans un corps de fonction rend le nom $n$ local pendant tout l'appel, même s'il existe une variable globale $n = 5$.

**Étape 2 — Analyser l'évaluation de l'expression.**
Pour calculer $n + 1$, Python commence par lire $n$. Mais ce $n$ est la variable locale, qui n'a pas encore reçu de valeur : l'erreur UnboundLocalError est levée avant toute affectation. La fonction ne renvoie donc jamais $6$.

**Étape 3 — Éliminer les autres propositions.**
Les propositions A et B supposent que l'expression utilise la variable globale $5$, ce qui est faux puisque $n$ est local dans toute la fonction ; C est impossible pour la même raison. Seule D décrit ce qui se passe.

> **Conclusion.** La bonne réponse est la proposition D : « Elle lève une erreur UnboundLocalError ».`,
    r`**Étape 1 — Calculer avec le mot-clé [code]global[/code].**
La ligne [code]global n[/code] permet à la fonction [code]augmente[/code] de modifier la variable globale $n = 4$. L'instruction $n = n + 3$ porte la globale à $7$, et la fonction renvoie $7$ : donc $r = 7$. Les propositions A et B sont vraies.

**Étape 2 — Imaginer la fonction sans [code]global[/code].**
Sans [code]global[/code], l'affectation $n = n + 3$ créerait une variable locale $n$ pour tout l'appel ; la lecture de $n$ dans le membre de droite se ferait avant toute affectation et lèverait une UnboundLocalError. La proposition C est vraie.

**Étape 3 — Évaluer la pratique recommandée.**
Modifier une variable globale depuis une fonction est déconseillé : on préfère passer la valeur en paramètre et renvoyer le résultat. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $r$ vaut $7$ », la proposition B : « La variable globale $n$ vaut $7$ après l'appel » et la proposition C : « Sans le mot-clé global, cette même fonction lèverait une erreur UnboundLocalError ».`,
    r`**Étape 1 — Analyser la fonction [code]f[/code].**
Dans [code]f[/code], l'affectation $y = 4$ crée une variable locale $y$. Cette variable n'existe que pendant l'exécution de [code]f[/code] : elle n'est pas visible dans le programme principal ni dans les autres fonctions.

**Étape 2 — Analyser l'appel [code]g()[/code].**
Dans [code]g[/code], le nom $y$ n'est pas affecté et n'est pas un paramètre : Python cherche donc une variable globale $y$. Or aucune variable globale $y$ n'a été définie dans le module.

**Étape 3 — Identifier l'erreur.**
Python lève alors une NameError, car le nom $y$ est introuvable dans la portée globale. Ce n'est pas une UnboundLocalError : $y$ n'est pas local à [code]g[/code].

> **Conclusion.** La réponse attendue est « NameError ».`,
    r`**Étape 1 — Premier appel de [code]g[/code].**
Dans [code]g[/code], $n = 10$ est local et masque la variable globale $n = 2$. L'appel [code]f()[/code] utilise [code]global n[/code] : la globale devient $2 + 3 = 5$ et [code]f[/code] renvoie $5$. [code]g[/code] renvoie alors $10 + 5 = 15$, donc $a = 15$, et la globale $n$ vaut $5$.

**Étape 2 — Second appel de [code]g[/code].**
Le $n$ local de [code]g[/code] est à nouveau initialisé à $10$. L'appel [code]f()[/code] modifie cette fois la globale $n$ de $5$ à $5 + 3 = 8$ et renvoie $8$. [code]g[/code] renvoie $10 + 8 = 18$.

**Étape 3 — Conclure.**
On a donc $b = 18$ et la variable globale $n$ vaut $8$ à la fin du programme.

> **Conclusion.** La valeur de $b$ est $\boxed{18}$.`,
    r`**Étape 1 — Analyser la fonction [code]a[/code].**
L'affectation $n = 5$ dans [code]a[/code] crée une variable locale $n$ qui masque la globale $n = 3$. Puis l'expression $b() + n$ appelle d'abord la fonction [code]b[/code].

**Étape 2 — Analyser la fonction [code]b[/code].**
La fonction [code]b[/code] ne contient aucune affectation ni paramètre nommé $n$ : elle lit la variable globale $n = 3$ et renvoie $3 \times 2 = 6$. La variable locale $n = 5$ de [code]a[/code] ne lui est pas accessible.

**Étape 3 — Calculer $r$ et éliminer les autres propositions.**
On obtient $r = 6 + 5 = 11$. La proposition A ($10$) vient de $2 \times 5$, en supposant à tort que [code]b[/code] voit le $n$ local de [code]a[/code] ; C ($13$) et D ($6$) sont également inexactes. La bonne valeur est $11$.

> **Conclusion.** La bonne réponse est la proposition B : « $11$ ».`,
    r`**Étape 1 — Analyser [code]ajoute(10)[/code].**
Le paramètre $n$ de [code]ajoute[/code] est local et masque la globale $n = 1$. Pour [code]ajoute(10)[/code], il vaut $10$ et la fonction renvoie $12$. Donc $a = 12$ et la globale reste à $1$.

**Étape 2 — Analyser [code]modifie()[/code].**
Grâce à [code]global n[/code], l'appel [code]ajoute(n)[/code] utilise la globale $n = 1$ et renvoie $3$. La globale devient alors $3 + 1 = 4$, et [code]modifie[/code] renvoie $4$. Donc $b = 4$.

**Étape 3 — Analyser [code]calcule(5)[/code].**
Le paramètre local $n$ vaut $5$. Dans l'instruction $n = modifie() + n$, Python évalue d'abord le membre de droite : [code]modifie()[/code] appelle [code]ajoute(4)[/code], qui renvoie $6$, puis porte la globale à $6 + 1 = 7$ et renvoie $7$. Le $n$ local de [code]calcule[/code] vaut encore $5$, donc l'expression vaut $7 + 5 = 12$. Ainsi $c = 12$.

> **Conclusion.** La valeur de $c$ est $\boxed{12}$.`,
    r`**Étape 1 — Analyser [code]double(compteur)[/code].**
À l'appel, la globale compteur vaut $2$. Le paramètre [code]compteur[/code] est local et masque la globale : il est doublé et vaut $4$, valeur renvoyée. Donc $x = 4$, tandis que la globale reste égale à $2$ : la proposition A est vraie et la proposition B est fausse.

**Étape 2 — Analyser les deux appels à [code]incremente()[/code].**
Grâce à [code]global compteur[/code], chaque appel incrémente la globale. Le premier la porte de $2$ à $3$ et renvoie $3$ : $y = 3$, la proposition C est vraie. Le second la porte de $3$ à $4$ et renvoie $4$ : $z = 4$ et la globale vaut $4$, la proposition D est vraie.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x$ vaut $4$ », la proposition C : « $y$ vaut $3$ » et la proposition D : « À la fin du programme, $z$ vaut $4$ et la variable globale compteur vaut $4$ ».`,
  ],
  "1re-python-p2-s3": [
    r`**Étape 1 — Relire le contrat de la fonction.**
Dans [code]def moyenne(L):[/code], le nom entre parenthèses, $L$, est le paramètre : c'est la donnée que l'appelant fournit à la fonction. Ici, $L$ doit être une liste non vide de nombres.

**Étape 2 — Distinguer les autres notions.**
La valeur de retour est ce qui suit le mot-clé [code]return[/code] : ici $\dfrac{\text{sum}(L)}{\text{len}(L)}$, c'est-à-dire la moyenne calculée. Un effet de bord serait par exemple un [code]print[/code] affichant un message, ce que cette fonction ne fait pas. Le programme principal est le code extérieur à la fonction qui appelle [code]moyenne[/code].

**Étape 3 — Éliminer les distracteurs.**
A confond paramètre et valeur de retour ; C décrit un affichage absent du code ; D désigne l'appelant et non la donnée. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « un paramètre, c'est-à-dire une entrée ».`,
    r`**Étape 1 — Identifier les données.**
La liste [code]notes[/code] contient $8$, $12$, $14$ et $10$. Elle est non vide, donc la précondition de [code]moyenne[/code] est respectée.

**Étape 2 — Calculer la somme.**
$$8 + 12 + 14 + 10 = 44.$$

**Étape 3 — Diviser par l'effectif.**
La liste contient $4$ notes, donc $\text{len}(\text{notes}) = 4$ et
$$\text{moyenne}(\text{notes}) = \frac{44}{4} = 11.$$

**Étape 4 — Vérifier.**
$4 \times 11 = 44$, ce qui correspond bien à la somme des notes.

> **Conclusion.** L'appel [code]moyenne(notes)[/code] renvoie $\boxed{11}$.`,
    r`**Étape 1 — Analyser le corps de la fonction.**
La fonction [code]affiche[/code] ne contient qu'une instruction [code]print(x)[/code]. Elle affiche donc $5$ dans la console, mais elle ne possède aucune instruction [code]return[/code].

**Étape 2 — Appliquer la règle du cours.**
En Python, une fonction qui n'exécute aucun [code]return[/code] renvoie automatiquement la valeur spéciale [code]None[/code]. L'affectation [code]y = affiche(5)[/code] stocke donc cette valeur dans $y$, tandis que $5$ a seulement été affiché.

**Étape 3 — Distinguer print et return.**
Confondre les deux est le piège signalé par le cours : afficher n'est pas renvoyer. Si l'on voulait récupérer le résultat dans $y$, il faudrait écrire [code]return x[/code] à la place de [code]print(x)[/code].

> **Conclusion.** La variable $y$ contient « None ».`,
    r`**Étape 1 — Rappeler l'intérêt de la décomposition.**
Découper un problème en sous-problèmes indépendants, chacun confié à une fonction, améliore la lisibilité, la fiabilité et la réutilisation. Chaque fonction peut être écrite et testée séparément, puis le programme principal se contente d'enchaîner les appels : A, C et D sont vraies.

**Étape 2 — Réfuter la proposition B.**
B est l'inverse de ce que permet la modularité. Si l'on remplace par exemple la moyenne simple $\frac{1}{n}\sum_{i=1}^{n} x_i$ par une moyenne pondérée, il suffit de modifier la fonction [code]moyenne[/code] : les fonctions [code]reussite[/code] et [code]bulletin[/code], qui l'appellent, s'adaptent sans être réécrites. B est donc fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Elle permet de tester chaque sous-problème séparément. », la proposition C : « Elle rend le programme principal plus lisible, car celui-ci se contente d'enchaîner les appels. » et la proposition D : « Elle permet de réutiliser une même fonction dans plusieurs programmes. ».`,
    r`**Étape 1 — Calculer la moyenne de la classe.**
La fonction [code]reussite[/code] commence par appeler [code]moyenne(notes)[/code] :
$$12 + 15 + 9 + 17 + 11 = 64, \qquad \frac{64}{5} = 12{,}8.$$

**Étape 2 — Comparer la moyenne au seuil.**
L'appel étudie [code]moyenne(notes) >= 14[/code], c'est-à-dire $12{,}8 \ge 14$. Cette inégalité est fausse, donc la condition du [code]if[/code] n'est pas remplie et la fonction exécute [code]return False[/code].

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $12{,}8$ est strictement inférieur à $14$ : être proche du seuil ne suffit pas. B est la valeur de la moyenne, mais [code]reussite[/code] renvoie un booléen, pas la moyenne. C serait la valeur renvoyée si aucun [code]return[/code] n'était exécuté, ce qui n'est pas le cas ici.

> **Conclusion.** La bonne réponse est la proposition D : « False ».`,
    r`**Étape 1 — Comprendre l'enchaînement des appels.**
La fonction [code]somme_carres[/code] ne refait pas le calcul du carré : elle appelle deux fois la fonction [code]carre[/code], une fois avec $a = 3$, une fois avec $b = 4$.

**Étape 2 — Évaluer chaque appel à carre.**
$$\text{carre}(3) = 3 \times 3 = 9 \qquad\text{et}\qquad \text{carre}(4) = 4 \times 4 = 16.$$

**Étape 3 — Additionner les deux résultats.**
$$\text{somme\_carres}(3, 4) = \text{carre}(3) + \text{carre}(4) = 9 + 16 = 25.$$

**Étape 4 — Vérifier.**
La fonction [code]somme_carres[/code] renvoie bien la somme des carrés des deux arguments : $3^2 + 4^2 = 9 + 16 = 25$.

> **Conclusion.** L'appel [code]somme_carres(3, 4)[/code] renvoie $\boxed{25}$.`,
    r`**Étape 1 — Identifier l'ordre des appels.**
Dans [code]g(f(x))[/code], Python évalue d'abord l'appel intérieur [code]f(x)[/code], puis transmet sa valeur de retour comme argument à [code]g[/code].

**Étape 2 — Calculer la valeur de f(x).**
La fonction [code]f[/code] renvoie
$$f(x) = 2x + 1.$$

**Étape 3 — Appliquer g à ce résultat.**
La fonction [code]g[/code] élève son argument au carré. En remplaçant l'argument par $2x + 1$, on obtient
$$g(f(x)) = (2x + 1)^2 = 4x^2 + 4x + 1.$$
La forme factorisée $(2x+1)^2$ est la plus directe ; toute forme développée équivalente est aussi acceptée.

> **Conclusion.** On a $g(f(x)) = \boxed{(2x+1)^2}$.`,
    r`**Étape 1 — Rappeler la structure du programme.**
Le programme est découpé en trois fonctions : [code]moyenne(L)[/code] calcule la moyenne $m = \frac{\text{sum}(L)}{\text{len}(L)}$, [code]reussite(L, seuil)[/code] l'appelle pour décider si la classe est reçue, et [code]bulletin(L, seuil)[/code] l'appelle pour afficher un message. Les fonctions [code]reussite[/code] et [code]bulletin[/code] ne contiennent pas le calcul de la moyenne : elles utilisent la valeur renvoyée par [code]moyenne[/code].

**Étape 2 — Exploiter la modularité.**
Comme le calcul est centralisé dans une seule fonction, il suffit de modifier le corps de [code]moyenne[/code]. Automatiquement, [code]reussite[/code] et [code]bulletin[/code] comparent et affichent la nouvelle moyenne, sans aucune modification.

**Étape 3 — Répondre.**
L'affirmation selon laquelle il faudrait réécrire [code]reussite[/code] et [code]bulletin[/code] est donc fausse : c'est précisément l'intérêt de la décomposition en fonctions.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Dérouler l'appel calcul(5).**
Dans la fonction, $y$ reçoit $5 + 1 = 6$, puis la fonction renvoie $6 \times 2 = 12$. La variable globale $z$ vaut donc $12$. La variable $y$, elle, a été créée à l'intérieur de la fonction : c'est une variable locale.

**Étape 2 — Appliquer la règle de portée.**
Une variable locale n'existe que pendant l'exécution de la fonction ; elle disparaît dès que la fonction se termine. Lorsque [code]print(y)[/code] s'exécute au niveau du programme principal, aucun $y$ n'est défini dans ce contexte : Python lève une erreur [code]NameError[/code] et le programme s'arrête.

**Étape 3 — Éliminer les autres propositions.**
A et B supposent que $y$ est encore accessible après l'appel, ce qui est faux. D confond variable non définie et valeur [code]None[/code] : une variable inexistante provoque une erreur, pas un affichage de [code]None[/code]. Seule C décrit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition C : « NameError, car y est une variable locale. ».`,
    r`**Étape 1 — Calculer a de l'intérieur vers l'extérieur.**
Dans [code]double(ajoute_un(3))[/code], l'appel intérieur est évalué en premier : [code]ajoute_un(3)[/code] vaut $3 + 1 = 4$. Puis [code]double(4)[/code] vaut $2 \times 4 = 8$, donc $a = 8$.

**Étape 2 — Calculer b.**
Dans [code]ajoute_un(double(3))[/code], l'appel intérieur [code]double(3)[/code] vaut $2 \times 3 = 6$. Puis [code]ajoute_un(6)[/code] vaut $6 + 1 = 7$, donc $b = 7$.

**Étape 3 — Additionner et vérifier.**
On obtient $a + b = 8 + 7 = 15$. Les deux expressions donnent des résultats différents ($8$ et $7$) : l'ordre des appels a bien son importance.

> **Conclusion.** On a $a + b = \boxed{15}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Une variable créée dans le corps d'une fonction est locale : par exemple, si $y = 3$ est définie dans une fonction, elle n'existe plus une fois la fonction terminée. Vouloir l'utiliser dans le programme principal lève une erreur [code]NameError[/code]. A décrit donc bien un comportement incorrect.

**Étape 2 — Analyser les propositions B et C.**
B : en Python, l'indentation définit le corps de la fonction ; une instruction mal indentée déclenche une [code]IndentationError[/code] ou sort du corps prévu. C : sans [code]return[/code], la fonction renvoie [code]None[/code], et les calculs qui utilisent ce résultat échouent. B et C sont donc incorrectes pour le programme.

**Étape 3 — Analyser la proposition D.**
Faire circuler les données par les paramètres et les résultats par [code]return[/code] est exactement la bonne pratique recommandée par le cours, plutôt que de modifier des variables globales. D ne provoque donc ni erreur ni dysfonctionnement.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Utiliser, hors de la fonction, une variable qui a été créée localement dans cette fonction. », la proposition B : « Placer une instruction return mal indentée dans le corps d'une fonction. » et la proposition C : « Oublier return dans une fonction dont on attend un résultat numérique. ».`,
    r`**Étape 1 — Comprendre le rôle du paramètre a.**
La fonction [code]g[/code] possède un paramètre qui s'appelle aussi [code]a[/code]. À l'intérieur de la fonction, ce paramètre local masque la variable globale [code]a[/code] : les deux variables portent le même nom mais sont distinctes.

**Étape 2 — Dérouler l'appel g(10).**
Lors de l'appel [code]g(10)[/code], le paramètre local $a$ reçoit la valeur $10$, et la fonction renvoie $10 \times 2 = 20$. La variable globale $a$ n'est jamais modifiée : elle vaut toujours $4$, et $b$ vaut $20$.

**Étape 3 — Vérifier.**
Après l'exécution, la variable globale $a$ vaut donc toujours $4$. Pour éviter toute confusion, on aurait pu nommer le paramètre autrement, par exemple [code]def g(x): return x * 2[/code].

> **Conclusion.** À la fin de l'exécution, la variable $a$ vaut « 4 ».`,
    r`**Étape 1 — Identifier qui contient le calcul.**
Dans le programme décomposé, le calcul de la moyenne $\frac{\text{sum}(L)}{\text{len}(L)}$ est écrit une seule fois, dans [code]moyenne[/code]. Les fonctions [code]reussite[/code] et [code]bulletin[/code] appellent [code]moyenne(L)[/code] et utilisent la valeur renvoyée : elles ne contiennent aucune formule de moyenne.

**Étape 2 — Exploiter cet appel.**
Si l'on modifie le corps de [code]moyenne[/code] pour calculer une moyenne pondérée, alors tout appel à [code]moyenne(L)[/code] renvoie désormais la moyenne pondérée. Les fonctions [code]reussite[/code] et [code]bulletin[/code] en bénéficient donc sans aucun changement.

**Étape 3 — Éliminer les autres propositions.**
A et C supposent que le calcul est dupliqué dans [code]reussite[/code] et [code]bulletin[/code], ce qui est justement ce que la décomposition évite. D est faux : une fonction peut très bien appeler une autre fonction.

> **Conclusion.** La bonne réponse est la proposition B : « Aucune : elles appellent moyenne et s'adaptent seules. ».`,
    r`**Étape 1 — Calculer le prix hors taxe.**
La fonction [code]prix_ht(5, 30)[/code] renvoie
$$5 \times 30 = 150.$$

**Étape 2 — Appliquer la remise.**
La fonction [code]remise(150, 0{,}1)[/code] renvoie
$$150 \times (1 - 0{,}1) = 150 \times 0{,}9 = 135.$$
Donc $ht = 135$ dans la fonction [code]total[/code].

**Étape 3 — Ajouter la TVA.**
La fonction [code]tva(135)[/code] renvoie $135 \times 0{,}2 = 27$. Finalement,
$$\text{total}(5, 30, 0{,}1) = 135 + 27 = 162.$$

**Étape 4 — Vérifier.**
On peut contrôler directement : $150 \times 0{,}9 = 135$ puis $135 \times 1{,}2 = 162$. Le résultat est cohérent.

> **Conclusion.** L'appel [code]total(5, 30, 0.1)[/code] renvoie $\boxed{162}$ euros.`,
    r`**Étape 1 — Analyser est_majeur.**
La fonction [code]est_majeur[/code] renvoie un booléen : [code]True[/code] si $age \ge 18$, [code]False[/code] sinon. Ainsi [code]est_majeur(17)[/code] vaut [code]False[/code] et [code]est_majeur(20)[/code] vaut [code]True[/code].

**Étape 2 — Dérouler les deux appels de peut_conduire.**
Pour [code]peut_conduire(17, True)[/code] : [code]est_majeur(17)[/code] vaut [code]False[/code], puis [code]False and True[/code] vaut [code]False[/code]. A est vraie.
Pour [code]peut_conduire(20, False)[/code] : [code]est_majeur(20)[/code] vaut [code]True[/code], puis [code]True and False[/code] vaut [code]False[/code]. B est vraie et C est fausse.

**Étape 3 — Analyser la structure.**
Le corps de [code]peut_conduire[/code] contient [code]est_majeur(age)[/code] : il appelle la fonction au lieu de refaire le test $age \ge 18$. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « peut_conduire(17, True) renvoie False. » et la proposition B : « peut_conduire(20, False) renvoie False. ».`,
    r`**Étape 1 — Calculer h(x + 2).**
La fonction [code]h[/code] renvoie le produit $(u-1)(u+1)$ pour son argument $u$. Ici $u = x + 2$, donc
$$h(x + 2) = (x + 1)(x + 3) = x^2 + 4x + 3.$$

**Étape 2 — Soustraire x au carré.**
La fonction [code]f[/code] renvoie ensuite [code]h(x + 2) - x * x[/code], c'est-à-dire
$$f(x) = (x^2 + 4x + 3) - x^2 = 4x + 3.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 1$ : $h(3) - 1^2 = 2 \times 4 - 1 = 7$ et $4 \times 1 + 3 = 7$. Pour $x = 0$ : $h(2) - 0 = 1 \times 3 = 3$ et $4 \times 0 + 3 = 3$. La formule réduite est cohérente.

> **Conclusion.** L'expression réduite est $f(x) = \boxed{4x+3}$.`,
    r`**Étape 1 — Simplifier l'expression g(x) - 6.**
Pour tout réel $x$,
$$g(x) - 6 = 2\,f(x) - 6 = 2(x + 3) - 6 = 2x + 6 - 6 = 2x.$$
Chaque tour de boucle remplace donc $x$ par $2x$ : la valeur est doublée à chaque itération.

**Étape 2 — Dérouler les trois itérations.**
On part de $x = 1$. Après le premier tour, $x = 2 \times 1 = 2$ ; après le deuxième, $x = 2 \times 2 = 4$ ; après le troisième, $x = 2 \times 4 = 8$.

**Étape 3 — Vérifier en calculant directement.**
Tour 1 : $f(1) = 4$, $g(1) = 8$, $x = 8 - 6 = 2$. Tour 2 : $f(2) = 5$, $g(2) = 10$, $x = 10 - 6 = 4$. Tour 3 : $f(4) = 7$, $g(4) = 14$, $x = 14 - 6 = 8$. La boucle s'arrête après trois tours et $h(1, 3)$ renvoie $8$.

> **Conclusion.** L'appel [code]h(1, 3)[/code] renvoie $\boxed{8}$.`,
    r`**Étape 1 — Calculer y = etape1(-2).**
La fonction [code]etape1[/code] renvoie $x^2 - 1$, donc
$$\text{etape1}(-2) = (-2)^2 - 1 = 4 - 1 = 3.$$
Ainsi $y = 3$ dans [code]programme[/code].

**Étape 2 — Calculer etape2(3).**
Comme $3 \ge 0$, la condition [code]x < 0[/code] est fausse : on saute le [code]return -x[/code] et on exécute [code]return x + 10[/code]. Donc [code]etape2(3)[/code] vaut $3 + 10 = 13$.

**Étape 3 — Terminer le calcul et éliminer les distracteurs.**
Le programme renvoie [code]etape2(y) + x[/code], soit $13 + (-2) = 11$. La proposition B (13) oublie d'ajouter $x$ ; C (15) correspondrait à $y = 5$, par exemple avec $x^2 + 1$ ; D (3) est seulement la valeur de $y$.

> **Conclusion.** La bonne réponse est la proposition A : « 11 ».`,
    r`**Étape 1 — Calculer f(x + 1).**
En remplaçant $x$ par $x + 1$ dans l'expression de [code]f[/code] :
$$f(x + 1) = (x + 1)^2 - 2(x + 1) + 3 = x^2 + 2x + 1 - 2x - 2 + 3 = x^2 + 2.$$

**Étape 2 — Calculer la différence.**
On a $f(x) = x^2 - 2x + 3$, donc
$$f(x + 1) - f(x) = (x^2 + 2) - (x^2 - 2x + 3) = x^2 + 2 - x^2 + 2x - 3 = 2x - 1.$$

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 0$ : $f(1) - f(0) = 2 - 3 = -1$ et $2 \times 0 - 1 = -1$. Pour $x = 2$ : $f(3) - f(2) = (9 - 6 + 3) - (4 - 4 + 3) = 6 - 3 = 3$ et $2 \times 2 - 1 = 3$. Les résultats coïncident.

> **Conclusion.** L'expression réduite est $\text{difference}(x) = \boxed{2x-1}$.`,
    r`**Étape 1 — Calculer la moyenne de la liste.**
La liste contient $4$ notes dont la somme vaut
$$7 + 11 + 14 + 10 = 42, \qquad m = \frac{42}{4} = 10{,}5.$$

**Étape 2 — Calculer chaque écart absolu.**
La fonction [code]ecart_absolu[/code] renvoie la distance entre la note et $m$ :
$$\lvert 7 - 10{,}5 \rvert = 3{,}5, \quad \lvert 11 - 10{,}5 \rvert = 0{,}5, \quad \lvert 14 - 10{,}5 \rvert = 3{,}5, \quad \lvert 10 - 10{,}5 \rvert = 0{,}5.$$

**Étape 3 — Faire la somme puis diviser.**
La boucle ajoute les quatre écarts : $3{,}5 + 0{,}5 + 3{,}5 + 0{,}5 = 8$. La fonction renvoie enfin
$$\frac{8}{4} = 2.$$

**Étape 4 — Vérifier.**
La moyenne de la liste est bien $10{,}5$ et chaque note est à égale distance ($3{,}5$ ou $0{,}5$) de cette moyenne : l'écart moyen vaut $2$.

> **Conclusion.** L'appel [code]dispersion([7, 11, 14, 10])[/code] renvoie $\boxed{2}$.`,
  ],
  "1re-python-p3-s0": [
    r`**Étape 1 — Remplacer $n$ par $5$.**
Pour calculer le terme d'indice $5$ de la suite définie par $u_n = n^2 + 3n$, on remplace $n$ par $5$ :
$$u_5 = 5^2 + 3 \times 5.$$

**Étape 2 — Effectuer le calcul.**
On a $5^2 = 25$ et $3 \times 5 = 15$, donc
$$u_5 = 25 + 15 = 40.$$

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $25$, oublie le terme $3n$. La proposition C, $64$, vient du calcul erroné $(5+3)^2 = 64$. La proposition D, $80$, double le résultat. Seule la proposition B donne $40$.

> **Conclusion.** La bonne réponse est la proposition B : « $40$ ».`,
    r`**Étape 1 — Calculer $u_1$ puis $u_2$.**
La relation $u_{n+1} = 2u_n - 1$ permet de calculer chaque terme à partir du précédent :
$$u_1 = 2 \times 3 - 1 = 5 \qquad\text{et}\qquad u_2 = 2 \times 5 - 1 = 9.$$

**Étape 2 — Poursuivre jusqu'à $u_4$.**
$$u_3 = 2 \times 9 - 1 = 17 \qquad\text{et}\qquad u_4 = 2 \times 17 - 1 = 33.$$

**Étape 3 — Vérifier.**
On peut contrôler avec la forme explicite $u_n = 2^{n+1} + 1$ : pour $n = 4$, on obtient $2^5 + 1 = 33$, ce qui confirme le résultat.

> **Conclusion.** La valeur de $u_4$ est $\boxed{33}$.`,
    r`**Étape 1 — Identifier le rôle de la variable $S$.**
La variable $S$ ne sert pas à conserver toute la suite en mémoire : elle cumule au fur et à mesure les termes déjà calculés. On dit qu'elle joue le rôle d'un accumulateur.

**Étape 2 — Justifier ce nom.**
Initialisée à $0$, l'élément neutre de l'addition, elle vérifie à chaque tour $S \leftarrow S + u_k$. Après le parcours des indices $0$ à $N$, elle contient donc exactement $u_0 + u_1 + \dots + u_N$.

**Étape 3 — Comparer avec les autres variables.**
La variable $u$ contient seulement le terme courant et $k$ le compteur de la boucle ; seule $S$ accumule la somme. Le mot attendu est donc « accumulateur ».

> **Conclusion.** La réponse est « accumulateur ».`,
    r`**Étape 1 — Comprendre le rôle de l'accumulateur.**
Avant la boucle, aucune somme n'a encore été formée. Comme la boucle parcourt $k$ de $0$ à $N$ et ajoute $u_k$ à chaque passage, elle ajoutera notamment $u_0$ au premier tour.

**Étape 2 — Choisir l'élément neutre.**
On initialise donc $S$ à l'élément neutre de l'addition, c'est-à-dire $0$ :
$$S = 0 + u_0 + u_1 + \dots + u_N = S_N.$$

**Étape 3 — Éliminer les autres propositions.**
B ($1$) ajouterait $1$ en trop ; C ($u_0$) compterait $u_0$ deux fois puisque la boucle le ajoute déjà ; D ($N$) ajouterait l'entier $N$ à la somme. Seule la proposition A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ ».`,
    r`**Étape 1 — Compter les itérations.**
L'instruction range(3) engendre les entiers $k = 0, 1, 2$ : la boucle effectue donc $3$ tours. À chaque tour, on met à jour $u$ puis on ajoute le nouveau $u$ à $S$.

**Étape 2 — Dérouler la boucle.**
Pour $k = 0$ : $u = 2 \times 1 + 3 = 5$ et $S = 0 + 5 = 5$.
Pour $k = 1$ : $u = 2 \times 5 + 3 = 13$ et $S = 5 + 13 = 18$.
Pour $k = 2$ : $u = 2 \times 13 + 3 = 29$ et $S = 18 + 29 = 47$.

**Étape 3 — Vérifier l'ordre des opérations.**
Chaque terme ajouté est bien le terme mis à jour : $S = u_1 + u_2 + u_3 = 5 + 13 + 29 = 47$.

> **Conclusion.** À la fin de l'exécution, $S = \boxed{47}$.`,
    r`**Étape 1 — Repérer le nombre de tours.**
L'instruction range(1, 4) engendre $k = 1, 2, 3$ : il y a $3$ itérations. Contrairement à l'ordre conseillé, on ajoute ici $u$ à $S$ avant de mettre $u$ à jour : c'est donc l'ancienne valeur du terme qui est ajoutée.

**Étape 2 — Dérouler les trois tours.**
Départ : $u = 1$, $S = 1$.
Pour $k = 1$ : $S = 1 + 1 = 2$, puis $u = 2 \times 1 + 1 = 3$.
Pour $k = 2$ : $S = 2 + 3 = 5$, puis $u = 2 \times 3 + 1 = 7$.
Pour $k = 3$ : $S = 5 + 7 = 12$, puis $u = 2 \times 7 + 1 = 15$.

**Étape 3 — Éliminer les autres propositions.**
La proposition A, $26$, est la somme obtenue avec l'ordre correct (mise à jour puis ajout). La proposition C, $15$, est le dernier terme $u$. La proposition D, $11$, est la somme correcte après seulement deux itérations. Seule la proposition B donne $12$.

> **Conclusion.** La bonne réponse est la proposition B : « $12$ ».`,
    r`**Étape 1 — Reconnaître la nature de la suite.**
Pour tout entier naturel $n$, $u_{n+1} - u_n = 4$ : la suite $(u_n)$ est arithmétique, de raison $r = 4$ et de premier terme $u_0 = 5$.

**Étape 2 — Appliquer la formule explicite.**
Pour une suite arithmétique, $u_n = u_0 + n \times r$. Ici,
$$u_n = 5 + 4n.$$

**Étape 3 — Vérifier.**
Pour $n = 0$, on retrouve $u_0 = 5$. Pour $n = 1$, on obtient $5 + 4 = 9$, ce qui correspond bien à $u_1 = u_0 + 4$. Pour $n = 2$, on obtient $13 = u_1 + 4$.

> **Conclusion.** La forme explicite est $u_n = \boxed{4n+5}$.`,
    r`**Étape 1 — Analyser l'instruction de retour.**
En Python, l'instruction « return u, S » sépare deux expressions par une virgule. Python évalue alors ces deux valeurs et les regroupe dans un objet unique : un tuple.

**Étape 2 — Illustrer par un exemple.**
Si $u = 63$ et $S = 120$, l'instruction renvoie le tuple $(63, 120)$, noté entre parenthèses. On peut le déballer en deux variables :
[code]
a, b = terme_et_somme(5)
[/code]
Alors $a = 63$ et $b = 120$.

**Étape 3 — Écarter les confusions.**
Ce n'est ni deux renvois successifs, ni une liste notée entre crochets : c'est bien un tuple, c'est-à-dire un couple de valeurs.

> **Conclusion.** L'instruction renvoie un « tuple ».`,
    r`**Étape 1 — Identifier les termes ajoutés.**
L'instruction range(N + 1), avec $N = 10$, parcourt $k = 0, 1, \dots, 10$ : il y a $11$ tours. À chaque tour, on ajoute $2k + 1$ à $S$ :
$$S = 1 + 3 + 5 + \dots + 21.$$

**Étape 2 — Reconnaître la somme des premiers impairs.**
Les termes $2k + 1$ pour $k$ de $0$ à $10$ sont les $11$ premiers entiers impairs positifs. La somme des $n$ premiers nombres impairs vaut $n^2$, donc ici
$$S = 11^2 = 121.$$

**Étape 3 — Contrôler par la somme arithmétique.**
La somme de $11$ termes en progression arithmétique de premier terme $1$ et de dernier terme $21$ vaut $\dfrac{11 \times (1 + 21)}{2} = 11 \times 11 = 121$.

> **Conclusion.** L'appel somme(10) renvoie $\boxed{121}$.`,
    r`**Étape 1 — Compter les itérations.**
L'instruction range(1, N) avec $N = 4$ parcourt $k = 1, 2, 3$ : la borne $4$ est exclue. La boucle effectue donc $3$ tours et l'on obtient $u_3$ et la somme $S_3 = u_0 + u_1 + u_2 + u_3$.

**Étape 2 — Dérouler les calculs.**
Départ : $u = 1$, $S = 1$.
Pour $k = 1$ : $u = 2 \times 1 + 1 = 3$ puis $S = 1 + 3 = 4$.
Pour $k = 2$ : $u = 2 \times 3 + 1 = 7$ puis $S = 4 + 7 = 11$.
Pour $k = 3$ : $u = 2 \times 7 + 1 = 15$ puis $S = 11 + 15 = 26$.
La fonction renvoie donc $(15, 26)$.

**Étape 3 — Éliminer les autres propositions.**
A $(31, 57)$ correspond à range(1, N + 1), soit $4$ itérations. B $(15, 25)$ oublie le terme initial $u_0 = 1$, car $3 + 7 + 15 = 25$. D $(7, 11)$ s'arrête après $2$ itérations. Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $(15, 26)$ ».`,
    r`**Étape 1 — Analyser la proposition A.**
Un algorithme itératif réutilise la valeur précédente du terme : une seule variable $u$ est mise à jour à chaque tour, sans stocker $u_0, \dots, u_N$. La proposition A est donc fausse.

**Étape 2 — Justifier B et C.**
Ici $N$ est connu avant l'exécution : une boucle for bornée, du type range(1, N + 1), suffit, donc B est vraie. Si l'on ajoutait $u$ à $S$ avant de le mettre à jour, on ajouterait l'ancien terme : il faut d'abord mettre $u$ à jour, puis l'ajouter à $S$. C est vraie.

**Étape 3 — Justifier D.**
Si la boucle ajoute $u_0$ au premier tour, il ne faut pas l'avoir déjà placé dans $S$ : on initialise alors $S$ à $0$, élément neutre de l'addition. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Une boucle for suffit, car le nombre d'itérations $N$ est connu à l'avance. », la proposition C : « Il faut mettre à jour le terme $u$ avant de l'ajouter à la somme $S$. » et la proposition D : « Si la boucle ajoute aussi $u_0$, l'accumulateur $S$ doit être initialisé à $0$, élément neutre de l'addition. ».`,
    r`**Étape 1 — Comprendre la boucle.**
L'instruction range(1, 5) fait varier $k$ de $1$ à $4$. À chaque tour, on ajoute $k^2$ au terme $u$, puis on ajoute ce nouveau terme $u$ à la somme $S$.

**Étape 2 — Dérouler les quatre tours.**
Départ : $u = 4$, $S = 0$.
Pour $k = 1$ : $u = 4 + 1 = 5$, $S = 0 + 5 = 5$.
Pour $k = 2$ : $u = 5 + 4 = 9$, $S = 5 + 9 = 14$.
Pour $k = 3$ : $u = 9 + 9 = 18$, $S = 14 + 18 = 32$.
Pour $k = 4$ : $u = 18 + 16 = 34$, $S = 32 + 34 = 66$.

**Étape 3 — Vérifier.**
Les termes ajoutés sont $u_1 = 5$, $u_2 = 9$, $u_3 = 18$ et $u_4 = 34$, et $S = 0 + 5 + 9 + 18 + 34 = 66$.

> **Conclusion.** L'appel calcul() renvoie $\boxed{66}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_0 = 1$, $u_1 = 3 \times 1 + 2 = 5$, $u_2 = 3 \times 5 + 2 = 17$ et $u_3 = 3 \times 17 + 2 = 53$. On remarque que $u_n + 1$ vaut $2, 6, 18, 54$, soit les termes $2 \times 3^n$.

**Étape 2 — Introduire une suite auxiliaire.**
Posons $v_n = u_n + 1$. Alors
$$v_{n+1} = u_{n+1} + 1 = 3u_n + 3 = 3(u_n + 1) = 3v_n.$$
La suite $(v_n)$ est donc géométrique de raison $3$ et de premier terme $v_0 = u_0 + 1 = 2$. Ainsi $v_n = 2 \times 3^n$.

**Étape 3 — Revenir à $u_n$ et vérifier.**
Comme $u_n = v_n - 1$, on obtient $u_n = 2 \times 3^n - 1$. Vérification pour $n = 2$ : $2 \times 9 - 1 = 17 = u_2$. Pour le passage de $n$ à $n+1$ : $3(2 \times 3^n - 1) + 2 = 2 \times 3^{n+1} - 1$.

> **Conclusion.** Pour tout entier naturel $n$, $u_n = \boxed{2 \times 3^n - 1}$.`,
    r`**Étape 1 — Comprendre le programme.**
La fonction part de $u_0 = 2$ et $S = u_0 = 2$. Chaque tour met à jour $u$ par $u \leftarrow 2u + 1$, puis ajoute ce nouveau terme à $S$. Après $N$ tours, $S$ vaut donc $u_0 + u_1 + \dots + u_N$.

**Étape 2 — Calculer les sommes successives.**
Pour $N = 0$ : $S = 2$.
Pour $N = 1$ : $u = 2 \times 2 + 1 = 5$, $S = 2 + 5 = 7$.
Pour $N = 2$ : $u = 2 \times 5 + 1 = 11$, $S = 7 + 11 = 18$.
Pour $N = 3$ : $u = 2 \times 11 + 1 = 23$, $S = 18 + 23 = 41$.
Pour $N = 4$ : $u = 2 \times 23 + 1 = 47$, $S = 41 + 47 = 88$.

**Étape 3 — Justifier l'unicité.**
Tous les termes sont strictement positifs, donc $S$ augmente strictement à chaque tour : une seule valeur de $N$ peut donner $88$. C'est $N = 4$.

> **Conclusion.** La valeur utilisée est $\boxed{4}$.`,
    r`**Étape 1 — Identifier ce que calcule A.**
Pour $k = 0, 1, \dots, N$, la fonction A ajoute $2k + 1$ : elle somme donc les $N + 1$ premiers entiers impairs $1, 3, 5, \dots, 2N + 1$. Leur somme vaut $1 + 3 + \dots + (2N+1) = (N+1)^2$.

**Étape 2 — Identifier ce que calcule B.**
La fonction B part de $u = 1$, ajoute $u$ à $S$, puis augmente $u$ de $2$. Les termes ajoutés sont donc $u_0 = 1$, $u_1 = 3$, ..., $u_N = 2N + 1$, avec $u_{n+1} = u_n + 2$. Ainsi B calcule bien $u_0 + \dots + u_N$ et renvoie la même somme $(N+1)^2$ que A : les propositions A et C sont vraies.

**Étape 3 — Écarter B et D.**
La fonction A renvoie $(N+1)^2$ et non $N^2$ : B est fausse. Pour $N = 4$, A et B renvoient toutes deux $1 + 3 + 5 + 7 + 9 = 25$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier naturel $N$, les deux fonctions renvoient la même valeur. » et la proposition C : « La fonction B calcule $u_0 + u_1 + \dots + u_N$ pour la suite définie par $u_0 = 1$ et $u_{n+1} = u_n + 2$. ».`,
    r`**Étape 1 — Calculer les termes jusqu'à $u_4$.**
La relation $u_{n+1} = 2u_n - 3$ donne, à partir de $u_0 = 5$ : $u_1 = 2 \times 5 - 3 = 7$, $u_2 = 2 \times 7 - 3 = 11$, $u_3 = 2 \times 11 - 3 = 19$ et $u_4 = 2 \times 19 - 3 = 35$.

**Étape 2 — Additionner les cinq termes.**
$$S_4 = 5 + 7 + 11 + 19 + 35 = 77.$$

**Étape 3 — Contrôler par la forme explicite.**
Posons $v_n = u_n - 3$. Alors $v_{n+1} = 2u_n - 6 = 2v_n$, donc $(v_n)$ est géométrique de raison $2$ avec $v_0 = 5 - 3 = 2$. Ainsi $v_n = 2 \times 2^n = 2^{n+1}$ et $u_n = 2^{n+1} + 3$. On retrouve $S_4 = (2 + 4 + 8 + 16 + 32) + 5 \times 3 = 62 + 15 = 77$.

> **Conclusion.** La somme vaut $S_4 = \boxed{77}$.`,
    r`**Étape 1 — Comprendre la boucle.**
range(N) parcourt $k = 0, 1, \dots, N-1$ : il y a $N$ tours. À chaque tour, on ajoute $u$ à $S$ puis on met $u$ à jour. La somme renvoyée est donc $S = u_0 + u_1 + \dots + u_{N-1}$.

**Étape 2 — Expliciter le terme $u_k$.**
On a $u_0 = 3$, $u_1 = 2 \times 3 - 1 = 5$, $u_2 = 2 \times 5 - 1 = 9$, $u_3 = 17$. Posons $v_k = u_k - 1$ : alors $v_0 = 2$ et $v_{k+1} = u_{k+1} - 1 = 2u_k - 2 = 2v_k$. Ainsi $v_k = 2 \times 2^k = 2^{k+1}$, d'où $u_k = 2^{k+1} + 1$.

**Étape 3 — Sommer et vérifier.**
$$S = \sum_{k=0}^{N-1} (2^{k+1} + 1) = 2(1 + 2 + \dots + 2^{N-1}) + N = 2(2^N - 1) + N = 2^{N+1} + N - 2.$$
Pour $N = 1$, la boucle ajoute seulement $u_0 = 3$ : la formule A donne $2$, B donne $6$, C donne $2$ et D donne $4 + 1 - 2 = 3$. Pour $N = 2$, on obtient $3 + 5 = 8$ et D donne $8 + 2 - 2 = 8$.

> **Conclusion.** La bonne réponse est la proposition D : « $2^{N+1}+N-2$ ».`,
    r`**Étape 1 — Identifier les termes $u_k$.**
On a $u_0 = 1 = 1^2$. Si $u_{k-1} = k^2$, alors $u_k = u_{k-1} + 2k + 1 = k^2 + 2k + 1 = (k+1)^2$. Par récurrence, pour tout $k \ge 0$, $u_k = (k+1)^2$ : $u_0 = 1$, $u_1 = 4$, $u_2 = 9$, etc.

**Étape 2 — Identifier la somme calculée.**
La variable $S$ est initialisée à $1 = u_0$, puis la boucle ajoute $u_1, u_2, \dots, u_N$. Ainsi, pour $N = 9$ :
$$S = u_0 + u_1 + \dots + u_9 = 1^2 + 2^2 + \dots + 10^2.$$

**Étape 3 — Calculer la somme des carrés.**
En additionnant terme à terme :
$$1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 + 81 + 100 = 385.$$
On peut contrôler avec la formule $\dfrac{m(m+1)(2m+1)}{6}$ pour $m = 10$ : $\dfrac{10 \times 11 \times 21}{6} = 385$.

> **Conclusion.** L'appel f(9) renvoie $\boxed{385}$.`,
    r`**Étape 1 — Dérouler le programme pour $N = 4$.**
Départ : $u = 2$, $S = 2$.
Pour $k = 1$ : $u = 3 \times 2 - 2 = 4$, $S = 2 + 4 = 6$.
Pour $k = 2$ : $u = 3 \times 4 - 2 = 10$, $S = 6 + 10 = 16$.
Pour $k = 3$ : $u = 3 \times 10 - 2 = 28$, $S = 16 + 28 = 44$.
Pour $k = 4$ : $u = 3 \times 28 - 2 = 82$, $S = 44 + 82 = 126$.
L'appel calcul(4) renvoie donc $(82, 126)$ : B est vraie, C est fausse. La valeur $44$ est celle de $S$ après l'itération $k = 3$, pas à la fin : A est fausse.

**Étape 2 — Établir la formule du terme.**
Posons $v_n = u_n - 1$. Alors $v_{n+1} = u_{n+1} - 1 = 3u_n - 3 = 3v_n$, avec $v_0 = 2 - 1 = 1$. Donc $v_n = 3^n$ et $u_n = 3^n + 1$. Vérification : $u_4 = 81 + 1 = 82$.

**Étape 3 — Établir la formule de la somme.**
Comme $S_N = u_0 + \dots + u_N$,
$$S_N = \sum_{k=0}^{N} (3^k + 1) = \dfrac{3^{N+1} - 1}{2} + (N + 1).$$
Pour $N = 4$ : $\dfrac{243 - 1}{2} + 5 = 121 + 5 = 126$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « L'appel calcul(4) renvoie le couple $(82, 126)$. » et la proposition D : « Pour tout entier naturel $N$, la fonction renvoie $u_N = 3^N + 1$ et $S_N = \dfrac{3^{N+1}-1}{2} + N + 1$. ».`,
    r`**Étape 1 — Traduire l'énoncé en suite.**
La production mensuelle vérifie $u_0 = 200$ et $u_{n+1} = u_n + 15$ : c'est une suite arithmétique de raison $15$. Sa forme explicite est $u_n = 200 + 15n$, en particulier $u_{11} = 200 + 15 \times 11 = 365$.

**Étape 2 — Écrire l'algorithme itératif.**
L'accumulateur est initialisé au premier terme, puis chaque tour met à jour le terme avant de l'ajouter :
[code]
u = 200
S = 200
for k in range(1, 12):
    u = u + 15
    S = S + u
print(S)
[/code]
La boucle effectue $11$ tours et $S$ contient $u_0 + u_1 + \dots + u_{11}$.

**Étape 3 — Calculer la somme.**
Il y a $12$ termes, du premier $u_0 = 200$ au dernier $u_{11} = 365$. Pour une suite arithmétique,
$$S_{11} = \frac{12 \times (u_0 + u_{11})}{2} = 6 \times (200 + 365) = 6 \times 565 = 3390.$$
Contrôle : $12 \times 200 + 15 \times (0 + 1 + \dots + 11) = 2400 + 15 \times 66 = 2400 + 990 = 3390$.

> **Conclusion.** La production totale sur douze mois vaut $S_{11} = \boxed{3390}$.`,
  ],
  "1re-python-p3-s1": [
    r`**Étape 1 - Traduire le rôle de la boucle.**
Tant que la condition est vraie, la boucle calcule le terme suivant. Pour que le plus petit rang $n$ tel que $u_n \ge M$ soit atteint à la sortie, il faut rester dans la boucle tant que le seuil n'est pas atteint, c'est-à-dire tant que $u < M$.

**Étape 2 - Éliminer les autres conditions.**
Avec $u > M$ ou $u \ge M$, la boucle ne s'exécute pas dès le départ lorsque $u_0 < M$, et la fonction renvoie $0$ sans avoir rien calculé. Avec $u \le M$, la boucle continue tant que $u \le M$ : si un terme vaut exactement $M$, elle calcule encore un terme et renvoie un rang trop grand.

**Étape 3 - Conclure.**
La condition correcte est $u < M$ : on sort dès que $u \ge M$, ce qui donne bien le plus petit rang cherché.

> **Conclusion.** La bonne réponse est la proposition C : $u < M$.`,
    r`**Étape 1 - Suivre les valeurs de u.**
On part de $u = 1$ et $n = 0$. Chaque passage dans la boucle double $u$ et augmente $n$ de $1$ : $u = 2$ pour $n = 1$ ; $u = 4$ pour $n = 2$ ; $u = 8$ pour $n = 3$ ; $u = 16$ pour $n = 4$.

**Étape 2 - Détecter la sortie.**
Pour $n = 4$, on a $u = 16 < 20$ : la condition de la boucle est encore vraie, donc on effectue un dernier passage qui donne $u = 32$ et $n = 5$. Alors $u = 32 \ge 20$, la condition est fausse et la boucle s'arrête.

**Étape 3 - Lire le résultat.**
La fonction renvoie la valeur courante de $n$, c'est-à-dire $5$. On vérifie que $u_4 = 16 < 20$ et $u_5 = 32 \ge 20$ : $5$ est bien le plus petit rang tel que $u_n \ge 20$.

> **Conclusion.** L'appel rang() renvoie $\boxed{5}$.`,
    r`**Étape 1 - Évaluer la condition.**
Dans une boucle qui répète tant que $u < M$, la condition est testée avant chaque passage dans le corps de la boucle. Si $u = M$, alors l'inégalité $u < M$ est fausse.

**Étape 2 - En déduire le comportement.**
La boucle s'arrête donc immédiatement dans ce cas : le corps de la boucle n'est pas exécuté. Par exemple, avec $u = 5$ et $M = 5$, la condition $5 < 5$ est fausse et aucun calcul n'a lieu.

**Étape 3 - Répondre.**
L'affirmation est donc fausse : c'est précisément l'égalité $u = M$ qui provoque la sortie de la boucle.

> **Conclusion.** Réponse : « faux ».`,
    r`**Étape 1 - Premier passage.**
On a $n = 0$ et $u = 5$. La condition $u > 1$ est vraie ($5 > 1$), donc on exécute le corps : $u = 5 - 2 = 3$ et $n = 1$.

**Étape 2 - Deuxième passage.**
La condition $u > 1$ reste vraie car $3 > 1$ : on obtient $u = 3 - 2 = 1$ et $n = 2$.

**Étape 3 - Test de sortie.**
Maintenant $u = 1$, et la condition $1 > 1$ est fausse. La boucle s'arrête donc avec $n = 2$. Attention au piège : la valeur $u = 1$ n'est pas strictement supérieure à $1$.

> **Conclusion.** La bonne réponse est la proposition B : $2$.`,
    r`**Étape 1 - Identifier la suite.**
La suite $(u_n)$ est arithmétique de raison $4$ et de premier terme $u_0 = 0$, donc $u_n = 4n$. La boucle calcule successivement $u_1 = 4$, $u_2 = 8$, et s'arrête dès que $u_n \ge 100$.

**Étape 2 - Résoudre l'inégalité.**
On cherche le plus petit entier $n$ tel que $4n \ge 100$, c'est-à-dire $n \ge 25$. L'entier $n = 25$ convient, et $n = 24$ donne $u_{24} = 96 < 100$.

**Étape 3 - Vérifier le déroulement.**
Après $24$ passages, $u = 96 < 100$ : la condition est encore vraie, donc la boucle effectue un passage supplémentaire et obtient $u = 100$ et $n = 25$. Alors $100 < 100$ est faux et la boucle s'arrête.

> **Conclusion.** À la sortie de la boucle, on obtient $\boxed{25}$.`,
    r`**Étape 1 - Analyser les deux premières affirmations.**
La proposition A est vraie : la condition $u < M$ est évaluée avant chaque passage ; si $u = M$, elle est fausse et le corps n'est pas exécuté. La proposition B est vraie aussi : pour obtenir le plus petit $n$ tel que $u_n > M$, on reste dans la boucle tant que $u \le M$ ; la boucle s'arrête alors au premier terme strictement supérieur à $M$.

**Étape 2 - Étudier la terminaison.**
La proposition C est vraie : une suite strictement croissante et non majorée dépasse n'importe quel seuil $M$ à partir d'un certain rang, donc la boucle s'arrête après un nombre fini d'itérations.

**Étape 3 - Réfuter la dernière affirmation.**
La proposition D est fausse : si $(u_n)$ est majorée par $10$, alors $u_n \le 10 < 100$ pour tout $n$, la condition $u < 100$ reste toujours vraie et la boucle ne s'arrête jamais.

> **Conclusion.** Les bonnes réponses sont la proposition A, la proposition B et la proposition C.`,
    r`**Étape 1 - Comprendre la suite.**
La suite géométrique $(v_n)$ de raison $0{,}8$ est strictement décroissante et positive : $v_0 = 1$, $v_1 = 0{,}8$, $v_2 = 0{,}64$, etc. Elle finit par passer sous $0{,}1$, donc la recherche a bien une solution.

**Étape 2 - Choisir la condition.**
On veut le plus petit $n$ tel que $v_n \le 0{,}1$. Il faut donc rester dans la boucle tant que $v > 0{,}1$ : dès que $v \le 0{,}1$, la condition devient fausse et la boucle s'arrête sur le bon rang.

**Étape 3 - Écarter les autres options.**
Avec $v < 0{,}1$, ou $v \le 0{,}1$, la condition est fausse dès le départ puisque $v_0 = 1$, et la boucle ne s'exécute jamais. Avec $v \ge 0{,}1$, la boucle continue encore lorsque $v = 0{,}1$ exactement et peut dépasser le rang cherché.

> **Conclusion.** La bonne réponse est la proposition C : $v > 0{,}1$.`,
    r`**Étape 1 - Déterminer le terme général.**
On a $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. Posons $v_n = u_n + 1$ : alors $v_{n+1} = 2u_n + 2 = 2v_n$ et $v_0 = 2$, donc $v_n = 2^{n+1}$ et $u_n = 2^{n+1} - 1$.

**Étape 2 - Chercher le rang de sortie.**
La boucle continue tant que $u \le 2000$, donc elle s'arrête au premier terme strictement supérieur à $2000$. Or $u_9 = 2^{10} - 1 = 1023 \le 2000$ et $u_{10} = 2^{11} - 1 = 2047 > 2000$.

**Étape 3 - Relier au compteur n.**
Le compteur $n$ est égal au rang du terme courant : à la sortie, $u$ vaut $u_{10} = 2047$ et $n$ vaut $10$.

> **Conclusion.** On obtient $\boxed{10}$.`,
    r`**Étape 1 - Exprimer le terme général.**
La suite est arithmétique de raison $5$ et de premier terme nul : $u_n = 5n$. La condition d'arrêt est $u_n \ge 915$.

**Étape 2 - Résoudre l'inéquation.**
L'inégalité $5n \ge 915$ équivaut à $n \ge 183$. Le plus petit entier qui convient est donc $n = 183$.

**Étape 3 - Contrôler les rangs voisins.**
Pour $n = 182$, $u_{182} = 5 \times 182 = 910 < 915$ : la boucle continue. Pour $n = 183$, $u_{183} = 915 \ge 915$ : la boucle s'arrête. Le rang $183$ est bien le premier à atteindre le seuil.

> **Conclusion.** La valeur cherchée est $\boxed{183}$.`,
    r`**Étape 1 - Reconnaître une suite géométrique.**
Pour tout $n$, $u_n = 2^{n+1}$. Les premiers termes sont $u_0 = 2$, $u_1 = 4$, $u_2 = 8$, $u_3 = 16$, $u_4 = 32$, $u_5 = 64$, $u_6 = 128$ et $u_7 = 256$.

**Étape 2 - Repérer le franchissement.**
On cherche le plus petit $n$ tel que $u_n > 200$. Or $u_6 = 128 \le 200$ : le rang $6$ ne convient pas. En revanche $u_7 = 256 > 200$, donc le rang $7$ convient.

**Étape 3 - Écarter les autres valeurs.**
Les rangs $8$ et $9$ donnent des termes encore plus grands, mais ce ne sont pas les plus petits rangs possibles. La suite étant strictement croissante, le plus petit rang est bien $7$.

> **Conclusion.** La bonne réponse est la proposition B : $7$.`,
    r`**Étape 1 - Somme des premiers impairs.**
Après $k$ passages dans la boucle, on a ajouté les $k$ premiers nombres impairs $1, 3, 5, \dots, 2k-1$ et $n = k$. Leur somme vaut $S = k^2$.

**Étape 2 - Chercher le seuil.**
La boucle s'arrête dès que $S \ge 100$, c'est-à-dire $k^2 \ge 100$. Le plus petit entier $k$ tel que $k^2 \ge 100$ est $k = 10$, car $9^2 = 81 < 100$ et $10^2 = 100$.

**Étape 3 - Vérifier le déroulement.**
Pour $n = 9$, $S = 81 < 100$ : la condition est encore vraie et la boucle exécute un passage supplémentaire : $n = 10$ et $S = 81 + 19 = 100$. La condition $100 < 100$ est fausse, la boucle s'arrête et $n$ vaut bien $10$.

> **Conclusion.** À la sortie de la boucle, $n = \boxed{10}$.`,
    r`**Étape 1 - Suivre la variable u.**
La boucle soustrait $4$ à $u$ à chaque passage, tant que $u > 50$ et $n < 10$. Après $k$ passages (pour $k \le 10$), on a donc $u = 100 - 4k$ et $n = k$.

**Étape 2 - Examiner les deux conditions d'arrêt.**
Pour $k = 10$, $u = 100 - 40 = 60 > 50$ : la première condition est encore vraie. En revanche $n = 10$ ne vérifie plus $n < 10$. La seconde condition arrête donc la boucle au bout de $10$ passages, avec $u = 60$.

**Étape 3 - Lire le retour de la fonction.**
À la sortie, $u = 60$ n'est pas inférieur ou égal à $50$, donc le test final est faux : la fonction exécute l'instruction return -1. Le seuil $50$ n'a pas été atteint dans la limite fixée.

> **Conclusion.** La fonction renvoie $\boxed{-1}$.`,
    r`**Étape 1 - Calculer les premiers termes.**
Ici $u_0 = 1$ et $u_{n+1} = 2u_n + 1$, donc $u_{n+1} + 1 = 2(u_n + 1)$ : comme $u_0 + 1 = 2$, on a $u_n + 1 = 2^{n+1}$, soit $u_n = 2^{n+1} - 1$. La suite est strictement croissante et tend vers $+\infty$.

**Étape 2 - Vérifier les propositions A et C.**
Pour $M = 1000$ : $u_9 = 2^{10} - 1 = 1023 > 1000$ et $u_8 = 511 \le 1000$. La boucle s'arrête à $n = 9$, donc A est vraie ; le dernier terme calculé vaut bien $1023$, donc C est vraie.

**Étape 3 - Vérifier B et D.**
Pour $M = 1$ : $u_0 = 1 \le 1$ déclenche un premier passage, $u = 3$ et $n = 1$, puis la boucle s'arrête : rang(1) renvoie $1$ et non $0$, donc B est fausse. Pour tout réel $M \ge 1$, la boucle s'arrête au premier $n$ tel que $u_n > M$ car la suite est strictement croissante : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A, la proposition C et la proposition D.`,
    r`**Étape 1 - Modéliser le capital.**
Chaque année, le capital est multiplié par $1{,}05$ : $C_n = 1000 \times 1{,}05^n$. On cherche le plus petit entier $n$ tel que $C_n > 1500$, c'est-à-dire $1{,}05^n > 1{,}5$.

**Étape 2 - Encadrer par des calculs successifs.**
En multipliant pas à pas par $1{,}05$ : $C_7 \approx 1407{,}10$, $C_8 \approx 1477{,}46$ et $C_9 \approx 1551{,}33$. Plus précisément, $1{,}05^8 \approx 1{,}4775 < 1{,}5$ et $1{,}05^9 \approx 1{,}5513 > 1{,}5$.

**Étape 3 - Conclure sur le rang.**
Pour $n = 8$, le capital est encore inférieur à $1500$ euros ; pour $n = 9$, il dépasse $1500$ euros. Le plus petit rang cherché est donc $9$.

> **Conclusion.** La plus petite valeur convenable est $\boxed{9}$.`,
    r`**Étape 1 - Interpréter la variable u.**
À chaque passage, $n$ augmente de $1$ puis $u$ augmente de la nouvelle valeur de $n$. Après $k$ passages, $n = k$ et $u = 1 + 2 + \dots + k = \frac{k(k+1)}{2}$.

**Étape 2 - Trouver le rang de sortie.**
La boucle continue tant que $u < 220$. Pour $k = 20$, $u = \frac{20 \times 21}{2} = 210 < 220$ : un passage supplémentaire a lieu. Il donne $n = 21$ puis $u = 210 + 21 = 231 \ge 220$, donc la boucle s'arrête.

**Étape 3 - Écarter les distracteurs.**
La valeur $20$ correspond à $u = 210$, encore sous le seuil. La valeur $22$ serait obtenue si l'on ajoutait $22$ au lieu de $21$, et $231$ est la valeur finale de $u$, non celle de $n$.

> **Conclusion.** La bonne réponse est la proposition A : $21$.`,
    r`**Étape 1 - Identifier la valeur de u.**
La suite est géométrique de raison $2$ avec $u_0 = 1$, donc $u_n = 2^n$. Après $k$ passages, la variable $u$ vaut $2^k$ et $n$ vaut $k$.

**Étape 2 - Comparer les puissances de 2 au seuil.**
La boucle s'arrête au premier $k$ tel que $2^k > 4\,000\,000\,000$. On utilise les valeurs de référence $2^{10} = 1024$ et $2^{30} \approx 1{,}0737 \times 10^9$. Alors $2^{31} = 2 \times 2^{30} \approx 2{,}147 \times 10^9 \le 4 \times 10^9$ et $2^{32} \approx 4{,}295 \times 10^9 > 4 \times 10^9$.

**Étape 3 - Conclure.**
Après $31$ passages, $u = 2^{31} \le 4 \times 10^9$, donc la boucle continue. Le passage suivant donne $u = 2^{32} > 4 \times 10^9$ et $n = 32$ : la boucle s'arrête.

> **Conclusion.** On obtient $n = \boxed{32}$.`,
    r`**Étape 1 - Reconnaître la suite géométrique.**
On a $v_n = 0{,}8^n$. La boucle continue tant que $v \ge 0{,}001$ et s'arrête donc au premier entier $n$ tel que $v_n < 0{,}001$.

**Étape 2 - Encadrer v autour du seuil.**
Par calculs successifs : $0{,}8^{10} \approx 0{,}10737$, $0{,}8^{20} \approx 0{,}011529$ et $0{,}8^{30} \approx 0{,}001238 \ge 0{,}001$. Donc $v_{30} \ge 0{,}001$ et la boucle effectue encore un passage. On obtient $n = 31$ et $v_{31} = 0{,}8 \times 0{,}001238 \approx 0{,}000990 < 0{,}001$.

**Étape 3 - Vérifier les autres propositions.**
La valeur $30$ correspond à un terme encore supérieur au seuil. Pour $n \le 30$, $v_n \ge v_{30} \ge 0{,}001$ car la suite est décroissante : aucun rang plus petit que $31$ ne convient. Le rang $32$ convient aussi mais n'est pas le plus petit.

> **Conclusion.** La bonne réponse est la proposition D : $31$.`,
    r`**Étape 1 - Identifier la somme calculée.**
Le programme ajoute successivement $1^2$, $2^2$, ..., $n^2$ et s'arrête dès que $S \ge 30000$. On sait que $S_n = 1^2 + 2^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}$.

**Étape 2 - Encadrer le seuil par deux valeurs voisines.**
Pour $n = 44$ : $S_{44} = \frac{44 \times 45 \times 89}{6} = 29370 < 30000$. Pour $n = 45$ : $S_{45} = \frac{45 \times 46 \times 91}{6} = 31395 \ge 30000$.

**Étape 3 - Conclure sur la valeur de n.**
Après le passage correspondant à $n = 44$, la somme vaut $29370 < 30000$, donc la boucle effectue un passage de plus : $n$ devient $45$ et $S$ devient $31395$, puis la condition $S < 30000$ est fausse. La boucle s'arrête donc avec $n = 45$.

> **Conclusion.** À la sortie de la boucle, $n = \boxed{45}$.`,
    r`**Étape 1 - Étudier la suite.**
On a $u_{n+1} = \frac{1}{2}u_n + 1$. Le point fixe de la relation est $2$ : en posant $w_n = u_n - 2$, on obtient $w_{n+1} = \frac{1}{2}w_n$ avec $w_0 = -2$, donc $w_n = -2 \times \left(\frac{1}{2}\right)^n = -2^{1-n}$ et $u_n = 2 - 2^{1-n}$.

**Étape 2 - Vérifier les propositions A et B.**
La formule $u_n = 2 - 2^{1-n}$ est exacte, donc B est vraie. De plus $u_{n+1} - u_n = 2^{1-n} - 2^{-n} = 2^{-n} > 0$ et $u_n < 2$ pour tout $n$ : la suite est strictement croissante et majorée par $2$, donc A est vraie.

**Étape 3 - Vérifier le seuil.**
$u_4 = 2 - 2^{-3} = 2 - 0{,}125 = 1{,}875 < 1{,}9$ et $u_5 = 2 - 2^{-4} = 1{,}9375 \ge 1{,}9$. Le plus petit rang est donc $n = 5$, donc C est vraie et D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A, la proposition B et la proposition C.`,
    r`**Étape 1 - Comparer u à 0,999.**
Pour tout $n \ge 0$, $u_n = \frac{n}{n+1} = 1 - \frac{1}{n+1}$. L'inégalité $u_n \le 0{,}999$ équivaut à $1 - \frac{1}{n+1} \le 0{,}999$, c'est-à-dire $\frac{1}{n+1} \ge 0{,}001$, soit encore $n + 1 \le 1000$, donc $n \le 999$.

**Étape 2 - Lire la condition de la boucle.**
La boucle continue tant que $u \le 0{,}999$. Pour $n = 999$, $u = \frac{999}{1000} = 0{,}999$ : la condition est encore vraie et un passage supplémentaire est effectué. Il donne $n = 1000$ et $u = \frac{1000}{1001} > 0{,}999$.

**Étape 3 - Identifier la sortie.**
Alors la condition $u \le 0{,}999$ devient fausse et la boucle s'arrête avec $n = 1000$. C'est le piège de l'inégalité non stricte : avec un seuil strict, la valeur $999$ ne suffit pas.

> **Conclusion.** La bonne réponse est la proposition D : $1000$.`,
  ],
  "1re-python-p3-s2": [
    r`**Étape 1 — Appliquer la définition.**
La factorielle $5!$ est le produit de tous les entiers de $1$ à $5$ :
$$5! = 1 \times 2 \times 3 \times 4 \times 5.$$

**Étape 2 — Effectuer le produit.**
On calcule successivement $1 \times 2 = 2$, puis $2 \times 3 = 6$, puis $6 \times 4 = 24$ et enfin $24 \times 5 = 120$. Ainsi $5! = 120$.

**Étape 3 — Éliminer les distracteurs.**
La somme $1 + 2 + 3 + 4 + 5$ vaut $15$ et ne donne pas la factorielle. La valeur $24$ est $4!$ et $720$ est $6!$. La seule valeur correcte est donc $120$.

> **Conclusion.** La bonne réponse est la proposition C : « $120$ ».`,
    r`**Étape 1 — Calculer chaque factorielle.**
On a $6! = 1 \times 2 \times 3 \times 4 \times 5 \times 6 = 720$ et $4! = 1 \times 2 \times 3 \times 4 = 24$.

**Étape 2 — Diviser.**
$$\dfrac{6!}{4!} = \dfrac{720}{24} = 30.$$

**Étape 3 — Vérification par simplification.**
Dans le quotient, les facteurs communs $1$, $2$, $3$ et $4$ se simplifient : il reste $5 \times 6 = 30$. Les deux méthodes donnent le même résultat.

> **Conclusion.** Le quotient vaut $\boxed{30}$.`,
    r`**Étape 1 — Rappeler la définition.**
Pour $n \ge 1$, $n! = 1 \times 2 \times \cdots \times n$. Pour $n = 0$, il n'y a aucun facteur à multiplier : le produit est vide.

**Étape 2 — Donner la convention.**
Par convention, le produit vide vaut $1$, l'élément neutre de la multiplication. On pose donc $0! = 1$. Cette convention rend cohérent le dénombrement, car il y a une seule façon d'ordonner une liste vide.

**Étape 3 — Répondre à la question.**
L'affirmation proposée dit que $0! = 0$, ce qui est faux : la valeur correcte est $1$.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Rappeler le rôle de l'accumulateur.**
Dans un accumulateur multiplicatif, $P$ contient le produit des entiers déjà parcourus. Avant la première multiplication, il doit contenir l'élément neutre de la multiplication, à savoir $1$.

**Étape 2 — Écarter les autres initialisations.**
Si $P = 0$, alors la première multiplication donne $0 \times k = 0$ et $P$ reste nul jusqu'à la fin : $0$ absorbe la multiplication. Si $P = n$, le produit dépend de $n$ et ne vaut pas $n!$ ; avec $P = -1$, le signe est faux.

**Étape 3 — Vérifier avec $P = 1$.**
La boucle multiplie $P$ par $2$, $3$, $\ldots$, $n$, donc $P = 1 \times 2 \times \cdots \times n = n!$. Pour $n = 0$ ou $n = 1$, la boucle ne s'exécute pas et $P$ reste égal à $1$, ce qui est correct.

> **Conclusion.** La bonne réponse est la proposition B : « $P = 1$ ».`,
    r`**Étape 1 — Calculer chaque factorielle.**
On a $5! = 120$, $3! = 1 \times 2 \times 3 = 6$ et $4! = 1 \times 2 \times 3 \times 4 = 24$.

**Étape 2 — Respecter les priorités opératoires.**
La multiplication se fait avant la soustraction :
$$3! \times 4! = 6 \times 24 = 144,$$
puis
$$5! - 3! \times 4! = 120 - 144 = -24.$$

**Étape 3 — Vérifier le signe.**
Comme $144 > 120$, la différence est négative et vaut bien $-24$. On peut aussi écrire $120 - 144 = -(144 - 120) = -24$.

> **Conclusion.** On obtient $\boxed{-24}$.`,
    r`**Étape 1 — Identifier les valeurs prises par k.**
En Python, range(2, 6) énumère les entiers à partir de $2$ jusqu'à $6$ exclu, soit $k = 2, 3, 4, 5$.

**Étape 2 — Dérouler la boucle.**
La variable $P$ est initialisée à $1$, puis multipliée par chaque valeur de $k$ :
- $k = 2$ : $P = 1 \times 2 = 2$ ;
- $k = 3$ : $P = 2 \times 3 = 6$ ;
- $k = 4$ : $P = 6 \times 4 = 24$ ;
- $k = 5$ : $P = 24 \times 5 = 120$.

**Étape 3 — Éliminer les distracteurs.**
La valeur $24$ correspond à un arrêt à $k = 4$, $720$ est $6!$ et $10$ est la somme $1 + 2 + 3 + 4$. À la fin de l'exécution, $P$ vaut $120$.

> **Conclusion.** La bonne réponse est la proposition A : « $120$ ».`,
    r`**Étape 1 — Modéliser le problème.**
Aligner $4$ livres distincts, c'est choisir l'ordre dans lequel ils apparaissent : premier livre, deuxième, troisième, quatrième. Deux ordres différents donnent deux alignements différents.

**Étape 2 — Compter les possibilités.**
Il y a $4$ choix pour la première place, $3$ pour la deuxième, $2$ pour la troisième et $1$ pour la dernière :
$$4 \times 3 \times 2 \times 1 = 4! = 24.$$

**Étape 3 — Vérifier.**
La factorielle $4!$ mesure le nombre de façons d'ordonner $4$ objets distincts. On retrouve bien $4! = 24$ alignements.

> **Conclusion.** Il y a $\boxed{24}$ alignements possibles.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
On a $2! = 1 \times 2 = 2$, donc A est vraie. Le cours donne la valeur $10! = 3\,628\,800$, donc B est vraie.

**Étape 2 — Réfuter la proposition C.**
Un accumulateur multiplicatif s'initialise à $1$, et non à $0$. Avec $P = 0$, la première multiplication donne $0$ et le produit reste nul : C est fausse.

**Étape 3 — Réfuter la proposition D.**
On calcule $5! = 1 \times 2 \times 3 \times 4 \times 5 = 120$, et non $110$ : D est fausse. Les seules affirmations vraies sont donc A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2! = 2$ » et la proposition B : « $10! = 3\,628\,800$ ».`,
    r`**Étape 1 — Écrire le numérateur.**
Pour $n \ge 2$, on peut développer $n!$ jusqu'aux deux derniers facteurs :
$$n! = 1 \times 2 \times \cdots \times (n-2) \times (n-1) \times n.$$

**Étape 2 — Simplifier par $(n-2)!$.**
Le dénominateur est $(n-2)! = 1 \times 2 \times \cdots \times (n-2)$. En simplifiant les facteurs communs, il reste :
$$\dfrac{n!}{(n-2)!} = (n-1) \times n = n(n-1).$$

**Étape 3 — Développer et vérifier.**
On développe $n(n-1) = n^2 - n$. Pour $n = 3$, le quotient vaut $\dfrac{3!}{1!} = 6$ et $3^2 - 3 = 6$. Pour $n = 2$, il vaut $\dfrac{2!}{0!} = 2$ et $2^2 - 2 = 2$.

> **Conclusion.** L'expression développée cherchée est $\boxed{n^2-n}$.`,
    r`**Étape 1 — Analyser la proposition A.**
Par définition, $(n+1)! = 1 \times 2 \times \cdots \times n \times (n+1) = n! \times (n+1)$. La proposition A est vraie pour tout $n \ge 1$.

**Étape 2 — Réfuter la proposition B.**
Prenons $n = 2$ : $(n+1)! = 3! = 6$, tandis que $n! + (n+1) = 2 + 3 = 5$. L'égalité est fausse : une factorielle se calcule par multiplications successives, pas par additions.

**Étape 3 — Vérifier les propositions C et D.**
La proposition C est l'égalité de A avec $n = 5$ : $6! = 6 \times 5! = 6 \times 120 = 720$, elle est vraie. Pour D, $0! + 1! = 1 + 1 = 2$ et $2! = 2$, elle est vraie aussi.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(n+1)! = (n+1) \times n!$ pour tout $n \ge 1$. », la proposition C : « $6! = 6 \times 5!$ » et la proposition D : « $0! + 1! = 2!$ ».`,
    r`**Étape 1 — Comprendre la boucle.**
En Python, range(1, n) parcourt les entiers de $1$ inclus à $n$ exclu, soit $k = 1, 2, \ldots, n-1$. La fonction multiplie donc $P$ par tous ces entiers.

**Étape 2 — Calculer pour n = 5.**
Pour $n = 5$, les valeurs de $k$ sont $1, 2, 3, 4$. En partant de $P = 1$ :
$P = 1 \times 1 = 1$, puis $P = 1 \times 2 = 2$, puis $P = 2 \times 3 = 6$, puis $P = 6 \times 4 = 24$. La fonction renvoie $24$.

**Étape 3 — Interpréter et éliminer les distracteurs.**
Cette fonction calcule $(n-1)!$ et non $n!$ : $120$ est $5!$, donc la borne $n$ n'est pas atteinte. La valeur $5$ est seulement $n$, et $0$ ne correspond à rien ici puisque la boucle s'exécute bien.

> **Conclusion.** La bonne réponse est la proposition C : « $24$ ».`,
    r`**Étape 1 — Remplacer les factorielles.**
On a $1! = 1$, $2! = 2$, $3! = 6$ et $4! = 24$. La somme s'écrit donc :
$$S = 1 + 1 + \dfrac{1}{2} + \dfrac{1}{6} + \dfrac{1}{24}.$$

**Étape 2 — Réduire au même dénominateur.**
Le dénominateur commun est $24$ :
$$S = \dfrac{24 + 24 + 12 + 4 + 1}{24} = \dfrac{65}{24}.$$

**Étape 3 — Donner l'arrondi au millième.**
La division donne $65 \div 24 = 2.708333\ldots$ Le chiffre des millièmes est $8$ et le chiffre suivant est $3$, donc on conserve $2.708$ par défaut. La valeur exacte est $\dfrac{65}{24}$.

> **Conclusion.** L'arrondi au millième de $S$ est $\boxed{2.708}$.`,
    r`**Étape 1 — Analyser la proposition A.**
En Python, les entiers ont une taille arbitraire : ils ne sont pas limités à un nombre fixe de bits. Le calcul de $100!$ est donc exact. La proposition A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Le cours indique $20! \approx 2{,}43 \times 10^{18}$, donc B est vraie. Les flottants usuels atteignent au mieux environ $1{,}8 \times 10^{308}$ ; comme $171!$ dépasse cette limite, sa conversion en flottant échoue : C est vraie.

**Étape 3 — Réfuter la proposition D.**
Ce sont les entiers qui ont une taille arbitraire, pas les flottants. Ces derniers sont limités à environ $1{,}8 \times 10^{308}$, donc $171!$ n'y est pas représenté exactement : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « En Python, $100!$ se calcule exactement car les entiers ont une taille arbitraire. », la proposition B : « $20! \approx 2{,}43 \times 10^{18}$. » et la proposition C : « Convertir $171!$ en flottant dépasse la capacité des flottants usuels. »`,
    r`**Étape 1 — Comprendre les deux accumulateurs.**
La variable $P$ accumule les produits successifs $1 \times 2 \times \cdots \times k = k!$ et la variable $S$ additionne ces produits. Dans la boucle, $P$ est modifié avant $S$, donc $S$ reçoit la nouvelle valeur de $P$.

**Étape 2 — Dérouler la boucle pour n = 5.**
La boucle utilise $k = 2, 3, 4, 5$ :
- $k = 2$ : $P = 1 \times 2 = 2$, puis $S = 0 + 2 = 2$ ;
- $k = 3$ : $P = 2 \times 3 = 6$, puis $S = 2 + 6 = 8$ ;
- $k = 4$ : $P = 6 \times 4 = 24$, puis $S = 8 + 24 = 32$ ;
- $k = 5$ : $P = 24 \times 5 = 120$, puis $S = 32 + 120 = 152$.

**Étape 3 — Vérifier le résultat.**
La fonction renvoie la somme $2! + 3! + 4! + 5! = 2 + 6 + 24 + 120 = 152$.

> **Conclusion.** L'appel $calcul(5)$ renvoie $\boxed{152}$.`,
    r`**Étape 1 — Développer le numérateur.**
Pour $n \ge 1$, le produit $(n+2)!$ contient tous les facteurs de $n!$, puis les deux facteurs suivants :
$$(n+2)! = n! \times (n+1) \times (n+2).$$

**Étape 2 — Simplifier par $n!$.**
En divisant les deux membres par $n!$, on obtient :
$$\dfrac{(n+2)!}{n!} = (n+1)(n+2).$$

**Étape 3 — Développer et vérifier.**
On développe : $(n+1)(n+2) = n^2 + 2n + n + 2 = n^2 + 3n + 2$. Pour $n = 1$, le quotient vaut $\dfrac{3!}{1!} = 6$ et $1^2 + 3 \times 1 + 2 = 6$. Pour $n = 2$, il vaut $\dfrac{4!}{2!} = 12$ et $4 + 6 + 2 = 12$.

> **Conclusion.** L'expression développée cherchée est $\boxed{n^2+3n+2}$.`,
    r`**Étape 1 — Compter tous les alignements.**
Les $5$ livres sont distincts : il y a $5! = 120$ façons de les aligner au total.

**Étape 2 — Compter les alignements interdits.**
Si le dictionnaire occupe la première place, les $4$ autres livres se répartissent de $4! = 24$ façons. S'il occupe la dernière place, il y a encore $4! = 24$ façons. Ces deux cas sont disjoints, donc $24 + 24 = 48$ alignements placent le dictionnaire à une extrémité.

**Étape 3 — Soustraire et vérifier autrement.**
Il reste $120 - 48 = 72$ alignements acceptables. Autre méthode : le dictionnaire occupe l'une des $3$ places centrales, puis les $4$ autres livres se placent de $4! = 24$ façons, soit $3 \times 24 = 72$.

> **Conclusion.** Le nombre d'alignements cherché est $\boxed{72}$.`,
    r`**Étape 1 — Transformer chaque terme.**
Pour tout entier $k \ge 1$, on a $(k+1)! = (k+1) \times k! = k \times k! + k!$. En isolant $k \times k!$ :
$$k \times k! = (k+1)! - k!.$$

**Étape 2 — Sommer et télescoper.**
En sommant pour $k = 1, 2, \ldots, 10$ :
$$S = (2! - 1!) + (3! - 2!) + \cdots + (11! - 10!).$$
Les termes s'annulent deux à deux : il reste $S = 11! - 1!$.

**Étape 3 — Calculer $11!$.**
On sait que $10! = 3\,628\,800$, donc $11! = 11 \times 3\,628\,800 = 39\,916\,800$. Ainsi
$$S = 39\,916\,800 - 1 = 39\,916\,799.$$

**Étape 4 — Vérifier sur un petit cas.**
Pour $n = 3$, la formule donne $4! - 1 = 23$ et le calcul direct donne $1 \times 1 + 2 \times 2 + 3 \times 6 = 1 + 4 + 18 = 23$.

> **Conclusion.** La somme vaut $\boxed{39916799}$.`,
    r`**Étape 1 — Étudier les factorielles à partir de $5!$.**
Pour $k \ge 5$, le produit $k! = 1 \times 2 \times \cdots \times k$ contient les facteurs $2$ et $5$, donc il est multiple de $10$. Ainsi $5!, 6!, \ldots, 10!$ se terminent tous par le chiffre $0$.

**Étape 2 — Calculer les termes restants.**
Les seuls termes qui influencent le chiffre des unités sont donc les quatre premiers :
$$1! + 2! + 3! + 4! = 1 + 2 + 6 + 24 = 33.$$

**Étape 3 — Lire le chiffre des unités.**
Le chiffre des unités de $33$ est $3$. Les propositions $0$, $1$ et $5$ ne correspondent pas : $0$ oublierait les quatre premiers termes.

> **Conclusion.** La bonne réponse est la proposition D : « $3$ ».`,
    r`**Étape 1 — Identifier la somme calculée.**
Après la mise à jour de $P$ au rang $k$, on a $P = k!$, et $S$ augmente de $1/k!$. Comme $S$ part de $1$, la fonction renvoie $1 + \dfrac{1}{1!} + \dfrac{1}{2!} + \cdots + \dfrac{1}{n!}$.

**Étape 2 — Calculer les valeurs successives.**
- $n = 1$ : $S = 2$ ;
- $n = 2$ : $S = 2.5$ ;
- $n = 3$ : $S = 2 + \dfrac{1}{2} + \dfrac{1}{6} = \dfrac{8}{3} \approx 2.667$ ;
- $n = 4$ : $S = \dfrac{8}{3} + \dfrac{1}{24} = \dfrac{65}{24} \approx 2.708$ ;
- $n = 5$ : $S = \dfrac{65}{24} + \dfrac{1}{120} = \dfrac{163}{60} \approx 2.717$ ;
- $n = 6$ : $S = \dfrac{163}{60} + \dfrac{1}{720} = \dfrac{1957}{720} \approx 2.71806$.

**Étape 3 — Conclure sur le seuil.**
Pour $n = 5$, $S \approx 2.717 < 2{,}718$ ; pour $n = 6$, $S \approx 2.71806 > 2{,}718$. Comme la somme ne fait qu'augmenter avec $n$, le plus petit entier convenable est $n = 6$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{6}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
On a $u_1 = \dfrac{1}{2} = 0.5$, $u_2 = \dfrac{2}{4} = 0.5$, $u_3 = \dfrac{6}{8} = 0.75$, $u_4 = \dfrac{24}{16} = 1.5$ et $u_5 = \dfrac{120}{32} = 3.75$.

**Étape 2 — Poursuivre le calcul.**
$u_6 = \dfrac{720}{64} = 11.25$, $u_7 = \dfrac{5\,040}{128} = 39.375$ et $u_8 = \dfrac{40\,320}{256} = 157.5$.

**Étape 3 — Comparer au seuil et justifier.**
On a $u_7 = 39.375 < 100$ et $u_8 = 157.5 > 100$. De plus,
$$\dfrac{u_{n+1}}{u_n} = \dfrac{(n+1)!}{2^{n+1}} \times \dfrac{2^n}{n!} = \dfrac{n+1}{2}.$$
Pour $n \ge 2$, ce rapport est supérieur ou égal à $1.5$, donc la suite est croissante à partir de $u_2$ : après avoir dépassé $100$, elle reste au-dessus de $100$.

**Étape 4 — Conclure.**
Comme $u_7 < 100$ et $u_8 > 100$, le plus petit entier $n$ tel que $u_n > 100$ est $n = 8$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
  ],
  "1re-python-p3-s3": [
    r`**Étape 1 — Calculer les termes successifs.**
On part de $F_0 = 0$ et $F_1 = 1$, puis chaque terme est la somme des deux précédents :
$$F_2 = 1,\quad F_3 = 2,\quad F_4 = 3,\quad F_5 = 5,\quad F_6 = 8.$$
**Étape 2 — Éliminer les autres propositions.**
$5$ est $F_5$ (proposition A) et $13$ est $F_7$ (proposition C) : ce sont des termes voisins, mais pas $F_6$. La valeur $6$ (proposition D) n'apparaît jamais dans la suite. Seule la proposition B donne $F_6 = 8$, ce que l'on vérifie : $F_4 + F_5 = 3 + 5 = 8$.
> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Écrire les premiers termes.**
De proche en proche : $F_2 = 1$, $F_3 = 2$, $F_4 = 3$, $F_5 = 5$, $F_6 = 8$, $F_7 = 13$.
**Étape 2 — Aller jusqu'au rang 9.**
On poursuit avec $F_8 = F_7 + F_6 = 13 + 8 = 21$, puis $F_9 = F_8 + F_7 = 21 + 13 = 34$.
**Étape 3 — Vérification.**
Le programme fibonacci(9) exécute $9$ fois l'affectation $a, b = b, a + b$ à partir de $a = 0$ et $b = 1$ : à la fin, $a$ contient bien $F_9 = 34$ (et $b$ contient $F_{10} = 55$).
> **Conclusion.** Le neuvième terme de la suite vaut $\boxed{34}$.`,
    r`**Étape 1 — Appliquer la règle pas à pas.**
$12$ est pair donc $u_1 = 6$, puis $u_2 = 3$. Le terme $3$ est impair donc $u_3 = 3 \times 3 + 1 = 10$, puis $u_4 = 5$, $u_5 = 16$, $u_6 = 8$, $u_7 = 4$, $u_8 = 2$ et $u_9 = 1$.
**Étape 2 — Compter les étapes.**
La suite est $12, 6, 3, 10, 5, 16, 8, 4, 2, 1$ : il y a $9$ passages d'un terme au suivant, donc $9$ étapes avant d'atteindre $1$. C'est exactement le nombre renvoyé par le compteur etapes de la fonction syracuse.
**Étape 3 — Vérification.**
On contrôle les divisions : $12/2 = 6$, $10/2 = 5$, $16/2 = 8$, $8/2 = 4$, $4/2 = 2$, $2/2 = 1$, ainsi que les deux passages par la règle des impairs : $3 \times 3 + 1 = 10$ et $3 \times 5 + 1 = 16$.
> **Conclusion.** La suite atteint $1$ en $\boxed{9}$ étapes.`,
    r`**Étape 1 — Évaluer la partie droite avant d'affecter.**
En Python, la partie droite $b, a + b$ est entièrement évaluée avec les anciennes valeurs : $b$ vaut $5$ et $a + b$ vaut $3 + 5 = 8$. Le couple $(5\,;\,8)$ est ensuite affecté simultanément à $(a\,;\,b)$.
**Étape 2 — Éliminer les autres propositions.**
B donnerait $b = 5$ : c'est faux, car $a + b = 8$. C conserve $b = 5$ comme si $b$ ne changeait pas et donne $a = 8$, la somme des deux valeurs. D conserve $a = 3$, comme si $a$ n'était pas modifié.
**Étape 3 — Vérification.**
L'instruction revient à écrire $a, b = 5, 8$ : le nouveau $a$ est l'ancien $b$ et le nouveau $b$ est la somme des anciennes valeurs.
> **Conclusion.** La bonne réponse est la proposition A : « $a = 5$ et $b = 8$ ».`,
    r`**Étape 1 — Calculer les termes jusqu'au rang 7.**
$F_2 = 1$, $F_3 = 2$, $F_4 = 3$, $F_5 = 5$, $F_6 = 8$, $F_7 = 13$.
**Étape 2 — Confronter chaque affirmation.**
A reprend les valeurs initiales de la définition : vraie. B annonce $F_5 = 8$ alors que $F_5 = 5$ ($8$ est en fait $F_6$) : fausse. C est exacte : $F_7 = 13$. D est la relation de récurrence rappelée dans l'énoncé : vraie.
**Étape 3 — Rassembler les réponses.**
Les affirmations vraies sont A, C et D ; la seule fausse est B.
> **Conclusion.** Les bonnes réponses sont la proposition A : « $F_0 = 0$ et $F_1 = 1$. », la proposition C : « $F_7 = 13$. » et la proposition D : « $F_{n+2} = F_{n+1} + F_n$ pour tout $n \ge 0$. ».`,
    r`**Étape 1 — Dérouler la suite.**
$3$ est impair : $u_1 = 3 \times 3 + 1 = 10$. Ensuite $10$ est pair : $u_2 = 5$, puis $u_3 = 3 \times 5 + 1 = 16$, $u_4 = 8$, $u_5 = 4$, $u_6 = 2$ et $u_7 = 1$.
**Étape 2 — Repérer le maximum.**
La suite complète est $3, 10, 5, 16, 8, 4, 2, 1$. Les termes qui suivent $16$ s'obtiennent en divisant par $2$ : $8, 4, 2, 1$, tous inférieurs à $16$. Les termes précédents sont $3$, $10$ et $5$. Le plus grand terme est donc $16$.
**Étape 3 — Vérification.**
Le pic $16$ est atteint au rang $3$ et la suite atteint $1$ en $7$ étapes. Aucune valeur ne dépasse $16$.
> **Conclusion.** L'altitude maximale vaut $\boxed{16}$.`,
    r`**Étape 1 — Comparer les deux opérateurs.**
En Python, l'opérateur $/$ renvoie toujours un flottant : $6 / 2$ vaut $3.0$. L'opérateur $//$ donne la division entière : $6 // 2$ vaut $3$, un entier.
**Étape 2 — Conséquence sur la suite.**
Avec $/$, les termes deviendraient des flottants ($6.0$, $3.0$, etc.) ; sur de grands entiers, la représentation flottante perdrait de la précision. Comme la conjecture porte sur des entiers, on garde $//$.
**Étape 3 — Éliminer les autres propositions.**
A décrit un arrondi par excès, qui n'est pas le rôle de $//$ (division tronquée). B est fausse : $/$ renvoie un flottant, pas un entier. D est fausse : c'est la condition $u \neq 1$ qui pilote la boucle.
> **Conclusion.** La bonne réponse est la proposition C : « Pour que les termes restent des entiers et ne deviennent pas des flottants. ».`,
    r`**Étape 1 — Tester la condition d'entrée.**
À l'entrée dans la fonction, $u = 1$. La condition $u \neq 1$ est donc fausse dès le départ : le corps de la boucle while n'est jamais exécuté.
**Étape 2 — Conséquence sur le compteur.**
La variable etapes reste à sa valeur initiale $0$ et la fonction syracuse(1) renvoie $0$. La boucle s'exécute donc zéro fois, et non une fois.
**Étape 3 — Comparer avec une autre valeur.**
Pour $u = 4$, la boucle s'exécute deux fois ($4 \to 2 \to 1$), ce qui montre que le nombre d'exécutions dépend bien de la condition $u \neq 1$.
> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Retrouver les termes manquants.**
On connaît $F_{10} = 55$ et $F_{12} = 144$. Comme $F_{12} = F_{11} + F_{10}$, on obtient $F_{11} = F_{12} - F_{10} = 144 - 55 = 89$.
**Étape 2 — Calculer jusqu'à F15.**
$$F_{13} = F_{12} + F_{11} = 144 + 89 = 233,$$
$$F_{14} = F_{13} + F_{12} = 233 + 144 = 377,$$
$$F_{15} = F_{14} + F_{13} = 377 + 233 = 610.$$
**Étape 3 — Vérification.**
En partant de $F_0 = 0$ et $F_1 = 1$, on retrouve bien $F_9 = 34$, $F_{10} = 55$, puis $F_{15} = 610$, valeur également calculée par la fonction fibonacci(15) après $15$ itérations.
> **Conclusion.** Le quinzième terme vaut $\boxed{610}$.`,
    r`**Étape 1 — Dérouler le début de la suite.**
$26$ est pair : $u_1 = 13$. Le terme $13$ est impair : $u_2 = 3 \times 13 + 1 = 40$. On poursuit : $40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$.
**Étape 2 — Compter les étapes.**
La suite complète est $26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$, ce qui donne $10$ passages successifs d'un terme au suivant. La fonction syracuse(26) renvoie donc $10$.
**Étape 3 — Éliminer les autres propositions.**
$9$ (A) correspond à un oubli du premier passage $26 \to 13$. $11$ (B) et $12$ (C) comptent des étapes en trop. Seule la valeur $10$ est exacte.
> **Conclusion.** La bonne réponse est la proposition D : « $10$ ».`,
    r`**Étape 1 — Vérifier l'affirmation A.**
Avec $u_0 = 6$ : $6 \to 3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$. Il y a $8$ étapes, donc syracuse(6) renvoie $8$. A est vraie.
**Étape 2 — Vérifier l'affirmation B.**
Avec $u_0 = 4$ : $4 \to 2 \to 1$, soit $2$ étapes seulement. B est vraie.
**Étape 3 — Réfuter C et D.**
Avec $u_0 = 7$, la suite commence par $7, 22, 11, 34, 17, 52, 26, 13$ : l'altitude maximale est $52$ et non $40$, donc C est fausse. La conjecture de Syracuse n'est pas démontrée à ce jour : la boucle while ne peut pas être bornée a priori, donc D est fausse.
> **Conclusion.** Les bonnes réponses sont la proposition A : « Avec $u_0 = 6$, la fonction renvoie $8$. » et la proposition B : « Avec $u_0 = 4$, la suite atteint $1$ en $2$ étapes. ».`,
    r`**Étape 1 — Première exécution.**
Avant l'instruction, $a = x$ et $b = 2x$. La partie droite est évaluée avant toute affectation : le nouveau $a$ reçoit l'ancien $b$, donc $2x$, et le nouveau $b$ reçoit l'ancien $a$ plus l'ancien $b$, soit $x + 2x = 3x$. Après un tour : $a = 2x$ et $b = 3x$.
**Étape 2 — Deuxième exécution.**
On recommence avec $a = 2x$ et $b = 3x$ : le nouveau $a$ vaut $3x$ et le nouveau $b$ vaut $2x + 3x = 5x$.
**Étape 3 — Vérification.**
Pour $x = 1$, on part de $(1\,;\,2)$, puis on obtient $(2\,;\,3)$, puis $(3\,;\,5)$ : le $b$ final vaut bien $5$ fois $x$. Chaque étape étant linéaire en $x$, le résultat $b = 5x$ vaut pour tout réel $x$.
> **Conclusion.** Après les deux exécutions, $b$ vaut $\boxed{5x}$.`,
    r`**Étape 1 — Calculer les termes nécessaires.**
En partant de $F_0 = 0$ et $F_1 = 1$, on obtient $F_8 = 21$, $F_9 = 34$, $F_{10} = 55$, puis $F_{11} = F_{10} + F_9 = 55 + 34 = 89$.
**Étape 2 — Calculer chaque produit.**
$$F_{10}^2 = 55^2 = 3025, \qquad F_9 \times F_{11} = 34 \times 89 = 3026.$$
On vérifie le second produit par un calcul astucieux : $34 \times 89 = 34 \times 90 - 34 = 3060 - 34 = 3026$.
**Étape 3 — Soustraire et contrôler avec l'identité.**
$$F_{10}^2 - F_9 \times F_{11} = 3025 - 3026 = -1.$$
L'identité de l'énoncé, prise en $n = 9$, donne $(-1)^9 = -1$, ce qui confirme exactement le résultat.
> **Conclusion.** On obtient $F_{10}^2 - F_9 \times F_{11} = \boxed{-1}$.`,
    r`**Étape 1 — Lister les termes de $F_1$ à $F_{10}$.**
Ce sont $1, 1, 2, 3, 5, 8, 13, 21, 34, 55$.
**Étape 2 — Additionner par paquets.**
$1 + 1 + 2 + 3 = 7$, $5 + 8 + 13 = 26$ et $21 + 34 = 55$. Donc
$$S = 7 + 26 + 55 + 55 = 143.$$
**Étape 3 — Vérification par la formule de la somme.**
On sait que $F_1 + \cdots + F_n = F_{n+2} - 1$. Ici $F_{11} = 89$ et $F_{12} = F_{10} + F_{11} = 55 + 89 = 144$, donc $S = 144 - 1 = 143$, ce qui confirme le calcul direct.
> **Conclusion.** La somme vaut $S = \boxed{143}$.`,
    r`**Étape 1 — Observer les premiers termes.**
$F_0 = 0$, $F_3 = 2$, $F_6 = 8$, $F_9 = 34$ et $F_{12} = 144$ sont tous pairs, tandis que $F_1 = 1$, $F_2 = 1$, $F_4 = 3$ et $F_5 = 5$ sont impairs.
**Étape 2 — Raisonner modulo 2.**
Modulo $2$, la relation $F_{n+2} = F_{n+1} + F_n$ produit le motif $0, 1, 1, 0, 1, 1, \ldots$, de période $3$ : un terme est pair si et seulement si son rang est un multiple de $3$.
**Étape 3 — Conclure.**
Pour tout entier $n \ge 0$, le rang $3n$ est un multiple de $3$, donc $F_{3n}$ est pair. L'affirmation est vraie.
> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Dérouler la suite depuis 9.**
$9$ est impair : $u_1 = 3 \times 9 + 1 = 28$. Puis $u_2 = 14$, $u_3 = 7$, $u_4 = 22$, $u_5 = 11$, $u_6 = 34$, $u_7 = 17$, $u_8 = 52$, $u_9 = 26$, $u_{10} = 13$, $u_{11} = 40$, $u_{12} = 20$, $u_{13} = 10$, $u_{14} = 5$.
**Étape 2 — Terminer le décompte.**
On poursuit : $u_{15} = 16$, $u_{16} = 8$, $u_{17} = 4$, $u_{18} = 2$ et $u_{19} = 1$. Le terme $1$ apparaît au rang $19$ : il faut donc $19$ étapes.
**Étape 3 — Vérification.**
On contrôle les passages impairs : $3 \times 9 + 1 = 28$, $3 \times 7 + 1 = 22$, $3 \times 11 + 1 = 34$, $3 \times 17 + 1 = 52$, $3 \times 13 + 1 = 40$ et $3 \times 5 + 1 = 16$. Le compteur etapes renvoie bien $19$.
> **Conclusion.** La suite atteint $1$ en $\boxed{19}$ étapes.`,
    r`**Étape 1 — Deviner puis démontrer la formule.**
On calcule les premières sommes : $S_1 = F_1 = 1 = F_2$ et $S_2 = 1 + 2 = 3 = F_4$. Si $S_n = F_{2n}$, alors $S_{n+1} = S_n + F_{2n+1} = F_{2n} + F_{2n+1} = F_{2n+2}$ : la formule $S_n = F_{2n}$ est donc vraie pour tout $n \ge 1$.
**Étape 2 — Calculer F20.**
Ici $S_{10} = F_{20}$. En poursuivant la suite : $F_{15} = 610$, $F_{16} = 987$, $F_{17} = 1597$, $F_{18} = 2584$, $F_{19} = 4181$ et $F_{20} = F_{19} + F_{18} = 4181 + 2584 = 6765$.
**Étape 3 — Vérification directe.**
$$1 + 2 + 5 + 13 + 34 + 89 + 233 + 610 + 1597 + 4181 = 6765.$$
La somme des dix termes de rang impair donne bien $F_{20}$.
> **Conclusion.** La somme vaut $S_{10} = \boxed{6765}$.`,
    r`**Étape 1 — Dérouler pour 3 et pour 6.**
$3 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$ : $7$ étapes, donc moins de $15$. Comme $6 \to 3$, le départ $6$ ajoute une étape : $8$ étapes en tout, là encore moins de $15$. A et B sont écartés.
**Étape 2 — Dérouler pour 7.**
$7 \to 22 \to 11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$ : on compte $16$ étapes, donc au moins $15$. C est retenue.
**Étape 3 — Dérouler pour 9.**
$9 \to 28 \to 14 \to 7$ : en $3$ étapes on atteint $7$, qui demande encore $16$ étapes pour arriver à $1$. Total : $3 + 16 = 19$ étapes, donc au moins $15$. D est retenue.
> **Conclusion.** Les bonnes réponses sont la proposition C : « $u_0 = 7$ » et la proposition D : « $u_0 = 9$ ».`,
    r`**Étape 1 — Comprendre l'erreur.**
Avec deux affectations successives, l'instruction b = a + b utilise le nouveau a, qui vaut déjà l'ancien b. Donc b reçoit ancien b plus ancien b, soit le double de l'ancien b, et a reçoit l'ancien b.
**Étape 2 — Suivre les itérations.**
Départ : $a = 0$, $b = 1$. Après un tour : $a = 1$, $b = 2$. Puis $a = 2$, $b = 4$, puis $a = 4$, $b = 8$ : les valeurs doublent à chaque tour. Après $k$ itérations, $a = 2^{k-1}$ et $b = 2^k$.
**Étape 3 — Appliquer à n = 10.**
Pour $n = 10$, la boucle s'exécute $10$ fois et $a = 2^{9} = 512$. Les distracteurs sont $55 = F_{10}$ (le vrai résultat attendu), $89 = F_{11}$ et $1024 = 2^{10}$, la valeur de $b$.
> **Conclusion.** La bonne réponse est la proposition A : « $512$ ».`,
    r`**Étape 1 — Calculer f(12).**
La boucle for s'exécute $12$ fois avec l'affectation simultanée $a, b = b, a + b$ : à la fin, $a$ contient $F_{12}$. Or $F_{10} = 55$, $F_{11} = 89$ et $F_{12} = 55 + 89 = 144$. Donc $f(12) = 144$.
**Étape 2 — Calculer g(7).**
La fonction $g$ compte les étapes de Syracuse depuis $7$ : $7 \to 22 \to 11 \to 34 \to 17 \to 52 \to 26 \to 13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1$. Il y a $16$ flèches, donc $g(7) = 16$.
**Étape 3 — Additionner.**
$$f(12) + g(7) = 144 + 16 = 160.$$
> **Conclusion.** On obtient $f(12) + g(7) = \boxed{160}$.`,
  ],
  "1re-python-p4-s0": [
    r`**Étape 1 — Compter les indices.**
La liste $L$ contient les termes indexés de $0$ à $7$. Les indices présents sont donc $0, 1, 2, 3, 4, 5, 6, 7$.

**Étape 2 — En déduire la longueur.**
Il y a $7 - 0 + 1 = 8$ indices, donc $L$ possède $8$ éléments : $L[0] = u_0$ et $L[7] = u_7$.

**Étape 3 — Écarter les distracteurs.**
$7$ est l'indice du dernier terme, pas le nombre de termes ; $9$ et $6$ ne correspondent à aucun décompte correct. La longueur vaut bien $N + 1 = 8$.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Comprendre la construction.**
La liste en compréhension parcourt les indices $k = 0, 1, \dots, 5$ et calcule $2k + 3$. On a donc $L = [u_0, u_1, \dots, u_5]$ avec $L[k] = u_k$.

**Étape 2 — Identifier l'indice demandé.**
$L[4]$ est le terme de rang $4$, c'est-à-dire $u_4$ (et non $u_5$ : le premier élément est d'indice $0$).

**Étape 3 — Calculer.**
$$u_4 = 2 \times 4 + 3 = 8 + 3 = 11.$$
En vérifiant, la liste complète est $[3, 5, 7, 9, 11, 13]$ : le cinquième élément est bien $11$.

> **Conclusion.** La valeur de $L[4]$ est $\boxed{11}$.`,
    r`**Étape 1 — Se souvenir de la construction par récurrence.**
Pour une suite définie par $u_{n+1} = 3u_n - 1$, on calcule les termes dans l'ordre et on les ajoute un à un à une liste initialement vide.

**Étape 2 — Identifier la méthode d'ajout.**
En Python, la méthode qui ajoute un élément à la fin d'une liste est la méthode append : si $L$ est une liste, l'instruction L.append(u) ajoute $u$ en dernière position.

**Étape 3 — Vérifier.**
On part de $L$ vide ; après L.append(u), la longueur de $L$ augmente de $1$ et le nouvel élément occupe le dernier indice. C'est exactement ce qui permet de construire $[u_0, u_1, \dots, u_N]$ terme par terme.

> **Conclusion.** La méthode à utiliser est « append ».`,
    r`**Étape 1 — Calculer $u_1$.**
On remplace $n$ par $0$ dans la relation $u_{n+1} = 2u_n - 1$ :
$$u_1 = 2u_0 - 1 = 2 \times 4 - 1 = 7.$$

**Étape 2 — Calculer $u_2$.**
En remplaçant $n$ par $1$ :
$$u_2 = 2u_1 - 1 = 2 \times 7 - 1 = 13.$$

**Étape 3 — Calculer $u_3$.**
En remplaçant $n$ par $2$ :
$$u_3 = 2u_2 - 1 = 2 \times 13 - 1 = 25.$$

**Étape 4 — Vérifier.**
Les termes se calculent bien dans l'ordre : $4$, $7$, $13$, $25$. La liste $[4, 7, 13, 25]$ vérifie $L[k] = u_k$ pour $k = 0, 1, 2, 3$.

> **Conclusion.** La valeur de $u_3$ est $\boxed{25}$.`,
    r`**Étape 1 — Suivre l'exécution de la boucle.**
Pour $N = 3$, on a $u_0 = 1$, puis la boucle s'exécute $N = 3$ fois en calculant $u_1 = 5$, $u_2 = 13$ et $u_3 = 29$. La liste vaut donc $[1, 5, 13, 29]$ : A est vraie.

**Étape 2 — Compter les tours et les termes.**
La boucle range(N) effectue exactement $N$ tours, pas $N+1$ : B est fausse. Comme $u_0$ a été ajouté avant la boucle, la liste contient $1 + N = N+1$ termes : D est vraie.

**Étape 3 — Vérifier la correspondance des indices.**
Le premier ajout donne $L[0] = u_0$, le tour $k = 1$ donne $L[1] = u_1$, et ainsi de suite : pour $0 \le k \le N$, $L[k] = u_k$. C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste renvoyée par termes(3) est $[1, 5, 13, 29]$. », la proposition C : « Pour tout entier $k$ tel que $0 \le k \le N$, on a $L[k] = u_k$. » et la proposition D : « La liste renvoyée contient $N+1$ termes. ».`,
    r`**Étape 1 — Compter les termes à produire.**
On veut $v_0, v_1, \dots, v_{12}$ : il y a $12 - 0 + 1 = 13$ termes, car l'indice $0$ compte.

**Étape 2 — Faire le lien avec range.**
En Python, range(m) parcourt les entiers $0, 1, \dots, m-1$. Pour obtenir les indices de $0$ à $12$, il faut donc choisir $m = 13$, soit range(13).

**Étape 3 — Écarter les autres propositions.**
range(12) ne parcourt que $0, \dots, 11$ et oublie $v_{12}$. range(11) s'arrête à $10$. range(14) parcourt $0, \dots, 13$ et produit un terme de trop, $v_{13}$.

> **Conclusion.** La bonne réponse est la proposition A : « range(13) ».`,
    r`**Étape 1 — Construire les termes pas à pas.**
On part de $u_0 = 1$, ajouté avant la boucle. La boucle s'exécute $N = 4$ fois :
$$u_1 = 3 \times 1 + 2 = 5, \qquad u_2 = 3 \times 5 + 2 = 17,$$
$$u_3 = 3 \times 17 + 2 = 53, \qquad u_4 = 3 \times 53 + 2 = 161.$$

**Étape 2 — Écrire la liste complète.**
La liste renvoyée est donc $L = [1, 5, 17, 53, 161]$, de longueur $N + 1 = 5$.

**Étape 3 — Lire l'élément demandé.**
L'indice $3$ désigne le quatrième élément : $L[0] = 1$, $L[1] = 5$, $L[2] = 17$, $L[3] = 53$. On vérifie que $L[3] = u_3$.

> **Conclusion.** La valeur de $L[3]$ est $\boxed{53}$.`,
    r`**Étape 1 — Relier le nombre de termes à N.**
La liste $L = [u_0, u_1, \dots, u_N]$ contient les termes d'indices $0$ à $N$, donc $N + 1$ termes. Il ne faut pas oublier que l'indice $0$ compte.

**Étape 2 — Poser l'équation.**
On veut que $L$ contienne exactement $12$ termes :
$$N + 1 = 12.$$

**Étape 3 — Résoudre et vérifier.**
On obtient $N = 12 - 1 = 11$. Avec $N = 11$, la fonction ajoute $u_0$ puis répète $11$ fois le calcul, soit $1 + 11 = 12$ ajouts : de $u_0$ jusqu'à $u_{11}$.

> **Conclusion.** La valeur à donner est $N = 11$, donc la réponse est « 11 ».`,
    r`**Étape 1 — Suivre la fonction pour N = 3.**
La boucle commence avec $u = 3$. Premier tour : $u = 2 \times 3 - 1 = 5$. Deuxième tour : $u = 2 \times 5 - 1 = 9$. Troisième tour : $u = 2 \times 9 - 1 = 17$. La liste renvoyée est $[5, 9, 17]$ : A est fausse.

**Étape 2 — Compter les termes.**
La liste ne reçoit que les $N$ termes calculés dans la boucle, soit $u_1, \dots, u_N$ : elle contient $N$ termes, donc B est vraie. Comme $u_0 = 3$ n'est jamais ajouté, C est vraie.

**Étape 3 — Corriger le programme.**
En ajoutant L.append(u) avant la boucle, on ajoute $u_0 = 3$, puis la boucle ajoute $u_1, \dots, u_N$. La liste obtenue est $[u_0, u_1, \dots, u_N]$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La liste renvoyée contient exactement $N$ termes. », la proposition C : « La liste renvoyée ne contient pas $u_0$. » et la proposition D : « En ajoutant l'instruction L.append(u) juste avant la boucle, sans rien changer d'autre, la liste contient alors $u_0$ puis $u_1, \dots, u_N$. ».`,
    r`**Étape 1 — Interpréter la liste.**
La liste en compréhension parcourt les indices $0, 1, \dots, 8$ et associe à l'indice $n$ le terme $u_n = n^2 + 2n + 3$. Chercher $k$ tel que $L[k] = 27$ revient donc à résoudre $k^2 + 2k + 3 = 27$.

**Étape 2 — Simplifier l'équation.**
$$k^2 + 2k + 3 = 27 \iff k^2 + 2k - 24 = 0.$$
Cette équation admet pour solutions $k = 4$ et $k = -6$, car $k^2 + 2k - 24 = (k - 4)(k + 6)$.

**Étape 3 — Retenir l'indice valide.**
Un indice de liste est un entier compris entre $0$ et $8$, donc seul $k = 4$ convient. On vérifie : $u_4 = 4^2 + 2 \times 4 + 3 = 16 + 8 + 3 = 27$.

> **Conclusion.** L'indice cherché est $\boxed{4}$.`,
    r`**Étape 1 — Observer le rôle des lignes.**
$u_0 = 2$ est ajouté avant la boucle : $L[0] = 2$. Mais la boucle utilise range(N + 1), qui s'exécute $N + 1 = 4$ fois pour $N = 3$, au lieu de $N = 3$ fois.

**Étape 2 — Calculer les termes successifs.**
À chaque tour, on calcule $u = 2u + 1$ puis on ajoute le résultat :
$$5, \quad 11, \quad 23, \quad 47.$$
La liste renvoyée est donc $[2, 5, 11, 23, 47]$ : elle contient $5$ termes au lieu de $4$.

**Étape 3 — Écarter les distracteurs.**
A oublie le tour supplémentaire ; B oublie $u_0$ ; C suppose un tour de plus que range(N + 1), avec un terme $95$ jamais calculé ici. La réponse correcte est D.

> **Conclusion.** La bonne réponse est la proposition D : « $[2, 5, 11, 23, 47]$ ».`,
    r`**Étape 1 — Comprendre range(15).**
En Python, range(15) parcourt les entiers de $0$ à $14$ inclus. La liste en compréhension contient donc les termes $v_0, v_1, \dots, v_{14}$, soit $15$ termes.

**Étape 2 — Identifier le dernier indice.**
Le dernier élément de la liste est $L[14] = v_{14}$, et non $v_{15}$ : la borne $15$ est exclue.

**Étape 3 — Calculer ce dernier terme.**
$$v_{14} = 14^2 + 1 = 196 + 1 = 197.$$
Pour vérifier, $v_{15}$ vaudrait $15^2 + 1 = 226$ : c'est le piège à éviter.

> **Conclusion.** Le dernier terme de la liste obtenue est « 197 ».`,
    r`**Étape 1 — Calculer les premiers termes.**
$u_0 = 1$. Pour $n = 0$ : $u_1 = 1 + 0 + 3 = 4$. Pour $n = 1$ : $u_2 = 4 + 2 + 3 = 9$. Pour $n = 2$ : $u_3 = 9 + 4 + 3 = 16$. On poursuit : $u_4 = 25$, $u_5 = 36$.

**Étape 2 — Conjecturer puis vérifier une formule.**
Les termes $1, 4, 9, 16, 25, 36$ sont les carrés des entiers $1, 2, 3, 4, 5, 6$ : on conjecture $u_n = (n+1)^2$. Vérifions : si $u_n = (n+1)^2$, alors
$$u_{n+1} - u_n = (n+2)^2 - (n+1)^2 = 2n + 3.$$
La suite vérifie donc bien la récurrence avec $u_0 = (0+1)^2 = 1$.

**Étape 3 — Calculer $L[10]$.**
Comme $L[k] = u_k$, on a $L[10] = u_{10} = (10 + 1)^2 = 11^2 = 121$.

> **Conclusion.** La valeur de $L[10]$ est $\boxed{121}$.`,
    r`**Étape 1 — Construire les premiers termes.**
$u_0 = 3$, puis $u_1 = 2 \times 3 = 6$, $u_2 = 2 \times 6 = 12$, $u_3 = 2 \times 12 = 24$. La liste construite par récurrence commence par $[3, 6, 12, 24, \dots]$.

**Étape 2 — Reconnaître une suite géométrique.**
Chaque terme s'obtient en multipliant le précédent par $2$ : $u_{n+1} = 2u_n$. Donc $u_n = u_0 \times 2^n = 3 \times 2^n$.

**Étape 3 — Vérifier et conclure.**
Pour $n = 0$ : $3 \times 2^0 = 3$. Pour $n = 1$ : $6$. Pour $n = 3$ : $3 \times 8 = 24$. En notant $x$ la variable, l'expression demandée est $3*2^x$.

> **Conclusion.** L'expression de $u_n$ est $\boxed{3*2^x}$.`,
    r`**Étape 1 — Rappeler la taille de la liste.**
La liste $L = [u_0, \dots, u_N]$ contient $N + 1$ termes : sa taille augmente avec $N$. L'affirmation A est donc fausse, et D est fausse puisque la liste contient $N + 1$ termes et non $N$.

**Étape 2 — Analyser le calcul d'un seul terme.**
Pour une suite définie par $u_{n+1} = f(u_n)$, chaque terme ne dépend que du précédent. Pour calculer $u_N$, une seule variable contenant le terme courant suffit, mise à jour $N$ fois ; il est inutile de conserver tous les termes précédents. B est donc fausse.

**Étape 3 — Comparer les deux situations.**
Stocker toute la suite nécessite de garder $N + 1$ valeurs, soit une mémoire proportionnelle à $N$. Le calcul isolé d'un terme ou d'une somme se contente d'une variable pour le terme courant. C est vraie.

> **Conclusion.** La bonne réponse est la proposition C : « Stocker les termes jusqu'au rang $N$ occupe une mémoire proportionnelle à $N$, tandis que le calcul d'un seul terme se contente d'une variable. ».`,
    r`**Étape 1 — Calculer les premiers termes.**
$u_0 = 1$, $u_1 = 2 \times 1 + 1 = 3$, $u_2 = 7$, $u_3 = 15$, $u_4 = 31$, $u_5 = 63$, $u_6 = 127$. On reconnaît $u_n = 2^{n+1} - 1$.

**Étape 2 — Vérifier la formule.**
Si $u_n = 2^{n+1} - 1$, alors $2u_n + 1 = 2^{n+2} - 2 + 1 = 2^{n+2} - 1 = u_{n+1}$, et $u_0 = 2^1 - 1 = 1$. La formule est donc valable pour tout $n$.

**Étape 3 — Résoudre l'inéquation.**
On cherche le plus petit $N$ tel que
$$2^{N+1} - 1 > 1000 \iff 2^{N+1} > 1001.$$
Or $2^9 = 512 \le 1001$ et $2^{10} = 1024 > 1001$, donc $N + 1 = 10$, soit $N = 9$. Le terme correspondant est $u_9 = 1023$, tandis que $u_8 = 511$.

> **Conclusion.** Le plus petit entier convenable est $\boxed{9}$.`,
    r`**Étape 1 — Traduire les premiers termes en équations.**
On a $u_0 = 1$, $u_1 = 2 \times 1 + 5 = 7$ et $u_2 = 2 \times 7 + 5 = 19$. Avec $u_n = a \times 2^n + b$ :
$$u_0 = a + b = 1, \qquad u_1 = 2a + b = 7.$$

**Étape 2 — Résoudre le système.**
En soustrayant la première équation de la seconde : $a = 7 - 1 = 6$. Puis $b = 1 - a = 1 - 6 = -5$. Ainsi $u_n = 6 \times 2^n - 5$.

**Étape 3 — Vérifier la formule.**
Pour $n = 0$ : $6 - 5 = 1$ ; pour $n = 1$ : $12 - 5 = 7$ ; pour $n = 2$ : $24 - 5 = 19$. De plus,
$$2(6 \times 2^n - 5) + 5 = 12 \times 2^n - 5 = 6 \times 2^{n+1} - 5,$$
donc la relation $u_{n+1} = 2u_n + 5$ est bien respectée. En notant $x$ la variable, on obtient $6*2^x-5$.

> **Conclusion.** L'expression de $u_n$ est $\boxed{6*2^x-5}$.`,
    r`**Étape 1 — Comprendre l'ordre des instructions.**
Ici, l'ajout L.append(u) se fait avant la mise à jour u = 3u - 2. Le premier tour ajoute donc $u_0 = 2$, puis calcule $u_1 = 3 \times 2 - 2 = 4$.

**Étape 2 — Tester N = 3.**
La boucle range(4) s'exécute $4$ fois et ajoute successivement $2$, puis $4$, $10$ et $28$ : la liste renvoyée est $[2, 4, 10, 28]$. Après le dernier ajout, on calcule encore $u_4 = 3 \times 28 - 2 = 82$. A est vraie.

**Étape 3 — Compter et identifier les termes.**
La boucle compte $N + 1$ tours, donc la liste contient $N + 1$ termes, et non $N + 2$ : B est fausse. Le $k$-ième ajout, pour $k$ allant de $0$ à $N$, place $u_k$ en position $k$, donc $L[k] = u_k$ : D est vraie. Après le dernier ajout de $u_N$, la mise à jour finale calcule $u_{N+1}$, qui est la valeur de $u$ à la sortie : C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $N = 3$, la liste renvoyée est $[2, 4, 10, 28]$. », la proposition C : « Après la boucle, la valeur finale de la variable $u$ est $u_{N+1}$. » et la proposition D : « Pour tout entier $k$ tel que $0 \le k \le N$, on a $L[k] = u_k$. ».`,
    r`**Étape 1 — Comprendre la construction.**
La fonction ajoute $u_0 = 7$ avant la boucle, puis répète $N$ fois le calcul $u = 2u - 9$ et l'ajout. La liste $L$ contient donc $N + 1$ termes et $L[k] = u_k$ : pour $N \ge 10$, on a $L[10] = u_{10}$.

**Étape 2 — Repérer une forme explicite.**
Calculons les premiers termes : $u_0 = 7$, $u_1 = 5$, $u_2 = 1$, $u_3 = -7$, $u_4 = -23$. On remarque que $u_n = 9 - 2^{n+1}$ : en effet $9 - 2 = 7$ et
$$2(9 - 2^{n+1}) - 9 = 18 - 2^{n+2} - 9 = 9 - 2^{n+2} = u_{n+1}.$$

**Étape 3 — Calculer $L[10]$.**
$$L[10] = u_{10} = 9 - 2^{11} = 9 - 2048 = -2039.$$
On vérifie par exemple que $u_9 = 9 - 1024 = -1015$ et que $2 \times (-1015) - 9 = -2039$.

> **Conclusion.** La valeur de $L[10]$ est $\boxed{-2039}$.`,
    r`**Étape 1 — Repérer le point de départ.**
La liste est initialement vide et aucun $u_0$ n'est ajouté avant la boucle. Le premier tour ($k = 0$) calcule donc $u = 2 \times 1 + 0 = 2$, et c'est $2$ qui devient $L[0]$. Les listes B et C, qui commencent par $1$, sont fausses.

**Étape 2 — Dérouler les tours de range(N + 1).**
Pour $N = 4$, range(N + 1) = range(5) donne $k = 0, 1, 2, 3, 4$ :
$$k = 0 : u = 2, \quad k = 1 : u = 2 \times 2 + 1 = 5,$$
$$k = 2 : u = 2 \times 5 + 2 = 12, \quad k = 3 : u = 2 \times 12 + 3 = 27,$$
$$k = 4 : u = 2 \times 27 + 4 = 58.$$
La liste renvoyée est donc $[2, 5, 12, 27, 58]$.

**Étape 3 — Écarter les derniers distracteurs.**
La liste contient $N + 1 = 5$ termes : la proposition D, qui s'arrête à $27$, oublie le tour $k = 4$. La proposition A correspond exactement au déroulé.

> **Conclusion.** La bonne réponse est la proposition A : « $[2, 5, 12, 27, 58]$ ».`,
  ],
  "1re-python-p4-s1": [
    r`**Étape 1 — Calculer l'abscisse de $M_3$.**
On a $a+kh=1+3\times 0{,}5=1+1{,}5=2{,}5$. Donc $M_3$ est le point de la courbe d'abscisse $2{,}5$.

**Étape 2 — Calculer les images par $f$.**
$f(a)=f(1)=1^2=1$ et $f(a+kh)=f(2{,}5)=2{,}5^2=6{,}25$.

**Étape 3 — Appliquer la formule du coefficient directeur.**
$$t_3=\frac{f(a+kh)-f(a)}{kh}=\frac{6{,}25-1}{3\times 0{,}5}=\frac{5{,}25}{1{,}5}=3{,}5.$$
Le coefficient directeur est le rapport de la différence des ordonnées sur la différence des abscisses.

> **Conclusion.** Le coefficient directeur de la sécante $(AM_3)$ vaut $\boxed{3{,}5}$.`,
    r`**Étape 1 — Développer le carré.**
$$(3+0{,}2k)^2=3^2+2\times 3\times 0{,}2k+(0{,}2k)^2=9+1{,}2k+0{,}04k^2.$$
Donc $(3+0{,}2k)^2-9=1{,}2k+0{,}04k^2$.

**Étape 2 — Diviser par $kh=0{,}2k$.**
Comme $k\ge 1$ et $h=0{,}2>0$, on a $0{,}2k\neq 0$, donc
$$t_k=\frac{1{,}2k+0{,}04k^2}{0{,}2k}=\frac{1{,}2k}{0{,}2k}+\frac{0{,}04k^2}{0{,}2k}=6+0{,}2k.$$

**Étape 3 — Éliminer les distracteurs.**
A remplace $0{,}04k^2/(0{,}2k)$ par $0{,}04k$ au lieu de $0{,}2k$ ; C divise aussi le terme constant par $2$ ; D oublie une puissance de $k$ dans le second terme. La bonne expression est $6+0{,}2k$.

> **Conclusion.** La bonne réponse est la proposition B : « $6+0{,}2k$ ».`,
    r`**Étape 1 — Analyser le calcul demandé en $k=0$.**
Pour $k=0$, l'abscisse $a+kh$ vaut $a$, donc $f(a+kh)-f(a)=f(a)-f(a)=0$. Le numérateur est nul.

**Étape 2 — Examiner le dénominateur.**
Le dénominateur du coefficient directeur est $kh$. Pour $k=0$, il vaut $0\times h=0$. Le programme tente donc de calculer une division par zéro.

**Étape 3 — Identifier l'erreur Python.**
En Python, la division d'un nombre flottant par zéro lève l'exception ZeroDivisionError. C'est pour l'éviter que la liste en compréhension utilise range(1, n + 1), qui commence à $k=1$.

> **Conclusion.** L'erreur levée par Python est « ZeroDivisionError ».`,
    r`**Étape 1 — Lire les paramètres de l'appel.**
On a $f=\text{carre}$, $a=1$, $h=0{,}5$ et $n=3$. La fonction range(1, n + 1) parcourt donc $k=1$, $k=2$ et $k=3$ : la liste contiendra $3$ termes.

**Étape 2 — Calculer chaque terme.**
- $k=1$ : $\dfrac{f(1{,}5)-f(1)}{0{,}5}=\dfrac{2{,}25-1}{0{,}5}=\dfrac{1{,}25}{0{,}5}=2{,}5$.
- $k=2$ : $\dfrac{f(2)-f(1)}{1}=\dfrac{4-1}{1}=3$.
- $k=3$ : $\dfrac{f(2{,}5)-f(1)}{1{,}5}=\dfrac{6{,}25-1}{1{,}5}=\dfrac{5{,}25}{1{,}5}=3{,}5$.

**Étape 3 — Identifier la bonne proposition.**
La liste est $[2{,}5\,;\,3\,;\,3{,}5]$. Avec $a=1$ et $h=0{,}5$, les coefficients valent $2+0{,}5k$ : B est décalée au rang $k=0$, D au rang $k=2$, et C oublie le terme $k=3$.

> **Conclusion.** La bonne réponse est la proposition A : « $[2{,}5\,;\,3\,;\,3{,}5]$ ».`,
    r`**Étape 1 — Calculer l'abscisse de $M_2$.**
On a $a+2h=1+2\times 0{,}1=1{,}2$. Donc $M_2$ est le point de la courbe d'abscisse $1{,}2$.

**Étape 2 — Élever au cube.**
$f(a)=f(1)=1^3=1$ et $f(1{,}2)=1{,}2^3=1{,}728$. La différence des ordonnées vaut $1{,}728-1=0{,}728$.

**Étape 3 — Diviser par la différence des abscisses.**
$$t_2=\frac{1{,}728-1}{2\times 0{,}1}=\frac{0{,}728}{0{,}2}=3{,}64.$$
On peut vérifier avec le développement de $(1+kh)^3$ : $t_k=3+0{,}3k+0{,}01k^2$, qui donne bien $3+0{,}6+0{,}04=3{,}64$ pour $k=2$.

> **Conclusion.** Le coefficient directeur de la sécante $(AM_2)$ vaut $\boxed{3{,}64}$.`,
    r`**Étape 1 — Développer $f(a+kh)$.**
Avec $a=2$ et $h=0{,}25$, on a $a+kh=2+0{,}25k$, donc
$$(2+0{,}25k)^2=4+2\times 2\times 0{,}25k+(0{,}25k)^2=4+k+0{,}0625k^2.$$
En retirant $f(a)=2^2=4$, il reste $k+0{,}0625k^2$.

**Étape 2 — Diviser par $kh=0{,}25k$.**
Pour $k\ge 1$, $0{,}25k\neq 0$, donc
$$t_k=\frac{k+0{,}0625k^2}{0{,}25k}=\frac{1}{0{,}25}+0{,}25k=4+0{,}25k.$$

**Étape 3 — Vérifier pour $k=1$.**
La formule donne $4{,}25$. Directement : $\dfrac{2{,}25^2-2^2}{0{,}25}=\dfrac{5{,}0625-4}{0{,}25}=4{,}25$. Les deux calculs concordent.

> **Conclusion.** L'expression réduite est $\boxed{4+0.25k}$.`,
    r`**Étape 1 — Revenir à la définition de la sécante.**
$A$ et $M_k$ sont deux points de la courbe de $f$, d'abscisses respectives $a$ et $a+kh$. La droite $(AM_k)$ passe donc par ces deux points : l'affirmation D est vraie.

**Étape 2 — Écrire le coefficient directeur.**
Le coefficient directeur d'une droite passant par $A(a\,;\,y_A)$ et $M_k(b\,;\,y_M)$ est $\dfrac{y_M-y_A}{b-a}$. Ici $b-a=kh$, donc $t_k=\dfrac{f(a+kh)-f(a)}{kh}$. L'affirmation A est fausse : elle divise par $h$ au lieu de $kh$.

**Étape 3 — Analyser la fonction Python.**
La boucle range(1, n + 1) parcourt les $n$ entiers de $1$ à $n$ : la liste contient $n$ termes, donc B est vraie. Pour $k=0$, le dénominateur $kh$ est nul et Python lève une ZeroDivisionError : C est vraie. Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « La liste renvoyée par secantes(f, a, h, n) contient $n$ coefficients directeurs. », la proposition C : « Pour $k=0$, la liste en compréhension lèverait une ZeroDivisionError. » et la proposition D : « La droite $(AM_k)$ passe par les deux points de la courbe d'abscisses $a$ et $a+kh$. ».`,
    r`**Étape 1 — Simplifier le coefficient directeur.**
$f(2+kh)=(2+kh)^2=4+4kh+k^2h^2$ et $f(2)=4$. Donc
$$t_k=\frac{(4+4kh+k^2h^2)-4}{kh}=\frac{kh(4+kh)}{kh}=4+kh.$$

**Étape 2 — Faire tendre $h$ vers $0$.**
Pour un rang $k$ fixé, $k$ est constant tandis que $h$ tend vers $0$ : le terme $kh$ tend donc vers $0$, et $t_k=4+kh$ tend vers $4$.

**Étape 3 — Éliminer les autres propositions.**
A confond la limite avec $0$ ; B prend la limite égale à $a=2$ au lieu de $2a=4$ ; D est exclue car les valeurs $4+kh$ restent proches de $4$, sans devenir arbitrairement grandes. Géométriquement, les sécantes se rapprochent de la tangente en $A(2\,;\,4)$, dont le coefficient directeur est $f'(2)=4$.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
    r`**Étape 1 — Reconnaître une somme de termes consécutifs.**
Les termes de la liste sont $t_k=2+0{,}1k$ pour $k$ allant de $1$ à $10$. Ce sont les termes d'une suite arithmétique de premier terme $t_1=2{,}1$, de dernier terme $t_{10}=3$ et de raison $0{,}1$.

**Étape 2 — Sommer les termes.**
La somme de $n$ termes consécutifs d'une suite arithmétique vaut $n\times\dfrac{\text{premier}+\text{dernier}}{2}$. Ici $n=10$, donc
$$\sum_{k=1}^{10} t_k=10\times\frac{2{,}1+3}{2}=10\times 2{,}55=25{,}5.$$

**Étape 3 — Vérifier.**
En séparant le terme constant : $\sum_{k=1}^{10}(2+0{,}1k)=10\times 2+0{,}1\times\frac{10\times 11}{2}=20+5{,}5=25{,}5$. Les deux méthodes donnent le même résultat.

> **Conclusion.** La somme des éléments de la liste vaut $\boxed{25{,}5}$.`,
    r`**Étape 1 — Écrire l'équation.**
On cherche l'entier $k\ge 1$ tel que $t_k=4{,}5$, c'est-à-dire
$$2+kh=4{,}5.$$
Avec $a=1$, $h=0{,}1$ et la relation $t_k=2a+kh$, on obtient $2+0{,}1k=4{,}5$.

**Étape 2 — Résoudre.**
$0{,}1k=4{,}5-2=2{,}5$, donc $k=\dfrac{2{,}5}{0{,}1}=25$. Ce nombre est bien un entier supérieur ou égal à $1$.

**Étape 3 — Vérifier.**
Pour $k=25$, $a+kh=1+2{,}5=3{,}5$, et
$$t_{25}=\frac{3{,}5^2-1^2}{2{,}5}=\frac{12{,}25-1}{2{,}5}=\frac{11{,}25}{2{,}5}=4{,}5.$$
La valeur trouvée convient.

> **Conclusion.** Le rang cherché est $\boxed{25}$.`,
    r`**Étape 1 — Simplifier la formule des coefficients.**
Pour $f(x)=x^2$, $a=2$ et $h=0{,}5$,
$$t_k=\frac{(2+0{,}5k)^2-4}{0{,}5k}=\frac{2k+0{,}25k^2}{0{,}5k}=4+0{,}5k.$$

**Étape 2 — Calculer les termes pour $n=4$.**
Pour $k=1$, $2$, $3$, $4$, on obtient $t_1=4{,}5$, $t_2=5$, $t_3=5{,}5$ et $t_4=6$. L'appel secantes(carre, 2, 0.5, 4) renvoie donc la liste de l'affirmation C ; son dernier élément est $6$, ce qui valide D.

**Étape 3 — Réfuter A et B.**
La boucle range(1, n + 1) part de $k=1$, donc le premier élément correspond à $k=1$ et non à $k=0$ : B est fausse. Pour $n=5$, range(1, 6) énumère $1$, $2$, $3$, $4$, $5$, soit cinq termes et non six : A est fausse. Les affirmations vraies sont C et D.

> **Conclusion.** Les bonnes réponses sont la proposition C : « L'appel secantes(carre, 2, 0.5, 4) renvoie la liste $[4{,}5\,;\,5\,;\,5{,}5\,;\,6]$. » et la proposition D : « Le dernier élément de l'appel secantes(carre, 2, 0.5, 4) vaut $6$. ».`,
    r`**Étape 1 — Calculer $t_k$ pour $a=1$ et $h=1$.**
On a $a+kh=1+k$ et
$$t_k=\frac{\dfrac{1}{1+k}-1}{k}=\frac{\dfrac{1-(1+k)}{1+k}}{k}=\frac{-k}{k(1+k)}=-\frac{1}{1+k}.$$

**Étape 2 — Calculer les trois termes.**
- $k=1$ : $t_1=-\dfrac{1}{2}=-0{,}5$.
- $k=2$ : $t_2=-\dfrac{1}{3}$.
- $k=3$ : $t_3=-\dfrac{1}{4}=-0{,}25$.

**Étape 3 — Comparer aux propositions.**
La liste est $[-0{,}5\,;\,-\dfrac{1}{3}\,;\,-0{,}25]$. A s'arrête à $-0{,}2$, valeur qui correspondrait à $k=4$ ; B est de signe positif ; C répète $-0{,}5$ au deuxième rang.

> **Conclusion.** La bonne réponse est la proposition D : « $[-0{,}5\,;\,-\dfrac{1}{3}\,;\,-0{,}25]$ ».`,
    r`**Étape 1 — Simplifier $t_k$ pour la fonction carré.**
$f(a+kh)=(a+kh)^2=a^2+2akh+k^2h^2$ et $f(a)=a^2$. Donc
$$t_k=\frac{2akh+k^2h^2}{kh}=2a+kh.$$

**Étape 2 — Exploiter la donnée $t_2=7$.**
Avec $k=2$ et $h=0{,}5$, on obtient $t_2=2a+2\times 0{,}5=2a+1$. L'équation $t_2=7$ donne $2a+1=7$, soit $2a=6$ et $a=3$.

**Étape 3 — Vérifier.**
Pour $a=3$, $h=0{,}5$ et $k=2$, les points sont $A(3\,;\,9)$ et $M_2(4\,;\,16)$. La pente vaut $\dfrac{16-9}{4-3}=7$. Le résultat est confirmé.

> **Conclusion.** La valeur cherchée est $\boxed{3}$.`,
    r`**Étape 1 — Étudier le sens de variation de $t_k$.**
Pour $k\ge 1$, les termes $0{,}3k$ et $0{,}01k^2$ augmentent lorsque $k$ augmente. La suite $(t_k)$ est donc strictement croissante : il suffit de tester les rangs successifs jusqu'au premier dépassement.

**Étape 2 — Tester les rangs proches de la cible.**
- $k=5$ : $t_5=3+0{,}3\times 5+0{,}01\times 25=3+1{,}5+0{,}25=4{,}75\le 5$.
- $k=6$ : $t_6=3+0{,}3\times 6+0{,}01\times 36=3+1{,}8+0{,}36=5{,}16>5$.

**Étape 3 — Vérifier le terme suivant et conclure.**
Pour $k=7$, $t_7=3+2{,}1+0{,}49=5{,}59>5$, donc tous les rangs supérieurs à $6$ conviennent aussi. Le plus petit rang qui dépasse $5$ est donc $6$. On contrôle directement : $\dfrac{1{,}6^3-1}{0{,}6}=\dfrac{4{,}096-1}{0{,}6}=5{,}16$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{6}$.`,
    r`**Étape 1 — Identifier les calculs du script.**
Pour $f(x)=x^2$, $a=1$ et $h=0{,}1$, on a $t_k=2+0{,}1k$ pour $k=1,\ldots,5$, soit les valeurs théoriques $2{,}1$ ; $2{,}2$ ; $2{,}3$ ; $2{,}4$ ; $2{,}5$. La liste $L$ contient bien ces cinq termes.

**Étape 2 — Tenir compte des flottants.**
Python calcule en flottants : pour $k=1$, il obtient $(1{,}1^2-1)/0{,}1=0{,}2100000000000002/0{,}1=2{,}100000000000002$. L'affirmation B est donc fausse. L'appel round(t, 6) arrondit chaque terme à six décimales et réaffiche $2{,}1$ ; $2{,}2$ ; $2{,}3$ ; $2{,}4$ ; $2{,}5$ : A est vraie.

**Étape 3 — Vérifier les deux dernières affirmations.**
Pour $k=1$, le dénominateur $kh=1\times 0{,}1=0{,}1$ est non nul : C est fausse. Enfin, avec $h=0{,}2$, la formule $t_k=2a+kh$ devient $t_k=2+0{,}2k$ : D est vraie. Les affirmations vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste affichée par le script est $[2{,}1\,;\,2{,}2\,;\,2{,}3\,;\,2{,}4\,;\,2{,}5]$. » et la proposition D : « Si l'on remplace $h=0{,}1$ par $h=0{,}2$, les coefficients théoriques deviennent $t_k=2+0{,}2k$. ».`,
    r`**Étape 1 — Comprendre range(a, b).**
En Python, range(a, b) énumère les entiers à partir de $a$, jusqu'à $b-1$ exclu. Pour obtenir les entiers de $1$ à $n$ inclus, il faut donc partir de $1$ et s'arrêter à $n+1$ exclu : l'instruction est range(1, n + 1).

**Étape 2 — Justifier l'exclusion de $k=0$.**
Le coefficient directeur est $t_k=\dfrac{f(a+kh)-f(a)}{kh}$. Pour $k=0$, le dénominateur vaut $0$, ce qui provoque une ZeroDivisionError : les boucles incluant $k=0$ sont donc à écarter.

**Étape 3 — Éliminer les distracteurs.**
A donne $k$ de $0$ à $n-1$ (division par zéro au premier tour) ; B donne $k$ de $1$ à $n-1$ (il manque le terme $t_n$) ; C donne $k$ de $0$ à $n$ (division par zéro et un terme de trop). Seule D donne exactement les $n$ rangs de $1$ à $n$.

> **Conclusion.** La bonne réponse est la proposition D : « range(1, n + 1) : $k$ varie de $1$ à $n$ ».`,
    r`**Étape 1 — Développer $(2+0{,}1k)^3$.**
On utilise $(u+v)^3=u^3+3u^2v+3uv^2+v^3$ avec $u=2$ et $v=0{,}1k$ :
$$(2+0{,}1k)^3=8+3\times 4\times 0{,}1k+3\times 2\times (0{,}1k)^2+(0{,}1k)^3=8+1{,}2k+0{,}06k^2+0{,}001k^3.$$

**Étape 2 — Retirer $f(a)=8$ et diviser par $kh=0{,}1k$.**
La différence vaut $1{,}2k+0{,}06k^2+0{,}001k^3$. Pour $k\ge 1$, $0{,}1k\neq 0$, donc
$$t_k=\frac{1{,}2k}{0{,}1k}+\frac{0{,}06k^2}{0{,}1k}+\frac{0{,}001k^3}{0{,}1k}=12+0{,}6k+0{,}01k^2.$$

**Étape 3 — Contrôler pour $k=1$.**
La formule donne $12+0{,}6+0{,}01=12{,}61$. Directement, $\dfrac{2{,}1^3-2^3}{0{,}1}=\dfrac{9{,}261-8}{0{,}1}=12{,}61$. Le calcul est cohérent.

> **Conclusion.** L'expression réduite est $\boxed{12+0.6k+0.01k^2}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Pour $kh>0$ (car $k\ge 1$ et $h>0$), on écrit
$$t_k=\frac{\sqrt{4+kh}-2}{kh}=\frac{(\sqrt{4+kh}-2)(\sqrt{4+kh}+2)}{kh(\sqrt{4+kh}+2)}.$$

**Étape 2 — Simplifier le numérateur.**
Le numérateur vaut $(\sqrt{4+kh})^2-2^2=(4+kh)-4=kh$. Donc
$$t_k=\frac{kh}{kh(\sqrt{4+kh}+2)}=\frac{1}{\sqrt{4+kh}+2}.$$

**Étape 3 — Passer à la limite.**
Quand $h$ tend vers $0$ avec $k$ fixé, $4+kh$ tend vers $4$, donc $\sqrt{4+kh}$ tend vers $2$ et le dénominateur tend vers $2+2=4$. Ainsi $t_k$ tend vers $\dfrac{1}{4}=0{,}25$. Les sécantes se rapprochent de la tangente en $A(4\,;\,2)$.

> **Conclusion.** La limite cherchée est $\boxed{0{,}25}$.`,
    r`**Étape 1 — Analyser la boucle d'affichage.**
secantes(carre, 1, 0.1, 5) renvoie une liste de $5$ termes, car range(1, 6) parcourt $k=1,2,3,4,5$. La boucle for parcourt cette liste et exécute print cinq fois : A est vraie. Les rangs vont de $1$ à $5$ et non de $0$ à $4$ : D est fausse.

**Étape 2 — Calculer les termes théoriques.**
Pour $f(x)=x^2$, $a=1$ et $h=0{,}1$, $t_k=2a+kh=2+0{,}1k$. On obtient $2{,}1$ ; $2{,}2$ ; $2{,}3$ ; $2{,}4$ ; $2{,}5$.

**Étape 3 — Examiner les flottants et l'arrondi.**
Sans arrondi, Python affiche par exemple 2.100000000000002 pour le premier terme : C est vraie. L'appel round(t, 6) ramène chaque valeur à six décimales, et l'affichage donne bien $2{,}1$, $2{,}2$, $2{,}3$, $2{,}4$, $2{,}5$, un par ligne : B est vraie. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le script affiche cinq nombres. », la proposition B : « Le script affiche exactement $2{,}1$, $2{,}2$, $2{,}3$, $2{,}4$ et $2{,}5$ (un par ligne). » et la proposition C : « Sans l'appel à round, le premier nombre affiché serait 2.100000000000002. ».`,
    r`**Étape 1 — Développer $t_1$ en fonction de $a$.**
$(a+0{,}1)^3=a^3+0{,}3a^2+0{,}03a+0{,}001$. En retirant $a^3$ et en divisant par $h=0{,}1$ :
$$t_1=\frac{0{,}3a^2+0{,}03a+0{,}001}{0{,}1}=3a^2+0{,}3a+0{,}01.$$

**Étape 2 — Poser l'équation.**
$t_1=3{,}31$ équivaut à $3a^2+0{,}3a+0{,}01=3{,}31$, soit $3a^2+0{,}3a-3{,}3=0$. En multipliant par $10$ puis en divisant par $3$ : $10a^2+a-11=0$.

**Étape 3 — Résoudre.**
$\Delta=1^2-4\times 10\times(-11)=1+440=441=21^2$. Les solutions sont $a=\dfrac{-1-21}{20}=-1{,}1$ et $a=\dfrac{-1+21}{20}=1$. La valeur positive demandée est donc $a=1$.

**Étape 4 — Vérifier.**
Pour $a=1$, $t_1=\dfrac{1{,}1^3-1^3}{0{,}1}=\dfrac{1{,}331-1}{0{,}1}=3{,}31$. La solution convient.

> **Conclusion.** La valeur positive cherchée est $\boxed{1}$.`,
  ],
  "1re-python-p4-s2": [
    r`**Étape 1 — Initialiser le meilleur candidat.**
L'algorithme commence par $\text{meilleur} = L[0] = 6$ et $\text{indice} = 0$.

**Étape 2 — Parcourir la liste indice par indice.**
- $i = 1$ : $L[1] = 3$ n'est pas strictement supérieur à $6$, rien ne change.
- $i = 2$ : $9 > 6$, donc $\text{meilleur} = 9$ et $\text{indice} = 2$.
- $i = 3$ : $4 > 9$ est faux, rien ne change.
- $i = 4$ : $L[4] = 9$ n'est pas strictement supérieur à $9$ : la comparaison stricte refuse cette seconde occurrence.

**Étape 3 — Conclure et écarter les distracteurs.**
La fonction renvoie le couple $(9, 2)$. L'option A $(9, 4)$ correspondrait à la comparaison large, l'option C à l'initialisation, l'option D à un mauvais indice.

> **Conclusion.** La bonne réponse est la proposition B : « $(9, 2)$ ».`,
    r`**Étape 1 — Repérer les bornes de la boucle.**
La boucle parcourt les indices $i$ de $1$ à $n - 1$. Avec $n = 8$, l'indice $i$ prend donc les valeurs $1, 2, 3, 4, 5, 6, 7$.

**Étape 2 — Compter les comparaisons.**
Chaque tour de boucle effectue exactement une comparaison $L[i] > \text{meilleur}$, qu'elle soit vraie ou fausse. Il y a $7$ tours, soit $n - 1 = 8 - 1 = 7$ comparaisons.

**Étape 3 — Vérifier.**
L'élément $L[0]$ sert d'initialisation et n'est jamais comparé : c'est pourquoi on obtient $7$ et non $8$. Le coût est linéaire, de l'ordre de $n$.

> **Conclusion.** Le nombre de comparaisons effectuées est $\boxed{7}$.`,
    r`**Étape 1 — Initialiser avec le premier élément.**
On pose $\text{meilleur} = L[0] = -7$ et $\text{indice} = 0$. L'initialisation à $L[0]$ évite de partir de $0$, qui serait plus grand que tous les éléments de la liste.

**Étape 2 — Parcourir la liste.**
- $i = 1$ : $-3 > -7$ est vrai, donc $\text{meilleur} = -3$ et $\text{indice} = 1$.
- $i = 2$ : $-9 > -3$ est faux.
- $i = 3$ : $-3 > -3$ est faux, car la comparaison est stricte : la seconde occurrence de $-3$ n'est pas retenue.
- $i = 4$ : $-5 > -3$ est faux.

**Étape 3 — Vérifier.**
Le plus grand élément de la liste est bien $-3$, atteint pour la première fois à l'indice $1$. L'algorithme renvoie le couple $(-3, 1)$.

> **Conclusion.** La valeur du maximum renvoyée est $\boxed{-3}$.`,
    r`**Étape 1 — Analyser la condition large.**
Avec $L[i] \ge \text{meilleur}$, la condition est vraie dans deux situations : soit $L[i]$ dépasse strictement le meilleur candidat, soit $L[i]$ lui est égal.

**Étape 2 — Étudier une égalité avec le maximum.**
Supposons que le maximum $M$ apparaisse aux indices $i_1 < i_2$. Au passage à $i_1$, on a $M \ge \text{meilleur}$ puisque $M$ est le maximum, donc $\text{indice} = i_1$. Au passage à $i_2$, on a $M = \text{meilleur}$, donc la condition large $M \ge M$ est encore vraie et $\text{indice} = i_2$.

**Étape 3 — Généraliser.**
À chaque nouvelle occurrence du maximum, l'indice est mis à jour : à la fin du parcours, c'est donc la dernière occurrence qui reste enregistrée.

> **Conclusion.** Avec la comparaison large, l'algorithme renvoie « la dernière » occurrence du maximum.`,
    r`**Étape 1 — Initialiser le minimum.**
On pose $\text{meilleur} = 5$ et $\text{indice} = 0$, puis on parcourt les indices $1$ à $4$ avec la condition $L[i] < \text{meilleur}$.

**Étape 2 — Dérouler la boucle.**
- $i = 1$ : $1 < 5$ est vrai, donc $\text{meilleur} = 1$ et $\text{indice} = 1$.
- $i = 2$ : $4 < 1$ est faux.
- $i = 3$ : $1 < 1$ est faux, car la comparaison reste stricte pour le minimum : la seconde occurrence de $1$ n'est pas retenue.
- $i = 4$ : $6 < 1$ est faux.

**Étape 3 — Écarter les distracteurs.**
La fonction renvoie $(1, 1)$. L'option A $(1, 3)$ correspondrait à une comparaison large, l'option B est la valeur initiale, l'option D est le dernier élément de la liste.

> **Conclusion.** La bonne réponse est la proposition C : « $(1, 1)$ ».`,
    r`**Étape 1 — Calculer les valeurs échantillonnées.**
On utilise la forme canonique $f(x) = (x - 3)^2 - 4$. Pour $x = 1\,;\,1{,}5\,;\,2\,;\,2{,}5\,;\,3\,;\,3{,}5\,;\,4\,;\,4{,}5\,;\,5$, on obtient :
$$L = [0,\; -1{,}75,\; -3,\; -3{,}75,\; -4,\; -3{,}75,\; -3,\; -1{,}75,\; 0].$$

**Étape 2 — Repérer le minimum et son indice.**
Le plus petit nombre de $L$ est $-4$. Il apparaît une seule fois, à l'indice $i = 4$ (le cinquième élément, car les indices commencent à $0$).

**Étape 3 — Revenir à l'abscisse.**
L'abscisse correspondante est $x = 1 + 4 \times 0{,}5 = 1 + 2 = 3$. On vérifie que $f(3) = 9 - 18 + 5 = -4$, ce qui est bien le minimum exact de $f$.

> **Conclusion.** Le minimum de la liste permet d'atteindre $\boxed{3}$.`,
    r`**Étape 1 — Examiner l'initialisation (proposition A).**
En partant de $\text{meilleur} = L[0]$, le candidat initial est un élément réel de la liste. Même si tous les nombres sont négatifs, chaque élément est comparé à un autre élément de la liste et non à $0$. La proposition A est vraie.

**Étape 2 — Examiner la comparaison stricte (proposition B).**
Si le maximum $M$ est atteint plusieurs fois, la condition $M > \text{meilleur}$ est fausse dès la deuxième occurrence, puisque $\text{meilleur} = M$ déjà. L'algorithme conserve donc le premier indice, pas le dernier. La proposition B est fausse.

**Étape 3 — Examiner le coût et la méthode (propositions C et D).**
La boucle va de $i = 1$ à $n - 1$ et fait une comparaison par tour, soit $n - 1$ comparaisons : C est vraie. Chaque élément n'est comparé qu'au meilleur candidat courant, pas à tous les autres : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'initialisation $\text{meilleur} = L[0]$ permet de traiter correctement une liste ne contenant que des nombres négatifs. » et la proposition C : « La boucle effectue $n - 1$ comparaisons pour une liste de longueur $n$. ».`,
    r`**Étape 1 — Identifier l'abscisse de départ.**
L'intervalle est $[1\,;\,9]$, donc le premier point, d'indice $0$, a pour abscisse $x_0 = a = 1$.

**Étape 2 — Identifier le pas.**
Chaque point suivant s'obtient en ajoutant le pas $h = 0{,}25$. Ainsi $x_1 = 1 + 0{,}25$, $x_2 = 1 + 2 \times 0{,}25$, et plus généralement $x_i = 1 + i \times 0{,}25$.

**Étape 3 — Vérifier sur le dernier point.**
L'intervalle a pour longueur $9 - 1 = 8$, et $8 / 0{,}25 = 32$, donc le dernier point a l'indice $32$. La formule donne $x_{32} = 1 + 32 \times 0{,}25 = 1 + 8 = 9$, ce qui correspond bien au bord droit.

> **Conclusion.** L'abscisse du point d'indice $i$ est $\boxed{1+0.25\,i}$.`,
    r`**Étape 1 — Repérer l'erreur d'initialisation.**
La variable $\text{meilleur}$ est initialisée à $0$ et non à $L[0] = -4$. Or, dans la liste $L = [-4, -1, -6]$, tous les nombres sont négatifs : aucun n'est strictement supérieur à $0$.

**Étape 2 — Dérouler la boucle.**
- $i = 0$ : $-4 > 0$ est faux.
- $i = 1$ : $-1 > 0$ est faux.
- $i = 2$ : $-6 > 0$ est faux.

**Étape 3 — Conclure et écarter les distracteurs.**
Aucune affectation n'a lieu, donc la fonction renvoie $(0, 0)$ : la valeur $0$ n'appartient même pas à $L$. L'option B $(-1, 1)$ serait le bon résultat avec l'initialisation correcte $\text{meilleur} = L[0]$ ; l'option C est le premier élément et l'option D le dernier élément de la liste.

> **Conclusion.** La bonne réponse est la proposition A : « $(0, 0)$ ».`,
    r`**Étape 1 — Repérer les occurrences du maximum.**
La liste $L = [5, -2, 9, 4, 9, 9, 1]$ a pour maximum $9$. Ce maximum apparaît trois fois, aux indices $2$, $4$ et $5$.

**Étape 2 — Version stricte.**
Avec $L[i] > \text{meilleur}$, la condition n'est vraie qu'à la première apparition du maximum : à $i = 2$, $9 > 5$. Ensuite, $9 > 9$ est faux aux indices $4$ et $5$. La version stricte renvoie donc l'indice $2$.

**Étape 3 — Version large.**
Avec $L[i] \ge \text{meilleur}$, chaque nouvelle occurrence du maximum vérifie l'inégalité : $9 \ge 9$ est vrai. L'indice est donc mis à jour aux indices $2$, $4$ puis $5$. La version large renvoie l'indice $5$.

**Étape 4 — Calculer la différence.**
La différence demandée vaut $5 - 2 = 3$.

> **Conclusion.** La différence entre les deux indices renvoyés est $\boxed{3}$.`,
    r`**Étape 1 — Calculer les valeurs échantillonnées.**
Pour $x = 0\,;\,0{,}5\,;\,1\,;\,1{,}5\,;\,2$, on obtient :
$$L = [3{,}69,\; 2{,}64,\; 2{,}09,\; 2{,}04,\; 2{,}49].$$

**Étape 2 — Trouver le minimum de la liste.**
Le plus petit nombre de $L$ est $2{,}04$, atteint à l'indice $3$, c'est-à-dire pour $x = 0 + 3 \times 0{,}5 = 1{,}5$. La grille ne contient pas $x = 1{,}3$ : le minimum échantillonné n'est donc pas le minimum exact.

**Étape 3 — Déterminer le minimum exact.**
Pour tout réel $x$, $(x - 1{,}3)^2 \ge 0$, donc $f(x) \ge 2$, avec égalité si et seulement si $x = 1{,}3$. Le minimum exact de $f$ sur $\mathbb{R}$ vaut donc $2$.

**Étape 4 — Calculer l'écart.**
La différence demandée est $2{,}04 - 2 = 0{,}04$.

> **Conclusion.** Le minimum de la liste dépasse le minimum exact de $\boxed{0{,}04}$.`,
    r`**Étape 1 — Calculer les valeurs de la liste.**
On a $g(x) = (x - 2)^2 - 3$, donc :
$$L = [g(0), g(1), g(2), g(3), g(4)] = [1,\; -2,\; -3,\; -2,\; 1].$$

**Étape 2 — Étudier le minimum (proposition B).**
Le plus petit élément de $L$ est $-3$, atteint une seule fois à l'indice $2$ (pour $x = 2$). La proposition B est vraie.

**Étape 3 — Étudier le maximum (propositions A, C et D).**
Le plus grand élément de $L$ est $1$, atteint aux indices $0$ et $4$ : la proposition D est vraie. Avec la comparaison stricte, la seconde occurrence $L[4] = 1$ n'est pas strictement supérieure à $1$ : l'indice renvoyé est $0$, donc A est fausse. Avec la comparaison large $1 \ge 1$, l'indice est mis à jour à $4$, donc C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Le minimum de la liste est $-3$, atteint à l'indice $2$. » et la proposition D : « Le maximum de la liste vaut $1$ et il est atteint deux fois, aux indices $0$ et $4$. ».`,
    r`**Étape 1 — Repérer la place de l'affectation indice = i.**
Dans ce code, l'instruction indice = i est alignée sur le if : elle appartient à la boucle for mais se trouve hors du if. Elle s'exécute donc à chaque tour, même lorsque la condition $L[i] < \text{meilleur}$ est fausse.

**Étape 2 — Dérouler la boucle.**
- $i = 1$ : $3 < 7$ est vrai, donc $\text{meilleur} = 3$ ; puis $\text{indice} = 1$.
- $i = 2$ : $8 < 3$ est faux ; $\text{indice} = 2$ quand même.
- $i = 3$ : $1 < 3$ est vrai, donc $\text{meilleur} = 1$ ; puis $\text{indice} = 3$.
- $i = 4$ : $5 < 1$ est faux ; $\text{indice} = 4$ quand même.

**Étape 3 — Conclure et écarter les distracteurs.**
La fonction renvoie $(1, 4)$ : la valeur est correcte, mais l'indice est celui du dernier élément parcouru. L'option A $(1, 3)$ serait le résultat attendu avec une indentation correcte ; B et C sont fausses.

> **Conclusion.** La bonne réponse est la proposition D : « $(1, 4)$ ».`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $L = [-5, -2, -8]$, on initialise $\text{meilleur} = -5$ et $\text{indice} = 0$. Puis $-2 > -5$ est vrai (indice $1$) et $-8 > -2$ est faux. La version stricte renvoie $(-2, 1)$ : A est vraie.

**Étape 2 — Vérifier les propositions B et C.**
Pour $L = [3, 7, 7, 2, 7]$, le maximum $7$ apparaît aux indices $1$, $2$ et $4$. Avec la comparaison stricte, seule la première occurrence déclenche l'affectation : on obtient $(7, 1)$, donc B est fausse. Avec la comparaison large, chaque occurrence de $7$ vérifie $7 \ge \text{meilleur}$ : on obtient $(7, 4)$, donc C est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $L = [-1, -1, -3]$, on part de $\text{meilleur} = -1$ et $\text{indice} = 0$. À $i = 1$, $-1 \ge -1$ est vrai : l'indice devient $1$. À $i = 2$, $-3 \ge -1$ est faux. La version large renvoie $(-1, 1)$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $L = [-5, -2, -8]$, la version stricte renvoie $(-2, 1)$. », la proposition C : « Pour $L = [3, 7, 7, 2, 7]$, la version large renvoie $(7, 4)$. » et la proposition D : « Pour $L = [-1, -1, -3]$, la version large renvoie $(-1, 1)$. ».`,
    r`**Étape 1 — Reconnaître le début d'un carré.**
On sait que $(x - 6)^2 = x^2 - 12x + 36$, car le double produit $2 \times 6 \times x$ vaut bien $12x$.

**Étape 2 — Ajuster le terme constant.**
On écrit $x^2 - 12x = (x - 6)^2 - 36$, puis :
$$f(x) = x^2 - 12x + 32 = (x - 6)^2 - 36 + 32 = (x - 6)^2 - 4.$$

**Étape 3 — Vérifier le minimum.**
Pour tout réel $x$, $(x - 6)^2 \ge 0$, donc $f(x) \ge -4$, avec égalité si et seulement si $x = 6$. Le minimum exact de $f$ sur $\mathbb{R}$ vaut donc $-4$, atteint en $x = 6$. Comme $6$ est un point de la grille (indice $6$), la liste contient $f(6) = -4$ et son minimum coïncide avec le minimum exact.

> **Conclusion.** La forme canonique de $f$ est $\boxed{(x-6)^2-4}$.`,
    r`**Étape 1 — Calculer la liste échantillonnée.**
Avec $g(x) = (x - 4)^2 - 1$ et le pas $1{,}5$, les abscisses sont $0\,;\,1{,}5\,;\,3\,;\,4{,}5\,;\,6$ :
$$L = [g(0), g(1{,}5), g(3), g(4{,}5), g(6)] = [15,\; 5{,}25,\; 0,\; -0{,}75,\; 3].$$

**Étape 2 — Trouver le minimum de la liste.**
Le minimum de $L$ est $-0{,}75$, atteint à l'indice $3$, c'est-à-dire pour $x = 0 + 3 \times 1{,}5 = 4{,}5$.

**Étape 3 — Comparer avec le minimum exact.**
Pour tout réel $x$, $(x - 4)^2 \ge 0$, donc $g(x) \ge -1$, avec égalité si et seulement si $x = 4$. Le minimum exact de $g$ sur $\mathbb{R}$ vaut $-1$, atteint en $x = 4$. Or $4$ n'est pas sur la grille (les abscisses sont des multiples de $1{,}5$) et $-0{,}75 \ne -1$.

**Étape 4 — Conclure.**
Le minimum échantillonné est strictement supérieur au minimum exact : ce n'est donc pas le minimum exact de $g$.

> **Conclusion.** Le minimum de la liste n'est pas le minimum exact de $g$ : la réponse est « non ».`,
    r`**Étape 1 — Majorer le nombre d'affectations.**
La boucle effectue $n - 1$ tours, de $i = 1$ à $n - 1$. À chaque tour, l'affectation $\text{meilleur} = L[i]$ est exécutée au plus une fois, donc $r \le n - 1$. La proposition A est fausse : pour la liste strictement décroissante $[5, 3, 1]$, on a $r = 0$ et non $2$.

**Étape 2 — Caractériser le cas $r = 0$.**
Si $r = 0$, la variable $\text{meilleur}$ reste égale à $L[0]$ pendant tout le parcours : aucun $L[i]$ avec $i \ge 1$ n'est strictement supérieur à $L[0]$. Donc $L[0]$ est le maximum de $L$. Réciproquement, si $L[0]$ est le maximum, alors $L[i] \le L[0]$ pour tout $i$, la condition $L[i] > \text{meilleur}$ est toujours fausse et $r = 0$. La proposition B est vraie.

**Étape 3 — Réfuter C et D.**
Pour $L = [1, 2, 3]$, $L[0]$ est le minimum et pourtant $r = 2$ : C est fausse. Pour $L = [5, 3, 1]$, on a $r = 0$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $r \le n - 1$, et $r = 0$ si et seulement si $L[0]$ est le maximum de $L$. ».`,
    r`**Étape 1 — Compter les tours de boucle.**
Les indices parcourus sont $1, 2, \dots, n - 1$. Il y a donc $(n - 1) - 1 + 1 = n - 1$ tours de boucle.

**Étape 2 — Compter les comparaisons par tour.**
À chaque tour, le programme effectue exactement deux comparaisons : $L[i] > \text{maxi}$ et $L[i] < \text{mini}$, que l'une ou l'autre soit vraie ou fausse. Le nombre total de comparaisons est donc le produit du nombre de tours par $2$ :
$$2 \times (n - 1) = 2n - 2.$$

**Étape 3 — Vérifier sur de petits exemples.**
Pour $n = 1$, la boucle ne s'exécute pas et la formule donne $2 \times 1 - 2 = 0$ : c'est cohérent. Pour $n = 4$, il y a $3$ tours et $6$ comparaisons, ce que confirme $2 \times 4 - 2 = 6$.

> **Conclusion.** Le nombre total de comparaisons est $\boxed{2n-2}$.`,
    r`**Étape 1 — Mettre la fonction sous forme canonique.**
On a $f(x) = x^2 - 9x + 14 = (x - 4{,}5)^2 - 20{,}25 + 14 = (x - 4{,}5)^2 - 6{,}25$. Le minimum exact de $f$ sur $\mathbb{R}$ vaut donc $-6{,}25$, atteint en $x = 4{,}5$.

**Étape 2 — Repérer les indices utiles.**
L'abscisse du point d'indice $i$ est $x_i = 0 + 0{,}5\,i$. L'abscisse $4{,}5$ correspond à $i = 9$ : la liste contient $f(4{,}5) = -6{,}25$, atteint une seule fois. La liste a $19$ éléments, donc la recherche du minimum effectue $19 - 1 = 18$ comparaisons : D est fausse. Le minimum de la liste est bien $-6{,}25$ à l'indice $9$, égal au minimum exact : A est vraie.

**Étape 3 — Étudier le maximum.**
Comme $f$ est symétrique par rapport à $x = 4{,}5$ et croît en s'éloignant de $4{,}5$, le maximum de la liste est $f(0) = f(9) = 14$, atteint deux fois, aux indices $0$ et $18$. B est fausse. La comparaison stricte conserve la première occurrence, indice $0$, donc C est fausse (la version large renverrait l'indice $18$).

> **Conclusion.** La bonne réponse est la proposition A : « Le minimum de la liste est $-6{,}25$, atteint à l'indice $9$, et il coïncide avec le minimum exact de $f$. ».`,
    r`**Étape 1 — Déterminer la longueur de la liste.**
L'intervalle $[-1\,;\,9]$ a pour longueur $9 - (-1) = 10$. Avec le pas $0{,}5$, il y a $10 / 0{,}5 = 20$ pas, donc $n = 21$ valeurs, indexées de $0$ à $20$. L'abscisse d'indice $i$ est $x_i = -1 + 0{,}5\,i$.

**Étape 2 — Trouver l'indice du minimum.**
On écrit $f(x) = x^2 - 8x + 7 = (x - 4)^2 - 9$. Le minimum exact est $-9$, atteint en $x = 4$, qui est sur la grille : $-1 + 0{,}5\,i = 4$ donne $0{,}5\,i = 5$, soit $i = 10$. Donc $i_{\min} = 10$.

**Étape 3 — Trouver les deux indices du maximum.**
Sur $[-1\,;\,9]$, la fonction est symétrique par rapport à $x = 4$. Le maximum est donc atteint aux deux bords : $f(-1) = 1 + 8 + 7 = 16$ (indice $0$) et $f(9) = 81 - 72 + 7 = 16$ (indice $20$). La comparaison stricte conserve la première occurrence : $i_1 = 0$. La comparaison large conserve la dernière : $i_2 = 20$.

**Étape 4 — Calculer la somme.**
$i_{\min} + i_1 + i_2 = 10 + 0 + 20 = 30$.

> **Conclusion.** On obtient $i_{\min} + i_1 + i_2 = \boxed{30}$.`,
  ],
  "1re-python-p4-s3": [
    r`**Étape 1 — Relire la règle de la dichotomie.**
Dans l'algorithme du cours, une fois l'intervalle $[a\,;\,b]$ fixé, on calcule le milieu de l'intervalle par la formule
$$m = \frac{a+b}{2}.$$
Il s'agit bien de la moyenne des deux bornes.

**Étape 2 — Écarter les autres propositions.**
A propose $\frac{b-a}{2}$, qui est la moitié de la largeur de l'intervalle et non son milieu. C propose la somme $a+b$, qui n'est pas divisée par $2$. D propose $2(b-a)$, qui dépend de la largeur et double même cette largeur. Aucune de ces trois expressions n'est la moyenne de $a$ et $b$.

**Étape 3 — Vérifier sur un exemple.**
Pour $[a\,;\,b] = [1\,;\,5]$, la formule donne $m = \frac{1+5}{2} = 3$, qui est bien le centre de l'intervalle.

> **Conclusion.** La bonne réponse est la proposition B : « $m = \dfrac{a+b}{2}$ ».`,
    r`**Étape 1 — Calculer le milieu de l'intervalle.**
On a $a = 1$ et $b = 2$, donc
$$m = \frac{a+b}{2} = \frac{1+2}{2} = 1{,}5.$$

**Étape 2 — Calculer $f(m)$ et son signe.**
Comme $f(x) = x^2 - 2$, on obtient
$$f(1{,}5) = 1{,}5^2 - 2 = 2{,}25 - 2 = 0{,}25 > 0.$$
On sait déjà que $f(1) = -1 < 0$.

**Étape 3 — Appliquer la règle de mise à jour.**
Le produit $f(1)f(1{,}5) = (-1) \times 0{,}25 = -0{,}25$ est négatif, donc $f(1)f(1{,}5) \le 0$. Le changement de signe subsiste sur $[1\,;\,1{,}5]$ : on remplace $b$ par $m$, c'est-à-dire $b = 1{,}5$. L'intervalle devient $[1\,;\,1{,}5]$.

**Étape 4 — Vérifier la cohérence.**
La racine $\sqrt{2} \approx 1{,}414$ appartient bien à $[1\,;\,1{,}5]$, puisque $f(1{,}5) > 0$ et $f(1) < 0$.

> **Conclusion.** La nouvelle valeur de $b$ est $\boxed{1{,}5}$.`,
    r`**Étape 1 — Énoncer le théorème des valeurs intermédiaires.**
Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)f(b) \le 0$, alors $0$ est compris entre $f(a)$ et $f(b)$. Le théorème des valeurs intermédiaires affirme qu'il existe au moins un réel $c \in [a\,;\,b]$ tel que $f(c) = 0$.

**Étape 2 — Reconnaître la bonne proposition.**
Dire qu'il existe $c \in [a\,;\,b]$ avec $f(c) = 0$ signifie que l'équation $f(x) = 0$ admet au moins une solution dans $[a\,;\,b]$ : c'est la proposition C.

**Étape 3 — Pourquoi les autres sont fausses.**
A est faux : le TVI ne dit rien sur la monotonie de $f$. B est faux : l'unicité n'est garantie que si $f$ est de plus strictement monotone. D est faux : $f(a)f(b) \le 0$ n'impose pas $f(a) = f(b)$ ; par exemple $f(x) = x$ sur $[-1\,;\,1]$ donne $f(-1) = -1$ et $f(1) = 1$.

> **Conclusion.** La bonne réponse est la proposition C : « L'équation $f(x)=0$ admet au moins une solution dans $[a\,;\,b]$ ».`,
    r`**Étape 1 — Existence de la solution.**
La fonction $f$ est continue sur $[a\,;\,b]$ et $f(a)f(b) \le 0$. D'après le théorème des valeurs intermédiaires, l'équation $f(x) = 0$ admet au moins une solution dans $[a\,;\,b]$.

**Étape 2 — Unicité de la solution.**
Supposons que $f(x_1) = 0$ et $f(x_2) = 0$ avec $x_1 < x_2$ dans $[a\,;\,b]$. Comme $f$ est strictement monotone, elle est strictement croissante ou strictement décroissante, donc $f(x_1) \neq f(x_2)$, ce qui est contradictoire. Il ne peut donc y avoir deux solutions distinctes.

**Étape 3 — Conclure.**
Existence et unicité sont réunies : l'équation $f(x) = 0$ possède exactement une solution dans $[a\,;\,b]$.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire la largeur après $n$ itérations.**
Chaque passage dans la boucle divise la largeur par $2$. Après $n$ itérations, la largeur vaut donc
$$L_n = \frac{b-a}{2^n}.$$
Ici $b - a = 3$ et $n = 5$.

**Étape 2 — Calculer la largeur.**
On obtient
$$L_5 = \frac{3}{2^5} = \frac{3}{32} = 0{,}09375.$$

**Étape 3 — Vérifier.**
On peut dérouler les divisions : $3 \div 2 = 1{,}5$, puis $0{,}75$, $0{,}375$, $0{,}1875$ et $0{,}09375$ après la cinquième division. On retrouve bien $\frac{3}{32}$.

> **Conclusion.** La largeur de l'intervalle après $5$ itérations est $\boxed{0{,}09375}$.`,
    r`**Étape 1 — Première itération.**
Sur $[1\,;\,2]$, le milieu vaut $m_1 = \frac{1+2}{2} = 1{,}5$ et
$$f(1{,}5) = 1{,}5^2 - 2 = 0{,}25 > 0.$$
Comme $f(1) = -1 < 0$, on a $f(1)f(1{,}5) < 0$ : on remplace $b$ par $1{,}5$ et l'intervalle devient $[1\,;\,1{,}5]$.

**Étape 2 — Deuxième itération.**
Le nouveau milieu vaut $m_2 = \frac{1+1{,}5}{2} = 1{,}25$ et
$$f(1{,}25) = 1{,}25^2 - 2 = 1{,}5625 - 2 = -0{,}4375 < 0.$$
Alors $f(1)f(1{,}25) = (-1) \times (-0{,}4375) > 0$ : le changement de signe n'est pas dans $[1\,;\,1{,}25]$. On remplace donc $a$ par $1{,}25$ et l'intervalle devient $[1{,}25\,;\,1{,}5]$.

**Étape 3 — Choisir et vérifier.**
La racine $\sqrt{2} \approx 1{,}414$ appartient bien à $[1{,}25\,;\,1{,}5]$. La proposition A est la seule qui corresponde ; B, C et D contiennent des bornes qui ne sont pas celles obtenues.

> **Conclusion.** La bonne réponse est la proposition A : « $[1{,}25\,;\,1{,}5]$ ».`,
    r`**Étape 1 — Analyser la division par deux.**
A : à chaque passage, la largeur $b-a$ est remplacée par la largeur de la moitié conservée, soit $\frac{b-a}{2}$. La largeur est donc bien divisée par $2$ : A est vraie.

**Étape 2 — Étudier la moitié conservée.**
B est fausse : la moitié conservée dépend du signe de $f(a)f(m)$. Si $f(a)f(m) \le 0$, on garde $[a\,;\,m]$ (moitié gauche) ; sinon on garde $[m\,;\,b]$ (moitié droite). L'algorithme ne garde donc pas toujours la moitié gauche.

**Étape 3 — Vérifier la règle et la condition d'arrêt.**
C reprend exactement la règle du cours : si $f(a)f(m) \le 0$, on pose $b = m$. C est vraie.
La boucle est « while $b-a > eps$ » : elle s'exécute tant que $b-a > eps$ et s'arrête donc dès que $b-a \le eps$. D est vraie.

**Étape 4 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Chaque passage dans la boucle divise la largeur de l'intervalle par $2$. », la proposition C : « Si $f(a)f(m) \le 0$, on remplace $b$ par $m$. » et la proposition D : « La boucle s'arrête lorsque la largeur $b-a$ devient inférieure ou égale à $eps$. ».`,
    r`**Étape 1 — Calculer la largeur initiale.**
L'intervalle de départ est $[1\,;\,4]$, de largeur $b - a = 4 - 1 = 3$. Après $n$ itérations, la largeur vaut $\frac{3}{2^n}$.

**Étape 2 — Comparer avec la précision demandée.**
On veut $\frac{3}{2^n} \le 10^{-3}$, c'est-à-dire $2^n \ge \frac{3}{10^{-3}} = 3000$. Or $2^{11} = 2048 < 3000$ et $2^{12} = 4096 \ge 3000$. Il faut donc au moins $12$ itérations.

**Étape 3 — Vérifier la valeur après 11 itérations.**
Après $11$ itérations, la largeur vaut $\frac{3}{2048} \approx 0{,}00146 > 0{,}001$. On n'atteint donc pas la précision $10^{-3}$ avec $11$ itérations : l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Première itération.**
Ici $f(1) = 1 + 2 - 5 = -2 < 0$ et $f(2) = 8 + 4 - 5 = 7 > 0$. Le milieu est $m_1 = 1{,}5$ et
$$f(1{,}5) = 1{,}5^3 + 2 \times 1{,}5 - 5 = 3{,}375 + 3 - 5 = 1{,}375 > 0.$$
Donc $f(1)f(1{,}5) < 0$ : on remplace $b$ par $1{,}5$, d'où $[1\,;\,1{,}5]$.

**Étape 2 — Deuxième itération.**
Le milieu est $m_2 = \frac{1+1{,}5}{2} = 1{,}25$ et
$$f(1{,}25) = 1{,}25^3 + 2{,}5 - 5 = 1{,}953125 + 2{,}5 - 5 = -0{,}546875 < 0.$$
Comme $f(1) < 0$ et $f(1{,}25) < 0$, leur produit est positif : on remplace $a$ par $1{,}25$, d'où $[1{,}25\,;\,1{,}5]$.

**Étape 3 — Troisième itération.**
Le milieu est $m_3 = \frac{1{,}25+1{,}5}{2} = 1{,}375$ et
$$f(1{,}375) = 1{,}375^3 + 2{,}75 - 5 = 2{,}599609375 + 2{,}75 - 5 = 0{,}349609375 > 0.$$
Alors $f(1{,}25)f(1{,}375) < 0$ : on remplace $b$ par $1{,}375$. L'intervalle final est $[1{,}25\,;\,1{,}375]$, ce qui correspond à D.

**Étape 4 — Écarter les autres propositions.**
A est l'intervalle après deux itérations seulement. B et C contiennent $1$ ou $1{,}5$, bornes déjà éliminées.

> **Conclusion.** La bonne réponse est la proposition D : « $[1{,}25\,;\,1{,}375]$ ».`,
    r`**Étape 1 — Calculer la largeur initiale.**
L'intervalle de départ est $[2\,;\,7]$, donc $b - a = 7 - 2 = 5$. Après $n$ itérations, la largeur vaut $\frac{5}{2^n}$.

**Étape 2 — Poser l'inégalité.**
On veut $\frac{5}{2^n} \le 0{,}05$, ce qui équivaut à
$$2^n \ge \frac{5}{0{,}05} = 100.$$

**Étape 3 — Trouver le plus petit entier $n$.**
On calcule les puissances de $2$ : $2^6 = 64 < 100$ et $2^7 = 128 \ge 100$. Le plus petit entier convenable est donc $n = 7$.

**Étape 4 — Vérifier.**
Après $7$ itérations, la largeur vaut $\frac{5}{128} \approx 0{,}039 \le 0{,}05$. Après $6$ itérations, elle vaut $\frac{5}{64} \approx 0{,}078 > 0{,}05$ : $6$ itérations ne suffisent pas. Le minimum est bien $7$.

> **Conclusion.** Le nombre minimal d'itérations est $\boxed{7}$.`,
    r`**Étape 1 — Vérifier la conservation de la racine.**
Initialement, $\alpha \in [a\,;\,b]$. À une étape, le milieu $m$ partage l'intervalle en $[a\,;\,m]$ et $[m\,;\,b]$, et $\alpha$ appartient à l'un au moins des deux. La règle du cours conserve la moitié où $f$ change de signe : c'est celle qui contient $\alpha$. Par récurrence, l'intervalle courant contient toujours $\alpha$ : A est vraie.

**Étape 2 — Vérifier le signe aux bornes.**
Au départ $f(a)f(b) \le 0$. Si $f(a)f(m) \le 0$, le nouvel intervalle $[a\,;\,m]$ vérifie encore $f(a)f(m) \le 0$. Sinon $f(a)f(m) > 0$, donc $f(a)$ et $f(m)$ ont le même signe strict ; comme $f(a)f(b) \le 0$, on obtient $f(m)f(b) \le 0$ et le nouvel intervalle $[m\,;\,b]$ garde un changement de signe. B est vraie.

**Étape 3 — Écarter C et D.**
C est fausse : le milieu n'est une racine exacte que dans des cas particuliers. D est fausse : la largeur est divisée par $2$ à chaque itération, pas par $4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'intervalle courant contient toujours $\alpha$. » et la proposition B : « Aux bornes de l'intervalle courant, on a toujours $f(a)f(b) \le 0$. ».`,
    r`**Étape 1 — Première itération.**
Sur $[1\,;\,2]$, $m_1 = 1{,}5$ et $f(1{,}5) = 2{,}25 - 3 = -0{,}75 < 0$. Comme $f(1) = -2 < 0$, le produit $f(1)f(1{,}5)$ est positif : on remplace $a$ par $1{,}5$. L'intervalle est $[1{,}5\,;\,2]$.

**Étape 2 — Deuxième itération.**
$m_2 = \frac{1{,}5+2}{2} = 1{,}75$ et $f(1{,}75) = 3{,}0625 - 3 = 0{,}0625 > 0$. Comme $f(1{,}5) < 0$, le produit est négatif : on remplace $b$ par $1{,}75$. L'intervalle est $[1{,}5\,;\,1{,}75]$.

**Étape 3 — Troisième itération.**
$m_3 = \frac{1{,}5+1{,}75}{2} = 1{,}625$ et $f(1{,}625) = 2{,}640625 - 3 = -0{,}359375 < 0$. Comme $f(1{,}5) < 0$, le produit est positif : on remplace $a$ par $1{,}625$. L'intervalle est $[1{,}625\,;\,1{,}75]$.

**Étape 4 — Quatrième itération.**
$$m_4 = \frac{1{,}625 + 1{,}75}{2} = \frac{3{,}375}{2} = 1{,}6875.$$
On vérifie que $\sqrt{3} \approx 1{,}732$ est bien dans $[1{,}625\,;\,1{,}75]$.

> **Conclusion.** La valeur de $m$ à la quatrième itération est $\boxed{1{,}6875}$.`,
    r`**Étape 1 — Itérations nécessaires à Léa.**
Léa part de $[0\,;\,1]$, de largeur $1$. Il faut $2^n \ge \frac{1}{10^{-2}} = 100$. Or $2^6 = 64 < 100$ et $2^7 = 128 \ge 100$, donc Léa effectue au minimum $7$ itérations.

**Étape 2 — Itérations nécessaires à Hugo.**
Hugo part de $[0\,;\,5]$, de largeur $5$. Il faut $2^n \ge \frac{5}{10^{-2}} = 500$. Or $2^8 = 256 < 500$ et $2^9 = 512 \ge 500$, donc Hugo effectue au minimum $9$ itérations.

**Étape 3 — Calculer l'écart et choisir.**
La différence est $9 - 7 = 2$ : Hugo doit faire $2$ itérations supplémentaires. On vérifie que les largeurs finales sont bien $\frac{1}{128} \le 0{,}01$ et $\frac{5}{512} \approx 0{,}0098 \le 0{,}01$.

> **Conclusion.** La bonne réponse est la proposition B : « deux itérations supplémentaires ».`,
    r`**Étape 1 — Calculer la largeur initiale.**
L'intervalle de départ est $[2\,;\,3]$, de largeur $b-a = 1$. Après $n$ itérations, la largeur vaut $\frac{1}{2^n}$.

**Étape 2 — Déterminer le nombre minimal d'itérations.**
On veut $\frac{1}{2^n} \le 0{,}03$, soit $2^n \ge \frac{1}{0{,}03} \approx 33{,}33$. Or $2^5 = 32 < 33{,}33$ et $2^6 = 64 \ge 33{,}33$. Le nombre minimal d'itérations est donc $n = 6$.

**Étape 3 — Calculer la largeur exacte.**
Après $6$ itérations, la largeur vaut
$$\frac{1}{2^6} = \frac{1}{64} = 0{,}015625.$$
Elle est bien inférieure ou égale à $0{,}03$, contrairement à la largeur après $5$ itérations qui vaut $\frac{1}{32} = 0{,}03125 > 0{,}03$.

> **Conclusion.** La largeur exacte de l'intervalle final est $\boxed{0{,}015625}$.`,
    r`**Étape 1 — Rappeler l'effet d'une itération.**
À chaque passage dans la boucle, la largeur $b-a$ est remplacée par la largeur de la moitié conservée, soit exactement $\frac{b-a}{2}$. Après $n$ itérations, la largeur vaut donc $\frac{b-a}{2^n}$.

**Étape 2 — Justifier la terminaison.**
Comme $\varepsilon > 0$ est fixé, la suite $\frac{b-a}{2^n}$ tend vers $0$ et devient inférieure ou égale à $\varepsilon$ pour $n$ assez grand. En particulier, il suffit que $2^n \ge \frac{b-a}{\varepsilon}$. La boucle s'arrête donc toujours : c'est la proposition B.

**Étape 3 — Écarter les autres propositions.**
A est faux : le TVI n'exige pas la stricte monotonie (elle sert seulement à garantir l'unicité). C est faux : aucun nombre d'itérations n'est fixé à $10$ dans l'algorithme. D est faux : le milieu n'est pas nécessairement une racine exacte, la convergence est seulement approchée.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que la largeur est divisée par $2$ à chaque passage et tend vers $0$. ».`,
    r`**Étape 1 — Déterminer le nombre minimal d'itérations.**
La largeur initiale est $1$. On veut $\frac{1}{2^n} \le 0{,}2$, c'est-à-dire $2^n \ge 5$. Comme $2^2 = 4 < 5$ et $2^3 = 8 \ge 5$, il faut $n = 3$ itérations.

**Étape 2 — Première itération.**
$m_1 = 1{,}5$ et $f(1{,}5) = 2{,}25 - 2 = 0{,}25 > 0$. Comme $f(1) = -1 < 0$, on a $f(1)f(1{,}5) < 0$ : on remplace $b$ par $1{,}5$. Intervalle $[1\,;\,1{,}5]$.

**Étape 3 — Deuxième itération.**
$m_2 = 1{,}25$ et $f(1{,}25) = 1{,}5625 - 2 = -0{,}4375 < 0$. Comme $f(1) < 0$, le produit est positif : on remplace $a$ par $1{,}25$. Intervalle $[1{,}25\,;\,1{,}5]$.

**Étape 4 — Troisième itération.**
$m_3 = 1{,}375$ et $f(1{,}375) = 1{,}890625 - 2 = -0{,}109375 < 0$. Comme $f(1{,}25) < 0$, on remplace $a$ par $1{,}375$. L'intervalle final est $[1{,}375\,;\,1{,}5]$, de largeur $0{,}125 \le 0{,}2$. Sa borne inférieure est $1{,}375$.

> **Conclusion.** La borne inférieure de l'intervalle final est $\boxed{1{,}375}$.`,
    r`**Étape 1 — Déterminer le nombre d'itérations.**
La largeur initiale est $2 - 0 = 2$. On veut $\frac{2}{2^n} \le 0{,}1$, soit $2^n \ge 20$. Or $2^4 = 16 < 20$ et $2^5 = 32 \ge 20$ : l'algorithme effectue donc $5$ itérations.

**Étape 2 — Première itération : une racine exacte.**
$m_1 = \frac{0+2}{2} = 1$ et $f(1) = 1 + 1 - 2 = 0$. Alors $f(0)f(1) = (-2) \times 0 = 0 \le 0$ : on remplace $b$ par $1$. L'intervalle devient $[0\,;\,1]$ et la racine $1$ reste une borne.

**Étape 3 — Itérations suivantes.**
Pour tout $x \in [0\,;\,1[$, on a $f(x) < 0$. Ainsi :
- $m_2 = 0{,}5$, $f(0{,}5) = -1{,}25 < 0$ : $f(0)f(0{,}5) > 0$, donc $a = 0{,}5$ ;
- $m_3 = 0{,}75$, $f(0{,}75) = -0{,}6875 < 0$ : $f(0{,}5)f(0{,}75) > 0$, donc $a = 0{,}75$ ;
- $m_4 = 0{,}875$, $f(0{,}875) = -0{,}359375 < 0$ : $a = 0{,}875$ ;
- $m_5 = 0{,}9375$, $f(0{,}9375) = -0{,}18359375 < 0$ : $a = 0{,}9375$.

L'intervalle final est $[0{,}9375\,;\,1]$, de largeur $0{,}0625 \le 0{,}1$.

> **Conclusion.** La valeur de $a$ renvoyée par l'algorithme est $\boxed{0{,}9375}$.`,
    r`**Étape 1 — Exprimer la largeur finale.**
La largeur initiale est $L = b - 1$. Après $6$ itérations, la largeur vaut $\frac{L}{2^6} = \frac{L}{64}$.

**Étape 2 — Retrouver la largeur initiale.**
On sait que la largeur finale vaut exactement $0{,}25$. Donc
$$\frac{L}{64} = 0{,}25 \quad\text{et}\quad L = 0{,}25 \times 64 = 16.$$

**Étape 3 — Retrouver $b$ et vérifier la cohérence.**
Comme $L = b - 1 = 16$, on obtient $b = 17$. Vérifions que l'arrêt après exactement $6$ itérations est possible : la largeur après $5$ itérations vaut $\frac{16}{32} = 0{,}5$ et la largeur après $6$ itérations vaut $\frac{16}{64} = 0{,}25$. L'algorithme s'arrête après $6$ passages si et seulement si $0{,}25 \le \varepsilon < 0{,}5$, ce qui est compatible avec l'énoncé.

> **Conclusion.** La valeur de $b$ est $\boxed{17}$.`,
    r`**Étape 1 — Justifier l'unicité.**
$f$ est dérivable sur $[0\,;\,1]$ et $f'(x) = 3x^2 + 2 > 0$ pour tout $x \in [0\,;\,1]$. Donc $f$ est strictement croissante sur $[0\,;\,1]$. Comme $f$ est continue, $f(0) = -1 < 0$ et $f(1) = 2 > 0$, le TVI donne une unique solution $\alpha$ : A est vraie.

**Étape 2 — Déterminer le nombre d'itérations.**
La largeur initiale vaut $1$. On veut $\frac{1}{2^n} \le 0{,}1$, soit $2^n \ge 10$. Comme $2^3 = 8 < 10$ et $2^4 = 16 \ge 10$, il faut exactement $4$ itérations : B est vraie.

**Étape 3 — Dérouler les quatre itérations.**
- $m_1 = 0{,}5$, $f(0{,}5) = 0{,}125 > 0$ : $b = 0{,}5$, intervalle $[0\,;\,0{,}5]$.
- $m_2 = 0{,}25$, $f(0{,}25) = -0{,}484375 < 0$ : $a = 0{,}25$, intervalle $[0{,}25\,;\,0{,}5]$.
- $m_3 = 0{,}375$, $f(0{,}375) = -0{,}197265625 < 0$ : $a = 0{,}375$.
- $m_4 = 0{,}4375$, $f(0{,}4375) = -0{,}041259765625 < 0$ : $a = 0{,}4375$.

L'intervalle final est $[0{,}4375\,;\,0{,}5]$.

**Étape 4 — Conclure sur C et D.**
C est faux : l'intervalle final est $[0{,}4375\,;\,0{,}5]$ et non $[0{,}375\,;\,0{,}5]$. La racine $\alpha$ appartient à l'intervalle final, donc $0{,}4375 \le \alpha \le 0{,}5$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f$ est strictement croissante sur $[0\,;\,1]$, ce qui garantit l'unicité de $\alpha$. », la proposition B : « Il faut exactement $4$ itérations pour que la largeur de l'intervalle devienne inférieure ou égale à $0{,}1$. » et la proposition D : « Après ces $4$ itérations, on a $0{,}4375 \le \alpha \le 0{,}5$. ».`,
    r`**Étape 1 — Déterminer le nombre d'itérations.**
La largeur initiale est $3 - 0 = 3$. On veut $\frac{3}{2^n} \le 0{,}125$, soit $2^n \ge \frac{3}{0{,}125} = 24$. Or $2^4 = 16 < 24$ et $2^5 = 32 \ge 24$ : l'algorithme effectue $5$ itérations.

**Étape 2 — Première itération.**
La fonction $f(x) = 5 - x^2$ vérifie $f(0) = 5 > 0$ et $f(3) = -4 < 0$. On a $m_1 = 1{,}5$ et $f(1{,}5) = 5 - 2{,}25 = 2{,}75 > 0$. Donc $f(0)f(1{,}5) > 0$ : on remplace $a$ par $1{,}5$. Intervalle $[1{,}5\,;\,3]$.

**Étape 3 — Itérations suivantes.**
- $m_2 = 2{,}25$, $f(2{,}25) = 5 - 5{,}0625 = -0{,}0625 < 0$ : $f(1{,}5)f(2{,}25) < 0$, donc $b = 2{,}25$.
- $m_3 = 1{,}875$, $f(1{,}875) = 5 - 3{,}515625 = 1{,}484375 > 0$ : $f(1{,}5)f(1{,}875) > 0$, donc $a = 1{,}875$.
- $m_4 = 2{,}0625$, $f(2{,}0625) = 5 - 4{,}25390625 = 0{,}74609375 > 0$ : $f(1{,}875)f(2{,}0625) > 0$, donc $a = 2{,}0625$.
- $m_5 = 2{,}15625$, $f(2{,}15625) = 5 - 4{,}6494140625 = 0{,}3505859375 > 0$ : $f(2{,}0625)f(2{,}15625) > 0$, donc $a = 2{,}15625$.

**Étape 4 — Vérifier l'intervalle final.**
L'intervalle final est $[2{,}15625\,;\,2{,}25]$, de largeur $0{,}09375 \le 0{,}125$. La racine $\sqrt{5} \approx 2{,}236$ y appartient bien.

> **Conclusion.** La borne inférieure de l'intervalle final est $\boxed{2{,}15625}$.`,
  ],
  "1re-python-p4-s4": [
    r`**Étape 1 — Écrire la formule de Newton.**
La méthode de Newton donne $x_1=x_0-\frac{f(x_0)}{f'(x_0)}$.

**Étape 2 — Calculer $f(2)$ et $f'(2)$.**
On a $f(2)=2^2-3=4-3=1$ et $f'(2)=2\times 2=4$.

**Étape 3 — Calculer $x_1$.**
$$x_1=2-\frac{1}{4}=\frac{8}{4}-\frac{1}{4}=\frac{7}{4}=1.75.$$
La tangente en $x_0=2$ coupe l'axe des abscisses en $1.75$, plus proche de $\sqrt{3}$ que $2$.

> **Conclusion.** La première approximation vaut $x_1=\boxed{1.75}$.`,
    r`**Étape 1 — Retrouver l'équation de la tangente.**
La tangente à la courbe de $f$ au point d'abscisse $x_n$ passe par le point $(x_n\,;\,f(x_n))$ et a pour coefficient directeur $f'(x_n)$. Son équation est donc $y=f(x_n)+f'(x_n)(x-x_n)$.

**Étape 2 — Éliminer les autres propositions.**
A omet l'ordonnée $f(x_n)$ du point de contact. C échange $f(x_n)$ et $f'(x_n)$ : la pente serait $f(x_n)$ et l'ordonnée initiale $f'(x_n)$. D remplace $+f'(x_n)(x-x_n)$ par $-f'(x_n)(x-x_n)$, ce qui correspond à une pente opposée.

**Étape 3 — Vérifier le lien avec Newton.**
En posant $y=0$ dans cette équation, on retrouve bien $x=x_n-\frac{f(x_n)}{f'(x_n)}$.

> **Conclusion.** La bonne réponse est la proposition B : « $y=f(x_n)+f'(x_n)(x-x_n)$ ».`,
    r`**Étape 1 — Relier l'erreur à l'itération suivante.**
Pour $f(x)=x^2-a$ avec $a>0$, la suite de Newton s'écrit $x_{n+1}=\frac{1}{2}\left(x_n+\frac{a}{x_n}\right)$. En posant $e_n=x_n-\sqrt{a}$, un calcul d'algèbre donne $e_{n+1}=\frac{e_n^2}{2x_n}$.

**Étape 2 — Interpréter cette relation.**
L'erreur de l'étape suivante est proportionnelle au carré de l'erreur courante. Si $e_n\approx 10^{-k}$, alors $e_{n+1}\approx C\times 10^{-2k}$ : le nombre de décimales exactes double à peu près à chaque itération.

**Étape 3 — Nommer la convergence.**
On qualifie ce comportement de convergence quadratique.

> **Conclusion.** La réponse est « quadratique ».`,
    r`**Étape 1 — Dériver $f$.**
Pour $f(x)=x^3$, on a $f'(x)=3x^2$.

**Étape 2 — Appliquer la formule de Newton.**
$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}=x_n-\frac{x_n^3}{3x_n^2}.$$
Pour $x_n\ne 0$, on simplifie la fraction : $\frac{x_n^3}{3x_n^2}=\frac{x_n}{3}$.

**Étape 3 — Réduire l'expression.**
$$x_{n+1}=x_n-\frac{x_n}{3}=\frac{2}{3}x_n.$$
On vérifie par exemple pour $x_n=3$ : $x_{n+1}=3-\frac{27}{27}=2=\frac{2}{3}\times 3$.

> **Conclusion.** On obtient $x_{n+1}=\boxed{2x/3}$.`,
    r`**Étape 1 — Dériver $f$.**
Pour $f(x)=x^2-4x$, on a $f'(x)=2x-4$.

**Étape 2 — Remplacer dans $g(x)$.**
$$g(x)=x-\frac{x^2-4x}{2x-4}=\frac{x(2x-4)-(x^2-4x)}{2x-4}.$$

**Étape 3 — Développer et réduire le numérateur.**
Le numérateur vaut $2x^2-4x-x^2+4x=x^2$. Donc
$$g(x)=\frac{x^2}{2x-4}.$$
Cette expression est définie pour $x\ne 2$, valeur pour laquelle $f'(x)=0$. On vérifie pour $x=0$ : $g(0)=0$ et $0-\frac{f(0)}{f'(0)}=0-\frac{0}{-4}=0$.

> **Conclusion.** La fonction d'itération est $g(x)=\boxed{x^2/(2x-4)}$.`,
    r`**Étape 1 — Calculer la dérivée.**
Pour $f(x)=x^2+1$, on a $f'(x)=2x$, donc $f'(1)=2\ne 0$.

**Étape 2 — Calculer $x_1$ puis l'étape suivante.**
$$x_1=1-\frac{f(1)}{f'(1)}=1-\frac{1^2+1}{2}=1-\frac{2}{2}=0.$$
Pour passer à $x_2$, il faudrait diviser par $f'(0)=2\times 0=0$ : le calcul est impossible. La méthode échoue donc à la deuxième étape.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : $x_1=0$ mais la suite s'arrête ensuite. B est fausse car $f'(1)=2\ne 0$. D est fausse : $\sqrt{-1}$ n'est pas un nombre réel et $f$ ne s'annule sur aucun réel. Seule C décrit correctement la situation.

> **Conclusion.** La bonne réponse est la proposition C : « On obtient $x_1=0$, puis le calcul échoue car $f'(0)=0$. ».`,
    r`**Étape 1 — Discuter la convergence.**
La méthode de Newton est locale : elle converge en général si $x_0$ est assez proche de la racine et si la dérivée ne s'annule pas. Elle peut échouer ou cycler pour d'autres départs. A est donc fausse.

**Étape 2 — Justifier la condition sur la dérivée.**
L'itération $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$ contient une division par $f'(x_n)$ : cette quantité doit être non nulle à chaque étape. B est vraie, et la formule fait intervenir $f'$, donc D est vraie.

**Étape 3 — Justifier le critère d'arrêt.**
Si $\lvert f(x_n)\rvert \le \varepsilon$, le point courant est une approximation de la racine à la tolérance $\varepsilon$ près ; on peut arrêter les itérations (un nombre maximal d'itérations sert aussi de garde-fou). C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « À chaque étape, il faut que $f'(x_n)$ soit non nul. », la proposition C : « On peut arrêter les itérations lorsque $\lvert f(x_n)\rvert \le \varepsilon$. » et la proposition D : « La méthode exige de connaître la dérivée de $f$. ».`,
    r`**Étape 1 — Comprendre le rôle de la boucle.**
La liste approx est initialisée avec $x_0=1$. Chaque tour de boucle calcule le terme suivant à partir du dernier élément approx[-1] et l'ajoute avec append. Pour $n=2$, la boucle tourne deux fois et la liste finale est $[x_0\,;\,x_1\,;\,x_2]$ : approx[-1] vaut donc $x_2$.

**Étape 2 — Calculer $x_1$.**
Avec $f(x)=x^3-2$ et $df(x)=3x^2$ :
$$x_1=1-\frac{f(1)}{f'(1)}=1-\frac{1-2}{3}=1+\frac{1}{3}=\frac{4}{3}.$$

**Étape 3 — Calculer $x_2$ puis arrondir.**
$$x_2=\frac{4}{3}-\frac{(4/3)^3-2}{3(4/3)^2}=\frac{4}{3}-\frac{10/27}{16/3}=\frac{4}{3}-\frac{5}{72}=\frac{91}{72}.$$
Or $\frac{91}{72}\approx 1.26389$, qui s'arrondit au centième à $1.26$.

> **Conclusion.** La valeur de approx[-1] arrondie au centième est $\boxed{1.26}$.`,
    r`**Étape 1 — Calculer $x_1$.**
Pour $f(x)=x^2-5$, on a $f'(x)=2x$. Avec $x_0=2$ :
$$x_1=2-\frac{2^2-5}{2\times 2}=2-\frac{-1}{4}=\frac{9}{4}=2.25.$$

**Étape 2 — Calculer $x_2$.**
Avec $x_1=\frac{9}{4}$, on a $x_1^2-5=\frac{81}{16}-\frac{80}{16}=\frac{1}{16}$ et $2x_1=\frac{9}{2}$. Donc
$$x_2=\frac{9}{4}-\frac{1/16}{9/2}=\frac{9}{4}-\frac{1}{16}\times\frac{2}{9}=\frac{9}{4}-\frac{1}{72}=\frac{161}{72}.$$

**Étape 3 — Arrondir au dix-millième.**
$\frac{161}{72}=2.236111\ldots$ Le chiffre des dix-millièmes est $1$ et le suivant est $1$, donc l'arrondi au dix-millième est $2.2361$.

> **Conclusion.** La valeur arrondie au dix-millième est $\boxed{2.2361}$.`,
    r`**Étape 1 — Comparer les vitesses.**
La dichotomie divise l'intervalle par deux à chaque étape : elle gagne un seul bit par itération. Newton, lorsqu'il converge, double à peu près le nombre de décimales exactes : il est bien plus rapide. A est donc fausse et B inversée.

**Étape 2 — Comparer les hypothèses.**
La dichotomie ne demande que la continuité de $f$ et le changement de signe aux bornes ; elle converge toujours dans ce cadre. Newton est une méthode locale, qui exige que $f$ soit dérivable et que $f'(x_n)$ ne s'annule pas, et elle utilise les valeurs de $f$ et de $f'$, pas seulement le signe de $f$. C est donc fausse.

**Étape 3 — Conclure.**
Seule D énonce correctement les deux propriétés : Newton est locale et exige la dérivée, alors que la dichotomie converge toujours sous l'hypothèse de changement de signe.

> **Conclusion.** La bonne réponse est la proposition D : « Newton est locale et exige la dérivée ; la dichotomie converge toujours sous l'hypothèse de changement de signe. ».`,
    r`**Étape 1 — Analyser le rôle de la dérivée.**
La formule $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$ divise par $f'(x_n)$. Si $f'(x_n)=0$, la division est impossible : A est vraie. Par exemple, pour $f(x)=x^2-1$ et $x_0=0$, on a $f'(0)=0$ et le calcul échoue dès le départ.

**Étape 2 — Analyser l'existence d'une racine.**
Si $f$ n'a pas de racine réelle, aucune suite réelle ne peut converger vers une solution de $f(x)=0$ : B est vraie. Pour $f(x)=x^2+1$ et $x_0=1$, on obtient $x_1=0$ puis une division par zéro.

**Étape 3 — Analyser le point de départ.**
La convergence de Newton est locale : un départ trop éloigné peut faire diverger la suite ou l'entraîner dans un cycle, donc C est vraie. En revanche, D décrit une situation favorable au premier pas, pas un cas d'échec : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f'(x_n)=0$ à une étape du calcul. », la proposition B : « $f$ n'admet aucune racine réelle. » et la proposition C : « Le point de départ $x_0$ est trop éloigné de la racine cherchée. ».`,
    r`**Étape 1 — Compter l'élément initial.**
La liste approx est créée avec approx = [x0] : elle contient déjà un terme, $x_0$. La boucle ne part donc pas d'une liste vide.

**Étape 2 — Compter les ajouts de la boucle.**
Pour $n=3$, l'instruction range(n + 1) vaut range(4) : la boucle effectue $4$ tours. À chaque tour, x = approx[-1] récupère le dernier terme et approx.append ajoute le terme suivant. Quatre tours ajoutent donc quatre termes.

**Étape 3 — Conclure sur la longueur.**
La liste finale contient $1+4=5$ termes : $x_0, x_1, x_2, x_3, x_4$. Pour obtenir exactement $x_0,\dots,x_3$, il faudrait écrire range(n), soit range(3).

> **Conclusion.** La liste renvoyée contient $\boxed{5}$ termes.`,
    r`**Étape 1 — Exprimer $x_{n+1}$ avec $f(x)=x^2-a$.**
On a $f'(x)=2x$, donc
$$x_{n+1}=x_n-\frac{x_n^2-a}{2x_n}=\frac{2x_n^2-x_n^2+a}{2x_n}=\frac{x_n^2+a}{2x_n}=\frac{1}{2}\left(x_n+\frac{a}{x_n}\right).$$

**Étape 2 — Calculer $e_{n+1}=x_{n+1}-\sqrt{a}$.**
En réduisant au même dénominateur $2x_n$ :
$$e_{n+1}=\frac{x_n^2+a-2x_n\sqrt{a}}{2x_n}=\frac{(x_n-\sqrt{a})^2}{2x_n}=\frac{e_n^2}{2x_n}.$$
La proposition A est donc vraie.

**Étape 3 — Éliminer les autres propositions.**
B correspondrait à une convergence linéaire (erreur divisée par $2$), pas à la formule exacte. C remplace $x_n$ par $\sqrt{a}$ au dénominateur, ce qui n'est vrai qu'à la limite. D est une expression algébrique incorrecte : le carré porte sur $e_n$, pas sur $x_n$.

> **Conclusion.** La bonne réponse est la proposition A : « $e_{n+1}=\dfrac{e_n^2}{2x_n}$ ».`,
    r`**Étape 1 — Calculer $x_1$.**
Pour $f(x)=x^3-x-1$, on a $f'(x)=3x^2-1$. En $x_0=1$ : $f(1)=1-1-1=-1$ et $f'(1)=3-1=2$, donc
$$x_1=1-\frac{-1}{2}=\frac{3}{2}=1.5.$$

**Étape 2 — Calculer $f\left(\frac{3}{2}\right)$ et $f'\left(\frac{3}{2}\right)$.**
$$f\left(\frac{3}{2}\right)=\frac{27}{8}-\frac{3}{2}-1=\frac{27-12-8}{8}=\frac{7}{8},$$
$$f'\left(\frac{3}{2}\right)=3\times\frac{9}{4}-1=\frac{27}{4}-\frac{4}{4}=\frac{23}{4}.$$

**Étape 3 — Calculer $x_2$ et arrondir.**
$$x_2=\frac{3}{2}-\frac{7/8}{23/4}=\frac{3}{2}-\frac{7}{8}\times\frac{4}{23}=\frac{3}{2}-\frac{7}{46}=\frac{69-7}{46}=\frac{31}{23}.$$
Or $\frac{31}{23}=1.347826\ldots$, donc l'arrondi au dix-millième est $1.3478$.

> **Conclusion.** La valeur arrondie au dix-millième est $\boxed{1.3478}$.`,
    r`**Étape 1 — Dériver $f$.**
Pour $f(x)=x^3-3x+1$, on a $f'(x)=3x^2-3$.

**Étape 2 — Mettre $g(x)$ au même dénominateur.**
$$g(x)=x-\frac{x^3-3x+1}{3x^2-3}=\frac{x(3x^2-3)-(x^3-3x+1)}{3x^2-3}.$$

**Étape 3 — Développer et réduire le numérateur.**
Le numérateur vaut $3x^3-3x-x^3+3x-1=2x^3-1$. Donc
$$g(x)=\frac{2x^3-1}{3x^2-3}.$$
Cette expression est définie pour $x\ne 1$ et $x\ne -1$, valeurs pour lesquelles $f'(x)=0$. On vérifie pour $x=0$ : $g(0)=0-\frac{f(0)}{f'(0)}=0-\frac{1}{-3}=\frac{1}{3}$ et $\frac{2\times 0^3-1}{3\times 0^2-3}=\frac{-1}{-3}=\frac{1}{3}$.

> **Conclusion.** La fonction d'itération est $g(x)=\boxed{(2x^3-1)/(3x^2-3)}$.`,
    r`**Étape 1 — Vérifier les deux premiers termes.**
Pour $f(x)=x^2-7$, on a $f'(x)=2x$. Ainsi
$$x_1=3-\frac{3^2-7}{2\times 3}=3-\frac{2}{6}=\frac{8}{3}.$$
Puis $x_1^2-7=\frac{64}{9}-\frac{63}{9}=\frac{1}{9}$ et $2x_1=\frac{16}{3}$, donc
$$x_2=\frac{8}{3}-\frac{1/9}{16/3}=\frac{8}{3}-\frac{1}{48}=\frac{128-1}{48}=\frac{127}{48}.$$
A et B sont vraies.

**Étape 2 — Justifier $x_n>\sqrt{7}$.**
La récurrence s'écrit $x_{n+1}=\frac{1}{2}\left(x_n+\frac{7}{x_n}\right)$. Pour $x_n>\sqrt{7}>0$, la moyenne de $x_n$ et de $\frac{7}{x_n}$ est supérieure ou égale à leur moyenne géométrique $\sqrt{7}$, avec égalité seulement si $x_n=\sqrt{7}$. Comme $x_0=3>\sqrt{7}$, on a $x_n>\sqrt{7}$ pour tout $n$ par récurrence. C est vraie.

**Étape 3 — Étudier la monotonie.**
$x_1=\frac{8}{3}\approx 2.667$ est plus petit que $x_0=3$ : la suite n'est pas croissante, D est fausse. En fait $x_{n+1}-x_n=\frac{7-x_n^2}{2x_n}<0$, la suite est décroissante.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x_1=\frac{8}{3}$. », la proposition B : « $x_2=\frac{127}{48}$. » et la proposition C : « Pour tout $n$, $x_n>\sqrt{7}$. ».`,
    r`**Étape 1 — Calculer $x_1$.**
Pour $f(x)=x^3-2x+2$, on a $f'(x)=3x^2-2$. En $x_0=0$ : $f(0)=2$ et $f'(0)=-2\ne 0$, donc
$$x_1=0-\frac{2}{-2}=1.$$

**Étape 2 — Calculer $x_2$.**
En $x=1$ : $f(1)=1-2+2=1$ et $f'(1)=3-2=1$, donc
$$x_2=1-\frac{1}{1}=0.$$

**Étape 3 — Exploiter la périodicité.**
On retrouve $x_2=x_0=0$. Comme la formule de Newton ne dépend que du terme courant, la suite se répète : $x_0=0$, $x_1=1$, $x_2=0$, $x_3=1$, et plus généralement $x_n=0$ pour $n$ pair et $x_n=1$ pour $n$ impair. La suite ne converge pas, elle est périodique de période $2$. Comme $2026$ est pair, $x_{2026}=0$.

> **Conclusion.** On obtient $x_{2026}=\boxed{0}$.`,
    r`**Étape 1 — Calculer les premiers termes.**
Pour $f(x)=x^2-2$, la récurrence est $x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}=\frac{x_n^2+2}{2x_n}$.
En $x_0=2$ : $x_1=\frac{4+2}{4}=\frac{3}{2}$ et $f(x_1)=\frac{9}{4}-2=\frac{1}{4}$.
En $x_1=\frac{3}{2}$ : $x_2=\frac{9/4+2}{3}=\frac{17}{12}$ et $f(x_2)=\frac{289}{144}-2=\frac{1}{144}\approx 6.9\times 10^{-3}$.

**Étape 2 — Calculer $x_3$ et évaluer $f(x_3)$.**
En $x_2=\frac{17}{12}$ : $x_3=\frac{17}{12}-\frac{1/144}{17/6}=\frac{17}{12}-\frac{1}{408}=\frac{577}{408}$.
Alors $f(x_3)=\left(\frac{577}{408}\right)^2-2=\frac{332929-332928}{166464}=\frac{1}{166464}\approx 6.0\times 10^{-6}>10^{-6}$.

**Étape 3 — Passer à $x_4$.**
Pour $f(x)=x^2-2$, un calcul direct donne $f(x_{n+1})=\left(\frac{f(x_n)}{2x_n}\right)^2$. Ici $\frac{f(x_3)}{2x_3}=\frac{1/166464}{577/204}=\frac{1}{470352}$, donc $f(x_4)=\left(\frac{1}{470352}\right)^2\approx 4.5\times 10^{-12}\le 10^{-6}$. Le seuil est atteint pour la première fois à l'étape $4$.

> **Conclusion.** Il faut $\boxed{4}$ itérations pour atteindre le seuil.`,
    r`**Étape 1 — Justifier l'existence et l'unicité de $\alpha$.**
$f$ est dérivable sur $\mathbb{R}$ et $f'(x)=3x^2+1>0$ pour tout réel $x$ : $f$ est strictement croissante sur $\mathbb{R}$. De plus $f(0)=-1<0$ et $f(1)=1>0$. D'après le théorème des valeurs intermédiaires, $f(x)=0$ admet une unique solution $\alpha$ dans $]0\,;\,1[$.

**Étape 2 — Calculer $x_1$.**
En $x_0=1$ : $f(1)=1$ et $f'(1)=3+1=4$, donc $x_1=1-\frac{1}{4}=\frac{3}{4}$.

**Étape 3 — Calculer $x_2$.**
$f\left(\frac{3}{4}\right)=\frac{27}{64}+\frac{3}{4}-1=\frac{27+48-64}{64}=\frac{11}{64}$ et $f'\left(\frac{3}{4}\right)=3\times\frac{9}{16}+1=\frac{27+16}{16}=\frac{43}{16}$.
Ainsi $\frac{f(3/4)}{f'(3/4)}=\frac{11}{64}\times\frac{16}{43}=\frac{11}{172}$ et
$$x_2=\frac{3}{4}-\frac{11}{172}=\frac{129}{172}-\frac{11}{172}=\frac{118}{172}=\frac{59}{86}.$$
Comme $59$ est premier et ne divise pas $86=2\times 43$, la fraction est irréductible. On a $x_2\approx 0.6860$, cohérent avec $\alpha\in\,]0\,;\,1[$.

> **Conclusion.** La valeur exacte est $x_2=\boxed{\frac{59}{86}}$.`,
    r`**Étape 1 — Vérifier les hypothèses de la dichotomie.**
$f(x)=x^2-2$ est continue sur $[1\,;\,2]$, $f(1)=-1<0$ et $f(2)=2>0$. Il y a bien changement de signe, donc la dichotomie s'applique et converge vers $\alpha=\sqrt{2}$.

**Étape 2 — Compter les itérations de Newton.**
Avec $x_0=1$ : $x_1=\frac{3}{2}$, $f(x_1)=\frac{1}{4}$ ; $x_2=\frac{17}{12}$, $f(x_2)=\frac{1}{144}\approx 6.9\times 10^{-3}>10^{-3}$ ; $x_3=\frac{577}{408}$, $f(x_3)=\frac{1}{166464}\approx 6.0\times 10^{-6}\le 10^{-3}$. Newton atteint le seuil en $3$ itérations.

**Étape 3 — Compter les itérations de la dichotomie.**
L'intervalle initial $[1\,;\,2]$ a pour largeur $1$. Après $k$ itérations, la largeur vaut $\frac{1}{2^k}$. On veut $\frac{1}{2^k}\le 10^{-3}$, soit $2^k\ge 1000$. Or $2^9=512<1000$ et $2^{10}=1024\ge 1000$ : il faut $k=10$ itérations.

**Étape 4 — Faire la différence.**
La dichotomie demande $10$ itérations contre $3$ pour Newton, soit un écart de $10-3=7$.

> **Conclusion.** La dichotomie a besoin de $\boxed{7}$ itérations de plus que la méthode de Newton.`,
  ],
  "1re-python-p5-s0": [
    r`**Étape 1 — Rappeler la loi de $U$.**
La fonction random.random() renvoie un réel $U$ uniformément réparti dans $[0\,;\,1[$ : pour tous réels $0 \le a < b \le 1$, la probabilité que $U$ tombe dans $[a\,;\,b[$ vaut $b - a$.

**Étape 2 — Appliquer la formule.**
Ici $a = 0{,}3$ et $b = 0{,}8$, donc
$$P(0{,}3 \le U < 0{,}8) = 0{,}8 - 0{,}3 = 0{,}5.$$

**Étape 3 — Vérifier la cohérence.**
L'intervalle $[0{,}3\,;\,0{,}8[$ est inclus dans $[0\,;\,1[$ et sa longueur est $0{,}5$, comprise entre $0$ et $1$. Le résultat est plausible.

> **Conclusion.** La probabilité demandée est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Relire la définition de random.randint.**
L'appel random.randint(a, b) renvoie un entier tiré uniformément parmi $a, a+1, \ldots, b$, les deux bornes étant incluses.

**Étape 2 — Appliquer à $a = 1$ et $b = 4$.**
Les valeurs possibles sont donc $1, 2, 3$ et $4$, chacune avec la probabilité $\dfrac{1}{4}$.

**Étape 3 — Éliminer les autres propositions.**
A ne propose que des entiers pairs, alors que $1$ et $3$ peuvent sortir. C décrit un tirage continu, alors que la fonction renvoie un entier. D oublie la borne supérieure $4$, pourtant incluse.

> **Conclusion.** La bonne réponse est la proposition B : « un entier choisi uniformément parmi $1, 2, 3, 4$ ».`,
    r`**Étape 1 — Comprendre le rôle de la graine.**
Les nombres fournis par le module random sont pseudo-aléatoires : un algorithme déterministe les calcule à partir de la graine fixée par random.seed(42).

**Étape 2 — Comparer deux exécutions.**
Avec la même graine, l'algorithme part du même état initial et enchaîne exactement les mêmes opérations. La première valeur $U_1$ est donc identique dans les deux exécutions, puis $U_2$ aussi, et ainsi de suite : les deux suites $(U_n)$ sont identiques.

**Étape 3 — Conclure.**
Les nombres se comportent comme des tirages indépendants, mais ils restent reproductibles si l'on fixe la graine. La réponse est donc « oui ».

> **Conclusion.** La réponse est « oui » : avec la même graine, les deux exécutions produisent la même suite de nombres.`,
    r`**Étape 1 — Relire la définition de random.choice.**
L'appel random.choice(L) renvoie au hasard un élément de la liste $L$, chaque élément ayant la même probabilité d'être choisi.

**Étape 2 — Compter les éléments de la liste.**
La liste $L = [4, 7, 9, 12, 15]$ contient $5$ éléments distincts. L'entier $9$ y figure une seule fois.

**Étape 3 — Calculer la probabilité.**
Chaque élément est choisi avec la probabilité $\dfrac{1}{5}$, donc
$$P(X = 9) = \frac{1}{5} = 0{,}2.$$

> **Conclusion.** La probabilité que random.choice(L) renvoie $9$ est $\boxed{0{,}2}$.`,
    r`**Étape 1 — Probabilité que $A$ se réalise.**
Le test random.random() < 0.65 se réalise lorsque $U$ tombe dans $[0\,;\,0{,}65[$. Or la probabilité que $U$ tombe dans $[a\,;\,b[$ vaut $b - a$, donc
$$P(A) = P(0 \le U < 0{,}65) = 0{,}65 - 0 = 0{,}65.$$

**Étape 2 — Passer à l'événement contraire.**
L'événement « $A$ ne se réalise pas » est le complémentaire de $A$ dans l'univers, donc
$$P(\overline{A}) = 1 - P(A) = 1 - 0{,}65 = 0{,}35.$$

**Étape 3 — Vérifier.**
La somme $0{,}65 + 0{,}35$ vaut bien $1$. La probabilité demandée est comprise entre $0$ et $1$.

> **Conclusion.** La probabilité que $A$ ne se réalise pas est $\boxed{0{,}35}$.`,
    r`**Étape 1 — Identifier les branches.**
- Si $u < 0{,}3$, la fonction renvoie $2$.
- Si $u \ge 0{,}3$ et $u < 0{,}8$, la fonction renvoie $4$.
- Si $u \ge 0{,}8$, la fonction renvoie $9$.

**Étape 2 — Traduire la branche « return 4 ».**
La branche elif n'est atteinte que si le premier test a échoué, c'est-à-dire si $u \ge 0{,}3$. Elle renvoie $4$ exactement lorsque $0{,}3 \le u < 0{,}8$.

**Étape 3 — Calculer la probabilité.**
La longueur de l'intervalle $[0{,}3\,;\,0{,}8[$ vaut $0{,}8 - 0{,}3 = 0{,}5$. Donc $P(X = 4) = 0{,}5$. La proposition C est la bonne : $0{,}8$ est le second seuil cumulé, $0{,}3$ la longueur du seul premier intervalle et $0{,}2$ celle du dernier.

> **Conclusion.** La bonne réponse est la proposition C : « $0{,}5$ ».`,
    r`**Étape 1 — Déterminer la loi de $X$.**
Les seuils cumulés sont $0{,}1$ et $0{,}55$.
- $X = -2$ pour $u \in [0\,;\,0{,}1[$, de probabilité $0{,}1$.
- $X = 3$ pour $u \in [0{,}1\,;\,0{,}55[$, de probabilité $0{,}55 - 0{,}1 = 0{,}45$.
- $X = 8$ pour $u \in [0{,}55\,;\,1[$, de probabilité $1 - 0{,}55 = 0{,}45$.

**Étape 2 — Vérifier la somme des probabilités.**
$0{,}1 + 0{,}45 + 0{,}45 = 1$ : la loi est bien complète.

**Étape 3 — Calculer l'espérance.**
$$E(X) = -2 \times 0{,}1 + 3 \times 0{,}45 + 8 \times 0{,}45 = -0{,}2 + 1{,}35 + 3{,}6 = 4{,}75.$$

> **Conclusion.** L'espérance de $X$ vaut $\boxed{4{,}75}$.`,
    r`**Étape 1 — Décrire les valeurs possibles.**
Chaque dé donne un entier de $1$ à $6$. La somme $X$ varie donc de $1 + 1 = 2$ à $6 + 6 = 12$ : A est vraie.

**Étape 2 — Calculer quelques probabilités.**
Il y a $6 \times 6 = 36$ couples de résultats équiprobables.
- $X = 2$ n'est obtenu que par $(1, 1)$ : $P(X = 2) = \dfrac{1}{36}$, donc B est vraie.
- $X = 7$ est obtenu par $(1, 6)$, $(2, 5)$, $(3, 4)$, $(4, 3)$, $(5, 2)$, $(6, 1)$, soit $6$ couples : $P(X = 7) = \dfrac{6}{36} = \dfrac{1}{6} \ne \dfrac{1}{12}$, donc C est fausse.

**Étape 3 — Étudier la parité de $X$.**
$X$ est pair lorsque les deux dés ont la même parité : $3 \times 3$ couples impairs et $3 \times 3$ couples pairs, soit $18$ couples sur $36$. Donc $P(X \text{ pair}) = \dfrac{18}{36} = \dfrac{1}{2}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $X$ peut prendre les valeurs $2, 3, \ldots, 12$. », la proposition B : « La probabilité que $X = 2$ vaut $\dfrac{1}{36}$. » et la proposition D : « La probabilité que $X$ soit un nombre pair vaut $\dfrac{1}{2}$. ».`,
    r`**Étape 1 — Comprendre la loi de random.choice.**
random.choice(L) tire un élément de la liste : chaque position de la liste a la même probabilité $\dfrac{1}{6}$ d'être choisie. Les valeurs répétées ont donc une probabilité proportionnelle à leur nombre d'apparitions.

**Étape 2 — Compter les apparitions.**
La liste $L = [1, 1, 2, 3, 3, 3]$ contient $6$ éléments : $1$ apparaît $2$ fois, $2$ apparaît $1$ fois et $3$ apparaît $3$ fois.

**Étape 3 — Calculer les probabilités.**
$$P(X = 1) = \frac{2}{6} = \frac{1}{3}, \qquad P(X = 2) = \frac{1}{6}, \qquad P(X = 3) = \frac{3}{6} = \frac{1}{2}.$$
On vérifie que $\dfrac{1}{3} + \dfrac{1}{6} + \dfrac{1}{2} = 1$. A oublie une apparition de $1$, C traite les trois valeurs comme équiprobables et D inverse les rôles de $1$ et $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $P(X=1)=\dfrac{1}{3}$, $P(X=2)=\dfrac{1}{6}$, $P(X=3)=\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Exprimer les probabilités en fonction de $a$.**
Les seuils sont $0{,}2$ puis $a$, avec $0{,}2 \le a \le 1$.
- $P(X = 2) = 0{,}2$ ;
- $P(X = 5) = a - 0{,}2$ ;
- $P(X = 11) = 1 - a$.

**Étape 2 — Écrire l'espérance.**
$$E(X) = 2 \times 0{,}2 + 5(a - 0{,}2) + 11(1 - a) = 0{,}4 + 5a - 1 + 11 - 11a = 10{,}4 - 6a.$$

**Étape 3 — Résoudre $E(X) = 6{,}2$.**
$$10{,}4 - 6a = 6{,}2 \iff 6a = 4{,}2 \iff a = 0{,}7.$$
Cette valeur vérifie bien $0{,}2 \le a \le 1$. On contrôle : les probabilités sont $0{,}2$, $0{,}5$ et $0{,}3$, et $2 \times 0{,}2 + 5 \times 0{,}5 + 11 \times 0{,}3 = 0{,}4 + 2{,}5 + 3{,}3 = 6{,}2$.

> **Conclusion.** Le seuil cherché est $\boxed{0{,}7}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $U$ uniforme sur $[0\,;\,1[$, le test $U < 0{,}4$ se réalise sur $[0\,;\,0{,}4[$, de longueur $0{,}4$. C'est la méthode du cours pour simuler un événement de probabilité $p$ : $P(A) = 0{,}4$. A est vraie.

**Étape 2 — Vérifier B et C.**
Le test $U \ge 0{,}6$ se réalise sur $[0{,}6\,;\,1[$, de longueur $1 - 0{,}6 = 0{,}4$ : il simule donc aussi un événement de probabilité $0{,}4$. B est vraie. Le complémentaire de $A$ a pour probabilité $1 - 0{,}4 = 0{,}6$ : C est vraie.

**Étape 3 — Réfuter D.**
random.randint(0, 4) renvoie uniformément un entier parmi $0, 1, 2, 3, 4$, soit $5$ valeurs. La probabilité d'obtenir $0$ est $\dfrac{1}{5} = 0{,}2 \ne 0{,}4$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le test random.random() < 0.4 simule $A$. », la proposition B : « Le test random.random() >= 0.6 simule aussi $A$. » et la proposition C : « La probabilité que $A$ ne se réalise pas vaut $0{,}6$. ».`,
    r`**Étape 1 — Dénombrer les issues.**
Chaque appel à random.randint(1, 4) renvoie un entier de $1$ à $4$, chacun avec la probabilité $\dfrac{1}{4}$. Les deux appels étant indépendants, il y a $4 \times 4 = 16$ couples $(X_1, X_2)$ équiprobables.

**Étape 2 — Compter les couples favorables.**
Pour que $X_1$ et $X_2$ soient distincts, on choisit $X_1$ de $4$ façons, puis $X_2$ parmi les $3$ valeurs restantes : $4 \times 3 = 12$ couples favorables.

**Étape 3 — Calculer la probabilité.**
$$P(X_1 \ne X_2) = \frac{12}{16} = \frac{3}{4} = 0{,}75.$$
On peut aussi raisonner par le complémentaire : $P(X_1 = X_2) = \dfrac{4}{16} = \dfrac{1}{4}$, donc $P(X_1 \ne X_2) = 1 - \dfrac{1}{4} = \dfrac{3}{4}$.

> **Conclusion.** La probabilité que les deux entiers soient distincts vaut $\boxed{0{,}75}$.`,
    r`**Étape 1 — Traduire les probabilités en effectifs.**
La liste $L$ comporte $8$ éléments, tous tirés avec la même probabilité $\dfrac{1}{8}$. Pour que $P(X = 2) = \dfrac{1}{4} = \dfrac{2}{8}$, il faut exactement $2$ éléments égaux à $2$. De même, il faut $4$ éléments égaux à $5$ et $2$ éléments égaux à $9$.

**Étape 2 — Vérifier chaque liste.**
- A contient trois $2$, deux $5$ et trois $9$ : probabilités $\dfrac{3}{8}$, $\dfrac{2}{8}$, $\dfrac{3}{8}$, incorrect.
- B contient un $2$, trois $5$ et quatre $9$ : probabilités $\dfrac{1}{8}$, $\dfrac{3}{8}$, $\dfrac{4}{8}$, incorrect.
- C contient deux $2$, quatre $5$ et deux $9$ : probabilités $\dfrac{2}{8} = \dfrac{1}{4}$, $\dfrac{4}{8} = \dfrac{1}{2}$, $\dfrac{2}{8} = \dfrac{1}{4}$, correct.
- D contient deux $2$, deux $5$ et quatre $9$ : probabilités $\dfrac{1}{4}$, $\dfrac{1}{4}$, $\dfrac{1}{2}$, incorrect.

**Étape 3 — Conclure.**
Seule la liste C donne les bonnes probabilités.

> **Conclusion.** La bonne réponse est la proposition C : « $[2, 2, 5, 5, 5, 5, 9, 9]$ ».`,
    r`**Étape 1 — Déterminer les probabilités.**
Les seuils cumulés sont $0{,}2$, $0{,}45$ et $0{,}8$. Les branches donnent :
$P(X = -1) = 0{,}2$ ; $P(X = 0) = 0{,}45 - 0{,}2 = 0{,}25$ ; $P(X = 2) = 0{,}8 - 0{,}45 = 0{,}35$ ; $P(X = 5) = 1 - 0{,}8 = 0{,}2$.

**Étape 2 — Vérifier les propositions.**
- A est fausse : $0{,}45$ est le seuil cumulé, alors que $P(X = 0) = 0{,}25$.
- B est vraie : $P(X = 2) = 0{,}35$.
- D est vraie : $P(X \le 0) = P(X = -1) + P(X = 0) = 0{,}2 + 0{,}25 = 0{,}45$.

**Étape 3 — Calculer l'espérance.**
$$E(X) = -1 \times 0{,}2 + 0 \times 0{,}25 + 2 \times 0{,}35 + 5 \times 0{,}2 = -0{,}2 + 0 + 0{,}7 + 1 = 1{,}5.$$
C est donc vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X=2) = 0{,}35$ », la proposition C : « $E(X) = 1{,}5$ » et la proposition D : « $P(X \le 0) = 0{,}45$ ».`,
    r`**Étape 1 — Exprimer les probabilités.**
Comme $0{,}2 \le p \le 1$, les branches correspondent aux intervalles $[0\,;\,0{,}2[$, $[0{,}2\,;\,p[$ et $[p\,;\,1[$. Ainsi
$$P(X = -3) = 0{,}2, \qquad P(X = 4) = p - 0{,}2, \qquad P(X = 9) = 1 - p.$$

**Étape 2 — Écrire l'espérance.**
$$E(X) = -3 \times 0{,}2 + 4(p - 0{,}2) + 9(1 - p).$$

**Étape 3 — Développer et réduire.**
$$E(X) = -0{,}6 + 4p - 0{,}8 + 9 - 9p = 7{,}6 - 5p.$$
Contrôle pour $p = 1$ : la variable vaut $-3$ avec la probabilité $0{,}2$ et $4$ avec la probabilité $0{,}8$, d'où $E(X) = -0{,}6 + 3{,}2 = 2{,}6$, et $7{,}6 - 5 \times 1 = 2{,}6$.

> **Conclusion.** L'espérance vaut $\boxed{7.6-5p}$, c'est-à-dire $E(X) = 7{,}6 - 5p$ en fonction de $p$.`,
    r`**Étape 1 — Dénombrer les issues.**
Les deux dés sont indépendants et chacun des $36$ couples de résultats est équiprobable.

**Étape 2 — Compter les couples favorables.**
Pour $S = 12$, seul le couple $(6, 6)$ convient. Pour $S \ge 10$, on ajoute les sommes $10$ et $11$ :
- $S = 10$ : $(4, 6)$, $(5, 5)$, $(6, 4)$, soit $3$ couples ;
- $S = 11$ : $(5, 6)$, $(6, 5)$, soit $2$ couples ;
- $S = 12$ : $(6, 6)$, soit $1$ couple.
L'événement $S \ge 10$ correspond donc à $3 + 2 + 1 = 6$ couples équiprobables.

**Étape 3 — Calculer la probabilité conditionnelle.**
$$P(S = 12 \mid S \ge 10) = \frac{P(S = 12)}{P(S \ge 10)} = \frac{1/36}{6/36} = \frac{1}{6} \approx 0{,}1667.$$
Arrondi au centième, cela donne $0{,}17$.

> **Conclusion.** La probabilité demandée, arrondie au centième, est $\boxed{0{,}17}$.`,
    r`**Étape 1 — Faire un arbre des tirages.**
Le premier tirage $N$ vaut $1$, $2$ ou $3$, chacun avec la probabilité $\dfrac{1}{3}$. Le second tirage $M$ est uniforme parmi $1, \ldots, N$, donc $P(M = 1 \mid N = k) = \dfrac{1}{k}$.

**Étape 2 — Calculer chaque cas.**
- Si $N = 1$ : $M = 1$ avec la probabilité $1$, d'où $\dfrac{1}{3} \times 1 = \dfrac{1}{3}$.
- Si $N = 2$ : $M = 1$ avec la probabilité $\dfrac{1}{2}$, d'où $\dfrac{1}{3} \times \dfrac{1}{2} = \dfrac{1}{6}$.
- Si $N = 3$ : $M = 1$ avec la probabilité $\dfrac{1}{3}$, d'où $\dfrac{1}{3} \times \dfrac{1}{3} = \dfrac{1}{9}$.

**Étape 3 — Additionner et arrondir.**
$$P(M = 1) = \frac{1}{3} + \frac{1}{6} + \frac{1}{9} = \frac{6 + 3 + 2}{18} = \frac{11}{18} \approx 0{,}6111.$$
Le second tirage n'est pas indépendant du premier : sa loi dépend de la valeur de $N$. Arrondi au centième, le résultat est $0{,}61$.

> **Conclusion.** La probabilité que $M = 1$ vaut $\boxed{0{,}61}$ (arrondi au centième).`,
    r`**Étape 1 — Établir la loi de $D$.**
Il y a $36$ couples $(D_1, D_2)$ équiprobables. Pour $D = 0$, les $6$ couples $(k, k)$ conviennent. Pour $k \in \{1, 2, 3, 4, 5\}$, l'écart vaut $k$ pour les couples $(i, i+k)$ ou $(i+k, i)$ : il y en a $2(6 - k)$.

**Étape 2 — Calculer l'espérance.**
$$E(D) = \sum_{k=1}^{5} k \times \frac{2(6-k)}{36} = \frac{2(1 \times 5 + 2 \times 4 + 3 \times 3 + 4 \times 2 + 5 \times 1)}{36}.$$
La somme entre parenthèses vaut $5 + 8 + 9 + 8 + 5 = 35$, donc
$$E(D) = \frac{2 \times 35}{36} = \frac{70}{36} = \frac{35}{18} \approx 1{,}9444.$$

**Étape 3 — Arrondir.**
La troisième décimale est $4$, donc l'arrondi au centième est $1{,}94$.

> **Conclusion.** L'espérance de $D$, arrondie au centième, est $\boxed{1{,}94}$.`,
    r`**Étape 1 — Déterminer la loi de $X$.**
Les seuils cumulés sont $0{,}15$, $0{,}4$ et $0{,}75$.
$$P(X = 1) = 0{,}15, \quad P(X = 2) = 0{,}4 - 0{,}15 = 0{,}25, \quad P(X = 5) = 0{,}75 - 0{,}4 = 0{,}35, \quad P(X = 8) = 1 - 0{,}75 = 0{,}25.$$

**Étape 2 — Calculer l'espérance.**
$$E(X) = 1 \times 0{,}15 + 2 \times 0{,}25 + 5 \times 0{,}35 + 8 \times 0{,}25 = 0{,}15 + 0{,}5 + 1{,}75 + 2 = 4{,}4.$$

**Étape 3 — Tester chaque affirmation.**
- A : $E(X) = 4{,}4$ et $P(X = 2) = 0{,}25$ : vraie.
- B : $P(X = 5) = 0{,}35$ et non $0{,}75$ (qui est un seuil cumulé) : fausse.
- C : $P(X \le 2) = 0{,}15 + 0{,}25 = 0{,}4$ est juste, mais $E(X) = 4{,}4 \ne 4{,}15$ : fausse.
- D : $P(X \ge 5) = 0{,}35 + 0{,}25 = 0{,}6 \ne 0{,}35$ : fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $E(X) = 4{,}4$ et $P(X=2) = 0{,}25$ ».`,
    r`**Étape 1 — Déterminer la loi de $X$.**
Les seuils cumulés sont $0{,}1$, $0{,}6$ et $0{,}85$.
$P(X = -2) = 0{,}1$ ; $P(X = 1) = 0{,}6 - 0{,}1 = 0{,}5$ ; $P(X = 4) = 0{,}85 - 0{,}6 = 0{,}25$ ; $P(X = 7) = 1 - 0{,}85 = 0{,}15$.

**Étape 2 — Vérifier les propositions.**
- A est fausse : $0{,}6$ est un seuil cumulé, alors que $P(X = 1) = 0{,}5$.
- B est vraie : $P(X \ge 4) = P(X = 4) + P(X = 7) = 0{,}25 + 0{,}15 = 0{,}4$.
- D est vraie : random.seed(2026) replace l'algorithme dans le même état initial à chaque exécution complète, donc la valeur de $X$ est reproductible.

**Étape 3 — Calculer l'espérance.**
$$E(X) = -2 \times 0{,}1 + 1 \times 0{,}5 + 4 \times 0{,}25 + 7 \times 0{,}15 = -0{,}2 + 0{,}5 + 1 + 1{,}05 = 2{,}35.$$
C est donc vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $P(X \ge 4) = 0{,}4$ », la proposition C : « $E(X) = 2{,}35$ » et la proposition D : « Deux exécutions complètes du programme avec la même graine donnent la même valeur de $X$. ».`,
  ],
  "1re-python-p5-s1": [
    r`**Étape 1 — Additionner les valeurs de l'échantillon.**
On additionne les cinq valeurs observées :
$$4 + 8 + 6 + 10 + 7 = 35.$$

**Étape 2 — Diviser par la taille de l'échantillon.**
L'échantillon comporte $n = 5$ valeurs, donc
$$\bar{x} = \frac{4 + 8 + 6 + 10 + 7}{5} = \frac{35}{5} = 7.$$
En Python, on obtiendrait le même résultat avec sum(L) / len(L) pour L = [4, 8, 6, 10, 7].

**Étape 3 — Vérifier.**
On contrôle que $5 \times 7 = 35$, ce qui correspond bien à la somme des valeurs.

> **Conclusion.** La moyenne empirique de l'échantillon est $\boxed{7}$.`,
    r`**Étape 1 — Identifier la variable moyenne.**
On a $\bar{X}_{50} = \frac{1}{50}\sum_{k=1}^{50} X_k$, où chaque $X_k$ a la même espérance que $X$, soit $E(X_k) = 2{,}5$.

**Étape 2 — Appliquer la linéarité de l'espérance.**
$$E(\bar{X}_{50}) = \frac{1}{50}\sum_{k=1}^{50} E(X_k) = \frac{1}{50} \times 50 \times 2{,}5 = 2{,}5.$$
La moyenne empirique est donc une estimation sans biais : son espérance est $E(X)$.

**Étape 3 — Éliminer les autres propositions.**
A confond $E(X)/50$ avec $E(X)$ ; C oublie la division par $50$ ; D multiplie $2{,}5$ par $50$ au lieu de moyenner. Seule B donne $E(\bar{X}_{50}) = 2{,}5$.

> **Conclusion.** La bonne réponse est la proposition B : « $2{,}5$ ».`,
    r`**Étape 1 — Écrire l'erreur typique pour la nouvelle taille.**
Si la taille devient $n' = k\,n$, l'erreur typique devient
$$\frac{\sigma}{\sqrt{k\,n}} = \frac{\sigma}{\sqrt{k}\,\sqrt{n}} = \frac{1}{\sqrt{k}}\times\frac{\sigma}{\sqrt{n}}.$$

**Étape 2 — Imposer la division par 10.**
On veut $\frac{1}{\sqrt{k}} = \frac{1}{10}$, c'est-à-dire $\sqrt{k} = 10$, donc $k = 10^2 = 100$.

**Étape 3 — Vérifier.**
Avec $n' = 100n$, l'erreur vaut $\frac{\sigma}{\sqrt{100n}} = \frac{\sigma}{10\sqrt{n}}$, soit exactement l'erreur initiale divisée par $10$. Multiplier la taille par $100$ divise bien l'erreur typique par $10$.

> **Conclusion.** Il faut multiplier la taille de l'échantillon par $\boxed{100}$.`,
    r`**Étape 1 — Distinguer moyenne théorique et moyenne empirique.**
$E(X) = 3{,}2$ est l'espérance de $X$, un nombre fixe qui ne dépend pas de l'échantillon. La moyenne empirique $\bar{x}$ est calculée à partir des valeurs observées, qui sont aléatoires.

**Étape 2 — Montrer que $\bar{x}$ peut différer de $3{,}2$.**
Pour $n = 5$, l'échantillon $(1\,;\,3\,;\,5\,;\,3\,;\,3)$ a pour moyenne
$$\bar{x} = \frac{1 + 3 + 5 + 3 + 3}{5} = \frac{15}{5} = 3 \neq 3{,}2.$$
Cet échantillon est pourtant tout à fait possible pour une variable d'espérance $3{,}2$.

**Étape 3 — Conclure sur l'affirmation.**
La moyenne empirique n'est pas nécessairement égale à $E(X)$ : elle fluctue autour de $E(X)$ et s'en rapproche seulement quand $n$ devient grand. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Construire la liste L.**
La liste en compréhension parcourt les entiers $k$ de $1$ à $4$ (la borne $5$ est exclue par range(1, 5)) et calcule leur carré :
$$L = [1^2, 2^2, 3^2, 4^2] = [1, 4, 9, 16].$$

**Étape 2 — Calculer la somme et la taille.**
On a $\text{sum}(L) = 1 + 4 + 9 + 16 = 30$ et $\text{len}(L) = 4$.

**Étape 3 — Calculer la moyenne.**
La division finale donne
$$m = \frac{\text{sum}(L)}{\text{len}(L)} = \frac{30}{4} = 7{,}5.$$

**Étape 4 — Vérifier.**
$4 \times 7{,}5 = 30$ : la moyenne empirique des carrés est bien $7{,}5$.

> **Conclusion.** La variable $m$ prend la valeur $\boxed{7.5}$.`,
    r`**Étape 1 — Relier moyenne, somme et effectif.**
Pour un échantillon de $n$ valeurs de somme $S$, la moyenne empirique vaut $\bar{x} = \frac{S}{n}$. Ici $n = 40$ et $\bar{x} = 12{,}5$.

**Étape 2 — Isoler la somme.**
On multiplie les deux membres par $n$ :
$$S = n \times \bar{x} = 40 \times 12{,}5 = 500.$$

**Étape 3 — Éliminer les autres propositions.**
A divise $12{,}5$ par $40$ au lieu de multiplier ; B additionne $40$ et $12{,}5$ ; C remplace $12{,}5$ par $12$. Seule D donne $40 \times 12{,}5 = 500$.

**Étape 4 — Vérifier.**
$500 \div 40 = 12{,}5$, ce qui redonne bien la moyenne annoncée.

> **Conclusion.** La bonne réponse est la proposition D : « $500$ ».`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
Les variables $X_k$ ont toutes la même espérance $E(X)$. Donc
$$E(\bar{X}_n) = E\left(\frac{1}{n}\sum_{k=1}^{n} X_k\right) = \frac{1}{n}\sum_{k=1}^{n} E(X_k) = \frac{1}{n}\times n\,E(X) = E(X).$$
L'affirmation A est vraie.

**Étape 2 — Réfuter B.**
$\bar{X}_n$ est une variable aléatoire : elle prend des valeurs différentes selon l'échantillon et n'est pas toujours égale à $E(X)$. B est fausse.

**Étape 3 — Interpréter C et D.**
L'égalité $E(\bar{X}_n) = E(X)$ signifie que la moyenne empirique est une estimation sans biais de $E(X)$ : C est vraie. En revanche, $E(X)$ est un nombre fixe lié à la loi de $X$, pas à l'échantillon simulé : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $E(\bar{X}_n)=E(X)$ pour tout entier $n\ge 1$. » et la proposition C : « La moyenne empirique $\bar{x}$ est une estimation sans biais de $E(X)$. ».`,
    r`**Étape 1 — Identifier la formule de l'écart typique.**
Pour une moyenne de $n$ variables indépendantes de même loi, les fluctuations sont de l'ordre de $\frac{\sigma}{\sqrt{n}}$. Ici $n = 100$ et $\sigma = \sqrt{\frac{35}{12}}$.

**Étape 2 — Calculer la racine carrée de n.**
On a $\sqrt{100} = 10$, donc l'écart typique vaut
$$\frac{\sigma}{\sqrt{100}} = \frac{1}{10}\sqrt{\frac{35}{12}}.$$

**Étape 3 — Donner la valeur numérique.**
Or $\sqrt{\frac{35}{12}} \approx 1{,}7078$, donc
$$\frac{1{,}7078}{10} \approx 0{,}1708.$$
Arrondi au millième, l'écart typique est donc $0{,}171$.

**Étape 4 — Vérifier.**
En utilisant l'arrondi $\sigma \approx 1{,}71$ fourni, on obtient $1{,}71 \div 10 = 0{,}171$, résultat cohérent.

> **Conclusion.** L'écart typique vaut environ $\boxed{0.171}$.`,
    r`**Étape 1 — Écrire l'erreur typique pour la taille 9n.**
L'écart typique d'une moyenne de $9n$ variables indépendantes est
$$\frac{\sigma}{\sqrt{9n}} = \frac{\sigma}{\sqrt{9}\times\sqrt{n}} = \frac{\sigma}{3\sqrt{n}}.$$

**Étape 2 — Comparer à l'erreur initiale.**
L'erreur initiale valait $\frac{\sigma}{\sqrt{n}}$. La nouvelle vaut
$$\frac{1}{3}\times\frac{\sigma}{\sqrt{n}},$$
elle est donc divisée par $3$.

**Étape 3 — Éliminer les autres propositions.**
A confond $9n$ avec une division de l'erreur par $9$ ; B multiplie au lieu de diviser ; D utilise $9^2$ au lieu de $\sqrt{9}$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « divisé par $3$ ».`,
    r`**Étape 1 — Vérifier l'effectif total.**
On additionne les effectifs : $34 + 40 + 45 + 45 + 45 + 41 = 250$. On retrouve bien $n = 250$ lancers.

**Étape 2 — Calculer la somme des valeurs observées.**
Chaque face $k$ apparaît $n_k$ fois et contribue pour $k \times n_k$ :
$$S = 1\times34 + 2\times40 + 3\times45 + 4\times45 + 5\times45 + 6\times41.$$
On calcule : $34 + 80 + 135 + 180 + 225 + 246 = 900$.

**Étape 3 — Diviser par l'effectif total.**
$$\bar{x} = \frac{S}{n} = \frac{900}{250} = 3{,}6.$$

**Étape 4 — Vérifier.**
On contrôle que $250 \times 3{,}6 = 900$, ce qui correspond bien à la somme des valeurs observées.

> **Conclusion.** La moyenne empirique de cet échantillon est $\boxed{3.6}$.`,
    r`**Étape 1 — Additionner les quatre valeurs.**
On regroupe les termes en $t$ et les constantes :
$$3t + (5t - 6) + (t + 8) + (3t + 2) = (3 + 5 + 1 + 3)t + (-6 + 8 + 2) = 12t + 4.$$

**Étape 2 — Diviser par la taille de l'échantillon.**
L'échantillon comporte $4$ valeurs, donc la moyenne empirique vaut
$$\frac{12t + 4}{4} = \frac{12t}{4} + \frac{4}{4} = 3t + 1.$$

**Étape 3 — Vérifier avec une valeur de t.**
Pour $t = 2$, l'échantillon est $(6\,;\,4\,;\,10\,;\,8)$, de somme $28$ et de moyenne $7$. La formule donne $3\times 2 + 1 = 7$, ce qui confirme le calcul.

> **Conclusion.** La moyenne empirique de cet échantillon est $\boxed{3t+1}$.`,
    r`**Étape 1 — Rappeler la loi des grands nombres.**
Quand $n$ devient grand, la moyenne $\bar{X}_n$ se rapproche de l'espérance $E(X)$ : c'est la loi des grands nombres. L'affirmation D est vraie.

**Étape 2 — Préciser les fluctuations.**
Les fluctuations de $\bar{X}_n$ autour de $E(X)$ sont de l'ordre de $\frac{\sigma}{\sqrt{n}}$, où $\sigma$ est l'écart type de $X$. L'affirmation B est vraie.

**Étape 3 — Réfuter A et C.**
Même pour $n$ très grand, $\bar{X}_n$ reste aléatoire : elle se rapproche de $E(X)$ sans lui être exactement égale, donc A est fausse. Par ailleurs, $E(X)$ est un nombre fixe qui ne dépend pas de $n$, donc C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Les fluctuations de $\bar{X}_n$ autour de $E(X)$ sont de l'ordre de $\frac{\sigma}{\sqrt{n}}$. » et la proposition D : « Quand $n$ devient grand, $\bar{X}_n$ se rapproche de $E(X)$. ».`,
    r`**Étape 1 — Poser l'inégalité.**
L'écart typique de $\bar{X}_n$ vaut $\frac{\sigma}{\sqrt{n}} = \frac{4}{\sqrt{n}}$. On veut
$$\frac{4}{\sqrt{n}} \le 0{,}1.$$

**Étape 2 — Isoler la racine carrée.**
Comme $\sqrt{n} > 0$, on multiplie par $\sqrt{n}$ puis on divise par $0{,}1$ :
$$\sqrt{n} \ge \frac{4}{0{,}1} = 40.$$

**Étape 3 — Élever au carré.**
La fonction carré est croissante sur $[0\,;\,+\infty[$, donc $n \ge 40^2 = 1600$. Le plus petit entier qui convient est $1600$.

**Étape 4 — Vérifier.**
Pour $n = 1600$, $\frac{4}{\sqrt{1600}} = \frac{4}{40} = 0{,}1 \le 0{,}1$. Pour $n = 1599$, on a $\sqrt{1599} < 40$, donc $\frac{4}{\sqrt{1599}} > 0{,}1$ : $1600$ est bien minimal.

> **Conclusion.** Le plus petit entier $n$ qui convient est $\boxed{1600}$.`,
    r`**Étape 1 — Observer les valeurs obtenues.**
Quand $n$ passe de $100$ à $1\,000$ puis à $10\,000$, la moyenne empirique vaut successivement $3{,}12$, $3{,}29$ puis $3{,}318$. Les valeurs se resserrent autour de $3{,}3$ environ.

**Étape 2 — Interpréter avec la loi des grands nombres.**
Quand $n$ augmente, la moyenne empirique se stabilise vers $E(X)$ : on estime donc $E(X) \approx 3{,}3$. La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : la plus petite valeur de $n$ donne l'estimation la moins fiable. C est fausse : la moyenne augmente ici légèrement avant de se stabiliser, elle ne diminue pas. D est fausse : c'est précisément l'intérêt de la simulation que d'estimer $E(X)$ sans connaître la loi.

> **Conclusion.** La bonne réponse est la proposition A : « La moyenne empirique se stabilise vers $3{,}3$ environ, ce qui est une estimation de $E(X)$. ».`,
    r`**Étape 1 — Écrire la somme des températures converties.**
Si les $n$ températures Celsius sont $x_1,\dots,x_n$, les températures Fahrenheit sont $f_i = 1{,}8\,x_i + 32$. Leur somme vaut
$$\sum_{i=1}^{n} f_i = \sum_{i=1}^{n}(1{,}8\,x_i + 32) = 1{,}8\sum_{i=1}^{n} x_i + 32n.$$

**Étape 2 — Diviser par n.**
La moyenne des températures Fahrenheit est donc
$$\bar{f} = \frac{1}{n}\sum_{i=1}^{n} f_i = 1{,}8\times\frac{1}{n}\sum_{i=1}^{n} x_i + 32 = 1{,}8\,\bar{x} + 32.$$

**Étape 3 — Vérifier.**
La moyenne d'une liste transformée par $u \mapsto 1{,}8\,u + 32$ subit la même transformation. Pour $\bar{x} = 20$, on obtient $1{,}8 \times 20 + 32 = 68$, ce qui correspond bien à $20$ degrés Celsius convertis en Fahrenheit.

> **Conclusion.** En notant $x$ la moyenne Celsius $\bar{x}$, la moyenne Fahrenheit est $\boxed{1.8x+32}$.`,
    r`**Étape 1 — Analyser la fonction.**
La liste en compréhension L contient $n$ valeurs simulées de $X$. La fonction calcule ensuite sum(L) / len(L), c'est-à-dire la somme divisée par le nombre de valeurs : elle renvoie donc la moyenne empirique $\bar{x}$ de l'échantillon. A est vraie.

**Étape 2 — Interpréter la valeur renvoyée.**
La moyenne empirique est une estimation de $E(X)$ : B est vraie. En revanche, elle est aléatoire et dépend de l'échantillon, elle n'est pas toujours égale à $E(X)$ : C est fausse.

**Étape 3 — Étudier le rôle de la loi de X.**
La fonction n'utilise que les valeurs simulées : la loi de $X$ n'a pas besoin d'être connue pour calculer une moyenne empirique, donc D est fausse. Enfin, quand $n$ augmente, la loi des grands nombres assure que la valeur renvoyée se stabilise vers $E(X)$ : la dernière affirmation est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La fonction renvoie la moyenne empirique d'un échantillon de taille $n$. », la proposition B : « La valeur renvoyée est une estimation de $E(X)$. » et la proposition D : « Si l'on augmente $n$, la valeur renvoyée a tendance à se stabiliser vers $E(X)$. ».`,
    r`**Étape 1 — Appliquer la linéarité de l'espérance.**
On a $T = \frac{1}{10}(X_1 + 2X_2 + 3X_3 + 4X_4)$. Par linéarité,
$$E(T) = \frac{1}{10}\left(E(X_1) + 2E(X_2) + 3E(X_3) + 4E(X_4)\right).$$

**Étape 2 — Remplacer chaque espérance.**
Les quatre variables ont la même loi que $X$, donc $E(X_k) = 7$ pour tout $k$. Ainsi
$$E(T) = \frac{1}{10}(7 + 2\times7 + 3\times7 + 4\times7) = \frac{1}{10}\times 10\times 7 = 7.$$

**Étape 3 — Vérifier avec les coefficients.**
Les coefficients $\frac{1}{10}$, $\frac{2}{10}$, $\frac{3}{10}$ et $\frac{4}{10}$ valent $0{,}1$ ; $0{,}2$ ; $0{,}3$ et $0{,}4$, et leur somme vaut $1$. L'espérance de $T$ est donc celle de $X$, soit $7$ : cet estimateur est sans biais.

> **Conclusion.** On a $E(T) = \boxed{7}$.`,
    r`**Étape 1 — Retrouver la somme des cinq valeurs.**
La moyenne empirique des $5$ valeurs vaut $\bar{x}$, donc la somme de l'échantillon est
$$x_1 + x_2 + x_3 + x_4 + x_5 = 5\bar{x}.$$

**Étape 2 — Retirer la valeur égale à 2\bar{x}.**
La valeur retirée vaut $2\bar{x}$. La somme des $4$ valeurs restantes est donc
$$5\bar{x} - 2\bar{x} = 3\bar{x}.$$

**Étape 3 — Diviser par le nouvel effectif.**
Il reste $4$ valeurs, donc la nouvelle moyenne empirique vaut
$$\frac{3\bar{x}}{4} = 0{,}75\,\bar{x}.$$

**Étape 4 — Vérifier sur un exemple.**
Pour $\bar{x} = 2$, prenons l'échantillon $(4\,;\,1\,;\,1\,;\,2\,;\,2)$, de somme $10$ et de moyenne $2$. On retire $4 = 2\bar{x}$ : les valeurs restantes ont pour somme $6$ et pour moyenne $1{,}5 = 0{,}75 \times 2$.

> **Conclusion.** En notant $x$ la moyenne initiale $\bar{x}$, la nouvelle moyenne vaut $\boxed{0.75x}$.`,
    r`**Étape 1 — Calculer la masse totale du lot A.**
Le lot A comporte $120$ pièces de masse moyenne $51{,}2$ g, donc sa masse totale est
$$120 \times 51{,}2 = 6\,144 \text{ g}.$$

**Étape 2 — Calculer la masse totale du lot B.**
Le lot B comporte $80$ pièces de masse moyenne $48{,}7$ g, donc sa masse totale est
$$80 \times 48{,}7 = 3\,896 \text{ g}.$$

**Étape 3 — Calculer la moyenne de l'échantillon réuni.**
L'échantillon réuni comporte $120 + 80 = 200$ pièces, pour une masse totale de $6\,144 + 3\,896 = 10\,040$ g. Sa masse moyenne vaut
$$\frac{10\,040}{200} = 50{,}2 \text{ g}.$$

**Étape 4 — Vérifier et interpréter.**
La moyenne des deux moyennes, $\frac{51{,}2 + 48{,}7}{2} = 49{,}95$, serait incorrecte car les deux lots n'ont pas le même effectif. On contrôle que $200 \times 50{,}2 = 10\,040$.

> **Conclusion.** La masse moyenne de l'échantillon réuni est $\boxed{50.2}$ g.`,
    r`**Étape 1 — Exprimer T_n à l'aide de la somme.**
On a $T_n = \frac{1}{n-1}\sum_{k=1}^{n} X_k$, où l'indice $k$ va de $1$ à $n$. Par linéarité de l'espérance,
$$E(T_n) = \frac{1}{n-1}\sum_{k=1}^{n} E(X_k) = \frac{1}{n-1}\times n \times 5 = \frac{5n}{n-1}.$$

**Étape 2 — Comparer à E(X).**
Comme $n > n-1 > 0$, on a $\frac{n}{n-1} > 1$, donc $E(T_n) = \frac{n}{n-1}\times 5 > 5$. L'estimateur surestime $E(X)$ en moyenne : il n'est pas sans biais.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $E(T_n) \neq 5$. B est fausse : pour $n = 2$, $E(T_2) = 10 \neq 5$. D est fausse car le facteur est $\frac{n}{n-1}$ et non $\frac{n-1}{n}$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $E(T_n)=\frac{n}{n-1}\times 5$, donc $T_n$ surestime $E(X)$ en moyenne. ».`,
  ],
  "1re-python-p5-s2": [
    r`**Étape 1 — Écrire l'estimateur de Monte-Carlo.**
Pour estimer $I = E(Y)$, on dispose de $n$ copies indépendantes $Y_1, \dots, Y_n$ de $Y$ et on calcule leur moyenne :
$$\frac{1}{n}\sum_{k=1}^{n} Y_k.$$

**Étape 2 — Éliminer les autres propositions.**
A propose la somme $Y_1 + \cdots + Y_n$ : elle croît avec $n$ et ne se rapproche pas de $E(Y)$. C propose le produit des copies, qui n'a aucun lien avec une espérance. D prétend obtenir $E(Y)$ exactement sans tirage, ce qui contredit le principe même de la méthode : remplacer un calcul exact difficile par une moyenne de tirages.

**Étape 3 — Conclure.**
La proposition B traduit exactement la formule $I = E(Y) \approx \frac{1}{n}\sum_{k=1}^{n} Y_k$.

> **Conclusion.** La bonne réponse est la proposition B : « la moyenne $\dfrac{1}{n}\sum_{k=1}^{n} Y_k$ des $n$ copies indépendantes ».`,
    r`**Étape 1 — Rappeler ce que représente la fréquence.**
Un point tiré uniformément dans le carré $[0\,;\,1]^2$ tombe dans le quart de disque avec la probabilité
$$P(X^2+Y^2\le 1) = \frac{\pi/4}{1} = \frac{\pi}{4}.$$
La fréquence observée $N/n$ est donc une estimation de $\frac{\pi}{4}$.

**Étape 2 — Calculer la fréquence observée.**
$$\frac{N}{n} = \frac{1575}{2000} = 0{,}7875.$$

**Étape 3 — En déduire l'estimation de pi.**
Comme $\frac{N}{n} \approx \frac{\pi}{4}$, on obtient $\pi \approx 4 \times \frac{N}{n}$ :
$$4 \times \frac{1575}{2000} = \frac{6300}{2000} = 3{,}15.$$

**Étape 4 — Vérifier la vraisemblance.**
La fréquence $0{,}7875$ est proche de $\frac{\pi}{4} \approx 0{,}7854$, et l'estimation $3{,}15$ est proche de $\pi \approx 3{,}1416$ : le résultat est cohérent.

> **Conclusion.** L'estimation de $\pi$ obtenue est $\boxed{3{,}15}$.`,
    r`**Étape 1 — Identifier le domaine.**
Le quart de disque est la région du carré $[0\,;\,1]^2$ définie par $x^2+y^2 \le 1$ avec $x \ge 0$ et $y \ge 0$. C'est un quart du disque de centre $O$ et de rayon $1$, donc son aire vaut
$$\frac{1}{4} \times \pi \times 1^2 = \frac{\pi}{4}.$$

**Étape 2 — Calculer la probabilité.**
Le tirage est uniforme dans le carré, dont l'aire vaut $1$. La probabilité est le rapport des aires :
$$P(X^2+Y^2 \le 1) = \frac{\pi/4}{1} = \frac{\pi}{4}.$$

**Étape 3 — Éliminer les autres propositions.**
A, $\frac{\pi}{2}$, est l'aire d'un demi-disque de rayon $1$. B, $\frac{1}{4}$, est l'aire d'un carré de côté $\frac{1}{2}$, pas celle du quart de disque. C, $\pi$, est l'aire du disque entier de rayon $1$.

**Étape 4 — Conclure.**
La probabilité cherchée est $\frac{\pi}{4}$, ce qui correspond à la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{\pi}{4}$ ».`,
    r`**Étape 1 — Écrire l'intégrale comme une espérance.**
Si $U$ suit la loi uniforme sur $[0\,;\,1[$, alors pour toute fonction $f$ continue,
$$E(f(U)) = \int_0^1 f(x)\,dx.$$
La moyenne $\frac{1}{n}\sum_{k=1}^{n} f(U_k)$ estime donc cette intégrale.

**Étape 2 — Identifier la fonction.**
On veut estimer $\int_0^1 x^3\,dx$. En comparant avec $\int_0^1 f(x)\,dx$, on lit $f(x) = x^3$. Il faut donc calculer la moyenne des $U_i^3$.

**Étape 3 — Vérifier.**
D'une part $\int_0^1 x^3\,dx = \left[\frac{x^4}{4}\right]_0^1 = \frac{1}{4}$. D'autre part, pour $U$ uniforme sur $[0\,;\,1[$, $E(U^3) = \int_0^1 x^3\,dx = \frac{1}{4}$. La moyenne des $U_i^3$ converge bien vers $\frac{1}{4}$.

> **Conclusion.** La fonction à évaluer est $\boxed{f(x)=x^3}$.`,
    r`**Étape 1 — Relier l'estimation à la fréquence.**
La fréquence $N/n$ des points situés dans le quart de disque estime $\frac{\pi}{4}$. On en déduit l'estimation
$$\pi \approx 4 \times \frac{N}{n}.$$

**Étape 2 — Calculer la fréquence.**
$$\frac{N}{n} = \frac{6280}{8000} = 0{,}785.$$

**Étape 3 — Calculer l'estimation de pi.**
$$4 \times \frac{6280}{8000} = \frac{25120}{8000} = 3{,}14.$$

**Étape 4 — Vérifier.**
On peut aussi calculer $4 \times 0{,}785 = 3{,}14$. La fréquence $0{,}785$ est très proche de $\frac{\pi}{4} \approx 0{,}7854$, et $3{,}14$ est proche de $\pi \approx 3{,}1416$ : l'estimation est crédible.

> **Conclusion.** Cette simulation fournit l'estimation $\boxed{3{,}14}$.`,
    r`**Étape 1 — Rappeler l'ordre de grandeur.**
L'erreur typique d'une estimation de Monte-Carlo à $n$ tirages est de l'ordre de $\frac{1}{\sqrt{n}}$. Pour $n = 10\,000$, on a $\frac{1}{\sqrt{n}} = \frac{1}{100} = 0{,}01$, ce qui est bien l'ordre de grandeur de $0{,}016$ annoncé dans le cours ; pour $n = 10^6$, on obtient $0{,}001$, proche de $0{,}0016$.

**Étape 2 — Éliminer les autres propositions.**
A, $n$, croît avec le nombre de tirages et ne peut pas être une erreur qui diminue. B, $\frac{1}{n}$, diminue beaucoup plus vite : pour $n = 10\,000$, cela donnerait $0{,}0001$, ce qui surestimerait la précision de la méthode. D, $\sqrt{n}$, augmente avec $n$, ce qui est absurde pour une erreur.

**Étape 3 — Conclure.**
Seule la proposition C donne le bon ordre de grandeur. Elle est cohérente avec le fait que, pour gagner un chiffre significatif, il faut multiplier le nombre de tirages par $100$ : $\frac{1}{\sqrt{100n}} = \frac{1}{10\sqrt{n}}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{\sqrt{n}}$ ».`,
    r`**Étape 1 — Justifier les deux tirages.**
Les coordonnées $X$ et $Y$ doivent être indépendantes et uniformes sur $[0\,;\,1[$, ce que l'on obtient par deux appels distincts : x = random.random() puis y = random.random(). La proposition A est vraie. La proposition B est fausse : avec $y = x$, tous les points sont sur la diagonale et l'estimation converge vers $2\sqrt{2} \approx 2{,}828$ et non vers $\pi$.

**Étape 2 — Vérifier le test d'appartenance.**
Le quart de disque est l'ensemble des points tels que $x^2 + y^2 \le 1$. En Python, ce test s'écrit $x \times x + y \times y \le 1$, donc la proposition C est vraie.

**Étape 3 — Vérifier la valeur renvoyée.**
La variable compteur compte les points tombés dans le quart de disque parmi les $n$ tirages. La fréquence $\frac{\text{compteur}}{n}$ estime $\frac{\pi}{4}$, donc $\pi \approx 4 \times \frac{\text{compteur}}{n}$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Il faut tirer $x$ et $y$ par deux appels distincts à random.random(). », la proposition C : « Le point est dans le quart de disque si et seulement si $x \times x + y \times y \le 1$. » et la proposition D : « La fonction estimation_pi(n) renvoie $4 \times \text{compteur} / n$. ».`,
    r`**Étape 1 — Traduire la condition avec y = x.**
Si l'on pose $y = x$, le point tiré est $(x\,;\,x)$ avec $x$ uniforme sur $[0\,;\,1[$. Il appartient au quart de disque si et seulement si
$$x^2 + x^2 \le 1 \iff 2x^2 \le 1 \iff x^2 \le \frac{1}{2}.$$
Comme $x \ge 0$, cela équivaut à $x \le \frac{1}{\sqrt{2}}$.

**Étape 2 — Calculer la fréquence limite.**
Pour $X$ uniforme sur $[0\,;\,1[$,
$$P\left(X \le \frac{1}{\sqrt{2}}\right) = \frac{1}{\sqrt{2}} \approx 0{,}7071.$$
La fréquence $N/n$ converge donc vers $\frac{1}{\sqrt{2}}$ et non vers $\frac{\pi}{4} \approx 0{,}7854$.

**Étape 3 — En déduire la limite de l'estimation.**
L'estimation $4N/n$ convergerait vers $4 \times \frac{1}{\sqrt{2}} = 2\sqrt{2} \approx 2{,}828$, très loin de $\pi \approx 3{,}1416$. Tous les points étant sur la diagonale, on ne remplit jamais le quart de disque.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Comprendre ce que compte la variable compteur.**
À chaque tour de boucle, x et y sont tirés indépendamment et uniformément dans $[0\,;\,1[$. La condition $x^2 + y^2 \le 1$ caractérise le quart de disque. À la fin de la boucle, compteur vaut donc $N$, le nombre de points tombés dans le quart de disque parmi les $n$ tirages.

**Étape 2 — Isoler pi.**
La fréquence $\frac{N}{n}$ estime $\frac{\pi}{4}$. Ainsi $\frac{\pi}{4} \approx \frac{\text{compteur}}{n}$, donc
$$\pi \approx 4 \times \frac{\text{compteur}}{n}.$$
L'instruction à écrire est donc $\text{return 4 * compteur / n}$, ce qui correspond à la proposition A.

**Étape 3 — Éliminer les autres propositions.**
B renvoie $\frac{\text{compteur}}{n} \approx \frac{\pi}{4} \approx 0{,}785$ : c'est une estimation de $\frac{\pi}{4}$, pas de $\pi$. C renvoie $\frac{4n}{\text{compteur}} \approx \frac{4}{\pi/4} = \frac{16}{\pi} \approx 5{,}09$. D renvoie $\frac{\text{compteur}}{4n} \approx \frac{\pi}{16} \approx 0{,}196$. Seule A donne un résultat proche de $3{,}1416$.

> **Conclusion.** La bonne réponse est la proposition A : « $\text{return 4 * compteur / n}$ ».`,
    r`**Étape 1 — Écrire l'estimateur de Monte-Carlo.**
Pour $U$ uniforme sur $[0\,;\,1[$ et $f(x) = e^x$, l'intégrale s'écrit comme une espérance :
$$I = \int_0^1 e^x\,dx = E(e^U) \approx \frac{1}{n}\sum_{k=1}^{n} e^{U_k},$$
avec $n = 2000$.

**Étape 2 — Utiliser la somme donnée.**
La simulation fournit $\sum_{k=1}^{2000} e^{U_k} = 3435$. L'estimation vaut donc
$$\frac{3435}{2000} = 1{,}7175.$$

**Étape 3 — Vérifier la cohérence.**
La valeur exacte est $e - 1 \approx 1{,}71828$. L'écart entre l'estimation et la valeur exacte est d'environ $0{,}0008$, très inférieur à l'erreur typique d'ordre $\frac{1}{\sqrt{2000}} \approx 0{,}022$ : le résultat est parfaitement crédible.

> **Conclusion.** L'estimation de $I$ obtenue est $\boxed{1{,}7175}$.`,
    r`**Étape 1 — Utiliser la propriété fondamentale.**
Si $U$ suit la loi uniforme sur $[0\,;\,1[$, alors pour toute fonction $f$ continue,
$$E(f(U)) = \int_0^1 f(x)\,dx.$$
La moyenne des $n$ valeurs $f(U_i)$ est une estimation de $E(f(U))$, donc de l'intégrale : c'est le principe même de la méthode de Monte-Carlo.

**Étape 2 — Vérifier les deux exemples.**
Pour $f(x) = x^2$ : $\int_0^1 x^2\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}$, donc la proposition A est vraie.
Pour $f(x) = e^x$ : $\int_0^1 e^x\,dx = \left[e^x\right]_0^1 = e - 1$, donc la proposition C est vraie.

**Étape 3 — Réfuter les autres propositions.**
B est fausse : la méthode est approchée, l'erreur typique est de l'ordre de $\frac{1}{\sqrt{n}}$ et ne s'annule pas pour $n = 1000$ (elle vaut encore environ $0{,}016$ pour $n = 10\,000$). D est fausse : la formule $E(f(U)) = \int_0^1 f(x)\,dx$ repose sur le fait que $U$ suit la loi uniforme sur $[0\,;\,1[$ ; avec une autre loi, l'espérance $E(f(U))$ change.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $f(x)=x^2$, la moyenne des $f(U_i)$ estime $\dfrac{1}{3}$. » et la proposition C : « Pour $f(x)=e^x$, la moyenne des $f(U_i)$ estime $e-1$. ».`,
    r`**Étape 1 — Identifier la fonction random.random().**
En Python, random.random() renvoie un nombre réel de l'intervalle $[0\,;\,1[$ : chaque valeur a la même « chance » d'être tirée et la probabilité de tomber dans un sous-intervalle est proportionnelle à sa longueur. C'est la définition de la loi uniforme sur $[0\,;\,1[$.

**Étape 2 — Relier cette loi aux calculs de la méthode.**
C'est bien cette loi uniforme qui permet d'écrire
$$P(X^2 + Y^2 \le 1) = \frac{\text{aire du quart de disque}}{\text{aire du carré}} = \frac{\pi}{4}$$
et, pour toute fonction $f$ continue, $E(f(U)) = \int_0^1 f(x)\,dx$.

**Étape 3 — Conclure.**
La variable $U$ suit donc la loi uniforme sur $[0\,;\,1[$ ; la réponse attendue, en un mot, est « uniforme ».

> **Conclusion.** La variable $U$ suit la loi « uniforme » sur $[0\,;\,1[$.`,
    r`**Étape 1 — Traduire la proportionnalité.**
L'erreur typique s'écrit $\varepsilon(n) \approx \frac{c}{\sqrt{n}}$ pour une constante $c$. Pour $n = 10\,000$, on a $\sqrt{n} = 100$ et $\varepsilon \approx 0{,}016$, donc
$$c \approx 0{,}016 \times 100 = 1{,}6.$$
On vérifie que pour $n = 10^6$, $\frac{1{,}6}{1000} = 0{,}0016$, ce qui correspond bien à la valeur annoncée.

**Étape 2 — Comparer les deux erreurs.**
On veut passer de $0{,}016$ à $0{,}0005$. Le rapport vaut
$$\frac{0{,}016}{0{,}0005} = 32.$$
L'erreur doit donc être divisée par $32$. Comme $\varepsilon$ est inversement proportionnelle à $\sqrt{n}$, diviser l'erreur par $32$ revient à multiplier $n$ par $32^2 = 1024$.

**Étape 3 — Calculer le nombre de tirages.**
$$n = 10\,000 \times 1024 = 10\,240\,000.$$
Vérification : $\sqrt{10\,240\,000} = 3200$, donc $\varepsilon \approx \frac{1{,}6}{3200} = 0{,}0005$.

> **Conclusion.** Il faut prévoir $\boxed{10240000}$ tirages.`,
    r`**Étape 1 — Écrire l'intégrale comme une espérance.**
Pour $U$ uniforme sur $[0\,;\,1[$ et toute fonction $f$ continue, $E(f(U)) = \int_0^1 f(x)\,dx$. La moyenne des $n$ valeurs $f(U_i)$ estime donc cette intégrale.

**Étape 2 — Identifier la fonction f.**
On cherche à estimer
$$I = \int_0^1 2\sqrt{x}\,dx.$$
En comparant avec $\int_0^1 f(x)\,dx$, on lit $f(x) = 2\sqrt{x}$. Il faut donc calculer la moyenne des $2\sqrt{U_i}$.

**Étape 3 — Vérifier par le calcul.**
Une primitive de $2\sqrt{x} = 2x^{1/2}$ est $2 \times \frac{x^{3/2}}{3/2} = \frac{4}{3}x^{3/2}$. Ainsi
$$\int_0^1 2\sqrt{x}\,dx = \frac{4}{3} \approx 1{,}333.$$
De plus $E(2\sqrt{U}) = \int_0^1 2\sqrt{x}\,dx = \frac{4}{3}$ : la moyenne des $2\sqrt{U_i}$ converge bien vers $\frac{4}{3}$.

> **Conclusion.** La fonction à évaluer est $\boxed{f(x)=2\sqrt{x}}$.`,
    r`**Étape 1 — Modéliser l'erreur typique.**
L'erreur typique pour $n$ tirages est de la forme $\varepsilon(n) \approx \frac{c}{\sqrt{n}}$. Si l'on multiplie $n$ par un facteur $k > 0$, la nouvelle erreur vaut
$$\varepsilon(kn) \approx \frac{c}{\sqrt{kn}} = \frac{\varepsilon(n)}{\sqrt{k}}.$$

**Étape 2 — Résoudre l'équation.**
On veut $\varepsilon(kn) = \frac{\varepsilon(n)}{2}$, soit $\frac{1}{\sqrt{k}} = \frac{1}{2}$. En élevant au carré : $k = 4$. Il faut donc multiplier le nombre de tirages par $4$.

**Étape 3 — Éliminer les autres propositions.**
A ($k = 2$) ne divise l'erreur que par $\sqrt{2} \approx 1{,}41$. B ($k = 8$) la divise par $\sqrt{8} \approx 2{,}83$. C ($k = 100$) la divise par $\sqrt{100} = 10$, ce qui correspond à gagner un chiffre significatif, et non à diviser par $2$. La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $4$ ».`,
    r`**Étape 1 — Calculer la fréquence observée.**
Sur $n = 500$ points tirés, $N = 392$ tombent dans le quart de disque. La fréquence vaut
$$\frac{N}{n} = \frac{392}{500} = 0{,}784.$$
La proposition B est vraie. Cette fréquence estime la probabilité de tomber dans le quart de disque, c'est-à-dire $\frac{\pi}{4} \approx 0{,}7854$ : la proposition D est vraie.

**Étape 2 — Estimer pi.**
On sait que $\frac{N}{n}$ estime $\frac{\pi}{4}$, donc $\pi \approx 4 \times \frac{N}{n}$ :
$$4 \times \frac{392}{500} = \frac{1568}{500} = 3{,}136.$$
La proposition A est vraie.

**Étape 3 — Réfuter la proposition C.**
Le nombre $\frac{392}{500} = 0{,}784$ est la fréquence des points dans le quart de disque : il estime $\frac{\pi}{4}$ et non $\pi$. La proposition C oublie la multiplication par $4$. L'estimation correcte de $\pi$ est $3{,}136$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'estimation de $\pi$ vaut $4 \times 392 / 500 = 3{,}136$. », la proposition B : « La fréquence des points tombés dans le quart de disque vaut $0{,}784$. » et la proposition D : « La fréquence $0{,}784$ est une estimation de $\dfrac{\pi}{4}$. ».`,
    r`**Étape 1 — Traduire la condition d'appartenance.**
Avec $y = x$, le point tiré est $(x\,;\,x)$ où $x$ suit la loi uniforme sur $[0\,;\,1[$. Il est dans le quart de disque si et seulement si
$$x^2 + x^2 \le 1 \iff 2x^2 \le 1 \iff x \le \frac{1}{\sqrt{2}}.$$

**Étape 2 — Calculer la fréquence limite.**
La probabilité qu'un point $(x\,;\,x)$ tombe dans le quart de disque vaut donc
$$P\left(X \le \frac{1}{\sqrt{2}}\right) = \frac{1}{\sqrt{2}} \approx 0{,}7071.$$
La fréquence $N/n$ converge vers $\frac{1}{\sqrt{2}}$.

**Étape 3 — Calculer la limite de l'estimation.**
L'estimation $4N/n$ converge vers
$$4 \times \frac{1}{\sqrt{2}} = \frac{4}{\sqrt{2}} = 2\sqrt{2} \approx 2{,}8284.$$
L'arrondi au millième est $2{,}828$ (le chiffre suivant est $4$). On vérifie que $(2{,}828)^2 \approx 7{,}998$, proche de $8 = (2\sqrt{2})^2$.

**Étape 4 — Interpréter.**
Cette valeur est très différente de $\pi \approx 3{,}1416$ : réutiliser le même tirage pour $x$ et $y$ fausse complètement l'estimation.

> **Conclusion.** L'estimation converge vers $2\sqrt{2}$, soit $\boxed{2{,}828}$ au millième près.`,
    r`**Étape 1 — Décrire le nouveau domaine.**
Dans le carré $[0\,;\,1]^2$, la condition $x + y \le 1$ définit le triangle rectangle de sommets $(0\,;\,0)$, $(1\,;\,0)$ et $(0\,;\,1)$. Son aire vaut
$$\frac{1}{2} \times 1 \times 1 = \frac{1}{2}.$$
La proposition A est vraie.

**Étape 2 — Calculer la nouvelle probabilité.**
Le tirage étant uniforme dans le carré d'aire $1$, la probabilité de tomber dans ce triangle est le rapport des aires :
$$P(X + Y \le 1) = \frac{1/2}{1} = \frac{1}{2}.$$
La fréquence $N/n$ estime donc $\frac{1}{2}$.

**Étape 3 — En déduire la limite de l'estimation.**
L'estimation $4N/n$ converge vers $4 \times \frac{1}{2} = 2$ : la proposition B est vraie et la proposition C est fausse. Enfin, le quart de disque a pour aire $\frac{\pi}{4} \approx 0{,}785$, différente de $\frac{1}{2} = 0{,}5$ : la proposition D est fausse. Le facteur $4$ de la formule n'est adapté qu'au quart de disque.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Remplacer le test $x^2+y^2\le 1$ par $x+y\le 1$ revient à remplacer le quart de disque par un triangle d'aire $\dfrac{1}{2}$. » et la proposition B : « Avec ce test, l'estimation $4N/n$ converge vers $2$. ».`,
    r`**Étape 1 — Relier le résultat affiché au nombre de points.**
La fonction compte dans compteur les points tombés dans le quart de disque, puis renvoie
$$\frac{4 \times \text{compteur}}{n}.$$
Ici $n = 5000$ et le résultat affiché est $3{,}1456$. En notant $N$ le nombre de points dans le quart de disque :
$$\frac{4N}{5000} = 3{,}1456.$$

**Étape 2 — Isoler N.**
On multiplie par $5000$ puis on divise par $4$ :
$$4N = 3{,}1456 \times 5000 = 15\,728, \qquad N = \frac{15\,728}{4} = 3932.$$

**Étape 3 — Vérifier.**
On recalcule $\frac{4 \times 3932}{5000} = \frac{15\,728}{5000} = 3{,}1456$ : on retrouve bien le résultat affiché. De plus $3932 \le 5000$, donc c'est possible, et la fréquence obtenue $\frac{3932}{5000} = 0{,}7864$ est proche de $\frac{\pi}{4} \approx 0{,}7854$, ce qui est cohérent.

> **Conclusion.** Le nombre de points tombés dans le quart de disque est $\boxed{3932}$.`,
    r`**Étape 1 — Modéliser l'erreur typique.**
L'erreur typique pour $n$ tirages est de la forme $\varepsilon(n) \approx \frac{c}{\sqrt{n}}$. Pour $n = 10\,000$, on a $\sqrt{n} = 100$ et $\varepsilon \approx 0{,}016$, donc
$$c \approx 0{,}016 \times 100 = 1{,}6.$$

**Étape 2 — Vérifier la valeur pour n = 100.**
Pour $n = 100$, $\sqrt{n} = 10$, donc
$$\varepsilon(100) \approx \frac{1{,}6}{10} = 0{,}16.$$
La première affirmation est vraie.

**Étape 3 — Vérifier la division par 2 avec 400 tirages.**
Pour $n = 400$, $\sqrt{n} = 20$, donc
$$\varepsilon(400) \approx \frac{1{,}6}{20} = 0{,}08 = \frac{0{,}16}{2}.$$
Multiplier $n$ par $4$ divise bien l'erreur typique par $\sqrt{4} = 2$ : la seconde affirmation est vraie aussi.

> **Conclusion.** Les deux affirmations sont vraies : la réponse est « vrai ».`,
  ],
  "1re-python-p5-s3": [
    r`**Étape 1 - Écrire l'approximation d'Euler.**
La méthode d'Euler remplace la dérivée $y'(x_k)$ par le taux d'accroissement $\frac{y_{k+1} - y_k}{h}$. Pour $y' = y$, on obtient $\frac{y_{k+1} - y_k}{h} = y_k$, soit $y_{k+1} = y_k + h\,y_k$.

**Étape 2 - Comparer avec les propositions.**
La proposition A oublie le facteur $y_k$, la proposition B ajoute $y_k$ sans le pas $h$ et la proposition D change le signe. Seule la proposition C donne $y_{k+1} = y_k + h\,y_k$.

> **Conclusion.** La bonne réponse est la proposition C : $y_{k+1} = y_k + h\,y_k$.`,
    r`**Étape 1 - Identifier les données.**
On a $y_0 = 1$ et $h = 0{,}1$. La relation d'Euler pour $y' = y$ est $y_{k+1} = y_k + h\,y_k = (1 + h)y_k$.

**Étape 2 - Calculer le premier pas.**
Pour $k = 0$ : $y_1 = y_0 + h\,y_0 = 1 + 0{,}1 \times 1 = 1{,}1$.

**Étape 3 - Vérifier la cohérence.**
La valeur approchée $1{,}1$ est proche de $e^{0{,}1} \approx 1{,}105$, ce qui est attendu pour un pas de $0{,}1$.

> **Conclusion.** Après un pas, on obtient $y_1 = \boxed{1{,}1}$.`,
    r`**Étape 1 - Exprimer le terme suivant.**
Pour l'équation $y' = y$, la relation d'Euler s'écrit $y_{k+1} = y_k + h\,y_k$.

**Étape 2 - Factoriser par y_k.**
On obtient $y_{k+1} = (1 + h)y_k$ : le rapport $\frac{y_{k+1}}{y_k} = 1 + h$ est constant et ne dépend pas de $k$.

**Étape 3 - Reconnaître une suite géométrique.**
Une suite dont chaque terme s'obtient en multipliant le précédent par une constante $1 + h$ est géométrique de raison $1 + h$. L'affirmation est donc vraie.

> **Conclusion.** La réponse est « vrai » : la suite $(y_k)$ est géométrique de raison $1 + h$.`,
    r`**Étape 1 - Reconnaître une suite géométrique.**
La relation $y_{k+1} = (1 + h)y_k$ montre que $(y_k)$ est géométrique de premier terme $y_0 = 1$ et de raison $q = 1 + h$.

**Étape 2 - Appliquer la formule du terme général.**
Pour une suite géométrique, $y_k = y_0 \times q^k$, donc ici $y_k = 1 \times (1 + h)^k = (1 + h)^k$.

**Étape 3 - Écarter les autres propositions.**
La proposition A correspond à une suite arithmétique, la proposition C soustrait $1$ et la proposition D ne donne pas $y_0 = 1$ lorsque $k = 0$. La proposition B est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition B : $y_k = (1 + h)^k$.`,
    r`**Étape 1 - Calculer y_1.**
Avec $y_0 = 1$ et $h = 0{,}5$, on a $y_1 = y_0 + h\,y_0 = 1 + 0{,}5 \times 1 = 1{,}5$.

**Étape 2 - Calculer y_2.**
On applique de nouveau la relation : $y_2 = y_1 + h\,y_1 = 1{,}5 + 0{,}5 \times 1{,}5 = 1{,}5 \times 1{,}5 = 2{,}25$.

**Étape 3 - Contrôler.**
On pouvait aussi écrire $y_2 = (1 + h)^2 y_0 = 1{,}5^2 = 2{,}25$. La valeur exacte est bien $2{,}25$.

> **Conclusion.** On obtient $y_2 = \boxed{2{,}25}$.`,
    r`**Étape 1 - Exprimer les valeurs d'Euler.**
Avec $h = \frac{1}{N}$ et $y_0 = 1$, la suite géométrique de raison $1 + \frac{1}{N}$ donne $y_N = \left(1 + \frac{1}{N}\right)^N$. La proposition A est vraie.

**Étape 2 - Estimer l'erreur pour N = 1000.**
Pour $x > 0$, on a $\ln(1 + x) \le x - \frac{x^2}{2} + \frac{x^3}{3}$. Pour $x = \frac{1}{1000}$, on obtient $y_{1000} \approx 2{,}7169$ alors que $e \approx 2{,}7183$, soit une erreur $e - y_{1000} \approx 0{,}0014$. La proposition B est vraie.

**Étape 3 - Étudier les deux dernières propositions.**
L'erreur est proportionnelle à $\frac{1}{N}$ : doubler $N$ la divise par $2$ environ, pas par $4$, donc la proposition C est fausse. La ligne brisée passe par $y_0, y_1, \dots, y_N$, soit $N + 1$ valeurs : la proposition D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; seule la proposition C est fausse.`,
    r`**Étape 1 - Calculer la valeur approchée.**
Avec $h = \frac{1}{10} = 0{,}1$, la relation d'Euler donne $y_{10} = (1 + 0{,}1)^{10} = 1{,}1^{10}$.

**Étape 2 - Encadrer la puissance.**
On calcule $1{,}1^{10} \approx 2{,}5937$. Cette valeur est cohérente avec $e \approx 2{,}7183$, la méthode d'Euler sous-estimant la solution.

**Étape 3 - Choisir la proposition.**
Les autres valeurs sont trop éloignées : $2{,}72$ est presque la valeur exacte, $2{,}49$ et $2{,}67$ ne correspondent pas à $1{,}1^{10}$. La proposition A est la bonne.

> **Conclusion.** La bonne réponse est la proposition A : on obtient $e \approx 2{,}59$.`,
    r`**Étape 1 - Exprimer y_k.**
La relation $y_{k+1} = (1 + h)y_k$ avec $y_0 = 1$ donne $y_k = (1 + h)^k$. Ici $h = 0{,}2$, donc $y_k = 1{,}2^k$.

**Étape 2 - Calculer y_3.**
$y_3 = 1{,}2^3 = 1{,}2 \times 1{,}2 \times 1{,}2$. On a $1{,}2^2 = 1{,}44$ puis $1{,}44 \times 1{,}2 = 1{,}728$.

**Étape 3 - Vérifier pas à pas.**
$y_1 = 1{,}2$, $y_2 = 1{,}44$, $y_3 = 1{,}728$ : chaque terme est bien obtenu en multipliant le précédent par $1{,}2$.

> **Conclusion.** La valeur exacte est $y_3 = \boxed{1{,}728}$.`,
    r`**Étape 1 - Déterminer le pas.**
Sur $[0, 2]$ divisé en $N = 4$ pas égaux, chaque pas vaut $h = \frac{2 - 0}{4} = 0{,}5$.

**Étape 2 - Utiliser la formule explicite.**
La suite d'Euler vérifie $y_k = (1 + h)^k = 1{,}5^k$ avec $y_0 = 1$. Ainsi $y_4 = 1{,}5^4$.

**Étape 3 - Calculer la puissance.**
$1{,}5^2 = 2{,}25$, puis $1{,}5^4 = 2{,}25^2 = 5{,}0625$.

**Étape 4 - Contrôler.**
La valeur exacte $e^2 \approx 7{,}389$ est supérieure à $5{,}0625$, ce qui est cohérent avec une sous-estimation par la méthode d'Euler.

> **Conclusion.** On obtient $y_4 = \boxed{5{,}0625}$.`,
    r`**Étape 1 - Identifier l'expression à évaluer.**
Il s'agit de $\left(1 + \frac{1}{4}\right)^4 = 1{,}25^4$, qui correspond à la valeur approchée de $e$ donnée par la méthode d'Euler avec $N = 4$ pas sur $[0, 1]$.

**Étape 2 - Calculer la puissance.**
$1{,}25^2 = 1{,}5625$, donc $1{,}25^4 = 1{,}5625^2 = 2{,}44140625$.

**Étape 3 - Comparer aux propositions.**
La valeur $2{,}4883$ correspond à $N = 5$, $2{,}5937$ à $N = 10$ et $2{,}3704$ à $N = 3$. La proposition C est la plus proche du résultat.

> **Conclusion.** La bonne réponse est la proposition C : $\left(1 + \frac{1}{4}\right)^4 \approx 2{,}4414$.`,
    r`**Étape 1 - Calculer y_4.**
Sur $[0, 2]$ avec $N = 4$ pas, $h = 0{,}5$ et $y_4 = (1 + 0{,}5)^4 = 1{,}5^4 = 5{,}0625$.

**Étape 2 - Calculer l'erreur.**
On soustrait : $e^2 - y_4 \approx 7{,}3891 - 5{,}0625 = 2{,}3266$.

**Étape 3 - Arrondir au centième.**
Le chiffre des millièmes est $6$, donc on arrondit au centième supérieur : $2{,}3266 \approx 2{,}33$.

> **Conclusion.** L'erreur vaut environ $e^2 - y_4 \approx \boxed{2{,}33}$.`,
    r`**Étape 1 - Compter les points.**
Les abscisses sont $x_0 = 0$, $x_1 = h$, ..., $x_N = T$. Il y a donc $N + 1$ points $(x_k, y_k)$ pour $k$ allant de $0$ à $N$.

**Étape 2 - Compter les segments.**
Chaque segment relie $(x_k, y_k)$ à $(x_{k+1}, y_{k+1})$ pour $k = 0, 1, \dots, N - 1$. Il y a donc $N$ segments.

**Étape 3 - Conclure sur les propositions.**
Les propositions A et B attribuent $N$ points, ce qui oublie le point initial, et la proposition C compte $N + 1$ segments. Seule la proposition D donne $N + 1$ points et $N$ segments.

> **Conclusion.** La bonne réponse est la proposition D : la ligne brisée comporte $N + 1$ points et $N$ segments.`,
    r`**Étape 1 - Justifier la pente.**
Par construction, $y_{k+1} = y_k + h\,y_k$, donc $\frac{y_{k+1} - y_k}{h} = y_k$. La pente du segment est bien $y_k$ : la proposition A est vraie.

**Étape 2 - Situation sous la courbe.**
La fonction exponentielle est convexe, donc sa courbe est au-dessus de chacune de ses tangentes. La méthode d'Euler suit les tangentes au point $(x_k, y_k)$, la ligne brisée reste sous la courbe : la proposition B est vraie.

**Étape 3 - Limite et exactitude.**
On sait que $y_N = \left(1 + \frac{1}{N}\right)^N$ tend vers $e$ quand $N$ tend vers l'infini : la proposition C est vraie. En revanche, pour tout $N$ fini, $y_N < e$, donc la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 - Calculer l'erreur absolue.**
Sur $[0, 2]$ avec $N = 4$ pas, $h = 0{,}5$ et $y_4 = 1{,}5^4 = 5{,}0625$. L'erreur absolue vaut $e^2 - y_4 \approx 7{,}3891 - 5{,}0625 = 2{,}3266$.

**Étape 2 - Calculer l'erreur relative.**
On divise par $e^2$ : $\frac{2{,}3266}{7{,}3891} \approx 0{,}31487$.

**Étape 3 - Convertir en pourcentage.**
On multiplie par $100$ : l'erreur relative vaut environ $31{,}49\,\%$, soit $31\,\%$ arrondi à l'unité.

> **Conclusion.** L'erreur relative vaut environ $31\,\%$, donc $\boxed{31}$.`,
    r`**Étape 1 - Rappeler le rôle des fonctions du module random.**
La fonction $\texttt{random.randint(a, b)}$ renvoie un entier aléatoire compris entre $a$ et $b$ inclus.

**Étape 2 - Analyser chaque proposition.**
La proposition A, $\texttt{random.randint(0, 6)}$, peut renvoyer $0$, ce qui n'est pas une face d'un dé. La proposition C, $\texttt{random.randrange(6)}$, renvoie un entier de $0$ à $5$. La proposition D n'est pas une fonction valide avec deux arguments de cette façon. Seule la proposition B, $\texttt{random.randint(1, 6)}$, renvoie un entier de $1$ à $6$ inclus.

**Étape 3 - Vérifier l'équiprobabilité.**
Chaque entier de $1$ à $6$ a la même probabilité $\frac{1}{6}$, ce qui simule bien un dé équilibré.

> **Conclusion.** La bonne réponse est la proposition B : l'instruction est $\texttt{random.randint(1, 6)}$.`,
    r`**Étape 1 - Déterminer le pas.**
Sur $[0, 3]$ avec $N = 4$ pas égaux, $h = \frac{3}{4} = 0{,}75$.

**Étape 2 - Exprimer y_4.**
La suite d'Euler est géométrique de raison $1 + h = 1{,}75$ et de premier terme $y_0 = 1$. Ainsi $y_4 = 1{,}75^4$.

**Étape 3 - Calculer la puissance.**
$1{,}75^2 = 3{,}0625$, puis $3{,}0625^2 = 9{,}37890625$.

**Étape 4 - Contrôler l'ordre de grandeur.**
$e^3 \approx 20{,}09$ et la méthode d'Euler sous-estime la solution, donc $y_4 \approx 9{,}38$ est un résultat plausible.

> **Conclusion.** La valeur exacte est $y_4 = \boxed{9{,}37890625}$.`,
    r`**Étape 1 - Identifier l'ordre de l'erreur.**
Pour la méthode d'Euler appliquée à $y' = y$, la valeur approchée vaut $y_N = \left(1 + \frac{T}{N}\right)^N$ et l'erreur $e^T - y_N$ est de l'ordre de $\frac{C}{N}$ pour un intervalle $[0, T]$ fixé.

**Étape 2 - Remplacer N par 10N.**
Si $N$ est multiplié par $10$, l'erreur est alors de l'ordre de $\frac{C}{10N}$ : elle est donc divisée par environ $10$.

**Étape 3 - Écarter les autres propositions.**
La proposition A décrit une erreur qui augmenterait, la proposition B surestime le gain (division par $100$) et la proposition C est fausse puisque l'erreur dépend de $N$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : l'erreur est divisée par environ $10$.`,
    r`**Étape 1 - Simplifier la relation d'Euler.**
Avec $y' = -y$, la relation s'écrit $y_{k+1} = y_k + h(-y_k) = (1 - h)y_k$.

**Étape 2 - Reconnaître une suite géométrique.**
Ici $h = 0{,}25$, donc $1 - h = 0{,}75$ et $y_k = 0{,}75^k \times y_0 = 0{,}75^k$.

**Étape 3 - Calculer y_4.**
$0{,}75^2 = 0{,}5625$, puis $0{,}75^4 = 0{,}5625^2 = 0{,}31640625$.

**Étape 4 - Vérifier.**
La solution exacte est $x \mapsto e^{-x}$, donc $y(1) = e^{-1} \approx 0{,}3679$ ; la valeur approchée $0{,}3164$ en est proche.

> **Conclusion.** La valeur exacte est $y_4 = \boxed{0{,}31640625}$.`,
    r`**Étape 1 - Exprimer y_N.**
Avec $N$ pas sur $[0, T]$, le pas vaut $h = \frac{T}{N}$. La relation $y_{k+1} = (1 + h)y_k$ donne une suite géométrique de raison $1 + \frac{T}{N}$, donc $y_N = \left(1 + \frac{T}{N}\right)^N$. Les propositions A et B sont vraies.

**Étape 2 - Étudier la limite.**
On sait que $\left(1 + \frac{T}{N}\right)^N$ tend vers $e^T$ lorsque $N$ tend vers l'infini, donc l'erreur $e^T - y_N$ tend vers $0$ : la proposition C est vraie.

**Étape 3 - Réfuter l'exactitude.**
Pour $N = 1$, $y_1 = 1 + T$ alors que $e^T = 1 + T + \frac{T^2}{2} + \dots > 1 + T$ pour $T > 0$. La méthode n'est donc pas exacte pour $N = 1$, et la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 - Interpréter la variable uniforme.**
La variable $u = \texttt{random.random()}$ suit la loi uniforme sur $[0, 1[$. La probabilité qu'elle tombe dans un intervalle $[a, b[$ est donc $b - a$.

**Étape 2 - Déterminer les seuils cumulés.**
La première issue a pour probabilité $0{,}2$. Les deux premières issues cumulent $0{,}2 + 0{,}3 = 0{,}5$. La deuxième issue correspond donc à l'intervalle $[0{,}2, 0{,}5[$.

**Étape 3 - Vérifier chaque proposition.**
La proposition A, $u < 0{,}3$, inclut des valeurs déjà utilisées par la première issue. La proposition B, $[0{,}3, 0{,}5[$, a pour probabilité $0{,}2$. La proposition D, $[0{,}2, 0{,}3[$, a pour probabilité $0{,}1$. Seule la proposition C, $[0{,}2, 0{,}5[$, a pour longueur $0{,}3$.

> **Conclusion.** La bonne réponse est la proposition C : la deuxième issue est simulée par la condition $0{,}2 \le u < 0{,}5$.`,
  ],
  "1re-python-p6-s0": [
    r`**Étape 1 — Rappeler les indices valides.**
Pour une liste de longueur $n = 5$, les indices non négatifs valides sont $0, 1, 2, 3, 4$ et les indices négatifs valides sont $-5, -4, -3, -2, -1$.

**Étape 2 — Tester chaque proposition.**
- A : $L[5]$ utilise l'indice $5$, qui dépasse le dernier indice valide $4$ : IndexError.
- B : $L[-5]$ utilise l'indice négatif $-5$, qui désigne le premier élément $10$ : l'accès est valide.
- C : $L[-6]$ utilise l'indice $-6$, inférieur à $-5$ : IndexError.
- D : $L[100]$ est très largement hors limites : IndexError.

**Étape 3 — Conclure.**
Seule la proposition B donne un accès valide, égal à $L[0] = 10$.

> **Conclusion.** La bonne réponse est la proposition B : « L[-5] ».`,
    r`**Étape 1 — Compter les éléments de la liste.**
La liste $L = [4, 9, 2, 7, 5, 1, 8, 3, 6]$ contient $9$ éléments, donc $\operatorname{len}(L) = 9$.

**Étape 2 — Appliquer la règle de range(n).**
L'instruction range(n) engendre les entiers $0, 1, \ldots, n - 1$. Ici, range(len(L)) est donc range(9), qui engendre $0, 1, 2, 3, 4, 5, 6, 7, 8$.

**Étape 3 — Vérifier le nombre de valeurs.**
La borne $9$ est exclue : il y a exactement $n = 9$ valeurs engendrées, ce qui correspond aux $9$ indices valides de $L$.

> **Conclusion.** L'instruction range(len(L)) engendre $\boxed{9}$ valeurs.`,
    r`**Étape 1 — Identifier les indices valides.**
Pour une liste $L$ de longueur $n \ge 1$, les indices valides sont $0, 1, \ldots, n - 1$ et les indices négatifs $-n, \ldots, -1$. Le plus grand indice non négatif valide est donc $n - 1$.

**Étape 2 — Analyser l'accès $L[n]$.**
L'indice $n$ est strictement supérieur à $n - 1$ : il n'existe aucun élément de la liste à cette position. L'accès $L[n]$ est donc hors limites.

**Étape 3 — Nommer l'erreur.**
En Python, un accès par un indice hors limites lève l'erreur IndexError. Cette erreur n'est pas détectée à l'écriture du programme : elle survient à l'exécution, au moment où l'accès fautif est évalué.

> **Conclusion.** La réponse est « IndexError ».`,
    r`**Étape 1 — Identifier le premier terme et le pas.**
L'instruction range(1, 10, 2) part de $a = 1$, s'arrête avant la borne $b = 10$ exclue, et avance avec un pas $p = 2$. Les valeurs engendrées sont donc
$$1, \quad 1 + 2 = 3, \quad 3 + 2 = 5, \quad 5 + 2 = 7, \quad 7 + 2 = 9.$$

**Étape 2 — Vérifier la borne supérieure.**
La valeur suivante serait $9 + 2 = 11$, qui est strictement supérieure à $10$ et n'est donc pas engendrée. Le plus grand entier de la forme $1 + 2k$ strictement inférieur à $10$ est bien $9$ (pour $k = 4$).

**Étape 3 — Conclure.**
La dernière valeur engendrée par range(1, 10, 2) est donc $9$.

> **Conclusion.** La dernière valeur engendrée est $\boxed{9}$.`,
    r`**Étape 1 — Rappeler le fonctionnement d'une tranche.**
Une tranche $L[a:b]$ renvoie les éléments dont les indices vont de $a$ à $b - 1$, sans jamais lever d'IndexError. Si la borne $b$ dépasse la longueur de la liste, la tranche est simplement arrêtée à la fin de la liste.

**Étape 2 — Appliquer à $L[0:100]$.**
Ici $L = [6, 1, 9, 4]$ a pour longueur $4$. La tranche $L[0:100]$ sélectionne les indices $0, 1, 2, 3$ puis s'arrête, car la liste n'a pas d'éléments au-delà de l'indice $3$. Elle renvoie donc $[6, 1, 9, 4]$, soit la liste complète, sans erreur.

**Étape 3 — Éliminer les autres propositions.**
A et B supposent à tort qu'une borne trop grande provoque une erreur ou vide la tranche. D ne garde que le premier élément, alors que la borne de départ est $0$ et que la tranche va jusqu'au bout de $L$.

> **Conclusion.** La bonne réponse est la proposition C : « elle renvoie $[6, 1, 9, 4]$ sans lever d'erreur ».`,
    r`**Étape 1 — Déterminer les valeurs engendrées par range(1, 4).**
La borne de départ est $1$, la borne d'arrivée $4$ est exclue et le pas vaut $1$. La boucle utilise donc successivement les indices $i = 1, 2, 3$.

**Étape 2 — Calculer les ajouts successifs.**
La liste est $L = [2, 5, 3, 8, 7]$, donc $L[1] = 5$, $L[2] = 3$ et $L[3] = 8$. La variable $s$ part de $0$ et on ajoute ces trois valeurs :
$$s = 0 + 5 + 3 + 8 = 16.$$

**Étape 3 — Vérifier les bornes.**
Les indices utilisés sont tous valides, car $L$ possède $5$ éléments (indices $0$ à $4$). L'indice $4$ n'est pas visité, car la borne $4$ de range(1, 4) est exclue.

> **Conclusion.** À la fin de l'exécution, la variable $s$ vaut $\boxed{16}$.`,
    r`**Étape 1 — Vérifier A et C.**
Avec une liste $L$ de longueur $n$, range(len(L)) est range(n), qui engendre $0, 1, \ldots, n - 1$ : c'est exactement la liste de tous les indices valides. A est vraie. Pour $n = 6$, range(len(L) - 1) est range(5), qui engendre $0, 1, 2, 3, 4$. C est vraie.

**Étape 2 — Réfuter B.**
Si l'on utilise range(len(L)) pour comparer $L[i]$ et $L[i+1]$, la dernière valeur de $i$ est $n - 1$. L'accès $L[i+1]$ devient alors $L[n]$, qui est hors limites et lève une IndexError. Il faut plutôt range(len(L) - 1).

**Étape 3 — Réfuter D.**
Pour $n = 6$, range(len(L) + 1) est range(7), qui engendre $0, 1, \ldots, 6$ et non $0, 1, \ldots, 5$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour parcourir tous les indices de $L$, on écrit for i in range(len(L)). » et la proposition C : « Avec $n = 6$, range(len(L) - 1) engendre $0, 1, 2, 3, 4$. ».`,
    r`**Étape 1 — Analyser la boucle.**
La liste $L$ est vide : elle contient $0$ élément. La boucle for x in L ne trouve donc aucune valeur à parcourir. Son corps, l'instruction print(x), n'est jamais exécuté.

**Étape 2 — Vérifier l'absence d'erreur.**
Parcourir une liste vide avec for x in L ne lève aucune erreur : la boucle s'exécute simplement zéro fois. Contrairement à un accès $L[0]$ ou à un appel à min(L), il n'y a ici aucun indice à évaluer.

**Étape 3 — Déterminer l'affichage.**
Après la boucle, le programme passe à l'instruction print("fin"), qui affiche le mot fin. Le programme se termine normalement.

> **Conclusion.** La réponse est « fin ».`,
    r`**Étape 1 — Calculer la longueur et les bornes de range.**
La liste $L = [10, 20, 30, 40]$ contient $4$ éléments, donc len(L) vaut $4$ et len(L) + 1 vaut $5$. L'instruction range(1, 5) engendre les indices $i = 1, 2, 3, 4$.

**Étape 2 — Dérouler les itérations.**
- $i = 1$ : L[1] vaut $20$, qui est affiché.
- $i = 2$ : L[2] vaut $30$, qui est affiché.
- $i = 3$ : L[3] vaut $40$, qui est affiché.
- $i = 4$ : L[4] est hors limites, car les indices valides vont de $0$ à $3$. Une IndexError est levée et rien n'est affiché pour cette itération.

**Étape 3 — Repérer la dernière valeur affichée.**
Les valeurs affichées sont $20$, puis $30$, puis $40$. La dernière valeur affichée avant l'erreur est donc $40$.

> **Conclusion.** La dernière valeur affichée avant l'IndexError est $\boxed{40}$.`,
    r`**Étape 1 — Déterminer le contenu de la tranche.**
La liste $L = [5, 2, 8, 4, 7, 1]$ a pour longueur $6$. La tranche $L[1:100]$ part de l'indice $1$ et s'arrête à la fin de la liste, car la borne $100$ dépasse la longueur. Elle est donc simplement tronquée et vaut $M = [2, 8, 4, 7, 1]$.

**Étape 2 — Remarquer l'absence d'IndexError.**
La borne $100$ n'est jamais atteinte : une tranche ne lève pas d'IndexError lorsqu'elle dépasse la taille de la liste. La boucle for x in M parcourt ensuite les $5$ éléments de $M$.

**Étape 3 — Calculer la somme.**
On additionne les éléments de $M$ :
$$s = 2 + 8 + 4 + 7 + 1 = 22.$$

> **Conclusion.** La valeur affichée par le programme est $\boxed{22}$.`,
    r`**Étape 1 — Analyser la boucle de la proposition A.**
La liste $L = []$ est vide. La boucle for x in L s'exécute donc zéro fois : son corps print(x) n'est jamais atteint et aucune erreur n'est levée. A est la proposition correcte.

**Étape 2 — Éliminer B et C.**
Les fonctions min(L) et max(L) cherchent un élément dans la liste pour déterminer le minimum ou le maximum. Appliquées à une liste vide, elles lèvent une erreur, car aucun élément n'existe. B et C sont donc fausses.

**Étape 3 — Éliminer D.**
La méthode L.pop() retire le dernier élément de la liste. Sur une liste vide, il n'y a aucun élément à retirer : L.pop() lève une IndexError. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « for x in L: print(x) ».`,
    r`**Étape 1 — Déterminer les indices visités.**
La liste $L = [4, 9, 2, 7, 5]$ a pour longueur $5$, donc len(L) - 1 vaut $4$. L'instruction range(4) engendre $0, 1, 2, 3$ : la boucle utilise bien ces quatre indices. A est vraie.

**Étape 2 — Vérifier l'accès au voisin.**
Pour $i = 3$, l'instruction $L[i + 1]$ désigne $L[4]$, qui est le dernier élément de $L$ et vaut $5$. B est vraie. En revanche, si l'on utilisait range(len(L)), la dernière itération aurait $i = 4$ et $L[5]$ serait hors limites : D est vraie.

**Étape 3 — Calculer la variable c.**
- $i = 0$ : $4 < 9$, donc $c = 1$.
- $i = 1$ : $9 < 2$ est faux, $c$ reste $1$.
- $i = 2$ : $2 < 7$, donc $c = 2$.
- $i = 3$ : $7 < 5$ est faux, $c$ reste $2$.

La variable $c$ vaut $2$ et non $4$ : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La boucle utilise successivement les indices $i = 0, 1, 2, 3$. », la proposition B : « Lorsque $i = 3$, l'instruction $L[i + 1]$ accède au dernier élément de $L$. » et la proposition D : « Avec range(len(L)), la dernière itération provoquerait une IndexError. ».`,
    r`**Étape 1 — Évaluer la condition.**
La liste $L = [4, 9, 6, 11, 3]$ a pour premier élément $L[0] = 4$. La condition $L[0] > 10$ est donc fausse. Le bloc indenté sous le if, qui contient print(L[5]), n'est pas exécuté.

**Étape 2 — Analyser l'instruction suivante.**
Le programme passe directement à print(L[-1]). L'indice négatif $-1$ désigne le dernier élément de la liste, c'est-à-dire $3$. Le programme affiche donc seulement $3$ et se termine sans erreur.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : L[5] serait bien hors limites pour une liste de longueur $5$, mais cette instruction n'est jamais atteinte. A oublie l'affichage de $3$ et C utilise $11$, qui n'est jamais affiché. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « le programme affiche seulement 3 ».`,
    r`**Étape 1 — Vérifier l'appel à dernier.**
La liste $L = [7, 2, 9]$ est non vide. L'appel dernier(L) exécute return L[-1] : l'indice $-1$ désigne le dernier élément, qui vaut $9$. L'appel renvoie donc bien $9$ : A est vraie.

**Étape 2 — Distinguer définition et exécution.**
La fonction hors_bornes est seulement définie : son corps n'est pas exécuté lors de la définition. Il n'y a donc aucune IndexError à ce moment-là, contrairement à ce qu'affirme B. Comme le programme n'appelle jamais hors_bornes, C est vraie.

**Étape 3 — Analyser l'appel hypothétique.**
Si l'on appelait hors_bornes(L), l'expression L[len(L) + 1] vaudrait L[4], car len(L) = 3. Or les indices valides de L sont $0, 1, 2$. L'appel lèverait une IndexError et ne renverrait pas $0$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'appel dernier(L) renvoie $9$. » et la proposition C : « Tant que hors_bornes n'est pas appelée, le programme s'exécute sans IndexError. ».`,
    r`**Étape 1 — Déterminer les valeurs de k.**
L'instruction range(1, 4) engendre les entiers $1, 2, 3$. La boucle effectue donc trois passages, avec $k = 1$, $k = 2$ et $k = 3$.

**Étape 2 — Calculer chaque produit.**
La liste est $L = [4, 1, 7, 3, 9, 2, 8]$, de longueur $7$. Les indices négatifs $-1, -2, -3$ désignent respectivement $8, 2, 9$, tandis que $L[1] = 1$, $L[2] = 7$ et $L[3] = 3$.
- $k = 1$ : $L[-1] \times L[1] = 8 \times 1 = 8$.
- $k = 2$ : $L[-2] \times L[2] = 2 \times 7 = 14$.
- $k = 3$ : $L[-3] \times L[3] = 9 \times 3 = 27$.

**Étape 3 — Additionner.**
La variable $s$ vaut
$$s = 0 + 8 + 14 + 27 = 49.$$
Tous les indices utilisés sont valides, car $1, 2, 3 \le 6$ et $-7 \le -3, -2, -1 \le -1$.

> **Conclusion.** La valeur affichée par le programme est $\boxed{49}$.`,
    r`**Étape 1 — Analyser la tranche M.**
La liste $L = [3, 8, 5, 2]$ a pour longueur $4$. La tranche $L[1:100]$ part de l'indice $1$ et s'arrête à la fin de la liste, car la borne $100$ dépasse la longueur : elle est tronquée sans erreur. Ainsi $M = [8, 5, 2]$. A est vraie.

**Étape 2 — Étudier les indices i et j.**
On a $i = \operatorname{len}(L) = 4$ et $j = -\operatorname{len}(L) = -4$. Les indices valides de $L$ sont $0, 1, 2, 3$ et $-4, -3, -2, -1$. Donc $L[i] = L[4]$ est hors limites, tandis que $L[j] = L[-4] = 3$ est valide. B est fausse et C est vraie.

**Étape 3 — Vérifier M[-1].**
La liste $M$ contient $3$ éléments, donc ses indices valides vont de $-3$ à $-1$ et de $0$ à $2$. L'accès $M[-1]$ est valide et vaut $2$ : aucune IndexError n'est levée. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $M = [8, 5, 2]$. » et la proposition C : « $L[j]$ est un accès valide et vaut $3$. ».`,
    r`**Étape 1 — Caractériser les valeurs engendrées.**
L'instruction range(1, n, 3) part de $1$, avance de $3$ et s'arrête avant $n$ exclu. Les valeurs engendrées sont donc les entiers de la forme $1 + 3k$ tels que $1 + 3k < n$.

**Étape 2 — Résoudre l'inégalité.**
Avec $n = 2026$, on cherche les entiers $k \ge 0$ tels que
$$1 + 3k < 2026 \iff 3k < 2025 \iff k < 675.$$
Les valeurs possibles de $k$ sont donc $0, 1, \ldots, 674$, soit $675$ entiers.

**Étape 3 — Vérifier avec les bornes.**
Pour $k = 0$, la valeur est $1$ ; pour $k = 674$, la valeur est $1 + 3 \times 674 = 2023$, bien inférieure à $2026$. La valeur suivante serait $2026$, exclue car égale à la borne $n$. Il y a donc exactement $675$ valeurs.

> **Conclusion.** L'instruction range(1, n, 3) engendre $\boxed{675}$ valeurs.`,
    r`**Étape 1 — Compter les affichages de la première boucle.**
La liste $L = [2, 5, 8, 11, 14]$ contient $5$ éléments, donc len(L) - 1 vaut $4$. La première boucle utilise range(4), soit $i = 0, 1, 2, 3$. Elle affiche $L[0] = 2$, $L[1] = 5$, $L[2] = 8$ et $L[3] = 11$ : cela fait $4$ valeurs, sans erreur.

**Étape 2 — Analyser la seconde boucle.**
La seconde boucle utilise range(len(L)), soit range(5) : $i = 0, 1, 2, 3, 4$. L'instruction affiche $L[i + 1]$. Pour $i = 0, 1, 2, 3$, les indices $i + 1$ valent $1, 2, 3, 4$ et sont valides : le programme affiche $5, 8, 11, 14$, soit encore $4$ valeurs. Pour $i = 4$, l'accès $L[5]$ est hors limites et lève l'IndexError avant tout nouvel affichage.

**Étape 3 — Additionner.**
Au total, $4 + 4 = 8$ valeurs ont été affichées avant l'IndexError. La valeur $9$ serait obtenue en comptant à tort l'itération fautive.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Déterminer la tranche M.**
La liste $L = [9, 4, 7, 2, 8, 5, 3]$ contient $7$ éléments. La tranche $L[2:100]$ part de l'indice $2$ et va jusqu'à la fin de la liste, sans erreur malgré la borne $100$. Elle vaut donc $M = [7, 2, 8, 5, 3]$, de longueur $5$.

**Étape 2 — Dérouler la boucle sur M.**
L'instruction range(len(M) - 1) est range(4), donc $i = 0, 1, 2, 3$.
- $i = 0$ : $7 > 2$, on ajoute $7 - 2 = 5$, donc $s = 5$.
- $i = 1$ : $2 > 8$ est faux, $s$ reste $5$.
- $i = 2$ : $8 > 5$, on ajoute $8 - 5 = 3$, donc $s = 8$.
- $i = 3$ : $5 > 3$, on ajoute $5 - 3 = 2$, donc $s = 10$.

**Étape 3 — Interpréter la fin du programme.**
Le programme affiche ensuite $s = 10$, puis $M[-1] = 3$. Enfin, $M[\operatorname{len}(M)] = M[5]$ est hors limites, car les indices valides de $M$ vont de $0$ à $4$ : une IndexError est levée. La valeur de $s$ calculée avant cet arrêt est bien $10$.

> **Conclusion.** La valeur finale de la variable $s$ est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier A.**
Pour une liste $L$ de longueur $n \ge 1$, les indices non négatifs valides sont $0, 1, \ldots, n - 1$, et les indices négatifs valides sont $-n, \ldots, -1$. L'indice $-n$ désigne le premier élément et $-1$ le dernier. A est vraie.

**Étape 2 — Vérifier B et C.**
Une fonction n'exécute son corps qu'au moment où elle est appelée. Si une fonction contenant L[len(L)] n'est jamais appelée, l'instruction n'est jamais évaluée et aucune IndexError n'est levée : B est fausse. En revanche, la boucle for x in L sur une liste vide s'exécute zéro fois, sans erreur : C est vraie.

**Étape 3 — Vérifier D.**
La tranche $L[0:100]$ est arrêtée à la fin de la liste, même si la borne $100$ dépasse la longueur. Pour $L = []$, elle renvoie simplement la liste vide sans lever d'IndexError : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour une liste $L$ de longueur $n \ge 1$, les indices valides sont $-n, \ldots, -1$ et $0, \ldots, n - 1$. » et la proposition C : « Sur une liste vide $L = []$, la boucle for x in L s'exécute zéro fois et ne lève pas d'erreur. ».`,
  ],
  "1re-python-p6-s1": [
    r`**Étape 1 — Identifier le rôle de la variable x.**
Dans la boucle for x in L :, la variable x reçoit successivement une copie des valeurs de L, soit $3$, $7$, $2$ puis $8$. La boucle parcourt donc les valeurs et non les indices.

**Étape 2 — Calculer la somme.**
$$s = 3 + 7 + 2 + 8 = 20.$$
Le programme affiche donc $20$.

**Étape 3 — Éliminer les autres propositions.**
A donne $6 = 0 + 1 + 2 + 3$, la somme des indices, que donnerait plutôt une boucle sur range(len(L)). C donne $10 = 3 + 7$, une somme partielle qui oublie les deux derniers éléments. D donne $3$, seulement la première valeur de la liste.

> **Conclusion.** La bonne réponse est la proposition B : « $20$ ».`,
    r`**Étape 1 — Comprendre ce que parcourt la boucle.**
La liste $L = [5, 1, 4, 2, 6]$ contient $5$ éléments, donc len(L) vaut $5$. La boucle for x in range(len(L)) : fait prendre à x les indices $0, 1, 2, 3, 4$, et non les valeurs de la liste.

**Étape 2 — Calculer la somme des indices.**
$$s = 0 + 1 + 2 + 3 + 4 = 10.$$
Le programme affiche donc $10$. On vérifie que la somme des éléments vaudrait $5 + 1 + 4 + 2 + 6 = 18$, ce qui est une autre quantité : l'accumulation porte bien sur x, c'est-à-dire sur l'indice.

> **Conclusion.** Le programme affiche $\boxed{10}$.`,
    r`**Étape 1 — Regarder ce que reçoit i.**
Avec for i in L :, la boucle parcourt les valeurs de $L = [4, 9, 16]$. La variable i reçoit donc successivement $4$, $9$ puis $16$, et non les indices $0$, $1$, $2$.

**Étape 2 — Évaluer le premier accès.**
Dès le premier tour, on évalue L[i] avec $i = 4$. Or la liste ne contient que $3$ éléments, donc les seuls indices valides sont $0$, $1$ et $2$. L'accès à L[4] est hors limites : Python lève une IndexError (list index out of range) et le programme s'arrête immédiatement.

**Étape 3 — Conclure sur le nom de l'erreur.**
Pour parcourir les indices, il faudrait écrire for i in range(len(L)) :. L'erreur levée est bien une IndexError.

> **Conclusion.** L'erreur levée est « IndexError ».`,
    r`**Étape 1 — Comprendre le parcours par valeur.**
Avec for x in L :, la variable x reçoit à chaque tour une copie de la valeur suivante de $L = [2, 5, 3]$. L'instruction x = x + 1 modifie cette copie, pas la liste elle-même.

**Étape 2 — Déterminer l'affichage.**
Après la boucle, les éléments de L n'ont pas changé : la liste affichée est $[2, 5, 3]$, ce qui correspond à la proposition C.

**Étape 3 — Éliminer les autres propositions.**
A $[3, 6, 4]$ suppose que tous les éléments ont été augmentés de $1$ : c'est ce qu'on obtiendrait avec une boucle par indice L[i] = L[i] + 1, pas avec x = x + 1. B $[2, 6, 3]$ n'augmente que l'élément central et D $[3, 5, 4]$ seulement le premier et le dernier : deux résultats partiels qui ne correspondent à aucune exécution du programme.

> **Conclusion.** La bonne réponse est la proposition C : « $[2, 5, 3]$ ».`,
    r`**Étape 1 — Identifier le parcours par indice.**
Ici i parcourt range(len(L)), soit les indices $0, 1, 2, 3$ de la liste $L = [4, 0, 7, 2]$. L'instruction $L[i] = L[i] \times 2$ modifie réellement la liste en place, car on écrit dans la case d'indice i.

**Étape 2 — Calculer la liste transformée.**
- $i = 0$ : $L[0] = 4 \times 2 = 8$ ;
- $i = 1$ : $L[1] = 0 \times 2 = 0$ ;
- $i = 2$ : $L[2] = 7 \times 2 = 14$ ;
- $i = 3$ : $L[3] = 2 \times 2 = 4$.

La liste vaut donc $[8, 0, 14, 4]$ après la boucle.

**Étape 3 — Sommer les éléments.**
$$8 + 0 + 14 + 4 = 26.$$
Une boucle for x in L : suivie de l'instruction $x = x \times 2$ n'aurait rien modifié : seule l'affectation par indice écrit dans la liste.

> **Conclusion.** La somme des éléments de $L$ vaut $\boxed{26}$.`,
    r`**Étape 1 — Parcourir les valeurs.**
La boucle for x in L : donne successivement à x les valeurs $7$, $12$, $5$, $18$, $20$ puis $9$. Le parcours par valeur suffit ici : on lit chaque élément sans modifier la liste.

**Étape 2 — Tester chaque élément.**
Le test x % 2 == 0 est vrai pour les éléments pairs, c'est-à-dire $12$, $18$ et $20$, et faux pour $7$, $5$ et $9$.

**Étape 3 — Compter.**
Le compteur c est augmenté de $1$ à chaque élément pair :
$$c = 0 + 1 + 1 + 1 = 3.$$
Le programme affiche donc $3$.

> **Conclusion.** Le programme affiche $\boxed{3}$.`,
    r`**Étape 1 — Rappeler le rôle de enumerate.**
La fonction enumerate(L) renvoie, à chaque tour, un couple formé de l'indice et de la valeur de l'élément courant. Dans for i, x in enumerate(L) :, i est l'indice et x la valeur.

**Étape 2 — Dérouler la boucle.**
Pour $L = [6, 8, 10]$, les couples successifs sont $(0, 6)$, $(1, 8)$ et $(2, 10)$, car l'indice commence à $0$. Le programme affiche donc les lignes « 0 6 », « 1 8 » et « 2 10 ».

**Étape 3 — Éliminer les autres propositions.**
B donne la valeur avant l'indice, ce qui inverserait l'ordre de print(x, i). C répète la valeur et oublierait l'indice. D commence les indices à $1$, comme le ferait range(1, len(L) + 1), au lieu de commencer à $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $0$ et $6$ ; $1$ et $8$ ; $2$ et $10$ ».`,
    r`**Étape 1 — Analyser les deux parcours possibles.**
Pour additionner les valeurs d'une liste, on peut parcourir directement les valeurs avec for x in L : et accumuler s = s + x. On peut aussi parcourir les indices avec for i in range(len(L)) : et accumuler s = s + L[i]. Enfin enumerate donne à la fois i et x : s = s + x convient.

**Étape 2 — Valider chaque proposition.**
A parcourt les valeurs et additionne x : vraie. C parcourt les indices et ajoute L[i] : vraie. D utilise enumerate et ajoute la valeur x : vraie.

**Étape 3 — Réfuter B.**
B additionne x, mais ici x est produit par range(len(L)) : x vaut donc l'indice, et le programme calcule $0 + 1 + \dots + (n-1)$, la somme des indices, pas celle des éléments. B est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $s = 0$ puis boucle for x in L : s = s + x », la proposition C : « $s = 0$ puis boucle for i in range(len(L)) : s = s + L[i] » et la proposition D : « $s = 0$ puis boucle for i, x in enumerate(L) : s = s + x ».`,
    r`**Étape 1 — Distinguer indice et valeur.**
Avec for i, x in enumerate(L) :, la variable i est l'indice et x la valeur de l'élément. Pour $L = [10, 11, 12, 13, 14]$, les couples sont $(0, 10)$, $(1, 11)$, $(2, 12)$, $(3, 13)$ et $(4, 14)$.

**Étape 2 — Calculer s, somme des valeurs.**
$$s = 10 + 11 + 12 + 13 + 14 = 60.$$

**Étape 3 — Calculer t, somme des indices.**
$$t = 0 + 1 + 2 + 3 + 4 = 10.$$
La différence affichée est donc $s - t = 60 - 10 = 50$.

> **Conclusion.** Le programme affiche $\boxed{50}$.`,
    r`**Étape 1 — Comprendre la borne de la boucle.**
La boucle parcourt range(len(L) - 1), soit les indices $0, 1, 2, 3, 4$ pour $L = [3, 8, 5, 9, 2, 7]$ de longueur $6$. On compare ainsi chaque élément avec son voisin de droite L[i + 1] sans dépasser la liste.

**Étape 2 — Compter les montées.**
On teste $L[i] < L[i + 1]$ : $3 < 8$ (vrai), $8 < 5$ (faux), $5 < 9$ (vrai), $9 < 2$ (faux), $2 < 7$ (vrai). Le compteur c vaut donc $3$.

**Étape 3 — Éliminer les autres propositions.**
A $2$ correspond aux descentes ($8 > 5$ et $9 > 2$). C $4$ et D $5$ ne correspondent à aucun décompte correct ; $5$ est seulement le nombre de paires comparées. Cette comparaison de voisins exige un parcours par indice.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Suivre les indices internes de la boucle.**
La boucle for x in L : avance un indice interne d'une position à chaque tour, même si la liste est raccourcie par L.remove(x). Pour $L = [1, 2, 3, 6, 8]$ :
- tour 1 : $x = 1$, impair, rien ne change ;
- tour 2 : $x = 2$, pair, on retire $2$, donc $L = [1, 3, 6, 8]$ ;
- tour 3 : l'indice interne vaut $2$, donc $x = L[2] = 6$, pair, on retire $6$, donc $L = [1, 3, 8]$ ;
- l'indice interne passe à $3$, or la liste a pour longueur $3$ : la boucle s'arrête.

**Étape 2 — Lire le résultat.**
L'élément $3$ a été sauté et $8$ n'a jamais été examiné. La liste affichée est $[1, 3, 8]$.

**Étape 3 — Calculer la somme.**
$$1 + 3 + 8 = 12.$$
Une liste construite par compréhension, ou un parcours de la copie L[:], aurait retiré tous les éléments pairs et donné $[1, 3]$, de somme $4$.

> **Conclusion.** La somme des éléments de la liste affichée vaut $\boxed{12}$.`,
    r`**Étape 1 — Identifier les valeurs prises par i.**
La liste $L$ contient $n$ éléments. Donc len(L) vaut $n$ et range(len(L)) énumère les indices $0, 1, 2, \dots, n-1$. La variable i prend donc toutes les valeurs entières de $0$ à $n-1$.

**Étape 2 — Somme des premiers entiers.**
La boucle calcule la somme des entiers de $0$ à $n-1$ :
$$s = 0 + 1 + 2 + \dots + (n-1).$$
C'est la somme des termes d'une suite arithmétique de raison $1$, de premier terme $0$ et de dernier terme $n-1$ :
$$s = \frac{n \times (0 + (n-1))}{2} = \frac{n(n-1)}{2}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $n = 4$, on obtient $\frac{4 \times 3}{2} = 6 = 0 + 1 + 2 + 3$, ce qui correspond aux indices d'une liste de $4$ éléments.

> **Conclusion.** L'expression de $s$ en fonction de $n$ est $\boxed{n(n-1)/2}$.`,
    r`**Étape 1 — Analyser la boucle.**
Pour $L = [2, 4, 6, 8]$, len(L) vaut $4$, donc i parcourt les indices $0, 1, 2, 3$. L'instruction s = s + i ajoute l'indice i, et non l'élément L[i] : la proposition C est vraie.

**Étape 2 — Calculer l'affichage.**
$$s = 0 + 1 + 2 + 3 = 6.$$
Le programme affiche donc $6$ : la proposition A est vraie. La somme des éléments vaut $2 + 4 + 6 + 8 = 20$, mais elle n'est pas calculée ici, donc B est fausse.

**Étape 3 — Corriger le programme.**
Pour additionner les valeurs, on remplace s = s + i par s = s + L[i] dans la boucle par indice : la proposition D est vraie. On peut aussi écrire for x in L : s = s + x.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le programme affiche $6$. », la proposition C : « La variable i prend successivement les valeurs $0, 1, 2, 3$. » et la proposition D : « Pour obtenir la somme des éléments, il faut remplacer s = s + i par s = s + L[i]. ».`,
    r`**Étape 1 — Comprendre le rôle de i_max.**
La variable i_max mémorise l'indice du plus grand élément rencontré jusqu'ici. La boucle parcourt les indices de $1$ à $4$ et compare L[i] à L[i_max] : c'est un parcours par indice, nécessaire pour retenir une position.

**Étape 2 — Dérouler les comparaisons.**
Pour $L = [4, 9, 2, 9, 7]$ :
- $i = 1$ : $L[1] = 9 > L[0] = 4$, donc i_max devient $1$ ;
- $i = 2$ : $L[2] = 2 \le 9$, i_max reste $1$ ;
- $i = 3$ : $L[3] = 9$ n'est pas strictement supérieur à $L[1] = 9$, i_max reste $1$ ;
- $i = 4$ : $L[4] = 7 \le 9$, i_max reste $1$.

**Étape 3 — Calculer la somme affichée.**
Le programme affiche i_max puis L[i_max], c'est-à-dire $1$ puis $9$. Leur somme vaut $1 + 9 = 10$. Avec un test large $\ge$, i_max aurait valu $3$ et la somme $12$.

> **Conclusion.** La somme des deux valeurs affichées est $\boxed{10}$.`,
    r`**Étape 1 — Étudier les compréhensions A et B.**
Une liste en compréhension construit une nouvelle liste sans modifier $L$. Pour $L = [2, 4, 5, 7, 8, 6, 9]$, les éléments impairs sont $5, 7, 9$. Le test x % 2 != 0 (A) comme x % 2 == 1 (B) sélectionne exactement ces éléments : A et B donnent $[5, 7, 9]$ et sont vraies.

**Étape 2 — Réfuter C.**
C supprime des éléments de L pendant qu'on la parcourt. Après la suppression de $2$, l'indice interne passe à $1$ et $4$ est sauté ; de même $6$ est sauté après la suppression de $8$. On obtient $[4, 5, 7, 6, 9]$, qui contient encore des pairs : C est fausse.

**Étape 3 — Valider D.**
Dans D, on parcourt la copie M = L[:] et on retire les éléments pairs de L : chaque élément de L est examiné exactement une fois, donc le résultat est bien $[5, 7, 9]$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « M = [x for x in L if x % 2 != 0] », la proposition B : « M = [x for x in L if x % 2 == 1] » et la proposition D : « M = L[:] puis parcourir M et retirer de L chaque élément pair ».`,
    r`**Étape 1 — Distinguer la copie et la liste d'origine.**
L'instruction M = L[:] crée une nouvelle liste M contenant les mêmes éléments que $L = [6, 1, 8, 3]$. Modifier M ne modifie donc pas L.

**Étape 2 — Transformer M par indices.**
La boucle for i in range(len(M)) : écrit dans M :
- $i = 0$ : $M[0] = 6 + 0 = 6$ ;
- $i = 1$ : $M[1] = 1 + 1 = 2$ ;
- $i = 2$ : $M[2] = 8 + 2 = 10$ ;
- $i = 3$ : $M[3] = 3 + 3 = 6$.

Ainsi $M = [6, 2, 10, 6]$ tandis que $L = [6, 1, 8, 3]$ reste inchangée.

**Étape 3 — Sommer les valeurs de L.**
Le second parcours, par valeur, additionne les éléments de L :
$$s = 6 + 1 + 8 + 3 = 18.$$
Avec M = L sans copie, L aurait été modifiée et on aurait trouvé $6 + 2 + 10 + 6 = 24$.

> **Conclusion.** Le programme affiche $\boxed{18}$.`,
    r`**Étape 1 — Suivre le parcours et les suppressions.**
La boucle for x in L : avance un indice interne à chaque tour, même quand L est raccourcie. Pour $L = [3, 4, 5, 6, 7, 8]$ :
- tour 1 : $x = 3$, $c = 1$, impair, rien n'est retiré ;
- tour 2 : $x = 4$, $c = 2$, pair, on retire $4$ : $L = [3, 5, 6, 7, 8]$ ;
- tour 3 : l'indice interne vaut $2$, donc $x = 6$, $c = 3$, on retire $6$ : $L = [3, 5, 7, 8]$ ;
- tour 4 : l'indice interne vaut $3$, donc $x = 8$, $c = 4$, on retire $8$ : $L = [3, 5, 7]$.

**Étape 2 — Arrêt de la boucle.**
L'indice interne passe à $4$, mais la liste ne contient plus que $3$ éléments : la boucle s'arrête. Ainsi $c = 4$ et $\mathrm{len}(L) = 3$.

**Étape 3 — Calculer la somme demandée.**
$$c + \mathrm{len}(L) = 4 + 3 = 7.$$
Les éléments $5$ et $7$ ont été sautés : ils ne sont jamais examinés.

> **Conclusion.** La valeur de la somme $c + \mathrm{len}(L)$ est $\boxed{7}$.`,
    r`**Étape 1 — Comprendre l'effet de la boucle.**
La boucle parcourt les indices de $1$ à $4$. Quand $L[i] > L[i-1]$, elle remplace L[i] par la différence $L[i] - L[i-1]$. Comme on écrit dans la liste, la valeur modifiée sert de voisin gauche au tour suivant.

**Étape 2 — Dérouler les quatre étapes.**
Pour $L = [2, 6, 5, 3, 7]$ :
- $i = 1$ : $6 > 2$, donc $L[1] = 6 - 2 = 4$ ; $L = [2, 4, 5, 3, 7]$ ;
- $i = 2$ : $5 > 4$, donc $L[2] = 5 - 4 = 1$ ; $L = [2, 4, 1, 3, 7]$ ;
- $i = 3$ : $3 > 1$, donc $L[3] = 3 - 1 = 2$ ; $L = [2, 4, 1, 2, 7]$ ;
- $i = 4$ : $7 > 2$, donc $L[4] = 7 - 2 = 5$ ; $L = [2, 4, 1, 2, 5]$.

**Étape 3 — Sommer la liste finale.**
$$s = 2 + 4 + 1 + 2 + 5 = 14.$$
En raisonnant sur les valeurs initiales, on aurait trouvé $[2, 4, 5, 3, 4]$ et une somme de $18$ : c'est l'erreur à éviter.

> **Conclusion.** Le programme affiche $\boxed{14}$.`,
    r`**Étape 1 — Dérouler la boucle pas à pas.**
Pour $L = [4, 2, 7, 2, 9]$ :
- tour 1 : $x = 4$, différent de $2$, donc $s = 4$ ;
- tour 2 : l'indice interne vaut $1$, $x = 2$, on retire $2$ : $L = [4, 7, 2, 9]$ ;
- tour 3 : l'indice interne vaut $2$, donc $x = L[2] = 2$, on retire encore $2$ : $L = [4, 7, 9]$ ;
- l'indice interne passe à $3$, égal à la longueur de $L$ : la boucle s'arrête.

**Étape 2 — Faire le bilan.**
La boucle a effectué exactement $3$ tours, donc C est vraie. Le programme affiche $L = [4, 7, 9]$ et $s = 4$ : A est vraie. La valeur $s = 20$ annoncée par B est fausse.

**Étape 3 — Vérifier la proposition D.**
Sans suppression, un parcours par valeur additionnerait tous les éléments : $4 + 2 + 7 + 2 + 9 = 24$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le programme affiche la liste [4, 7, 9] et la valeur s = 4. », la proposition C : « La boucle effectue exactement 3 itérations. » et la proposition D : « Sans aucune suppression, un parcours par valeur de L donnerait la somme s = 24. ».`,
    r`**Étape 1 — Analyser la première boucle.**
Ici i parcourt les valeurs de $L = [2, 2, 0]$. Les valeurs $2$, $2$ et $0$ sont toutes des indices valides de $L$ (de $0$ à $2$), donc aucune erreur n'est levée : C est fausse. On calcule L[2] = 0, puis L[2] = 0, puis L[0] = 2, d'où $s = 2$. Or la somme des éléments de $L$ vaut $2 + 2 + 0 = 4$ : le résultat est faux sans erreur, par coïncidence entre valeurs et indices.

**Étape 2 — Analyser la seconde boucle.**
La boucle for i in range(len(L)) : additionne les indices $0 + 1 + 2 = 3$, et non les éléments. La variable t vaut donc $3$.

**Étape 3 — Conclure et éliminer les distracteurs.**
Le programme affiche $2$ puis $3$. B annonce $4$ puis $3$ en confondant $s$ avec la somme des éléments ; D annonce $2$ puis $4$ en croyant que t vaut la somme des éléments ; C suppose une IndexError qui n'a pas lieu.

> **Conclusion.** La bonne réponse est la proposition A : « Le programme affiche 2 3 sans erreur. ».`,
  ],
  "1re-python-p6-s2": [
    r`**Étape 1 — Repérer l'aliasing.**
L'instruction $M = L$ ne crée pas de nouvelle liste : $M$ et $L$ sont deux noms du même objet en mémoire. Modifier $M$ revient donc à modifier $L$.

**Étape 2 — Appliquer la modification.**
L'instruction $M[0] = 10$ remplace l'élément d'indice $0$, c'est-à-dire le premier élément $3$, par $10$. La liste partagée devient donc $[10, 7, 2]$, et $L$ vaut aussi $[10, 7, 2]$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à une copie indépendante, ce qui n'est pas le cas ici ; B croit que l'affectation insère un élément au lieu de le remplacer ; D remplace le mauvais indice.

> **Conclusion.** La bonne réponse est la proposition C : « [10, 7, 2] ».`,
    r`**Étape 1 — Comprendre la copie par tranche.**
L'instruction $M = L[:]$ crée une nouvelle liste contenant les mêmes éléments que $L$ : c'est une copie indépendante en surface. Les modifications de $M$ ne touchent donc pas $L$.

**Étape 2 — Suivre les modifications de M.**
On a $M = [5, 8, 1]$. L'instruction $M[1] = 4$ donne $M = [5, 4, 1]$, puis $M.append(9)$ donne $M = [5, 4, 1, 9]$.

**Étape 3 — Calculer S.**
La liste $L$ est restée égale à $[5, 8, 1]$, donc
$$S = L[0] + L[1] + L[2] = 5 + 8 + 1 = 14.$$

> **Conclusion.** On obtient $\boxed{14}$.`,
    r`**Étape 1 — Relire la définition.**
L'instruction $M = L$ ne duplique pas la liste : elle donne simplement un second nom au même objet en mémoire. Les deux variables contiennent la même référence.

**Étape 2 — Nommer la notion.**
En Python, deux noms qui désignent le même objet sont appelés des alias. Modifier $M$ modifie donc aussi $L$, car il n'y a qu'une seule liste sous-jacente.

**Étape 3 — Vérifier avec un exemple.**
Si $L = [1, 2]$ puis $M = L$ et $M[0] = 5$, alors $L$ vaut aussi $[5, 2]$ : c'est bien le comportement d'un alias.

> **Conclusion.** Les deux noms $M$ et $L$ sont des alias de la même liste : la réponse est « alias ».`,
    r`**Étape 1 — Distinguer sort et sorted.**
La fonction $sorted(L)$ renvoie une nouvelle liste triée sans modifier $L$. Au contraire, la méthode $L.sort()$ trie la liste $L$ en place et ne renvoie aucune liste : sa valeur de retour est None.

**Étape 2 — Appliquer à l'instruction.**
Ici $L = [3, 1, 2]$ est d'abord triée en place et devient $[1, 2, 3]$. Mais l'affectation $M = L.sort()$ range dans $M$ la valeur renvoyée par la méthode, c'est-à-dire None, et non la liste triée.

**Étape 3 — Conclure.**
La variable $M$ vaut donc None. Pour récupérer la liste triée, il aurait fallu écrire $M = sorted(L)$ ou $M = L[:]$ après avoir trié $L$.

> **Conclusion.** La variable $M$ vaut « None ».`,
    r`**Étape 1 — Suivre l'alias puis la réaffectation.**
Après $M = L$, les deux noms désignent la même liste $[3, 7, 2]$. En revanche, l'instruction $M = M + [4]$ construit une nouvelle liste et la range dans $M$ ; $L$ n'est pas modifiée et reste égale à $[3, 7, 2]$.

**Étape 2 — Mettre à jour M.**
On a donc $M = [3, 7, 2, 4]$. Puis $M[0] = 10$ modifie cette nouvelle liste : $M = [10, 7, 2, 4]$, tandis que $L = [3, 7, 2]$.

**Étape 3 — Calculer S.**
$$S = L[0] + M[0] + L[2] + M[3] = 3 + 10 + 2 + 4 = 19.$$

> **Conclusion.** On obtient $\boxed{19}$.`,
    r`**Étape 1 — Identifier l'alias.**
Après $M = L$, les deux variables désignent la même liste $[3, 7, 2]$. Contrairement à $M = M + [4]$ qui crée une nouvelle liste, l'affectation augmentée $M += [4]$ modifie la liste partagée elle-même.

**Étape 2 — Comparer avec append.**
L'opérateur $+=$ sur une liste équivaut à une extension en place : il ajoute l'élément $4$ à la fin de la liste existante, comme $M.extend([4])$. On obtient donc la liste partagée $[3, 7, 2, 4]$, et $L$ vaut elle aussi $[3, 7, 2, 4]$.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $M = M + [4]$ ; C serait obtenu avec $M.append([4])$, qui ajoute une liste imbriquée ; D placerait $4$ en tête.

> **Conclusion.** La bonne réponse est la proposition B : « [3, 7, 2, 4] ».`,
    r`**Étape 1 — Comprendre le rôle de la copie.**
La fonction $ajouter(L, x)$ reçoit une référence vers la liste passée en argument et exécute $L.append(x)$ : elle modifie donc la liste de l'appelant. La liste $M = L.copy()$ est une copie indépendante de $L$ : les deux listes évoluent séparément.

**Étape 2 — Suivre les deux appels.**
L'appel $ajouter(L, 9)$ modifie $L$ en place : $L = [2, 5, 9]$, de somme $2 + 5 + 9 = 16$. L'appel $ajouter(M, 4)$ modifie la copie : $M = [2, 5, 4]$, de somme $2 + 5 + 4 = 11$.

**Étape 3 — Additionner.**
$$S = 16 + 11 = 27.$$

> **Conclusion.** On obtient $\boxed{27}$.`,
    r`**Étape 1 — Analyser l'effet des fonctions sur les listes.**
Une liste est passée par référence : si la fonction exécute $L.append(x)$ sur le paramètre reçu, la liste de l'appelant est modifiée. A est donc vraie. De plus, si $M = L$, les deux noms désignent la même liste : la modification atteint aussi $M$, donc B est vraie.

**Étape 2 — Distinguer sorted et sort.**
La fonction $sorted(L)$ renvoie une liste triée neuve sans modifier $L$ : C est fausse. La méthode $L.sort()$ trie $L$ en place et renvoie None : D est vraie.

**Étape 3 — Rassembler les bonnes réponses.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si une fonction exécute L.append(x) sur une liste reçue en argument, la liste de l'appelant est modifiée. », la proposition B : « Si M = L puis que la fonction exécute L.append(x), alors M est modifiée. » et la proposition D : « L'instruction L.sort() trie L en place et renvoie None. ».`,
    r`**Étape 1 — Reconnaître une copie superficielle.**
La tranche complète $M = L[:]$ crée une nouvelle liste extérieure, mais elle ne recopie pas les éléments qui sont eux-mêmes des listes. Les listes intérieures $[1, 2]$ et $[3, 4]$ sont donc partagées entre $L$ et $M$.

**Étape 2 — Suivre la modification.**
L'instruction $M[0][0] = 9$ atteint la liste intérieure $M[0]$, qui est exactement $L[0]$. Elle devient $[9, 2]$ pour les deux listes. En revanche, la deuxième ligne $[3, 4]$ n'est pas touchée.

**Étape 3 — Éliminer les distracteurs.**
A oublie le partage des listes intérieures ; B modifie la mauvaise ligne ; C modifie aussi la deuxième ligne, ce qui n'a pas lieu.

> **Conclusion.** La bonne réponse est la proposition D : « [[9, 2], [3, 4]] ».`,
    r`**Étape 1 — Reconnaître une copie en profondeur.**
La compréhension $[ligne[:] for ligne in L]$ crée une nouvelle liste extérieure et copie aussi chaque ligne intérieure par tranche. Les listes intérieures de $M$ sont donc indépendantes de celles de $L$.

**Étape 2 — Calculer la somme des éléments de L.**
La liste $L$ n'est jamais modifiée : $L = [[1, 2], [3, 4]]$, de somme
$$1 + 2 + 3 + 4 = 10.$$

**Étape 3 — Calculer la somme des éléments de M.**
On a $M[0][0] = 9$, donc $M[0] = [9, 2]$, et $M[1]$ devient $[3, 4, 5]$. Ainsi $M = [[9, 2], [3, 4, 5]]$, de somme $9 + 2 + 3 + 4 + 5 = 23$. Finalement $S = 10 + 23 = 33$.

> **Conclusion.** On obtient $\boxed{33}$.`,
    r`**Étape 1 — Analyser la fonction f.**
Dans $f$, l'instruction $L = L + [4]$ construit une nouvelle liste et la range dans la variable locale $L$. La liste $M$ de l'appelant n'est pas modifiée : après $f(M)$, on a encore $M = [1, 2]$.

**Étape 2 — Analyser la fonction g.**
Dans $g$, l'instruction $L += [4]$ est une affectation augmentée : elle modifie la liste elle-même, sans créer de nouvel objet. Comme $L$ désigne la liste $M$ de l'appelant, $M$ devient $[1, 2, 4]$.

**Étape 3 — Conclure.**
Après les deux appels, $M$ vaut bien $[1, 2, 4]$.

> **Conclusion.** La liste $M$ vaut bien $[1, 2, 4]$ : la réponse est « oui ».`,
    r`**Étape 1 — Identifier le type de copie.**
La compréhension $[ligne[:] for ligne in L]$ recopie chaque ligne : c'est une copie en profondeur de la liste de listes. La liste $L$ et ses deux lignes ne sont donc pas partagées avec $M$.

**Étape 2 — Suivre la modification.**
La liste initiale est $L = [[1, 2], [3, 4]]$. L'instruction $M[0].append(5)$ ajoute $5$ uniquement à la première ligne de $M$, qui devient $[1, 2, 5]$. Ainsi $M = [[1, 2, 5], [3, 4]]$ et $L$ reste $[[1, 2], [3, 4]]$.

**Étape 3 — Évaluer chaque affirmation.**
A est fausse puisque la copie est profonde. B est vraie. C est vraie. D est fausse : avec $M = L[:]$, la copie serait superficielle, $M[0]$ serait la même liste que $L[0]$, et $L[0]$ vaudrait $[1, 2, 5]$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Après l'exécution, M vaut [[1, 2, 5], [3, 4]]. » et la proposition C : « Après l'exécution, L vaut [[1, 2], [3, 4]]. ».`,
    r`**Étape 1 — Démêler les trois noms.**
$B = A$ crée un alias : $B$ et $A$ désignent la même liste. En revanche, $C = A[:]$ crée une copie indépendante de $A$. La fonction $modifier$ reçoit une référence et agit donc directement sur la liste transmise.

**Étape 2 — Suivre les appels.**
$modifier(B)$ ajoute $10$ puis incrémente le premier élément de la liste partagée par $A$ et $B$ : celle-ci passe de $[1, 2]$ à $[2, 2, 10]$. $A$ et $B$ valent donc $[2, 2, 10]$. $modifier(C)$ transforme de même la copie $C$, qui vaut $[2, 2, 10]$ sans toucher à $A$. Puis $C.append(99)$ donne $C = [2, 2, 10, 99]$.

**Étape 3 — Calculer S.**
La somme de $A$ vaut $2 + 2 + 10 = 14$ et celle de $C$ vaut $2 + 2 + 10 + 99 = 113$. Donc
$$S = 14 + 113 = 127.$$

> **Conclusion.** On obtient $\boxed{127}$.`,
    r`**Étape 1 — Comprendre l'alias.**
Après $M = L$, les deux noms désignent la même liste $[5, 2, 8]$. La méthode $L.sort()$ trie cette liste en place : l'objet partagé devient $[2, 5, 8]$, donc $M$ vaut $[2, 5, 8]$.

**Étape 2 — Tenir compte de la valeur de retour.**
La méthode $sort$ ne renvoie rien : sa valeur de retour est None. L'affectation $L = L.sort()$ remplace donc le nom $L$ par None, alors que la liste triée existe toujours sous le nom $M$.

**Étape 3 — Construire N et choisir.**
On a $N = M[:] = [2, 5, 8]$. Ainsi $L$ vaut None et $N$ vaut $[2, 5, 8]$, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « L = None et N = [2, 5, 8] ».`,
    r`**Étape 1 — Analyser la fonction.**
Dans $traitement$, l'instruction $L = L + [4]$ crée une nouvelle liste $[1, 2, 4]$ et la range dans la variable locale $L$. La liste $A$ de l'appelant n'est pas modifiée : $A$ reste égale à $[1, 2]$. La fonction renvoie cette nouvelle liste, donc $B = [1, 2, 4]$.

**Étape 2 — Suivre la suite du programme.**
L'instruction $B.append(5)$ modifie la nouvelle liste, qui devient $B = [1, 2, 4, 5]$. Les affirmations A et B sont vraies, C est fausse.

**Étape 3 — Étudier la variante.**
Avec $L += [4]$ à la place de $L = L + [4]$, la fonction modifierait la liste $A$ en place : $A$ vaudrait $[1, 2, 4]$ puis $B$, alias de $A$, recevrait $5$ par $B.append(5)$, et $A$ vaudrait $[1, 2, 4, 5]$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Après l'appel, la liste A vaut [1, 2]. », la proposition B : « Après l'appel, la liste B vaut [1, 2, 4, 5]. » et la proposition D : « Si l'on remplaçait L = L + [4] par L += [4], alors A vaudrait [1, 2, 4, 5] à la fin. ».`,
    r`**Étape 1 — Reconnaître la copie de surface.**
$M = list(L)$ crée une nouvelle liste extérieure, mais les lignes $[1, 2]$ et $[3, 4]$ sont partagées entre $L$ et $M$.

**Étape 2 — Suivre les trois instructions.**
$M.append([5, 6])$ ajoute une troisième ligne à $M$ seulement : $L$ n'a toujours que deux lignes. $M[1][0] = 9$ modifie la ligne partagée $[3, 4]$, qui devient $[9, 4]$ dans $L$ comme dans $M$. Enfin, $M[1] = [7, 8]$ remplace dans $M$ la référence à cette ligne par une nouvelle liste $[7, 8]$ ; $L[1]$ reste $[9, 4]$.

**Étape 3 — Calculer S.**
Ainsi $L = [[1, 2], [9, 4]]$, de somme $16$, et $M = [[1, 2], [7, 8], [5, 6]]$, de somme $29$. Donc
$$S = 16 + 29 = 45.$$

> **Conclusion.** On obtient $\boxed{45}$.`,
    r`**Étape 1 — Identifier les alias dans l'appel.**
Lors de l'appel $melange(A, B)$, le paramètre $L$ désigne la liste $A = [1]$ et le paramètre $M$ désigne la liste $B = [2]$.

**Étape 2 — Suivre les trois instructions.**
$L[0] = M$ range la référence à $B$ dans la case $0$ de $A$ : $A$ devient $[B]$, c'est-à-dire $[[2]]$. Puis $M.append(5)$ modifie $B$, qui devient $[2, 5]$ ; comme $A[0]$ est $B$, on a maintenant $A = [[2, 5]]$. Enfin $L = M$ ne fait que réaffecter la variable locale $L$ à $B$ : la liste $A$ n'est pas changée par cette ligne.

**Étape 3 — Terminer et calculer S.**
L'instruction $A.append(9)$ ajoute $9$ à la liste extérieure $A$, qui vaut $[[2, 5], 9]$. Ainsi $A[0][1] = 5$, $B[1] = 5$ et $A[1] = 9$, d'où
$$S = 5 + 5 + 9 = 19.$$

> **Conclusion.** On obtient $\boxed{19}$.`,
    r`**Étape 1 — Suivre la copie B.**
La liste $A$ vaut $[[3, 1], [2, 4]]$. La compréhension $[ligne[:] for ligne in A]$ copie chaque ligne : $B$ est donc indépendante de $A$. L'instruction $B[0].sort()$ donne $B = [[1, 3], [2, 4]]$ sans modifier $A$.

**Étape 2 — Suivre l'appel à ranger.**
La fonction trie $L$ en place. Comme $L$ est l'alias de $A$, la liste extérieure de $A$ est réordonnée : $[3, 1]$ et $[2, 4]$ sont comparées à partir de leur premier élément, et $[2, 4]$ passe devant. Ainsi $A$ devient $[[2, 4], [3, 1]]$.

**Étape 3 — Tenir compte de C.**
La fonction renvoie $L[:]$, une copie superficielle : $C$ partage ses lignes avec $A$. Donc $C[0][0] = 99$ modifie la ligne $[2, 4]$, qui devient $[99, 4]$ dans $A$ comme dans $C$.

> **Conclusion.** La bonne réponse est la proposition A : « [[99, 4], [3, 1]] ».`,
    r`**Étape 1 — Suivre les trois noms initiaux.**
$L = [3, 1]$ ; $M = L[:]$ est une copie indépendante $[3, 1]$ ; $N = L$ est un alias de $L$.

**Étape 2 — Analyser l'appel à ajouter.**
Dans la fonction, $L += [x]$ modifie la liste reçue en place. Ici l'argument est $M$, donc $M$ devient $[3, 1, 4]$ ; la liste $L$ de l'appelant n'est pas touchée. Ensuite $N.append(2)$ modifie la liste partagée par $N$ et $L$ : $L$ et $N$ valent $[3, 1, 2]$.

**Étape 3 — Analyser les tris.**
$P = sorted(L)$ crée une nouvelle liste triée $P = [1, 2, 3]$ sans modifier $L$. Puis $L.sort()$ trie $L$ en place : $L$ et $N$, toujours alias, valent $[1, 2, 3]$. En revanche $P$ reste un objet distinct de $L$. Les affirmations A, B et C sont vraies, D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « À la fin, la liste M vaut [3, 1, 4]. », la proposition B : « À la fin, la liste N vaut [1, 2, 3]. » et la proposition C : « À la fin, N et L désignent la même liste. ».`,
    r`**Étape 1 — Initialiser et copier.**
$A = [[4, 3], [1, 2]]$. $B = A[:]$ est une copie superficielle : $B$ partage ses deux lignes avec $A$. $C = copier(A)$ utilise une compréhension qui recopie chaque ligne : $C = [[4, 3], [1, 2]]$ est indépendante de $A$.

**Étape 2 — Suivre les modifications.**
$B[0].append(7)$ modifie la ligne partagée avec $A[0]$ : $A$ et $B$ valent $[[4, 3, 7], [1, 2]]$, tandis que $C$ reste $[[4, 3], [1, 2]]$. Puis $ajouter(C[1], 8)$ modifie la ligne $C[1]$, donc $C = [[4, 3], [1, 2, 8]]$.

**Étape 3 — Analyser le tri de D.**
$D = A[:]$ partage les lignes de $A$. $D.sort()$ compare $[4, 3, 7]$ et $[1, 2]$ : comme $1 < 4$, la ligne $[1, 2]$ passe en premier dans $D$. Mais $D$ est une liste extérieure distincte : $A$ garde l'ordre $[[4, 3, 7], [1, 2]]$. Donc $D = [[1, 2], [4, 3, 7]]$.

**Étape 4 — Calculer S.**
$$S = A[0][2] + C[1][2] + D[1][0] + D[0][1] = 7 + 8 + 4 + 2 = 21.$$

> **Conclusion.** On obtient $\boxed{21}$.`,
  ],
  "1re-python-p6-s3": [
    r`**Étape 1 — Appliquer la division entière.**
En Python, $17 // 5$ donne le quotient entier de la division euclidienne de $17$ par $5$. Or
$$17 = 5 \times 3 + 2 \qquad \text{avec} \qquad 0 \le 2 < 5.$$
Le quotient entier est donc $3$.

**Étape 2 — Écarter les distracteurs.**
La division habituelle $17 / 5$ vaudrait $3.4$ (proposition B). Le reste vaut $2$ (proposition C) et $4$ correspondrait au quotient de $17$ par $4$ (proposition D). Aucune de ces valeurs n'est le quotient entier de $17$ par $5$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Écrire la division euclidienne avec reste positif.**
Pour $b = 5 > 0$, le reste $r = (-17) \% 5$ doit vérifier $0 \le r < 5$. On cherche donc l'entier $q$ tel que $-17 = 5q + r$ avec cette condition.

**Étape 2 — Trouver le quotient et le reste.**
On a $5 \times (-4) = -20$, donc
$$-17 = 5 \times (-4) + 3.$$
Ainsi $(-17) // 5 = -4$ et $(-17) \% 5 = 3$.

**Étape 3 — Vérifier.**
Le reste $3$ est bien compris entre $0$ et $5$ : la condition $0 \le r < b$ est respectée. L'erreur fréquente consistait à prendre $-2$ comme reste, ce qui donnerait $5 \times (-3) - 2 = -17$ mais un reste négatif, interdit lorsque le diviseur est positif.

> **Conclusion.** Le reste vaut $\boxed{3}$.`,
    r`**Étape 1 — Interpréter l'opération.**
L'expression $5 // 0$ demande la division entière de $5$ par $0$. Or aucun entier $q$ ne vérifie $5 = 0 \times q + r$ : la division par zéro n'est pas définie.

**Étape 2 — Nommer l'erreur Python.**
Python signale cette impossibilité en levant une exception. Pour $//$ comme pour $/$ et $\%$, l'exception levée est toujours la même : ZeroDivisionError.

**Étape 3 — Vérifier le nom exact.**
Le nom s'écrit sans espace, avec une majuscule au début de chaque mot : ZeroDivisionError. Une erreur de frappe ou l'oubli d'une majuscule ne serait pas accepté par l'interpréteur.

> **Conclusion.** L'erreur levée est « ZeroDivisionError ».`,
    r`**Étape 1 — Se souvenir de divmod.**
En Python, divmod(a, b) renvoie le couple $(a // b, a \% b)$ : d'abord le quotient entier, puis le reste.

**Étape 2 — Effectuer la division euclidienne de 200 par 45.**
On a $45 \times 4 = 180 \le 200$ et $45 \times 5 = 225 > 200$. Donc
$$200 = 45 \times 4 + 20, \qquad 0 \le 20 < 45.$$
Le quotient est $4$ et le reste est $20$.

**Étape 3 — Éliminer les autres propositions.**
A inverse quotient et reste. C donne le quotient de la division habituelle $200 / 45 \approx 4.44$, qui n'est pas un entier. D propose $5 \times 45 - 25 = 200$, mais le reste $-25$ est négatif alors que le diviseur est positif : Python n'utilise jamais un reste négatif avec un diviseur positif.

> **Conclusion.** La bonne réponse est la proposition B : « $(4, 20)$ ».`,
    r`**Étape 1 — Rappeler la règle du quotient avec un négatif.**
Pour $b \ne 0$, Python calcule $a // b$ en arrondissant le quotient exact vers le bas, c'est-à-dire vers $-\infty$. Ici $b = 4 > 0$.

**Étape 2 — Calculer le quotient exact puis l'arrondir.**
On a
$$\frac{-17}{4} = -4.25.$$
L'entier immédiatement inférieur ou égal à $-4.25$ est $-5$ (et non $-4$, qui serait l'arrondi vers zéro).

**Étape 3 — Vérifier avec la division euclidienne.**
On a $4 \times (-5) = -20$, donc
$$-17 = 4 \times (-5) + 3, \qquad 0 \le 3 < 4.$$
Le reste $3$ est bien dans $[0\,;\,4[$, ce qui confirme $(-17) // 4 = -5$.

> **Conclusion.** L'expression vaut $\boxed{-5}$.`,
    r`**Étape 1 — Identifier le signe du diviseur.**
Ici $b = -3 < 0$. En Python, le reste $r = a \% b$ a le signe de $b$ (ou est nul) et vérifie $\lvert r \rvert < \lvert b \rvert = 3$. Le reste est donc négatif ou nul.

**Étape 2 — Trouver le quotient.**
Le quotient exact est $\frac{7}{-3} = -2.333\ldots$ Son arrondi vers le bas est $-3$. Donc $7 // (-3) = -3$.

**Étape 3 — Calculer puis vérifier le reste.**
On a
$$7 = (-3) \times (-3) + r = 9 + r,$$
donc $r = 7 - 9 = -2$. On vérifie que $\lvert -2 \rvert = 2 < 3$ et que le reste $-2$ a bien le signe de $-3$.

> **Conclusion.** L'expression vaut $\boxed{-2}$.`,
    r`**Étape 1 — Écrire la division euclidienne de -12 par 5.**
Comme $b = 5 > 0$, on cherche $q$ et $r$ tels que
$$-12 = 5q + r \qquad \text{avec} \qquad 0 \le r < 5.$$
Le quotient exact est $-12/5 = -2.4$ ; son arrondi vers le bas est $-3$. Donc $a // b = -3$.

**Étape 2 — Calculer le reste.**
On a $5 \times (-3) = -15$, donc
$$-12 = 5 \times (-3) + 3.$$
Le reste vaut $a \% b = 3$, qui est bien compris entre $0$ et $5$.

**Étape 3 — Bilan des propositions.**
A et B sont vraies. C est fausse : $-2$ serait le quotient tronqué vers zéro. D est fausse : le reste d'une division par $5$ positif ne peut pas être négatif.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a // b$ vaut $-3$. » et la proposition B : « $a \% b$ vaut $3$. ».`,
    r`**Étape 1 — Se placer dans le cas d'un dividende négatif.**
On étudie $n \% 2$ avec $n = -7$. Le diviseur est $b = 2 > 0$, donc le reste doit vérifier $0 \le r < 2$ : il ne peut valoir que $0$ ou $1$.

**Étape 2 — Calculer le reste.**
Le quotient exact de $-7$ par $2$ est $-3.5$ ; son arrondi vers le bas est $-4$. Ainsi
$$-7 = 2 \times (-4) + 1,$$
donc $(-7) \% 2 = 1$.

**Étape 3 — Conclure sur la parité.**
Un entier est pair si son reste modulo $2$ vaut $0$, impair s'il vaut $1$. Comme le reste vaut $1$, $-7$ est bien impair : le test $n \% 2 == 0$ reste fiable pour les entiers négatifs. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le quotient.**
On a $a = -7$ et $b = -2$. Le quotient exact est
$$\frac{-7}{-2} = 3.5.$$
Python arrondit vers le bas, donc $(-7) // (-2) = 3$.

**Étape 2 — Calculer le reste.**
On repart de $a = bq + r$ avec $q = 3$ :
$$-7 = (-2) \times 3 + r = -6 + r,$$
donc $r = -7 + 6 = -1$. On vérifie que $\lvert r \rvert = 1 < \lvert b \rvert = 2$ et que $r$ est nul ou du signe de $b$ : c'est cohérent.

**Étape 3 — Conclure et éliminer les distracteurs.**
Le couple renvoyé est $(3, -1)$. A propose $(4, 1)$ : un quotient de $4$ donnerait $(-2) \times 4 = -8$, trop petit. B propose $(3, 1)$ : le reste positif est faux, car le diviseur est négatif. C inverse quotient et reste.

> **Conclusion.** La bonne réponse est la proposition D : « $(3, -1)$ ».`,
    r`**Étape 1 — Comprendre le rôle de chaque ligne.**
À chaque tour de boucle, $n \% 10$ donne le chiffre des unités de $n$, que l'on ajoute à $s$, puis $n // 10$ supprime ce chiffre des unités. La boucle s'arrête quand $n$ vaut $0$.

**Étape 2 — Dérouler les itérations pour n = 4073.**
Premier tour : $s = 0 + 3 = 3$ et $n = 4073 // 10 = 407$.
Deuxième tour : $s = 3 + 7 = 10$ et $n = 40$.
Troisième tour : $s = 10 + 0 = 10$ et $n = 4$.
Quatrième tour : $s = 10 + 4 = 14$ et $n = 0$.

**Étape 3 — Vérifier.**
La condition $n > 0$ est alors fausse, la boucle s'arrête et la fonction renvoie $s = 14$. On contrôle que la somme des chiffres de $4073$ est bien $4 + 0 + 7 + 3 = 14$.

> **Conclusion.** La fonction renvoie $\boxed{14}$.`,
    r`**Étape 1 — Valider A.**
Pour $b > 0$, la division euclidienne s'écrit $a = bq + r$ avec $0 \le r < b$. Le reste est toujours positif ou nul et strictement inférieur au diviseur : A est vraie.

**Étape 2 — Réfuter B.**
Python n'arrondit pas le quotient vers zéro mais vers le bas, c'est-à-dire vers $-\infty$. Par exemple $-7 // 2 = -4$ et non $-3$. B est donc fausse.

**Étape 3 — Valider C et D.**
Pour $b < 0$, le reste a le signe de $b$ ou est nul : il est donc négatif ou nul, avec $\lvert r \rvert < \lvert b \rvert$. C est vraie. Enfin, la division entière et le modulo sont définis par la relation $a = b \times (a // b) + a \% b$ pour tous entiers $a$ et $b \ne 0$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour $b > 0$, le reste $r = a \% b$ vérifie $0 \le r < b$. », la proposition C : « Pour $b < 0$, le reste $r = a \% b$ est négatif ou nul. » et la proposition D : « Pour tous entiers $a$ et $b \ne 0$, $a = b \times (a // b) + a \% b$. ».`,
    r`**Étape 1 — Interpréter divmod(500, 60).**
divmod(500, 60) renvoie le couple $(500 // 60, 500 \% 60)$ : le nombre d'heures entières puis le nombre de minutes restantes.

**Étape 2 — Effectuer la division euclidienne.**
On a $60 \times 8 = 480$ et $60 \times 9 = 540$, donc
$$500 = 60 \times 8 + 20, \qquad 0 \le 20 < 60.$$

**Étape 3 — Conclure.**
Le quotient vaut $8$ et le reste vaut $20$. Ainsi divmod(500, 60) vaut $(8, 20)$ : le film dure $8$ heures et $20$ minutes, et il reste $20$ minutes après extraction des heures entières.

> **Conclusion.** Il reste $\boxed{20}$ minutes.`,
    r`**Étape 1 — Rappeler que // arrondit vers le bas.**
Pour un diviseur positif, $a // 2$ est l'entier pair immédiatement inférieur ou égal à $a$. En particulier, pour un entier négatif impair, on descend encore d'une unité vers $-\infty$.

**Étape 2 — Calculer les premiers termes.**
$u_0 = -31$.
$u_1 = -31 // 2 = -16$ (car $-31/2 = -15.5$).
$u_2 = -16 // 2 = -8$.
$u_3 = -8 // 2 = -4$.
$u_4 = -4 // 2 = -2$.
$u_5 = -2 // 2 = -1$.

**Étape 3 — Vérifier.**
On peut écrire $-31 = 2 \times (-16) + 1$, ce qui confirme le premier terme. La suite se stabilise ensuite à $-1$, car $-1 // 2 = -1$. Le cinquième terme est bien $-1$.

> **Conclusion.** On a $u_5 = \boxed{-1}$.`,
    r`**Étape 1 — Comprendre la boucle.**
La fonction compte combien de divisions entières par $10$ sont nécessaires pour que $n$ devienne strictement inférieur à $10$. Chaque division par $10$ retire un chiffre à l'écriture décimale de $n$.

**Étape 2 — Dérouler sur un petit exemple.**
Avec $n = 100$, on obtient $n = 10$ puis $c = 1$, puis $n = 1$ et $c = 2$ : la boucle s'arrête car $1 < 10$. Le nombre de divisions vaut donc le nombre de chiffres moins un.

**Étape 3 — Appliquer à n = 10^2026.**
Le nombre $10^{2026}$ s'écrit avec un $1$ suivi de $2026$ zéros, soit $2027$ chiffres. Il faut donc $2027 - 1 = 2026$ divisions par $10$ pour atteindre $1$. La fonction renvoie $2026$.

> **Conclusion.** La fonction renvoie $\boxed{2026}$.`,
    r`**Étape 1 — Étudier le cas positif.**
Si $n > 0$, la division entière par $2$ diminue $n$ jusqu'à atteindre $0$ : la boucle se termine. C'est le comportement attendu d'une division par $2$.

**Étape 2 — Dérouler avec n = -25.**
Les valeurs successives de $n$ sont :
$$-25 \to -13 \to -7 \to -4 \to -2 \to -1 \to -1 \to \cdots$$
En effet $-1 // 2 = -1$, car l'arrondi vers le bas de $-0.5$ est $-1$.

**Étape 3 — Conclure.**
La condition $n \ne 0$ reste toujours vraie une fois $n = -1$ atteint : la boucle ne s'arrête jamais. Aucune division par zéro n'a lieu, et la fonction ne renvoie donc ni $5$ ni $6$.

> **Conclusion.** La bonne réponse est la proposition C : « La fonction ne s'arrête jamais (boucle infinie). ».`,
    r`**Étape 1 — Calculer f(17, 5).**
divmod(17, 5) donne $(3, 2)$ car $17 = 5 \times 3 + 2$. Ainsi $f(17, 5) = 3 + 2 = 5$ : A est vraie.

**Étape 2 — Calculer f(-17, 5).**
On a $-17 = 5 \times (-4) + 3$, donc divmod(-17, 5) donne $(-4, 3)$ et
$$f(-17, 5) = -4 + 3 = -1.$$
C est vraie et B est fausse : $-5$ correspondrait à un quotient tronqué $-3$ et un reste $-2$, ce que Python ne fait pas.

**Étape 3 — Calculer f(17, -5).**
On a $17 = (-5) \times (-4) + (-3)$, avec un reste $-3$ du signe du diviseur. Donc $f(17, -5) = -4 + (-3) = -7$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $f(17, 5) = 5$ », la proposition C : « $f(-17, 5) = -1$ » et la proposition D : « $f(17, -5) = -7$ ».`,
    r`**Étape 1 — Utiliser les congruences modulo 7.**
On a $10 \equiv 3 \pmod{7}$. Les puissances de $10$ modulo $7$ suivent donc le cycle des puissances de $3$ : $1, 3, 2, 6, 4, 5$, puis à nouveau $1$. La période est $6$.

**Étape 2 — Regrouper les termes par paquets de 6.**
La somme d'un paquet complet vaut $1 + 3 + 2 + 6 + 4 + 5 = 21 \equiv 0 \pmod{7}$. Or $2026 = 6 \times 337 + 4$ : il reste $4$ termes, correspondant aux exposants $0, 1, 2, 3$.

**Étape 3 — Calculer le reste.**
La somme des quatre premiers termes vaut $1 + 3 + 2 + 6 = 12 \equiv 5 \pmod{7}$. Ainsi $N \equiv 5 \pmod{7}$. Comme $0 \le 5 < 7$, l'opération $N \% 7$ en Python donne bien $5$.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Comprendre l'origine de l'erreur.**
Les nombres $0.1$ et $0.2$ n'ont pas d'écriture binaire exacte en machine. Leur somme est donc arrondie et vaut $0.30000000000000004$. Ainsi $0.1 + 0.2 == 0.3$ vaut False : A est fausse et B est vraie.

**Étape 2 — Vérifier les deux autres propositions.**
Lorsque l'un des opérandes de $//$ est un flottant, Python renvoie un flottant : $7.0 // 2$ vaut $3.0$, donc C est vraie. Pour comparer deux flottants, on n'utilise pas l'égalité stricte mais une tolérance, par exemple $\lvert x - 0.3 \rvert < 10^{-9}$ : D est vraie.

**Étape 3 — Conclure.**
Les affirmations correctes sont B, C et D. L'égalité $==$ entre flottants est trop fragile à cause des erreurs d'arrondi.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $0.1 + 0.2$ vaut $0.30000000000000004$. », la proposition C : « $7.0 // 2$ vaut $3.0$. » et la proposition D : « Pour tester si un flottant $x$ vaut $0.3$, on peut utiliser $\lvert x - 0.3 \rvert < 10^{-9}$. ».`,
    r`**Étape 1 — Calculer le quotient q.**
On a $a = -47$ et $b = 6 > 0$. Le quotient exact est $-47/6 = -7.833\ldots$ ; son arrondi vers le bas est $-8$. Donc $q = -47 // 6 = -8$.

**Étape 2 — Calculer le reste r.**
On utilise $-47 = 6 \times (-8) + r$, soit $-47 = -48 + r$. Ainsi $r = 1$, et l'on vérifie $0 \le 1 < 6$.

**Étape 3 — Évaluer le résultat.**
La fonction renvoie $2r - q = 2 \times 1 - (-8) = 2 + 8 = 10$. L'erreur classique consiste à prendre $q = -7$ et $r = -5$ (troncature vers zéro), ce qui donnerait $2 \times (-5) - (-7) = -3$, la proposition A.

> **Conclusion.** La bonne réponse est la proposition B : « $10$ ».`,
    r`**Étape 1 — Interpréter la fonction.**
La fonction compte combien de fois le chiffre $7$ apparaît dans l'écriture décimale de $n$ : chaque $n \% 10$ lit le chiffre des unités, puis $n // 10$ le retire. On cherche donc les entiers de $1$ à $2026$ contenant exactement deux chiffres $7$.

**Étape 2 — Compter entre 1 et 1999.**
De $0$ à $999$, on complète à trois chiffres (par exemple $077$ pour $77$). Pour avoir exactement deux $7$, on choisit la position du chiffre différent de $7$ ($3$ choix), puis ce chiffre parmi les $9$ autres ($9$ choix) : $3 \times 9 = 27$ nombres. De $1000$ à $1999$, le premier chiffre est $1$, et les trois derniers doivent contenir exactement deux $7$ : à nouveau $27$ nombres. Total : $54$.

**Étape 3 — Vérifier la fin de l'intervalle.**
Entre $2000$ et $2026$, les chiffres des milliers, des centaines et des dizaines sont $2$, $0$ puis $0$, $1$ ou $2$ : aucun $7$ à ces positions. Il est donc impossible d'obtenir deux chiffres $7$ dans cette zone. Le total reste $54$.

> **Conclusion.** Il y a $\boxed{54}$ entiers qui conviennent.`,
  ],
  "1re-python-p6-s4": [
    r`**Étape 1 — Suivre la variable de chaque boucle.**
Dans la première boucle, $i$ part de $0$ et augmente de $1$ : il atteint $5$ et la condition $i<5$ devient fausse. Dans la troisième, $n$ descend de $5$ à $3$, puis à $1$, valeur d'arrêt. Dans la quatrième, $k$ part de $0$ et atteint $3$.
**Étape 2 — Repérer la boucle sans issue.**
Dans la deuxième boucle, $i$ part de $0$ et diminue de $1$ à chaque tour : il prend les valeurs $0,-1,-2,\ldots$ et reste toujours strictement inférieur à $5$. La condition $i<5$ reste donc vraie indéfiniment.
**Étape 3 — Conclure.**
La variable testée s'éloigne de la valeur d'arrêt au lieu de s'en rapprocher : la boucle ne s'arrête jamais.

> **Conclusion.** La bonne réponse est la proposition B : « $i$ part de $0$, condition $i<5$, corps $i=i-1$. ».`,
    r`**Étape 1 — Dérouler la boucle.**
Au départ, $n=5$. La condition $n\ne1$ est vraie : premier tour, $n=5-2=3$. La condition $3\ne1$ est encore vraie : deuxième tour, $n=3-2=1$.
**Étape 2 — Vérifier l'arrêt.**
La condition $1\ne1$ est maintenant fausse : la boucle s'arrête après exactement deux passages dans le corps.
**Étape 3 — Conclure.**
La valeur d'arrêt $1$ est atteinte, car $5$ est impair comme $1$ et la différence $5-1=4$ est un multiple du pas $2$.

> **Conclusion.** La boucle effectue $\boxed{2}$ tours.`,
    r`**Étape 1 — Dérouler la boucle.**
Au départ $n=4$. Premier tour : $n=4-2=2$. Deuxième tour : $n=2-2=0$. Troisième tour : $n=0-2=-2$, et ainsi de suite.
**Étape 2 — Identifier les valeurs prises par $n$.**
Les valeurs successives sont $4,2,0,-2,\ldots$ : elles sont paires et diminuent strictement. La valeur $1$, qui est impaire, n'est jamais atteinte.
**Étape 3 — Conclure.**
La condition $n\ne1$ reste toujours vraie, donc la boucle ne s'arrête jamais : c'est une boucle infinie.

> **Conclusion.** La réponse est « non » : la boucle ne s'arrête pas.`,
    r`**Étape 1 — Rappeler les indices valides.**
Une liste $L$ de longueur $m=\text{len}(L)$ possède des indices allant de $0$ à $m-1$. Le dernier indice valide est donc $m-1$, et l'accès $L[m]$ provoque une IndexError.
**Étape 2 — Examiner la condition.**
Pour que les indices parcourus restent dans $[0\,;\,m-1]$, il faut s'arrêter dès que $i=m$ : la condition de poursuite est $i<m$, c'est-à-dire $i<\text{len}(L)$.
**Étape 3 — Écarter les autres propositions.**
La condition $i\le\text{len}(L)$ autorise $i=m$, donc un accès hors limites. La condition $i>0$ ne borne pas $i$ vers le haut. La dernière proposition évalue $L[i]$ avant de vérifier $i<\text{len}(L)$ : c'est précisément le piège que le court-circuit évite.

> **Conclusion.** La bonne réponse est la proposition C : « $i < \text{len}(L)$ ».`,
    r`**Étape 1 — Dérouler la boucle.**
$n$ part de $10$. Premier tour : $n=10-3=7$. Deuxième tour : $n=7-3=4$. Troisième tour : $n=4-3=1$.
**Étape 2 — Vérifier le tour suivant.**
La condition $n>0$ est encore vraie pour $n=1$ : quatrième tour, $n=1-3=-2$.
**Étape 3 — S'arrêter.**
La condition $-2>0$ est fausse : la boucle s'arrête. La variable a dépassé le seuil $0$ sans s'y arrêter exactement.

> **Conclusion.** À la sortie de la boucle, $n=\boxed{-2}$.`,
    r`**Étape 1 — Dérouler les premiers tours.**
Au départ $n=4$. À chaque tour, $n$ diminue de $2$ : on obtient successivement $4-2=2$, puis $2-2=0$, puis $0-2=-2$.
**Étape 2 — Choisir la bonne proposition.**
Les valeurs prises par $n$ sont donc les entiers pairs $4,2,0,-2,-4,\ldots$, qui s'éloignent de $1$ au lieu de s'en rapprocher. La condition $n\ne1$ reste toujours vraie, la boucle ne s'arrête jamais.
**Étape 3 — Pourquoi les autres échouent.**
La proposition A confond cette boucle avec le départ $n=5$, qui donne $5\to3\to1$. Les propositions B et C supposent un arrêt par dépassement du seuil $0$, ce qui n'est jamais testé ici.

> **Conclusion.** La bonne réponse est la proposition D : « La boucle ne s'arrête jamais : $n$ prend les valeurs $4, 2, 0, -2, \ldots$ ».`,
    r`**Étape 1 — Rappeler la définition de //.**
En Python, l'opérateur // donne le quotient entier de la division avec arrondi vers le bas, c'est-à-dire l'entier $q$ tel que $2q\le-7<2(q+1)$.
**Étape 2 — Encadrer $-7$.**
On a $2\times(-4)=-8\le-7<2\times(-3)=-6$. Le quotient entier est donc $q=-4$.
**Étape 3 — Vérifier le reste.**
Le reste vaut $r=-7-2\times(-4)=-7+8=1$, qui est bien compris entre $0$ et $1$. Contrairement à la division euclidienne scolaire qui tronque, Python descend vers $-\infty$ : $-7/2=-3{,}5$ s'arrondit à $-4$.

> **Conclusion.** L'expression $-7 // 2$ vaut « -4 ».`,
    r`**Étape 1 — Dérouler les tours.**
$u$ part de $10$ et $k$ de $0$. Premier tour : $u=20$, $k=1$. Deuxième tour : $u=40$, $k=2$. Troisième tour : $u=80$, $k=3$.
**Étape 2 — Identifier le seuil atteint.**
Au quatrième tour, la condition $80<100$ est vraie : $u=160$ et $k=4$. La condition $160<100$ devient fausse : la boucle s'arrête avant que le compteur n'atteigne la borne $5$.
**Étape 3 — Conclure.**
C'est bien le seuil sur $u$, et non le garde-fou $k<5$, qui interrompt la boucle.

> **Conclusion.** À la fin, $k=\boxed{4}$.`,
    r`**Étape 1 — Analyser le type de $x$.**
En Python, les flottants sont codés en binaire sur $64$ bits. Le nombre $0{,}1$ n'a pas d'écriture binaire exacte : sa représentation est légèrement supérieure ou inférieure à $0{,}1$.
**Étape 2 — Suivre les soustractions.**
En retranchant plusieurs fois cette valeur approchée à $1{,}0$, les erreurs d'arrondi s'accumulent. $x$ devient très proche de $0$, par exemple de l'ordre de $10^{-16}$, puis négatif, sans jamais valoir exactement $0$.
**Étape 3 — Conclure.**
Le test d'égalité $x\ne0$ reste donc toujours vrai : la boucle ne s'arrête jamais. Pour une boucle sûre, on teste une inégalité $x>0$ ou on remplace les flottants par des entiers.

> **Conclusion.** La bonne réponse est la proposition B : « Parce que $0{,}1$ n'a pas de représentation binaire exacte : les arrondis successifs empêchent $x$ d'atteindre exactement $0$. ».`,
    r`**Étape 1 — Lire la condition dans l'ordre.**
Tant que $i<\text{len}(L)$ et que $L[i]\ne0$, on incrémente $i$ de $1$. L'évaluation se fait de gauche à droite : le test sur l'indice protège l'accès à $L[i]$.
**Étape 2 — Dérouler le parcours.**
$i=0$ : $L[0]=4\ne0$, donc $i$ passe à $1$. $i=1$ : $L[1]=7\ne0$, donc $i$ passe à $2$. $i=2$ : $L[2]=0$, la seconde condition est fausse et la boucle s'arrête.
**Étape 3 — Interpréter.**
La boucle s'arrête sur le premier zéro de la liste, dont l'indice est $2$. Cet indice est bien la position de l'élément, pas le nombre d'éléments non nuls.

> **Conclusion.** À la fin, $i=\boxed{2}$.`,
    r`**Étape 1 — Distinguer méthode et fonction.**
La méthode sort de liste trie la liste en place, c'est-à-dire qu'elle réorganise directement les éléments de $L$ sans créer de nouvelle liste.
**Étape 2 — Observer la valeur de retour.**
Comme la liste est modifiée sur place, la méthode ne renvoie rien d'utile : sa valeur de retour est le mot-clé None. Écrire M = L.sort() ferait donc de $M$ la valeur None, pas une liste triée.
**Étape 3 — Comparer avec sorted.**
La fonction sorted(L), elle, construit et renvoie une nouvelle liste triée. Pour récupérer une copie triée sans modifier $L$, on utilise sorted ; pour modifier $L$, on écrit L.sort() seul.

> **Conclusion.** L'appel $L.\text{sort}()$ renvoie « None ».`,
    r`**Étape 1 — Tester les deux premières boucles.**
Dans la proposition A, $i$ part de $0$ et diminue : il devient $-1,-2,\ldots$, la condition $i<10$ reste vraie. La boucle ne s'arrête pas. Dans la proposition B, $n$ part de $5$, impair : $5\to3\to1$, la valeur d'arrêt $1$ est atteinte.
**Étape 2 — Tester les deux dernières boucles.**
Dans la proposition C, $x$ est un flottant : les erreurs d'arrondi empêchent $x$ d'atteindre exactement $0$, la boucle est infinie. Dans la proposition D, $n$ part de $12$ et diminue de $5$ : $12\to7\to2\to-3$, la condition $n>0$ devient fausse après $3$ tours.
**Étape 3 — Conclure.**
Seules les boucles B et D s'arrêtent.

> **Conclusion.** La proposition B est vraie et la proposition D est vraie ; la proposition A est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Identifier la variable testée.**
La condition de la boucle porte sur $i$ : while $i<5$. Or le corps de la boucle ne modifie que $j$, qui augmente de $1$ à chaque tour. La variable $i$ reste égale à $0$.
**Étape 2 — Vérifier que la condition reste vraie.**
Comme $i=0<5$ en permanence, la condition n'est jamais fausse, quel que soit le nombre de tours. Le programme ne s'arrête donc jamais, même si $j$ grandit indéfiniment.
**Étape 3 — Corriger l'erreur.**
Pour que la boucle s'arrête au bout de $5$ tours, il faut incrémenter la variable testée : remplacer $j=j+1$ par $i=i+1$, ou tester la condition sur $j$.

> **Conclusion.** La bonne réponse est la proposition B : « La boucle ne s'arrête jamais car $i$ n'est jamais modifié. ».`,
    r`**Étape 1 — Dérouler les divisions entières.**
$n$ part de $2027$. Premier tour : $2027//10=202$ et $c=1$. Deuxième tour : $202//10=20$ et $c=2$. Troisième tour : $20//10=2$ et $c=3$. Quatrième tour : $2//10=0$ et $c=4$.
**Étape 2 — Vérifier la condition d'arrêt.**
La condition $n>0$ est évaluée avant chaque tour. Dès que $n=0$, elle est fausse et la boucle s'arrête : il n'y a pas de cinquième tour.
**Étape 3 — Interpréter.**
Le compteur $c$ compte le nombre de divisions nécessaires pour ramener $n$ à $0$, c'est-à-dire le nombre de chiffres de l'écriture décimale de $2027$.

> **Conclusion.** À la fin, $c=\boxed{4}$.`,
    r`**Étape 1 — Dérouler les tours.**
$u$ part de $1$ et $k$ de $0$. Premier tour : $u=3$ et $k=1$. Deuxième tour : $u=9$ et $k=2$. Troisième tour : $u=27$ et $k=3$.
**Étape 2 — Identifier la condition qui arrête la boucle.**
Après ce troisième tour, $u=27<1000$ est encore vrai, mais $k<3$ devient faux puisque $k=3$. C'est donc le compteur de sécurité qui interrompt la boucle, avant même que le seuil $1000$ ne soit atteint.
**Étape 3 — Conclure.**
La valeur finale de $u$ est celle obtenue au troisième tour, soit $3^3=27$.

> **Conclusion.** À la fin, $u=\boxed{27}$.`,
    r`**Étape 1 — Analyser l'ordre des conditions.**
Le connecteur and évalue les conditions de gauche à droite et s'arrête dès qu'il rencontre une condition fausse. Ici, $L[i]\ne0$ est écrit avant $i<\text{len}(L)$ : c'est donc l'accès à l'élément qui est testé en premier.
**Étape 2 — Dérouler jusqu'à la sortie du tableau.**
Tant que $i$ reste un indice valide et que $L[i]\ne0$, la boucle continue et $i$ augmente. Si aucun élément n'est nul, $i$ atteint la valeur $\text{len}(L)$. L'expression $L[i]$ est alors évaluée avant le test sur $i$ : l'indice est hors limites.
**Étape 3 — Corriger.**
Il faut écrire while $i<\text{len}(L)$ and $L[i]\ne0$ : ainsi, quand $i=\text{len}(L)$, la première condition est fausse et l'accès à $L[i]$ n'a jamais lieu grâce au court-circuit.

> **Conclusion.** La bonne réponse est la proposition C : « L'accès $L[i]$ est évalué avant le test $i<\text{len}(L)$ : une IndexError survient quand $i=\text{len}(L)$. ».`,
    r`**Étape 1 — Comprendre ce qui est additionné.**
À chaque tour, $i$ augmente de $1$ et on ajoute $2i+1$ à $s$. Pour $i=0,1,\ldots,n-1$, les nombres ajoutés sont les entiers impairs $1,3,5,\ldots,2n-1$. Ainsi $s=1+3+\cdots+(2n-1)$.
**Étape 2 — Calculer la somme.**
Vérifions sur les premiers cas : $1=1^2$, $1+3=4=2^2$, $1+3+5=9=3^2$. Plus généralement, $(k+1)^2-k^2=2k+1$, donc en sommant pour $k=0$ à $n-1$, on obtient $s=n^2$.
**Étape 3 — Vérifier l'arrêt.**
La boucle s'arrête quand $i=n$ car la condition $i<n$ devient fausse : il y a exactement $n$ tours, donc $n$ termes ajoutés, et le dernier indice utilisé est $n-1$.

> **Conclusion.** La valeur finale est $s=\boxed{n^2}$.`,
    r`**Étape 1 — Examiner les deux premières affirmations.**
Dans la proposition A, $i$ part de $0$ et diminue de $1$ à chaque tour : il devient négatif et reste toujours inférieur à $5$, la boucle ne s'arrête jamais. La proposition B est le principe même du compteur de sécurité : en incrémentant $k$ à chaque tour, la condition $k<n_{\max}$ devient fausse au plus tard quand $k=n_{\max}$, donc en $n_{\max}$ tours.
**Étape 2 — Examiner les deux dernières affirmations.**
Dans la proposition C, l'ordre compte : avec $i<\text{len}(L)$ en premier, le court-circuit protège l'accès à $L[i]$ ; échangées, les conditions évaluent $L[i]$ dès que $i=\text{len}(L)$, ce qui provoque une IndexError. La proposition D est vraie : les valeurs $4,2,0,-2,\ldots$ sont paires et ne valent jamais $1$.
**Étape 3 — Conclure.**
Seules les propositions B et D sont vraies.

> **Conclusion.** La proposition B est vraie et la proposition D est vraie ; la proposition A est fausse et la proposition C est fausse.`,
    r`**Étape 1 — Analyser les deux instructions du corps.**
L'instruction $s=s+n\%10$ ajoute à $s$ le dernier chiffre de $n$ (le reste de la division par $10$). L'instruction $n=n//10$ supprime ce dernier chiffre. Les deux opérations sont répétées tant que $n>0$.
**Étape 2 — Dérouler sur 2027.**
Premier tour : $2027\%10=7$, donc $s=7$, puis $n=202$. Deuxième tour : $202\%10=2$, donc $s=9$, puis $n=20$. Troisième tour : $20\%10=0$, donc $s=9$, puis $n=2$. Quatrième tour : $2\%10=2$, donc $s=11$, puis $n=0$.
**Étape 3 — Vérifier l'arrêt et le résultat.**
La condition $n>0$ devient fausse : la boucle s'arrête. On obtient $s=7+2+0+2=11$, la somme des chiffres de $2027$.

> **Conclusion.** À la fin, $s=\boxed{11}$.`,
    r`**Étape 1 — Suivre les deux variables.**
Au départ $i=0$ et $j=10$. Chaque tour rapproche les deux variables : $i$ augmente de $1$, $j$ diminue de $1$, et la différence $j-i$ diminue de $2$. Après un tour : $i=1$, $j=9$ ; après deux tours : $i=2$, $j=8$.
**Étape 2 — Compter jusqu'à l'arrêt.**
La différence initiale vaut $10$, donc après $k$ tours elle vaut $10-2k$. La condition $i<j$ équivaut à $j-i>0$. Après $5$ tours, $i=5$ et $j=5$, la condition $5<5$ est fausse : la boucle s'arrête.
**Étape 3 — Écarter les autres propositions.**
Les couples $i=6$, $j=4$ et $i=4$, $j=6$ ne sont jamais atteints car la boucle s'arrête dès que les variables se rejoignent. Le couple $i=10$, $j=0$ correspondrait à un tour de trop.

> **Conclusion.** La bonne réponse est la proposition A : « $i=5$ et $j=5$ ».`,
  ],
  "1re-python-formulaire-s0": [
    r`**Étape 1 — Repérer les indices.**
La liste $L = [12, 15, 9, 21]$ a pour longueur $4$. L'indice $1$ désigne le deuxième élément : $L[1] = 15$.

**Étape 2 — Utiliser l'indice négatif.**
Pour une liste de longueur $n = 4$, on a $L[-1] = L[4 - 1] = L[3] = 21$.

**Étape 3 — Additionner et éliminer les distracteurs.**
$$L[1] + L[-1] = 15 + 21 = 36.$$
L'option A ($27$) vient de $L[0] + L[1]$, l'option C ($30$) de $L[2] + L[-1]$ et l'option D ($33$) de $L[0] + L[-1]$.

> **Conclusion.** La bonne réponse est la proposition B : « $36$ ».`,
    r`**Étape 1 — Appliquer append.**
La méthode append ajoute un élément en fin de liste. Après L.append(16), on obtient :
$$L = [4, 8, 15, 16].$$

**Étape 2 — Appliquer insert.**
La méthode insert(1, 23) insère la valeur $23$ avant l'indice $1$. L'ancien élément d'indice $1$, qui vaut $8$, est donc décalé à l'indice $2$ :
$$L = [4, 23, 8, 15, 16].$$

**Étape 3 — Lire l'élément demandé.**
On lit alors $L[2] = 8$.

> **Conclusion.** La valeur de $L[2]$ est $\boxed{8}$.`,
    r`**Étape 1 — Relire l'effet des méthodes de suppression.**
La méthode pop() supprime le dernier élément d'une liste et le renvoie. La méthode pop(i) fait de même avec l'élément d'indice $i$.

**Étape 2 — Comparer avec les autres méthodes.**
La méthode remove(x) supprime la première occurrence de la valeur $x$ sans la renvoyer, et l'instruction del L[i] supprime l'élément d'indice $i$ sans rien renvoyer. Seule pop() correspond à la définition demandée.

**Étape 3 — Vérifier sur un exemple.**
Sur $L = [3, 5, 7]$, l'appel L.pop() renvoie $7$ et laisse $L = [3, 5]$.

> **Conclusion.** La méthode demandée est « pop ».`,
    r`**Étape 1 — Étudier la liste vide.**
Une liste vide s'écrit [] et sa longueur est len([]) = 0 : l'affirmation A est vraie.

**Étape 2 — Étudier sum et min sur la liste vide.**
Par convention, la somme des éléments de la liste vide vaut $0$, donc sum([]) ne lève pas d'erreur : B est fausse. En revanche, min([]) et max([]) lèvent une ValueError car aucun élément ne permet de définir un minimum : C est vraie.

**Étape 3 — Étudier la tranche hors bornes.**
Une tranche ne lève jamais d'IndexError : seuls les accès L[i] hors des indices valides en lèvent une. Pour $L = [1, 2, 3]$, la tranche L[10:15] est simplement la liste vide []. D est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La longueur de la liste vide est len([]) = 0. » et la proposition C : « L'appel min([]) lève une erreur ValueError. ».`,
    r`**Étape 1 — Traduire les indices négatifs.**
La liste a pour longueur $n = 6$. Ainsi $L[-3] = L[6 - 3] = L[3] = 4$ et $L[-1] = L[6 - 1] = L[5] = 6$.

**Étape 2 — Appliquer la règle de la tranche.**
La tranche $L[i:j]$ contient les éléments d'indices $i$ à $j - 1$, la borne droite étant exclue. Ici $L[-3:-1]$ contient donc les éléments d'indices $3$ et $4$, soit $4$ et $5$ :
$$L[-3:-1] = [4, 5].$$

**Étape 3 — Éliminer les autres propositions.**
A oublie le décalage dû à l'indice négatif, B inclut à tort l'élément d'indice $-1$ (la borne droite est exclue) et C confond la tranche avec les deux derniers éléments.

> **Conclusion.** La bonne réponse est la proposition D : « $[4, 5]$ ».`,
    r`**Étape 1 — Appliquer remove.**
La méthode remove(4) supprime la première occurrence de $4$, c'est-à-dire celle d'indice $0$ :
$$L = [7, 4, 9, 4, 7, 4].$$

**Étape 2 — Calculer count et index.**
Dans cette nouvelle liste, la valeur $4$ apparaît aux indices $1$, $3$ et $5$, donc L.count(4) = 3. La valeur $9$ apparaît pour la première fois à l'indice $2$, donc L.index(9) = 2.

**Étape 3 — Additionner.**
$$L.\text{count}(4) + L.\text{index}(9) = 3 + 2 = 5.$$

> **Conclusion.** La valeur demandée est $\boxed{5}$.`,
    r`**Étape 1 — Étudier append.**
La méthode append(x) ajoute l'élément $x$ à la fin de la liste et modifie la liste elle-même : A est vraie.

**Étape 2 — Distinguer sorted et sort.**
sorted(L) construit une nouvelle liste triée et laisse $L$ intacte : B est vraie. En revanche, L.sort() trie $L$ en place et renvoie None : C est fausse.

**Étape 3 — Distinguer concaténation et extend.**
L'opérateur $L + M$ crée une nouvelle liste sans modifier $L$ ni $M$. C'est L.extend(M) qui ajoute les éléments de $M$ à la fin de $L$ en place : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L.append(x) ajoute x en fin de liste et modifie L en place. » et la proposition B : « sorted(L) renvoie une nouvelle liste triée sans modifier L. ».`,
    r`**Étape 1 — Interpréter la copie M = L[:].**
La tranche L[:] crée une copie superficielle de $L$. La liste $M$ est donc indépendante de $L$ : modifier $M$ ne modifie pas $L$, et réciproquement.

**Étape 2 — Calculer la somme de L.**
Après M.append(11), la liste $M$ vaut $[2, 5, 8, 11]$, tandis que $L$ reste $[2, 5, 8]$. Puis L[0] = 0 remplace le premier élément de $L$ :
$$L = [0, 5, 8], \qquad \operatorname{sum}(L) = 0 + 5 + 8 = 13.$$

**Étape 3 — Calculer la somme de M et conclure.**
La modification de $L$ n'affecte pas $M$ :
$$\operatorname{sum}(M) = 2 + 5 + 8 + 11 = 26.$$
Ainsi $\operatorname{sum}(L) + \operatorname{sum}(M) = 13 + 26 = 39$.

> **Conclusion.** On obtient $\boxed{39}$.`,
    r`**Étape 1 — Exécuter pop et insert.**
L.pop(1) supprime l'élément d'indice $1$, qui vaut $2$, et le renvoie dans $x$ : $L = [5, 8, 2, 9]$. Puis L.insert(2, 7) insère $7$ avant l'élément d'indice $2$ : $L = [5, 8, 7, 2, 9]$.

**Étape 2 — Exécuter del et append.**
del L[0] supprime le premier élément, qui vaut $5$ : $L = [8, 7, 2, 9]$. Enfin L.append(x) ajoute la valeur $x = 2$ en fin de liste : $L = [8, 7, 2, 9, 2]$.

**Étape 3 — Éliminer les distracteurs.**
B oublie l'ajout final de $x$, C place $7$ et $2$ dans le mauvais ordre et D oublie la suppression de l'élément d'indice $0$.

> **Conclusion.** La bonne réponse est la proposition A : « $[8, 7, 2, 9, 2]$ ».`,
    r`**Étape 1 — Exécuter pop(1).**
La liste de départ est $[x, 2x + 1, x - 3, 5]$. L.pop(1) supprime l'élément d'indice $1$, c'est-à-dire $2x + 1$. La liste devient :
$$[x, x - 3, 5].$$

**Étape 2 — Exécuter append(3x).**
La méthode append ajoute $3x$ en fin de liste, qui devient $[x, x - 3, 5, 3x]$.

**Étape 3 — Additionner les éléments.**
$$\operatorname{sum}(L) = x + (x - 3) + 5 + 3x = (1 + 1 + 3)x + (-3 + 5) = 5x + 2.$$

> **Conclusion.** La somme demandée est $\boxed{5x + 2}$.`,
    r`**Étape 1 — Calculer la longueur de la liste.**
La liste $L = [2, 4, 6]$ possède $3$ éléments, donc ses indices valides sont $0$, $1$ et $2$.

**Étape 2 — Tester L[3].**
L'indice $3$ est hors de l'intervalle $[0\,;\,2]$ des indices valides : l'accès $L[3]$ lève donc une IndexError.

**Étape 3 — Tester la tranche L[1:9].**
Une tranche ne lève jamais d'IndexError : les bornes hors limites sont simplement tronquées. Ici $L[1:9]$ contient les éléments d'indices $1$ et $2$, soit la liste $[4, 6]$, sans erreur.

> **Conclusion.** Seule la première expression lève une erreur : la réponse est « la première ».`,
    r`**Étape 1 — Exécuter les deux pop.**
La liste est $[6, 2, 9, 4, 7]$. L.pop() supprime et renvoie le dernier élément : $a = 7$, et $L = [6, 2, 9, 4]$. Ensuite L.pop(1) supprime et renvoie l'élément d'indice $1$ : $b = 2$, et $L = [6, 9, 4]$.

**Étape 2 — Exécuter insert et remove.**
L.insert(0, a) place $7$ en tête : $L = [7, 6, 9, 4]$. Puis L.remove(9) supprime la première occurrence de $9$ : $L = [7, 6, 4]$.

**Étape 3 — Calculer la somme demandée.**
$$\operatorname{sum}(L) = 7 + 6 + 4 = 17, \qquad a + b + \operatorname{sum}(L) = 7 + 2 + 17 = 26.$$

> **Conclusion.** La valeur demandée est $\boxed{26}$.`,
    r`**Étape 1 — Comprendre les trois noms.**
Après M = L, les deux noms désignent la même liste : modifier $M$ modifie $L$. Après N = L[:], $N$ est une copie indépendante de $L$.

**Étape 2 — Suivre les opérations.**
M.sort() trie la liste partagée par $L$ et $M$ en place : $L = M = [1, 2, 3, 4]$. N.append(0) ajoute $0$ à la copie : $N = [4, 1, 3, 2, 0]$. Enfin L.reverse() renverse $L$ et donc $M$, mais pas $N$ : $L = M = [4, 3, 2, 1]$.

**Étape 3 — Éliminer les distracteurs.**
B correspondrait à une copie renversée avec $0$ à la fin, D à une copie triée et A à une copie triée avec $0$ en tête. Seule C correspond à $N$.

> **Conclusion.** La bonne réponse est la proposition C : « $[4, 1, 3, 2, 0]$ ».`,
    r`**Étape 1 — Suivre l'alias M = L.**
$L$ et $M$ désignent la même liste. M.remove(5) supprime la première occurrence de $5$ dans cette liste partagée : $L = M = [2, 1, 5]$. Ensuite L.insert(0, 5) ajoute $5$ en tête : $L = M = [5, 2, 1, 5]$. A est vraie et B est fausse.

**Étape 2 — Suivre la copie N.**
$N$ a été créée par L.copy() avant les modifications : $N = [2, 5, 1, 5]$. Puis N.extend([3, 2]) ajoute $3$ et $2$ : $N = [2, 5, 1, 5, 3, 2]$.

**Étape 3 — Vérifier les deux dernières affirmations.**
Dans $N$, la valeur $2$ apparaît aux indices $0$ et $5$, donc N.count(2) = 2 : C est vraie. La liste $N$ contient $6$ éléments et non $4$ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste L vaut [5, 2, 1, 5] à la fin. » et la proposition C : « N.count(2) vaut 2 à la fin. ».`,
    r`**Étape 1 — Déplacer $1$ de la tête vers la fin.**
L.pop(0) retire $1$ (donc $a = 1$) : $L = [2, 3, 4, 5, 6]$. Puis L.append(a) le replace à la fin : $L = [2, 3, 4, 5, 6, 1]$.

**Étape 2 — Déplacer $6$ à l'indice $2$.**
L.pop(-2) retire l'avant-dernier élément, donc $b = 6$ : $L = [2, 3, 4, 5, 1]$. L.insert(2, b) place $6$ avant l'élément d'indice $2$ : $L = [2, 3, 6, 4, 5, 1]$.

**Étape 3 — Retirer $a$ puis étendre la liste.**
L.remove(a) supprime le $1$ final : $L = [2, 3, 6, 4, 5]$. Alors $c = L[-1] = 5$ et L.extend([c, a]) ajoute $5$ puis $1$ : $L = [2, 3, 6, 4, 5, 5, 1]$.

**Étape 4 — Calculer la somme.**
$$\operatorname{sum}(L) = 2 + 3 + 6 + 4 + 5 + 5 + 1 = 26.$$

> **Conclusion.** La somme finale vaut $\boxed{26}$.`,
    r`**Étape 1 — Extraire la tranche L[-2:].**
La tranche $L[-2:]$ contient les deux derniers éléments de $L$, soit $x + 4$ et $3x - 1$ :
$$M = [x + 4, 3x - 1].$$

**Étape 2 — Étendre L puis supprimer l'élément d'indice $1$.**
La méthode extend ajoute les éléments de $M$ à la fin de $L$ :
$$L = [x, 2x, x + 4, 3x - 1, x + 4, 3x - 1].$$
Puis L.pop(1) supprime $2x$ :
$$L = [x, x + 4, 3x - 1, x + 4, 3x - 1].$$

**Étape 3 — Additionner les termes.**
$$\operatorname{sum}(L) = x + (x + 4) + (3x - 1) + (x + 4) + (3x - 1).$$
En regroupant les termes en $x$ et les constantes : $(1 + 1 + 3 + 1 + 3)x + (4 - 1 + 4 - 1) = 9x + 6$.

> **Conclusion.** La somme demandée est $\boxed{9x + 6}$.`,
    r`**Étape 1 — Analyser l'instruction a = L.sort().**
La méthode sort() trie la liste en place et renvoie None. Après cette instruction, $L = [1, 3, 5, 8]$ et la variable $a$ vaut None.

**Étape 2 — Exécuter append puis insert.**
L.append(a) ajoute None à la fin de la liste : $L = [1, 3, 5, 8, \text{None}]$. Puis L.insert(0, 10) place $10$ en tête : $L = [10, 1, 3, 5, 8, \text{None}]$.

**Étape 3 — Lire le dernier élément.**
Le dernier élément de la liste est celui d'indice $-1$ : c'est la valeur None ajoutée à l'étape précédente, et non un nombre.

> **Conclusion.** La valeur finale de $L[-1]$ est « None ».`,
    r`**Étape 1 — Utiliser les valeurs renvoyées par pop.**
La liste de départ est $[6, 3, 8, 1, 5, 2]$. L.pop(1) retire $3$ (donc $a = 3$) : $L = [6, 8, 1, 5, 2]$. L.insert(2, a) replace $3$ à l'indice $2$ : $L = [6, 8, 3, 1, 5, 2]$. Puis L.pop() retire le dernier élément, $b = 2$ : $L = [6, 8, 3, 1, 5]$.

**Étape 2 — Étendre avec la tranche L[-2:].**
La tranche $L[-2:]$ vaut $[1, 5]$. La méthode extend ajoute ces deux éléments : $L = [6, 8, 3, 1, 5, 1, 5]$.

**Étape 3 — Supprimer $3$ puis renverser.**
L.remove(3) retire la première occurrence de $3$ : $L = [6, 8, 1, 5, 1, 5]$. L.reverse() renverse la liste en place : $L = [5, 1, 5, 1, 8, 6]$.

**Étape 4 — Calculer index et count.**
Dans cette liste, $8$ est à l'indice $4$ et $1$ apparaît deux fois : $L.\text{index}(8) + L.\text{count}(1) = 4 + 2 = 6$.

> **Conclusion.** La valeur demandée est $\boxed{6}$.`,
    r`**Étape 1 — Suivre la copie M et son alias N.**
$M$ est une copie de $L$ : $M = [3, 8, 1, 8, 5, 2]$. Comme $N = M$, les noms $M$ et $N$ désignent la même liste. M.remove(8) supprime le premier $8$ : $M = N = [3, 1, 8, 5, 2]$. Puis M.append(7) et N.insert(0, 2) donnent $M = N = [2, 3, 1, 8, 5, 2, 7]$.

**Étape 2 — Modifier L avec extend.**
La liste $L$ est restée égale à $[3, 8, 1, 8, 5, 2]$. La tranche $M[-2:]$ vaut $[2, 7]$, donc L.extend(M[-2:]) donne $L = [3, 8, 1, 8, 5, 2, 2, 7]$.

**Étape 3 — Exécuter pop(3) et éliminer les distracteurs.**
L.pop(3) supprime l'élément d'indice $3$, qui est le second $8$ : $L = [3, 8, 1, 5, 2, 2, 7]$. A est la liste $M$, B oublie le pop(3) et C suppose que remove(8) a été appliqué à $L$.

> **Conclusion.** La bonne réponse est la proposition D : « $[3, 8, 1, 5, 2, 2, 7]$ ».`,
    r`**Étape 1 — Trier la copie M.**
$M = L[:]$ est une copie indépendante de $L = [4, 2, 7, 2, 9]$. M.sort() trie $M$ en place : $M = [2, 2, 4, 7, 9]$. La liste $L$ n'est pas modifiée. B est vraie.

**Étape 2 — Suivre l'alias N = L.**
Les noms $L$ et $N$ désignent la même liste, donc C est fausse. L.append(M[0]) ajoute $2$ à la fin : $L = N = [4, 2, 7, 2, 9, 2]$. Puis N.pop(3) supprime l'élément d'indice $3$, qui vaut $2$ : $L = N = [4, 2, 7, 9, 2]$. A est vraie.

**Étape 3 — Vérifier l'indice de 9.**
Dans $N = [4, 2, 7, 9, 2]$, la valeur $9$ occupe l'indice $3$, donc N.index(9) = 3 : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La liste L vaut [4, 2, 7, 9, 2] à la fin. », la proposition B : « La liste M vaut [2, 2, 4, 7, 9] à la fin. » et la proposition D : « À la fin, N.index(9) vaut 3. ».`,
  ],
  "1re-python-formulaire-s1": [
    r`**Étape 1 — Comprendre la compréhension.**
La liste en compréhension étudiée parcourt les valeurs de $k$ engendrées par range(4), c'est-à-dire $k=0,1,2,3$, et calcule $k^2$ pour chacune.
**Étape 2 — Calculer les éléments.**
On obtient successivement $0^2=0$, $1^2=1$, $2^2=4$, $3^2=9$. La liste est donc $[0,1,4,9]$.
**Étape 3 — Écarter les autres propositions.**
La proposition A va jusqu'à $k=4$ ($4^2=16$), ce qui correspondrait à range(5). La proposition C oublie $k=0$. La proposition D recopie les valeurs de $k$ au lieu de leur carré.

> **Conclusion.** La bonne réponse est la proposition B : « $[0, 1, 4, 9]$ ».`,
    r`**Étape 1 — Déterminer les valeurs de $k$.**
range(1, 11, 3) part de $1$, s'arrête avant $11$ et avance de $3$ : $k$ prend les valeurs $1, 4, 7, 10$.
**Étape 2 — Additionner.**
La variable $s$, initialisée à $0$, reçoit successivement $k$ : $s=0+1+4+7+10=22$.
**Étape 3 — Vérifier.**
Quatre passages dans la boucle sont cohérents : le terme suivant serait $10+3=13>11$, donc la boucle s'arrête bien.

> **Conclusion.** À la fin, $s=\boxed{22}$.`,
    r`**Étape 1 — Reconnaître l'absence de return.**
La fonction f contient l'expression x + 2 mais aucune instruction return. Elle calcule donc cette expression puis s'achève sans renvoyer de valeur.
**Étape 2 — Distinguer print et return.**
print afficherait une valeur sans rien renvoyer ; ici il n'y a même pas de print. En Python, une fonction qui n'exécute pas de return renvoie le mot-clé None.
**Étape 3 — Conclure.**
L'appel f(5) calcule $5+2$ puis renvoie None.

> **Conclusion.** L'appel f(5) renvoie « None ».`,
    r`**Étape 1 — Calculer le quotient entier.**
En Python, // est la division entière : $17 // 5 = 3$, car $5\times3=15\le17<5\times4=20$.
**Étape 2 — Calculer le reste.**
L'opérateur % donne le reste de la division euclidienne : $17 \% 5=17-5\times3=2$.
**Étape 3 — Écarter les autres propositions.**
La proposition A inverse quotient et reste. La proposition B annule le reste à tort. La proposition D utilise la division flottante $17/5=3{,}4$, qui n'est pas le quotient entier.

> **Conclusion.** La bonne réponse est la proposition C : « $(3, 2)$ ».`,
    r`**Étape 1 — Appliquer le filtre.**
La liste parcourt les valeurs de range(1, 6), soit $1,2,3,4,5$. La condition x % 2 == 1 ne garde que les valeurs impaires : $1, 3, 5$ ; les valeurs $2$ et $4$ sont écartées.
**Étape 2 — Calculer les termes de la liste.**
Chaque valeur retenue est multipliée par $2$ : $2\times1=2$, $2\times3=6$, $2\times5=10$. La liste est donc $L=[2,6,10]$.
**Étape 3 — Sommer.**
La fonction sum additionne les éléments de $L$ : $s=2+6+10=18$.

> **Conclusion.** On obtient $s=\boxed{18}$.`,
    r`**Étape 1 — Distinguer les deux instructions.**
Dans une boucle, break interrompt définitivement la boucle, tandis que continue passe immédiatement au tour suivant sans exécuter les instructions qui suivent dans le corps.
**Étape 2 — Identifier l'instruction demandée.**
On cherche l'instruction qui saute le reste du tour courant : c'est continue.
**Étape 3 — Exemple.**
Dans for k in range(4), si l'on écrit if k == 2 : continue avant un print(k), seuls $0$, $1$ et $3$ sont affichés.

> **Conclusion.** L'instruction demandée est « continue ».`,
    r`**Étape 1 — Rôle de l'accumulateur.**
Le produit $P$ est mis à jour à chaque tour en multipliant sa valeur courante par l'élément $x$. Pour que le premier élément ne soit pas modifié, il faut que $P$ parte du neutre multiplicatif.
**Étape 2 — Choisir la valeur.**
Le neutre de la multiplication est $1$ : $1\times L[0]=L[0]$. La proposition B est correcte.
**Étape 3 — Écarter les autres propositions.**
Avec $P=0$ (proposition A), tous les produits valent $0$. Avec $P=L[0]$ (proposition C), le premier élément est multiplié deux fois puisque la boucle parcourt toute la liste. Avec $P=\text{len}(L)$ (proposition D), le résultat n'a aucun sens.

> **Conclusion.** La bonne réponse est la proposition B : « $P = 1$ ».`,
    r`**Étape 1 — Lister les valeurs de $k$.**
range(1, 5) part de $1$ et s'arrête avant $5$ : $k$ prend les valeurs $1, 2, 3, 4$. Il y a donc quatre tours de boucle.
**Étape 2 — Dérouler la boucle.**
L'accumulateur $P$ est initialisé à $1$, le neutre de la multiplication. Il est ensuite multiplié par chaque valeur de $k$ : $P=1\times1=1$, puis $1\times2=2$, puis $2\times3=6$, puis $6\times4=24$.
**Étape 3 — Conclure.**
À la fin de la boucle, l'accumulateur contient le produit des quatre entiers : $P=1\times2\times3\times4=24$.

> **Conclusion.** À la fin, $P=\boxed{24}$.`,
    r`**Étape 1 — Lire la compréhension conditionnelle.**
L'expression x if x % 2 == 0 else -x vaut $x$ si $x$ est pair et $-x$ si $x$ est impair. Elle est évaluée pour chaque $x$ de la liste $[1,2,3,4]$.
**Étape 2 — Traiter chaque élément.**
Pour $x=1$, impair : $-1$. Pour $x=2$, pair : $2$. Pour $x=3$, impair : $-3$. Pour $x=4$, pair : $4$.
**Étape 3 — Écarter les autres propositions.**
La proposition A inverse pairs et impairs. La proposition B ne garde que les pairs, ce qui serait un filtre et non un choix. La proposition C oublie la condition et prend tous les opposés.

> **Conclusion.** La bonne réponse est la proposition D : « $[-1, 2, -3, 4]$ ».`,
    r`**Étape 1 — Identifier la somme calculée.**
La boucle parcourt tous les entiers $k$ de $1$ à $12$ inclus, car range(1, n + 1) s'arrête à $n$. L'accumulateur $s$, initialisé à $0$, n'ajoute $k$ que lorsque le reste de $k$ par $3$ vaut $0$.
**Étape 2 — Lister les termes.**
Les multiples de $3$ compris entre $1$ et $12$ sont $3, 6, 9, 12$ ; les autres valeurs de $k$ sont ignorées par le test.
**Étape 3 — Additionner.**
On obtient $s=3+6+9+12=30$. L'instruction return s renvoie cette valeur à l'appelant.

> **Conclusion.** On obtient mystere(12) = $\boxed{30}$.`,
    r`**Étape 1 — Rappeler la portée d'une variable locale.**
Une variable affectée dans le corps d'une fonction, comme $x=3$ dans $f$, est locale : elle n'existe que pendant l'exécution de la fonction.
**Étape 2 — Analyser après l'appel.**
Une fois l'appel de $f$ terminé, la variable locale $x$ est détruite. Dans le programme principal, $x$ n'a jamais été définie : y faire référence provoquerait une NameError.
**Étape 3 — Conclure.**
La variable $x$ n'existe pas à l'extérieur de la fonction.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Vérifier la proposition A.**
range(0, 9, 2) part de $0$, s'arrête avant $9$ et avance de $2$ : on obtient $0, 2, 4, 6, 8$. La proposition A est vraie.
**Étape 2 — Vérifier B et C.**
range(9, 0, -2) part de $9$ et recule de $2$ : $9, 7, 5, 3, 1$, puis $-1<0$ arrête la boucle. B est vraie. range(8, 0, 2) a un pas positif alors que le départ $8$ dépasse l'arrivée $0$ : l'itérable est vide. C est vraie.
**Étape 3 — Réfuter D.**
range(0, 8, 2) engendre $0, 2, 4, 6$ : la borne $8$ est exclue. D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Dérouler la boucle pas à pas.**
Départ : $i=0$, $s=0$. Premier tour : $i$ devient $2$, $2\ne6$ donc $s$ devient $2$. Deuxième tour : $i$ devient $4$, $4\ne6$ donc $s$ devient $2+4=6$.
**Étape 2 — Identifier l'arrêt.**
Troisième tour : $i$ devient $6$. La condition i == 6 est vraie : l'instruction break interrompt la boucle avant l'ajout s = s + i.
**Étape 3 — Écarter les autres valeurs.**
La valeur $12$ correspondrait à un tour supplémentaire, $2$ au seul premier tour et $30$ à la somme $2+4+6+8+10$ sans break.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Analyser le paramètre de la fonction.**
Dans def f(x), le nom x désigne le paramètre local. L'instruction x = x + 1 modifie cette variable locale, pas la variable globale x.
**Étape 2 — Calculer l'appel.**
f(2) : le paramètre local vaut $2$, puis $x=2+1=3$ et la fonction renvoie $3$. Donc $y=3$.
**Étape 3 — Conclure sur la variable globale.**
La variable globale x définie par x = 5 n'a pas été modifiée par l'appel : $x=5$.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 5$ et $y = 3$ ».`,
    r`**Étape 1 — Reconnaître la somme.**
Pour $k$ allant de $1$ à $n$, la boucle ajoute $2k-1$ à $s$. Donc $S(n)=1+3+5+\cdots+(2n-1)$, la somme des $n$ premiers entiers impairs.
**Étape 2 — Calculer par récurrence.**
Pour $n=1$, $S(1)=1=1^2$. Si $S(n)=n^2$, alors $S(n+1)=n^2+2(n+1)-1=n^2+2n+1=(n+1)^2$.
**Étape 3 — Conclure.**
La fonction renvoie donc $n^2$ pour tout $n\ge1$.

> **Conclusion.** L'expression cherchée est $\boxed{n^2}$.`,
    r`**Étape 1 — Comprendre la règle.**
Si $a$ est pair, on le remplace par $a//2$ ; s'il est impair, par $3a+1$. Le compteur $c$, initialisé à $0$, augmente d'une unité à chaque tour. La boucle while s'arrête dès que la condition $a>1$ devient fausse, c'est-à-dire quand $a=1$.
**Étape 2 — Dérouler la suite.**
On calcule les valeurs successives : $6$ (pair) donne $3$ ; $3$ (impair) donne $10$ ; $10$ donne $5$ ; $5$ donne $16$ ; puis $16\to8\to4\to2\to1$.
**Étape 3 — Compter les étapes.**
Il y a huit flèches, donc huit passages dans la boucle et $c=8$.

> **Conclusion.** On obtient $c=\boxed{8}$.`,
    r`**Étape 1 — Identifier l'effet de la boucle.**
À chaque tour, $n$ est remplacé par $n//2$ et $c$ est augmenté de $1$. La boucle s'arrête dès que $n\le1$. Le compteur $c$ compte donc le nombre de divisions entières par $2$ nécessaires pour ramener $n$ à $1$.
**Étape 2 — Dérouler pour 2027.**
$2027\to1013\to506\to253\to126\to63\to31\to15\to7\to3\to1$.
**Étape 3 — Vérifier le nombre de tours.**
On compte dix flèches, donc dix divisions : $c=10$. On peut contrôler que $2^{10}=1024\le2027<2048=2^{11}$.

> **Conclusion.** On obtient f(2027) = $\boxed{10}$.`,
    r`**Étape 1 — Vérifier A et B.**
range(3) engendre $0,1,2$, donc [x for x in range(3)] vaut $[0, 1, 2]$ : A est vraie. range(5, 0, -2) part de $5$ et recule de $2$ : $5, 3, 1$, puis $-1<0$ : B est vraie.
**Étape 2 — Réfuter C.**
range(4, 1) a un pas positif $1$ alors que le départ $4$ dépasse l'arrivée $1$ : l'itérable est vide. C est fausse.
**Étape 3 — Vérifier D.**
break quitte immédiatement la boucle for ou while qui le contient : D est vraie.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition D est vraie ; la proposition C est fausse.`,
    r`**Étape 1 — Appliquer le filtre.**
range(1, 6) engendre $1, 2, 3, 4, 5$. La condition if k != 3 élimine $k=3$ : il reste $1, 2, 4, 5$.
**Étape 2 — Appliquer le choix conditionnel.**
Pour $k$ pair, on garde $k$ : $2$ et $4$. Pour $k$ impair, on calcule $10-k$ : pour $k=1$, $9$ ; pour $k=5$, $5$.
**Étape 3 — Écarter les autres listes.**
Dans l'ordre de parcours, la liste est $[9, 2, 4, 5]$. La proposition B correspondrait à l'oubli du filtre $k\ne3$. La proposition A n'applique pas $10-k$ aux impairs. La proposition D ajoute un $0$ injustifié.

> **Conclusion.** La bonne réponse est la proposition C : « $[9, 2, 4, 5]$ ».`,
    r`**Étape 1 — Compter pour chaque valeur de $i$.**
Pour $i=1$, $j$ parcourt $1,\dots,5$ : $5$ tours. Pour $i=2$, $j$ parcourt $2,\dots,5$ : $4$ tours. Pour $i=3$ : $3$ tours. Pour $i=4$ : $2$ tours. Pour $i=5$ : $1$ tour.
**Étape 2 — Additionner.**
On obtient $c=5+4+3+2+1=15$.
**Étape 3 — Vérifier.**
On pouvait aussi écrire $c=\sum_{i=1}^{5}(6-i)=\dfrac{5\times6}{2}=15$.

> **Conclusion.** On obtient h(5) = $\boxed{15}$.`,
  ],
  "1re-python-formulaire-s2": [
    r`**Étape 1 — Comprendre la boucle de compréhension.**
La fonction range(5) engendre les entiers $0, 1, 2, 3, 4$ : il y a $5$ valeurs, donc la liste aura une longueur de $N + 1 = 5$ pour $N = 4$. Pour chaque valeur de $n$, on calcule $u_n = 3n - 1$.

**Étape 2 — Calculer chaque terme.**
Pour $n = 0$ : $u_0 = 3 \times 0 - 1 = -1$. Pour $n = 1$ : $u_1 = 2$. Pour $n = 2$ : $u_2 = 5$. Pour $n = 3$ : $u_3 = 8$. Pour $n = 4$ : $u_4 = 11$.

**Étape 3 — Éliminer les autres propositions.**
La liste obtenue est $[-1, 2, 5, 8, 11]$, ce qui correspond à A. B comporte un terme de trop, car range(5) s'arrête à $4$. C oublie $u_0 = -1$ et commence à $u_1$. D correspond à $3n$ et non à $3n - 1$.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1, 2, 5, 8, 11]$ ».`,
    r`**Étape 1 — Identifier le rôle de la boucle.**
La liste est initialisée avec $u_0 = 3$. La boucle range(4) effectue $4$ tours et ajoute donc $4$ termes : la liste finale a une longueur de $5$, avec les indices $0$ à $4$.

**Étape 2 — Calculer les termes successifs.**
À chaque tour, le nouveau terme vaut $2u_k - 1$ si $u_k$ est le dernier terme de la liste. Pour $k = 0$ : $u_1 = 2 \times 3 - 1 = 5$. Pour $k = 1$ : $u_2 = 2 \times 5 - 1 = 9$. Pour $k = 2$ : $u_3 = 2 \times 9 - 1 = 17$. Pour $k = 3$ : $u_4 = 2 \times 17 - 1 = 33$.

**Étape 3 — Vérifier.**
La liste finale est $[3, 5, 9, 17, 33]$ : son dernier élément est bien $u_4 = 33$.

> **Conclusion.** La valeur de $u_4$ est $\boxed{33}$.`,
    r`**Étape 1 — Comprendre l'affectation simultanée.**
L'instruction a, b = b, a + b calcule d'abord les deux valeurs à droite avec les anciennes valeurs, puis les affecte en même temps : le nouveau $a$ est l'ancien $b$, et le nouveau $b$ est l'ancienne somme $a + b$.

**Étape 2 — Dérouler les 5 tours.**
Départ : $a = 0$, $b = 1$. Tour 1 : $a = 1$, $b = 1$. Tour 2 : $a = 1$, $b = 2$. Tour 3 : $a = 2$, $b = 3$. Tour 4 : $a = 3$, $b = 5$. Tour 5 : $a = 5$, $b = 8$.

**Étape 3 — Conclure et écarter les autres valeurs.**
Après les $5$ tours, $a = 5$, ce qui correspond à B. La valeur $3$ (A) est celle de $a$ après seulement $4$ tours, $8$ (C) est la valeur de $b$ à la fin et $13$ (D) est la valeur suivante de $b$.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Identifier ce que somme S.**
La variable S est initialisée à $0$. Dans chaque tour, on calcule d'abord le terme suivant avec $u = 3u$, puis on l'ajoute à S. Ainsi, à la fin des $4$ tours, $S = u_1 + u_2 + u_3 + u_4$ (et non $u_0$).

**Étape 2 — Dérouler les calculs.**
Tour 1 : $u = 3$, $S = 3$. Tour 2 : $u = 9$, $S = 3 + 9 = 12$. Tour 3 : $u = 27$, $S = 12 + 27 = 39$. Tour 4 : $u = 81$, $S = 39 + 81 = 120$.

**Étape 3 — Vérifier par la somme géométrique.**
On a $u_n = 3^n$, donc $S = 3 + 9 + 27 + 81 = 3 \times \dfrac{1 - 3^4}{1 - 3} = 3 \times \dfrac{1 - 81}{-2} = 3 \times 40 = 120$. Le résultat est cohérent.

> **Conclusion.** La valeur de $S$ à la fin de la boucle est $\boxed{120}$.`,
    r`**Étape 1 — Comprendre la condition d'arrêt.**
Tant que $u < 100$, on calcule le terme suivant $u = 2u + 1$ puis on augmente $n$ de $1$. À la sortie, $n$ est le premier indice tel que $u_n \ge 100$.

**Étape 2 — Calculer les termes successifs.**
$u_0 = 1$, $u_1 = 2 \times 1 + 1 = 3$, $u_2 = 7$, $u_3 = 15$, $u_4 = 31$, $u_5 = 63$, $u_6 = 127$. On constate que $u_5 = 63 < 100$ et $u_6 = 127 \ge 100$.

**Étape 3 — Compter les tours.**
La boucle s'exécute donc $6$ fois : elle s'arrête dès que $u$ vaut $127$, avec $n = 6$. La formule explicite $u_n = 2^{n+1} - 1$ le confirme : $2^7 - 1 = 127 \ge 100$ alors que $2^6 - 1 = 63 < 100$.

> **Conclusion.** La valeur de $n$ à la sortie de la boucle est $\boxed{6}$.`,
    r`**Étape 1 — Analyser l'initialisation.**
Le maximum $m$ est initialisé avec le premier élément $L[0] = 4$ et l'indice $i$ avec $0$. La boucle parcourt ensuite les indices de $1$ à $4$ : chaque élément est comparé au maximum courant.

**Étape 2 — Dérouler le parcours.**
$k = 1$ : $L[1] = 6 > 4$, donc $m = 6$ et $i = 1$. $k = 2$ : $L[2] = 2 \le 6$, rien ne change. $k = 3$ : $L[3] = 9 > 6$, donc $m = 9$ et $i = 3$. $k = 4$ : $L[4] = 5 \le 9$, rien ne change.

**Étape 3 — Interpréter et écarter les autres indices.**
À la fin, $m = 9$ et $i = 3$, ce qui correspond à C. L'indice $0$ (A) est l'initialisation, $1$ (B) est l'indice du maximum provisoire $6$, et $4$ (D) est le dernier indice de la liste, qui n'est pas le maximum.

> **Conclusion.** La bonne réponse est la proposition C : « $3$ ».`,
    r`**Étape 1 — Justifier l'initialisation.**
La liste est non vide : le maximum existe et appartient à la liste. Pour parcourir la liste une seule fois, on initialise $m$ avec le premier élément $L[0]$ et l'indice à $0$. Une initialisation arbitraire comme $m = 0$ fausserait le résultat sur une liste entièrement négative. L'affirmation A est vraie.

**Étape 2 — Comparer test strict et test large.**
Avec un test strict $L[k] > m$, on ne remplace $m$ que si l'élément est strictement plus grand : si une valeur égale au maximum réapparaît, l'indice n'est pas modifié, donc on garde la première occurrence. Avec un test large $L[k] \ge m$, on remplace aussi en cas d'égalité, donc on garde la dernière occurrence. B est fausse et C est vraie.

**Étape 3 — Conclure sur le tri.**
Le parcours compare chaque élément au maximum courant : il examine chaque élément une seule fois, sans aucun tri. D est donc fausse. Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On initialise le maximum avec le premier élément de la liste. » et la proposition C : « Avec un test large, on obtient l'indice de la dernière occurrence du maximum. ».`,
    r`**Étape 1 — Calculer $f(a + kh)$.**
Ici $a + kh = 1 + 0{,}1k$. Donc
$$f(a + kh) = (1 + 0{,}1k)^2 = 1 + 0{,}2k + 0{,}01k^2.$$
Comme $f(a) = f(1) = 1$, on obtient $f(a + kh) - f(a) = 0{,}2k + 0{,}01k^2$.

**Étape 2 — Diviser par $kh$.**
Le dénominateur vaut $kh = 0{,}1k$, qui est non nul car $k \ge 1$. Ainsi
$$t_k = \frac{0{,}2k + 0{,}01k^2}{0{,}1k} = \frac{0{,}2k}{0{,}1k} + \frac{0{,}01k^2}{0{,}1k} = 2 + 0{,}1k.$$

**Étape 3 — Vérifier et interpréter.**
Pour $k = 1$, la formule donne $2{,}1$. Directement : $\dfrac{f(1{,}1) - f(1)}{0{,}1} = \dfrac{1{,}21 - 1}{0{,}1} = 2{,}1$. Quand $h$ tend vers $0$, $t_k$ tend vers $f'(1) = 2$, ce qui est cohérent. La forme réduite est $2 + 0{,}1k$.

> **Conclusion.** L'expression demandée est $\boxed{2+0.1k}$.`,
    r`**Étape 1 — Comprendre les deux cas.**
Tant que $u \ne 1$, on teste la parité : si $u$ est pair, on le remplace par $u // 2$ (division euclidienne par $2$) ; s'il est impair, on le remplace par $3u + 1$. Chaque transformation augmente $n$ de $1$.

**Étape 2 — Dérouler les itérations.**
$u_0 = 6 \to 3$ (tour 1), $3 \to 10$ (tour 2), $10 \to 5$ (tour 3), $5 \to 16$ (tour 4), $16 \to 8$ (tour 5), $8 \to 4$ (tour 6), $4 \to 2$ (tour 7), $2 \to 1$ (tour 8). La suite atteint $1$ après $8$ transformations.

**Étape 3 — Vérifier l'arrêt.**
Quand $u = 1$, la condition $u \ne 1$ est fausse : la boucle s'arrête et $n = 8$. Le maximum atteint est $16$, mais on ne le demande pas ici.

> **Conclusion.** La valeur de $n$ à la sortie est $\boxed{8}$.`,
    r`**Étape 1 — Comprendre la boucle.**
La variable $P$ est initialisée à $1$. La boucle range(2, n + 1) parcourt les entiers de $2$ à $n$ inclus et multiplie $P$ par chacun d'eux : à la fin, $P = n!$.

**Étape 2 — Calculer les factorielles successives.**
$5! = 120$, $6! = 6 \times 120 = 720$, $7! = 7 \times 720 = 5040$. On a donc $P = 720 \le 1000$ pour $n = 6$, puis $P = 5040 > 1000$ pour $n = 7$.

**Étape 3 — Conclure.**
La suite $n!$ est croissante pour $n \ge 2$, donc toutes les valeurs supérieures à $6$ donnent $P > 1000$ et la plus petite est $n = 7$.

> **Conclusion.** La plus petite valeur de $n$ est $\boxed{7}$.`,
    r`**Étape 1 — Établir l'inégalité sur la largeur.**
Après $n$ itérations de dichotomie, la largeur de l'intervalle est $\dfrac{b - a}{2^n} = \dfrac{1}{2^n}$. On veut
$$\frac{1}{2^n} \le 10^{-2}, \quad \text{soit} \quad 2^n \ge 100.$$

**Étape 2 — Encadrer 100 par des puissances de 2.**
On a $2^6 = 64$ et $2^7 = 128$. Comme $64 < 100 \le 128$, l'entier $n$ doit vérifier $n \ge 7$. En passant au logarithme : $n \ge \left\lceil \log_2(100) \right\rceil = 7$.

**Étape 3 — Vérifier.**
Pour $n = 6$, la largeur vaut $\dfrac{1}{64} = 0{,}015625 > 0{,}01$ : ce n'est pas assez précis. Pour $n = 7$, elle vaut $\dfrac{1}{128} = 0{,}0078125 \le 0{,}01$. Le minimum est donc $7$.

> **Conclusion.** Le nombre minimal d'itérations est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la formule de Newton.**
Pour une racine simple $r$, on a $f(r) = 0$ et $f'(r) \ne 0$. Au voisinage de $r$, $x_n$ reste proche de $r$ et $f'(x_n) \ne 0$, donc la suite est bien définie et converge vers $r$.

**Étape 2 — Étudier l'erreur.**
En notant $e_n = x_n - r$ et en développant $f$ au voisinage de $r$, on obtient une relation de la forme $e_{n+1} = C e_n^2$ avec $C = \dfrac{f''(r)}{2f'(r)}$. L'erreur à l'étape suivante est donc proportionnelle au carré de l'erreur courante.

**Étape 3 — Conclure sur la vitesse.**
Quand $e_n$ devient petit, $e_n^2$ devient beaucoup plus petit que $e_n$ : le nombre de décimales exactes double à chaque itération, ce qui caractérise une convergence quadratique (et non linéaire). On parle de convergence quadratique locale, car ce comportement n'est garanti que près de $r$.

> **Conclusion.** La convergence de la méthode de Newton est dite « quadratique ».`,
    r`**Étape 1 — Évaluer le coût du parcours (A).**
Rechercher le maximum d'une liste non triée se fait en un seul parcours : on compare chaque élément au maximum courant. Pour $n = 1000$, il y a environ $1000$ comparaisons, donc un coût linéaire $O(n)$. A est vraie.

**Étape 2 — Évaluer le coût de la dichotomie (B).**
La largeur finale vaut $\dfrac{1}{2^n}$. Il faut $\dfrac{1}{2^n} \le 10^{-6}$, donc $2^n \ge 10^6$. Or $2^{19} = 524288 < 10^6$ et $2^{20} = 1048576 \ge 10^6$ : il faut au moins $20$ itérations. Cela correspond à $O(\log_2(1/\varepsilon))$. B est vraie.

**Étape 3 — Réfuter C et D.**
La convergence quadratique de Newton n'est que locale, près d'une racine simple où $f'(r) \ne 0$ : aucun résultat ne garantit la convergence pour tout $x_0$, donc C est fausse. Un parcours examine chaque élément une seule fois, sans étudier les paires : son coût est $O(n)$ et non $O(2^n)$, donc D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour une liste de longueur $n = 1000$, le parcours qui cherche le maximum effectue environ $1000$ comparaisons, soit un coût $O(n)$. » et la proposition B : « Pour $\varepsilon = 10^{-6}$ et un intervalle de largeur $1$, la dichotomie nécessite au moins $20$ itérations, ce qui est cohérent avec $O(\log_2(1/\varepsilon))$. ».`,
    r`**Étape 1 — Repérer l'initialisation.**
Le maximum $m$ est initialisé à $0$ au lieu du premier élément de la liste. Or tous les éléments de $L$ sont négatifs : $-5$, $-2$ et $-8$ sont strictement inférieurs à $0$.

**Étape 2 — Dérouler la boucle.**
Pour $x = -5$ : $-5 > 0$ est faux, $m$ reste $0$. Pour $x = -2$ : $-2 > 0$ est faux, $m$ reste $0$. Pour $x = -8$ : $-8 > 0$ est faux, $m$ reste $0$. La condition n'est jamais remplie.

**Étape 3 — Interpréter et écarter les autres valeurs.**
À la fin, $m = 0$, ce qui correspond à D. La valeur $-2$ (A) est le vrai maximum de la liste, $-8$ (B) est le minimum et $-5$ (C) est le premier élément : aucun de ces trois nombres n'est affecté à $m$. Pour corriger l'algorithme, il faudrait initialiser $m$ avec $L[0] = -5$.

> **Conclusion.** La bonne réponse est la proposition D : « $0$ ».`,
    r`**Étape 1 — Premier tour.**
On a $b - a = 1 > 0{,}1$. Le milieu est $m = 1{,}5$ et $f(1{,}5) = 1{,}5^3 - 1{,}5 - 1 = 0{,}875$. Comme $f(1) \times f(1{,}5) = -0{,}875 \le 0$, la racine est dans $[1\,;\,1{,}5]$ : on pose $b = 1{,}5$.

**Étape 2 — Deuxième et troisième tours.**
$m = 1{,}25$ et $f(1{,}25) = -0{,}296875$. Alors $f(a)f(m) > 0$, donc $a = 1{,}25$. L'intervalle devient $[1{,}25\,;\,1{,}5]$. Ensuite $m = 1{,}375$ et $f(1{,}375) = 0{,}224609375 > 0$. Comme $f(1{,}25) < 0$, le produit est négatif : on pose $b = 1{,}375$.

**Étape 3 — Quatrième tour et arrêt.**
L'intervalle est $[1{,}25\,;\,1{,}375]$, de largeur $0{,}125 > 0{,}1$. Alors $m = 1{,}3125$ et $f(1{,}3125) \approx -0{,}0515 < 0$. Le produit $f(1{,}25)f(1{,}3125)$ est positif, donc $a = 1{,}3125$. La largeur vaut alors $1{,}375 - 1{,}3125 = 0{,}0625 \le 0{,}1$ : la boucle s'arrête avec $b = 1{,}375$.

> **Conclusion.** La valeur de $b$ à la sortie est $\boxed{1.375}$.`,
    r`**Étape 1 — Développer $f(a + kh)$.**
On a $a + kh = 1 + 0{,}1k$, donc
$$(1 + 0{,}1k)^3 = 1 + 3 \times 0{,}1k + 3 \times (0{,}1k)^2 + (0{,}1k)^3 = 1 + 0{,}3k + 0{,}03k^2 + 0{,}001k^3.$$
Comme $f(a) = 1^3 = 1$, la différence vaut $0{,}3k + 0{,}03k^2 + 0{,}001k^3$.

**Étape 2 — Diviser par $kh$.**
Le dénominateur est $kh = 0{,}1k \ne 0$. En divisant chaque terme par $0{,}1k$ :
$$t_k = \frac{0{,}3k}{0{,}1k} + \frac{0{,}03k^2}{0{,}1k} + \frac{0{,}001k^3}{0{,}1k} = 3 + 0{,}3k + 0{,}01k^2.$$

**Étape 3 — Vérifier.**
Pour $k = 1$, la formule donne $3 + 0{,}3 + 0{,}01 = 3{,}31$. Directement : $\dfrac{f(1{,}1) - f(1)}{0{,}1} = \dfrac{1{,}331 - 1}{0{,}1} = 3{,}31$. Quand $h$ tend vers $0$, $t_k$ tend vers $f'(1) = 3$.

> **Conclusion.** L'expression demandée est $\boxed{3+0.3k+0.01k^2}$.`,
    r`**Étape 1 — Première et deuxième itérations.**
Pour $x_0 = 2$, $|f(2)| = 2 > 10^{-6}$. Première itération : $x_1 = 2 - \dfrac{2}{4} = \dfrac{3}{2}$, et $f(x_1) = \dfrac{9}{4} - 2 = \dfrac{1}{4}$. Deuxième itération : $x_2 = \dfrac{3}{2} - \dfrac{1/4}{3} = \dfrac{3}{2} - \dfrac{1}{12} = \dfrac{17}{12}$, et $f(x_2) = \dfrac{289}{144} - 2 = \dfrac{1}{144} \approx 6{,}94 \times 10^{-3}$.

**Étape 2 — Troisième et quatrième itérations.**
$x_3 = \dfrac{17}{12} - \dfrac{1/144}{17/6} = \dfrac{17}{12} - \dfrac{1}{408} = \dfrac{577}{408}$. Alors $f(x_3) = \dfrac{577^2 - 2 \times 408^2}{408^2} = \dfrac{1}{166464} \approx 6{,}01 \times 10^{-6} > 10^{-6}$. Quatrième itération : $x_4 = \dfrac{577}{408} - \dfrac{1/166464}{577/204} = \dfrac{577}{408} - \dfrac{1}{470832} = \dfrac{665857}{470832}$, et $f(x_4) = \dfrac{1}{470832^2} \approx 4{,}51 \times 10^{-12} \le 10^{-6}$.

**Étape 3 — Compter les itérations.**
Les valeurs de $|f(x_n)|$ pour $n = 0, 1, 2, 3$ sont toutes strictement supérieures à $10^{-6}$. La condition devient fausse pour la première fois après la quatrième modification : la boucle s'arrête avec $n = 4$.

> **Conclusion.** La valeur de $n$ à la sortie est $\boxed{4}$.`,
    r`**Étape 1 — Simplifier l'itération de Newton.**
Ici $f'(x) = 2x$, donc pour $x_n \ne 0$ :
$$x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac{2x_n^2 - x_n^2 + 2}{2x_n} = \frac{x_n^2 + 2}{2x_n} = \frac{x_n}{2} + \frac{1}{x_n}.$$
Comme $x_0 = 2 > 0$, tous les termes restent strictement positifs.

**Étape 2 — Établir la relation sur l'erreur (B).**
En posant $r = \sqrt{2}$, on a $r^2 = 2$ et
$$x_{n+1} - r = \frac{x_n^2 + 2 - 2rx_n}{2x_n} = \frac{x_n^2 - 2rx_n + r^2}{2x_n} = \frac{(x_n - r)^2}{2x_n}.$$
L'affirmation B est vraie.

**Étape 3 — En déduire la positivité (A) et réfuter C, D.**
Le quotient $\dfrac{(x_n - r)^2}{2x_n}$ est positif ou nul, donc $x_{n+1} \ge r$, avec égalité seulement si $x_n = r$. Partant de $x_0 = 2 > r$, on obtient $x_n > r$ pour tout $n$ : A est vraie. La relation $e_{n+1} = \dfrac{e_n^2}{2x_n}$ montre que l'erreur est du second degré : la convergence est quadratique, pas linéaire, donc C est fausse. Enfin $f(\sqrt{2}) = 0$ et $\lvert f(x_n) \rvert \to 0$, donc le test d'arrêt est atteint : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout entier $n$, $x_n > \sqrt{2}$. » et la proposition B : « $x_{n+1} - \sqrt{2} = \dfrac{(x_n - \sqrt{2})^2}{2x_n}$. ».`,
    r`**Étape 1 — Calculer l'itération de Newton.**
On a $f(x) = x^3$ et $f'(x) = 3x^2$. Pour $x_n \ne 0$ :
$$x_{n+1} = x_n - \frac{x_n^3}{3x_n^2} = x_n - \frac{x_n}{3} = \frac{2}{3}x_n.$$
Comme $x_0 = 1 \ne 0$, la suite est bien définie et $x_n = \left(\dfrac{2}{3}\right)^n$.

**Étape 2 — Déterminer la vitesse de convergence.**
La suite tend vers $0$ car $0 < \dfrac{2}{3} < 1$. Pour l'erreur $e_n = x_n - 0 = x_n$, on a
$$\frac{\lvert e_{n+1} \rvert}{\lvert e_n \rvert} = \frac{2}{3}.$$
Ce rapport est une constante strictement positive et inférieure à $1$ : la convergence est linéaire (géométrique), pas quadratique.

**Étape 3 — Expliquer l'échec de la convergence quadratique.**
La racine $r = 0$ n'est pas simple : $f'(0) = 0$. L'hypothèse $f'(r) \ne 0$ du théorème de convergence quadratique n'est donc pas vérifiée, et on ne peut pas conclure à une convergence quadratique.

> **Conclusion.** La convergence n'est pas quadratique : la réponse est « non ».`,
    r`**Étape 1 — Vérifier la formule explicite (A).**
Pour $n = 0$, $3 + 2^{1} = 5 = u_0$. Si $u_n = 3 + 2^{1-n}$, alors
$$u_{n+1} = \frac{3 + 2^{1-n} + 3}{2} = 3 + 2^{-n} = 3 + 2^{1-(n+1)}.$$
La formule est donc vraie pour tout $n \ge 0$ : A est vraie.

**Étape 2 — Dérouler la boucle.**
Départ : $u = 5$, $n = 0$, et $u - 3 = 2 > 0{,}1$. Tour 1 : $u = 4$, $n = 1$. Tour 2 : $u = 3{,}5$, $n = 2$. Tour 3 : $u = 3{,}25$, $n = 3$. Tour 4 : $u = 3{,}125$, $n = 4$. Ici $u - 3 = 0{,}125 > 0{,}1$, donc un cinquième tour a lieu : $u = 3{,}0625$, $n = 5$. Alors $u - 3 = 0{,}0625 \le 0{,}1$ et la boucle s'arrête.

**Étape 3 — Conclure sur B, C, D.**
À la sortie, $n = 5$ et non $4$ : B est fausse. En revanche $u = 3{,}0625$ : C est vraie. La condition de poursuite est $u - 3 > 0{,}1$, donc l'arrêt se produit exactement lorsque $u - 3 \le 0{,}1$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $u_n = 3 + 2^{1-n}$ pour tout entier $n \ge 0$. », la proposition C : « À la sortie de la boucle, on a $u = 3.0625$. » et la proposition D : « La boucle s'arrête dès que $u - 3 \le 0.1$. ».`,
  ],
  "1re-python-formulaire-s3": [
    r`**Étape 1 — Rappeler la borne supérieure incluse.**
En Python, random.randint(a, b) renvoie un entier choisi uniformément parmi les entiers de $a$ à $b$, bornes comprises. Ici $a=1$ et $b=6$.
**Étape 2 — Lister les valeurs possibles.**
Les issues sont donc $1, 2, 3, 4, 5, 6$, chacune avec la probabilité $\frac16$. L'ensemble des valeurs est $\{1;2;\dots;6\}$.
**Étape 3 — Écarter les autres propositions.**
La proposition A inclut $0$, la proposition C oublie $6$ (confusion avec range(1, 6)), et la proposition D décrit un réel uniforme sur $[1;6[$.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1;2;\dots;6\}$ ».`,
    r`**Étape 1 — Écrire l'itération d'Euler.**
Pour $y'=y$, la méthode d'Euler donne $y_{k+1}=y_k+h\,y_k=(1+h)y_k$. Avec $h=0{,}2$, on obtient $y_{k+1}=1{,}2\,y_k$.
**Étape 2 — Calculer la première itération.**
$y_0=y(0)=1$, donc $y_1=1{,}2\times1=1{,}2$.
**Étape 3 — Calculer la deuxième itération.**
$y_2=1{,}2\times y_1=1{,}2\times1{,}2=1{,}44$. On peut vérifier que la solution exacte est $e^{0{,}4}\approx1{,}492$, proche de $1{,}44$.

> **Conclusion.** On obtient $y_2=\boxed{1.44}$.`,
    r`**Étape 1 — Connaître l'intervalle de random.random().**
La fonction random.random() renvoie un flottant tiré uniformément dans l'intervalle $[0\,;\,1[$, c'est-à-dire que $0\le u<1$.
**Étape 2 — Examiner la borne $1$.**
La borne $1$ est exclue de l'intervalle : la valeur $u=1$ ne peut jamais être obtenue exactement, même si des valeurs très proches de $1$ le peuvent.
**Étape 3 — Conclure.**
L'affirmation « la valeur $u=1$ peut être obtenue exactement » est donc fausse.

> **Conclusion.** La réponse est « faux ».`,
    r`**Étape 1 — Relier la fréquence à une probabilité.**
Un point $(X,Y)$ tiré uniformément dans $[0\,;\,1]^2$ tombe dans le quart de disque $x^2+y^2\le1$ avec la probabilité égale à l'aire de ce quart de disque, soit $\frac{\pi}{4}$.
**Étape 2 — Estimer cette probabilité.**
Sur $n$ tirages indépendants, la fréquence $f$ des points situés dans le quart de disque est une estimation de $\frac{\pi}{4}$.
**Étape 3 — Isoler $\pi$.**
Comme $f\approx\frac{\pi}{4}$, on obtient $\pi\approx4f$. L'estimation de Monte-Carlo de $\pi$ est donc le quadruple de la fréquence observée.

> **Conclusion.** L'estimation de $\pi$ est $\boxed{4*f}$.`,
    r`**Étape 1 — Comprendre random.choice.**
La fonction random.choice(L) choisit un élément de la liste $L$ de façon uniforme, c'est-à-dire que chaque élément de $L$ a la même probabilité d'être renvoyé.
**Étape 2 — Appliquer à la liste donnée.**
Ici $L=[3,5,8,10]$ contient quatre éléments. Chacun d'eux, et non un indice, est renvoyé avec la probabilité $\frac14$. Les valeurs possibles sont donc $3$, $5$, $8$ ou $10$.
**Étape 3 — Écarter les autres propositions.**
La proposition A décrit un tirage continu uniforme, la proposition B renvoie les indices au lieu des valeurs, et la proposition D est fausse car tous les éléments sont équiprobables.

> **Conclusion.** La bonne réponse est la proposition C : « random.choice(L) renvoie chacun des quatre éléments de $L$ avec la probabilité $\frac14$. ».`,
    r`**Étape 1 — Écrire l'itération d'Euler.**
Pour $y'=y$, l'itération est $y_{k+1}=y_k+h\,y_k=(1+h)y_k$. Avec $h=0{,}1$, il vient $y_{k+1}=1{,}1\,y_k$.
**Étape 2 — Calculer $y_1$.**
La condition initiale est $y_0=y(0)=2$, donc $y_1=1{,}1\times2=2{,}2$.
**Étape 3 — Calculer $y_2$.**
$y_2=1{,}1\times y_1=1{,}1\times2{,}2=2{,}42$. La solution exacte vaut $y(0{,}2)=2e^{0{,}2}\approx2{,}443$, proche de $2{,}42$.

> **Conclusion.** On obtient $y_2=\boxed{2.42}$.`,
    r`**Étape 1 — Rappeler le domaine de random.randint.**
L'appel random.randint(a, b) renvoie un entier uniforme compris entre $a$ et $b$, bornes incluses.
**Étape 2 — Compter les valeurs.**
Ici $a=1$ et $b=20$ : les valeurs possibles sont $1,2,\ldots,20$. Le nombre de valeurs distinctes est donc $20-1+1=20$.
**Étape 3 — Vérifier.**
Contrairement à range(1, 20), qui s'arrête à $19$ et ne contient que $19$ entiers, randint inclut la borne supérieure $20$.

> **Conclusion.** On obtient $N=\boxed{20}$, soit la réponse « 20 ».`,
    r`**Étape 1 — Vérifier les propositions sur random.random().**
random.random() renvoie un réel uniforme sur $[0\,;\,1[$ : la valeur $1$ est exclue, donc la proposition A est fausse et la proposition D est vraie.
**Étape 2 — Vérifier les propositions sur randint et choice.**
random.randint(1, 6) renvoie un entier de $1$ à $6$, bornes incluses : la valeur $6$ est possible, la proposition B est vraie. random.choice([2, 4, 6]) choisit uniformément un élément de la liste : la valeur $4$ est possible, la proposition C est vraie.
**Étape 3 — Conclure.**
Les propositions B, C et D sont vraies ; seule la proposition A est fausse.

> **Conclusion.** La proposition B est vraie, la proposition C est vraie et la proposition D est vraie ; la proposition A est fausse.`,
    r`**Étape 1 — Retrouver la loi de $X$ à partir des seuils.**
$u$ est uniforme sur $[0\,;\,1[$. On a $X=2$ si $u<0{,}3$, donc $P(X=2)=0{,}3$. Ensuite $X=5$ si $0{,}3\le u<0{,}8$, donc $P(X=5)=0{,}8-0{,}3=0{,}5$. Enfin $X=9$ si $u\ge0{,}8$, donc $P(X=9)=1-0{,}8=0{,}2$.
**Étape 2 — Calculer l'espérance.**
$E(X)=2\times0{,}3+5\times0{,}5+9\times0{,}2=0{,}6+2{,}5+1{,}8=4{,}9$.
**Étape 3 — Vérifier la cohérence.**
La somme des probabilités vaut $0{,}3+0{,}5+0{,}2=1$, et $4{,}9$ est bien compris entre la plus petite valeur $2$ et la plus grande valeur $9$.

> **Conclusion.** On obtient $E(X)=\boxed{4.9}$.`,
    r`**Étape 1 — Utiliser la linéarité de l'espérance.**
La moyenne empirique s'écrit $\bar{X}_n=\frac1n(X_1+\cdots+X_n)$ avec les $X_k$ de même loi que $X$. Par linéarité, $E(\bar{X}_n)=\frac1n\times n\,E(X)=E(X)=12$ pour tout $n\ge1$.
**Étape 2 — Utiliser la loi des grands nombres.**
Quand $n$ grandit, la moyenne empirique $\bar{X}_n$ se rapproche de l'espérance $E(X)=12$. En revanche, pour une taille $n$ fixée, $\bar{X}_n$ est aléatoire et n'est pas toujours égale à $12$.
**Étape 3 — Écarter les autres propositions.**
La proposition A est fausse car $E(\bar{X}_n)$ est constante. Les propositions B et D sont fausses car $\bar{X}_n$ fluctue autour de $12$ et s'en rapproche quand $n$ augmente.

> **Conclusion.** La bonne réponse est la proposition C : « $E(\bar{X}_n)=12$ pour tout $n\ge1$, et $\bar{X}_n$ se rapproche de $12$ quand $n$ grandit. ».`,
    r`**Étape 1 — Relier la fréquence des points à $\pi$.**
La probabilité qu'un point tiré uniformément dans $[0\,;\,1[^2$ vérifie $x^2+y^2\le1$ est l'aire du quart de disque unité, soit $\frac{\pi}{4}$.
**Étape 2 — Calculer la fréquence observée.**
Sur $10\,000$ points, $7\,850$ sont dans le quart de disque, donc la fréquence vaut $f=\frac{7\,850}{10\,000}=0{,}785$.
**Étape 3 — Estimer $\pi$.**
Comme $f\approx\frac{\pi}{4}$, on obtient $\pi\approx4f=4\times0{,}785=3{,}14$.

> **Conclusion.** L'estimation de $\pi$ obtenue est $\boxed{3.14}$.`,
    r`**Étape 1 — Établir la récurrence d'Euler.**
Pour $y'=y$, on a $f(x,y)=y$ et $y_{k+1}=y_k+h\,y_k=(1+h)y_k$. La proposition A est vraie.
**Étape 2 — Résoudre la récurrence.**
De proche en proche, $y_1=(1+h)y_0$, $y_2=(1+h)^2y_0$, et comme $y_0=1$, $y_k=(1+h)^k$. La proposition B est vraie.
**Étape 3 — Passer à la limite.**
Avec $h=\frac{T}{N}$, on obtient $y_N=\left(1+\frac{T}{N}\right)^N$, qui tend vers $e^T$ quand $N$ tend vers $+\infty$ : la proposition C est vraie. En revanche, la méthode d'Euler est approchée, même pour une équation linéaire : la proposition D est fausse.

> **Conclusion.** La proposition A est vraie, la proposition B est vraie et la proposition C est vraie ; la proposition D est fausse.`,
    r`**Étape 1 — Remplacer $p$ par sa valeur.**
Pour $p=0{,}5$, on a $p(1-p)=0{,}5\times0{,}5=0{,}25$, donc $\sigma=\frac{\sqrt{0{,}25}}{\sqrt n}=\frac{0{,}5}{\sqrt n}$.
**Étape 2 — Résoudre l'inégalité.**
On veut $\frac{0{,}5}{\sqrt n}\le0{,}01$, soit $\sqrt n\ge\frac{0{,}5}{0{,}01}=50$. En élevant au carré, $n\ge50^2=2\,500$.
**Étape 3 — Conclure.**
La plus petite taille multiple de $100$ qui convient est donc $n=2\,500$, pour laquelle $\sigma=0{,}01$ exactement.

> **Conclusion.** La taille minimale est $n=\boxed{2500}$.`,
    r`**Étape 1 — Associer probabilités et longueurs d'intervalles.**
Comme $u$ est uniforme sur $[0\,;\,1[$, la probabilité que $u$ tombe dans un intervalle $[a\,;\,b[$ vaut $b-a$. Il faut donc des intervalles de longueurs $0{,}1$, $0{,}2$, $0{,}3$ et $0{,}4$ attribués respectivement à $1$, $2$, $3$ et $4$.
**Étape 2 — Vérifier la proposition A.**
Les intervalles $[0\,;\,0{,}1[$, $[0{,}1\,;\,0{,}3[$, $[0{,}3\,;\,0{,}6[$ et $[0{,}6\,;\,1[$ ont pour longueurs $0{,}1$, $0{,}2$, $0{,}3$ et $0{,}4$ : ils conviennent.
**Étape 3 — Écarter les autres propositions.**
La proposition B donne quatre intervalles de longueurs $0{,}1$, $0{,}1$, $0{,}1$ et $0{,}7$. La proposition C attribue les longueurs dans l'ordre inverse. La proposition D échange les valeurs $2$ et $3$.

> **Conclusion.** La bonne réponse est la proposition A : « $[0\,;\,0{,}1[\to1$, $[0{,}1\,;\,0{,}3[\to2$, $[0{,}3\,;\,0{,}6[\to3$, $[0{,}6\,;\,1[\to4$ ».`,
    r`**Étape 1 — Calculer $y_1$.**
On a $x_0=0$ et $y_0=1$. Donc $y_1=y_0+h(x_0+y_0)=1+0{,}5\times(0+1)=1{,}5$.
**Étape 2 — Calculer $y_2$.**
Le point suivant est $x_1=h=0{,}5$. Ainsi $y_2=y_1+h(x_1+y_1)=1{,}5+0{,}5\times(0{,}5+1{,}5)=1{,}5+0{,}5\times2=2{,}5$.
**Étape 3 — Vérifier.**
On évalue bien $f(x_k,y_k)=x_k+y_k$ en utilisant $x_k$ à chaque étape, et non seulement $y_k$ : c'est ce qui distingue une équation non autonome. Ici $y_2$ est l'approximation de $y(1)$.

> **Conclusion.** On obtient $y_2=\boxed{2.5}$.`,
    r`**Étape 1 — Écrire l'itération d'Euler.**
Pour $y'=y$, on a $y_{k+1}=(1+h)y_k$. Avec $h=\frac1n$ et $y_0=1$, la suite des valeurs approchées est géométrique de raison $1+\frac1n$.
**Étape 2 — Exprimer $y_n$.**
Après $n$ itérations, $y_n=\left(1+\frac1n\right)^n$. C'est la valeur approchée de $y(1)=e$ obtenue avec $n$ pas égaux.
**Étape 3 — Interpréter.**
Quand $n$ grandit, $y_n$ tend vers $e$ par la limite classique $\lim_{n\to+\infty}\left(1+\frac1n\right)^n=e$. L'erreur est d'autant plus petite que le pas $h=\frac1n$ est petit.

> **Conclusion.** On obtient $y_n=\boxed{(1+1/n)^n}$.`,
    r`**Étape 1 — Déterminer la loi de $X$.**
$u$ est uniforme sur $[0\,;\,1[$ : $P(X=0)=0{,}15$, $P(X=1)=0{,}4-0{,}15=0{,}25$, $P(X=2)=0{,}75-0{,}4=0{,}35$ et $P(X=3)=1-0{,}75=0{,}25$.
**Étape 2 — Calculer l'espérance et le moment d'ordre 2.**
$E(X)=0\times0{,}15+1\times0{,}25+2\times0{,}35+3\times0{,}25=0{,}25+0{,}70+0{,}75=1{,}7$. De même $E(X^2)=0+1\times0{,}25+4\times0{,}35+9\times0{,}25=0{,}25+1{,}40+2{,}25=3{,}9$.
**Étape 3 — Calculer la variance.**
$V(X)=E(X^2)-E(X)^2=3{,}9-1{,}7^2=3{,}9-2{,}89=1{,}01$.

> **Conclusion.** On obtient $V(X)=\boxed{1.01}$.`,
    r`**Étape 1 — Interpréter $y_N$.**
La méthode d'Euler appliquée à $y'=y$, $y(0)=1$ sur $[0\,;\,1]$ avec $N$ pas donne $y_N=\left(1+\frac1N\right)^N$. La limite de cette suite quand $N$ tend vers $+\infty$ est $e$.
**Étape 2 — Comparer $y_N$ à $e$.**
Pour tout réel $x>0$, on a $\ln(1+x)<x$. En posant $x=\frac1N$, on obtient $N\ln\left(1+\frac1N\right)<1$, donc $\left(1+\frac1N\right)^N<e$ : la suite est toujours inférieure à $e$.
**Étape 3 — Conclure.**
La suite $y_N$ est strictement croissante et tend vers $e$ sans jamais l'atteindre : la proposition C est la seule vraie.

> **Conclusion.** La bonne réponse est la proposition C : « $y_N$ est toujours inférieur à $e$ et converge vers $e$ quand $N$ tend vers $+\infty$. ».`,
    r`**Étape 1 — Identifier la fluctuation d'une moyenne.**
La moyenne $M=\frac1n\sum_{k=1}^n U_k^2$ fluctue d'un écart type égal à $\frac{\sigma}{\sqrt n}$, où $\sigma$ est l'écart type de $U^2$ et $n$ la taille de l'échantillon.
**Étape 2 — Calculer $\sqrt n$.**
Ici $n=10\,000$, donc $\sqrt n=\sqrt{10\,000}=100$.
**Étape 3 — Calculer la fluctuation.**
Avec $\sigma=0{,}298$, on obtient $\frac{\sigma}{\sqrt n}=\frac{0{,}298}{100}=0{,}00298$. L'erreur typique de l'estimation de $I$ est donc de l'ordre de $3\times10^{-3}$, ce qui illustre la convergence en $\frac{1}{\sqrt n}$ de la méthode de Monte-Carlo.

> **Conclusion.** La fluctuation typique vaut $\boxed{0.00298}$.`,
    r`**Étape 1 — Calculer $p=P(X\ge3)$.**
Les valeurs supérieures ou égales à $3$ sont $3$ et $4$. Donc $p=P(X=3)+P(X=4)=0{,}3+0{,}2=0{,}5$.
**Étape 2 — Interpréter la fréquence simulée.**
La fréquence $F_n$ est une variable aléatoire : elle fluctue autour de $p$ et n'est pas exactement égale à $p$ en général. D'après la loi des grands nombres, quand $n$ grandit, $F_n$ se rapproche de $p=0{,}5$.
**Étape 3 — Distinguer simulation et démonstration.**
Une simulation ne démontre jamais rigoureusement une valeur exacte : elle ne fait que l'illustrer. La proposition D est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition D : « On a $p=P(X\ge3)=0{,}5$ et, quand $n$ grandit, $F_n$ se rapproche de $p$ selon la loi des grands nombres. ».`,
  ],
};
