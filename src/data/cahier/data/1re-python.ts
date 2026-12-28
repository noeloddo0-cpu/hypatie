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
};
