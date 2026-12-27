import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 2nde-reels (Nombres réels, intervalles et valeur absolue). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "2nde-reels-p0-s0": [
    { title: r`Reconnaître des nombres irrationnels`, prompt: r`Parmi les nombres suivants, lesquels sont des nombres irrationnels ?`, type: "multi", options: [r`$\sqrt{9}$`, r`$\frac{22}{7}$`, r`$\sqrt{5}$`, r`$\pi$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 1 },
    { title: r`Appartenance à l'intervalle $[-\sqrt{2}\,;\,3[$`, prompt: r`Parmi les nombres suivants, lequel appartient à l'intervalle $[-\sqrt{2}\,;\,3[$ ?`, type: "qcm", options: [r`$-\frac{3}{2}$`, r`$-1$`, r`$3$`, r`$-\sqrt{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Distance à $2$ et borne supérieure`, prompt: r`On considère l'ensemble des réels $x$ dont la distance à $2$ est au plus égale à $0{,}1$. Cet ensemble est un intervalle de la forme $[2 - r\,;\,2 + r]$. Quelle est sa borne supérieure ?`, type: "numeric", answer: { type: "numeric", value: 2.1 }, difficulty: 1 },
    { title: r`Opérations qui conservent l'ordre`, prompt: r`Soient $a$ et $b$ deux réels tels que $a \le b$. Parmi les inégalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$a + 3 \le b + 3$`, r`$-2a \le -2b$`, r`$a - 5 \le b - 5$`, r`$\frac{a}{3} \le \frac{b}{3}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Simplifier une valeur absolue avec $\sqrt{2}$`, prompt: r`Simplifier l'expression $\lvert \sqrt{2} - 1 \rvert$ en écrivant le résultat sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "sqrt(2)-1" }, difficulty: 2 },
    { title: r`Reconnaître un nombre rationnel`, prompt: r`Parmi les nombres suivants, lequel est un nombre rationnel ?`, type: "qcm", options: [r`$\frac{\sqrt{2}}{2}$`, r`$\sqrt{\frac{1}{4}}$`, r`$\sqrt{2} - 1$`, r`$\frac{\pi}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Encadrement de $-2a$ quand $-3 \le a \le 5$`, prompt: r`On sait que $-3 \le a \le 5$. L'ensemble des valeurs possibles de $-2a$ est un intervalle. Quelle est la borne inférieure de cet intervalle ?`, type: "numeric", answer: { type: "numeric", value: -10 }, difficulty: 2 },
    { title: r`Traduire une inégalité avec valeur absolue en intervalle`, prompt: r`L'ensemble des réels $x$ tels que $\lvert x + 3 \rvert \le 2$ est :`, type: "qcm", options: [r`$[-1\,;\,5]$`, r`$[-5\,;\,5]$`, r`$[-5\,;\,-1]$`, r`$[1\,;\,5]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Simplifier $\sqrt{(2-\sqrt{5})^2}$`, prompt: r`Simplifier l'expression $\sqrt{(2 - \sqrt{5})^2}$ en écrivant le résultat sans racine carrée d'un carré.`, type: "expression", answer: { type: "expression", expected: "sqrt(5)-2" }, difficulty: 3 },
    { title: r`Retrouver le rayon d'un intervalle centré`, prompt: r`L'intervalle $[-3\,;\,5]$ est l'ensemble des réels $x$ tels que $\lvert x - a \rvert \le r$, où $a$ est le centre de l'intervalle et $r$ son rayon. Quelle est la valeur de $r$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Étape clé de l'irrationalité de $\sqrt{2}$`, prompt: r`On veut démontrer que $\sqrt{2}$ n'est pas rationnel. On suppose par l'absurde que $\sqrt{2} = \frac{p}{q}$ avec $p$ et $q$ entiers, $q \neq 0$, et la fraction $\frac{p}{q}$ irréductible. Quelle étape permet d'aboutir à une contradiction ?`, type: "qcm", options: [r`On obtient $p^2 = 2q^2$, donc $p$ est pair ; en écrivant $p = 2k$, on obtient $q^2 = 2k^2$, donc $q$ est pair aussi, ce qui contredit le choix de la fraction irréductible $\frac{p}{q}$.`, r`On obtient $p^2 = 2q^2$, donc $p$ est impair car $2q^2$ est pair.`, r`On obtient $p^2 = 2q^2$, ce qui est impossible car $p^2$ et $2q^2$ n'ont pas la même parité.`, r`On obtient $\sqrt{2} = \frac{2k}{2k'}$ avec $k$ et $k'$ entiers non nuls, ce qui montre que $\sqrt{2}$ est rationnel.`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum d'une expression sur un intervalle`, prompt: r`Pour $x \in [1\,;\,3]$, quelle est la valeur minimale de l'expression $x^2 - 4x + 5$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Somme de deux valeurs absolues sur $[-2\,;\,1]$`, prompt: r`Soit $x \in [-2\,;\,1]$. Simplifier l'expression $\lvert x - 1 \rvert + \lvert x + 2 \rvert$. Quelle valeur constante obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Comparer quatre réels sans calculatrice`, prompt: r`Sans calculatrice, lequel des quatre réels suivants est le plus grand ?`, type: "qcm", options: [r`$\frac{7}{8}$`, r`$\frac{5}{6}$`, r`$\frac{\sqrt{3}}{2}$`, r`$\frac{8}{9}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus petit entier d'un intervalle`, prompt: r`Quel est le plus petit nombre entier appartenant à l'intervalle $]-3\,;\,\sqrt{10}]$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Simplifier $\sqrt{5 + 2\sqrt{6}}$`, prompt: r`Simplifier l'expression $\sqrt{5 + 2\sqrt{6}}$ en l'écrivant sous la forme d'une somme de deux racines carrées.`, type: "expression", answer: { type: "expression", expected: "sqrt(3)+sqrt(2)" }, difficulty: 4 },
    { title: r`Comparer deux fractions algébriques pour $x > 0$`, prompt: r`Pour tout réel $x > 0$, laquelle des inégalités suivantes est vraie ?`, type: "qcm", options: [r`$\frac{x}{x+1} > \frac{x+1}{x+2}$`, r`$\frac{x}{x+1} < \frac{x+1}{x+2}$`, r`$\frac{x}{x+1} = \frac{x+1}{x+2}$`, r`Aucune de ces trois inégalités n'est vraie pour tout $x > 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Compter des nombres irrationnels`, prompt: r`Parmi les six nombres suivants, combien sont irrationnels ? (1) $\sqrt{12} - 2\sqrt{3}$ ; (2) $(\sqrt{5} - 1)(\sqrt{5} + 1)$ ; (3) $\frac{\sqrt{18}}{\sqrt{2}}$ ; (4) $\sqrt{2} + \sqrt{8}$ ; (5) $\frac{1}{\sqrt{2}}$ ; (6) $\sqrt{(2 - \sqrt{2})^2}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 5 },
    { title: r`Plus grand entier $n$ tel que $\sqrt{n} \le \sqrt{10} + \sqrt{2}$`, prompt: r`Quel est le plus grand entier naturel $n$ tel que $\sqrt{n} \le \sqrt{10} + \sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Encadrements de $2a+1$, $a-b$, $a^2$ et $ab$`, prompt: r`Pour tous réels $a$ et $b$ tels que $-1 \le a \le 2$ et $0 \le b \le 3$, lesquelles des affirmations suivantes sont vraies ?`, type: "multi", options: [r`$-1 \le 2a + 1 \le 5$`, r`$-3 \le a - b \le 2$`, r`$0 \le a^2 \le 4$`, r`$-2 \le ab \le 6$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
  ],
  "2nde-reels-p1-s0": [
    { title: r`Reconnaître un décimal non entier`, prompt: r`Parmi les quatre nombres suivants, lequel est un nombre décimal mais n'est pas un entier ?`, type: "qcm", options: [r`$\dfrac{7}{8}$`, r`$\dfrac{2}{3}$`, r`$-5$`, r`$\sqrt{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Écriture d'un décimal en puissance de dix`, prompt: r`Quelle écriture montre que le nombre $0{,}125$ est un nombre décimal, c'est-à-dire de la forme $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$ ?`, type: "qcm", options: [r`$\dfrac{125}{10^2}$`, r`$\dfrac{125}{10^3}$`, r`$\dfrac{125}{10^4}$`, r`$\dfrac{125}{10^5}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Symbole de l'ensemble des entiers relatifs`, prompt: r`Quel symbole désigne l'ensemble des entiers relatifs ? (On attend un symbole, comme $\mathbb{N}$ pour les entiers naturels.)`, type: "short", answer: { type: "short", accepted: ["Z", "mathbb Z", "l'ensemble Z"] }, difficulty: 1 },
    { title: r`Plus petit exposant pour écrire un décimal`, prompt: r`Quel est le plus petit entier naturel $n$ tel que l'on puisse écrire $0{,}04 = \dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Repérer les entiers naturels`, prompt: r`Parmi les quatre nombres suivants, lesquels sont des entiers naturels ?`, type: "multi", options: [r`$0$`, r`$-3$`, r`$\dfrac{12}{3}$`, r`$2{,}5$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Repérer les nombres rationnels`, prompt: r`Parmi les quatre nombres suivants, lesquels sont des nombres rationnels ?`, type: "multi", options: [r`$\dfrac{5}{3}$`, r`$\sqrt{2}$`, r`$-0{,}25$`, r`$\pi$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Reconnaître un rationnel non décimal`, prompt: r`Parmi les quatre nombres suivants, lequel n'est pas un nombre décimal ?`, type: "qcm", options: [r`$\dfrac{3}{8}$`, r`$\dfrac{5}{6}$`, r`$\dfrac{7}{20}$`, r`$-\dfrac{9}{4}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Somme des chiffres d'une écriture décimale`, prompt: r`Écrire $\dfrac{9}{8}$ en écriture décimale. Quelle est la somme des chiffres de sa partie décimale (les chiffres situés après la virgule) ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Passer d'un décimal à une fraction irréductible`, prompt: r`Écrire le nombre décimal $0{,}36$ sous la forme d'une fraction irréductible $\dfrac{a}{b}$ avec $a \in \mathbb{Z}$, $b \in \mathbb{N}^*$ et $b > 0$.`, type: "expression", answer: { type: "expression", expected: "9/25", variable: "x" }, difficulty: 3 },
    { title: r`Identifier un irrationnel`, prompt: r`Parmi les quatre nombres suivants, lequel est un nombre irrationnel ?`, type: "qcm", options: [r`$\dfrac{22}{7}$`, r`$\sqrt{9}$`, r`$\pi$`, r`$-\dfrac{1}{3}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Pourquoi l'égalité $3a = 10^n$ est impossible`, prompt: r`Dans la démonstration que $\dfrac{1}{3}$ n'est pas décimal, on suppose par l'absurde que $\dfrac{1}{3} = \dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$, ce qui donne $3a = 10^n$. Pourquoi cette égalité est-elle impossible ?`, type: "qcm", options: [r`Parce que $a$ devrait être nul.`, r`Parce que $10^n$ est toujours pair.`, r`Parce que $3a$ est toujours négatif.`, r`Parce que $3$ divise $3a$, donc devrait diviser $10^n = 2^n \times 5^n$, ce qui est impossible.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Vrai ou faux sur l'emboîtement des ensembles`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Tout entier relatif est un nombre décimal.`, r`Tout nombre rationnel est un nombre décimal.`, r`Tout nombre décimal est un nombre rationnel.`, r`Tout nombre réel est un nombre rationnel.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Compter les fractions décimales entières`, prompt: r`Combien d'entiers relatifs $a$ sont tels que le nombre $\dfrac{a}{100}$ soit un entier compris entre $-5$ et $5$ (bornes incluses) ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 4 },
    { title: r`Plus petit ensemble contenant une fraction`, prompt: r`Quel est le plus petit ensemble, parmi $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{D}$ et $\mathbb{Q}$, auquel appartient le nombre $\dfrac{13}{7}$ ?`, type: "qcm", options: [r`$\mathbb{N}$`, r`$\mathbb{Z}$`, r`$\mathbb{D}$`, r`$\mathbb{Q}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus petit ensemble contenant $\sqrt{2}$`, prompt: r`Parmi les ensembles $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{D}$, $\mathbb{Q}$ et $\mathbb{R}$, quel est le plus petit ensemble contenant $\sqrt{2}$ ? (On attend un symbole ou un mot.)`, type: "short", answer: { type: "short", accepted: ["R", "mathbb R", "l'ensemble R", "reels", "les reels", "nombres reels"] }, difficulty: 4 },
    { title: r`Trouver la fraction décimale parmi quatre`, prompt: r`Parmi les quatre fractions suivantes, laquelle représente un nombre décimal ?`, type: "qcm", options: [r`$\dfrac{3}{14}$`, r`$\dfrac{5}{24}$`, r`$\dfrac{7}{40}$`, r`$\dfrac{11}{15}$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Compter les entiers dont le douzième est décimal`, prompt: r`Combien d'entiers $n$ tels que $1 \le n \le 60$ ont la propriété que $\dfrac{n}{12}$ est un nombre décimal ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 5 },
    { title: r`Opérations conservant le caractère décimal`, prompt: r`Parmi les opérations suivantes portant sur des nombres décimaux, lesquelles donnent toujours un nombre décimal ?`, type: "multi", options: [r`La somme de deux nombres décimaux.`, r`Le produit de deux nombres décimaux.`, r`Le quotient de deux nombres décimaux (avec un diviseur non nul).`, r`La différence de deux nombres décimaux.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Écriture fractionnaire d'une décimale périodique`, prompt: r`On considère le nombre $x = 0{,}121212\ldots$, dont l'écriture décimale se répète sans fin avec le bloc $12$. Montrer que $x$ est un nombre rationnel et donner sa fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "4/33", variable: "x" }, difficulty: 6 },
    { title: r`Somme de deux fractions et irréductibilité`, prompt: r`On pose $A = \dfrac{1}{2} + \dfrac{1}{7}$. Calculer $A$ et l'écrire sous la forme d'une fraction irréductible $\dfrac{a}{b}$ avec $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Donner la valeur de $a + b$.`, type: "numeric", answer: { type: "numeric", value: 23 }, difficulty: 6 },
  ],
  "2nde-reels-p1-s1": [
    { title: r`Traduire l'appartenance $\sqrt{2} \notin \mathbb{Q}$`, prompt: r`Que signifie l'affirmation $\sqrt{2} \notin \mathbb{Q}$ ?`, type: "qcm", options: [r`$\sqrt{2}$ n'est pas un entier.`, r`$\sqrt{2}$ n'est pas un nombre réel.`, r`$\sqrt{2}$ n'est pas un nombre rationnel.`, r`$\sqrt{2}$ est un nombre négatif.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nommer le raisonnement par contradiction`, prompt: r`Dans la démonstration du théorème $\sqrt{2} \notin \mathbb{Q}$, comment appelle-t-on le type de raisonnement qui consiste à supposer qu'une propriété est vraie pour en déduire une contradiction, ce qui prouve alors qu'elle est fausse ?`, type: "short", answer: { type: "short", accepted: ["absurde", "par l'absurde", "raisonnement par l'absurde"] }, difficulty: 1 },
    { title: r`Reste du carré d'un entier impair modulo 4`, prompt: r`Quel est le reste de la division euclidienne par $4$ du carré d'un entier impair ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Parité d'un entier dont le carré est pair`, prompt: r`Si le carré d'un entier $p$ est pair, que peut-on dire de $p$ ?`, type: "qcm", options: [r`$p$ est pair.`, r`$p$ est impair.`, r`$p$ est multiple de $4$.`, r`$p$ est nul.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Vrai ou faux sur les irrationnels et les décimales`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{2}$ est irrationnel.`, r`$\pi$ est rationnel.`, r`Tout nombre rationnel a un développement décimal périodique après un certain rang.`, r`Le développement décimal de $\sqrt{2}$ est périodique.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Développer le carré d'un entier impair`, prompt: r`Soit $n = 2k+1$ un entier impair, où $k \in \mathbb{Z}$. Développer $n^2$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "4*k^2+4*k+1", variable: "k" }, difficulty: 2 },
    { title: r`Écrire le carré de $7$ sous la forme $4K+1$`, prompt: r`Le carré d'un entier impair s'écrit $4K+1$ avec $K \in \mathbb{N}$. Pour l'entier impair $7$, calculer $7^2$, puis donner la valeur de $K$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Reconnaître une contraposée`, prompt: r`Quelle est la contraposée de l'implication « si $n$ est impair, alors $n^2$ est impair » ?`, type: "qcm", options: [r`Si $n^2$ est impair, alors $n$ est impair.`, r`Si $n^2$ est pair, alors $n$ est pair.`, r`Si $n$ est pair, alors $n^2$ est pair.`, r`Si $n^2$ est pair, alors $n$ est impair.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Compter les racines irrationnelles`, prompt: r`Parmi les entiers $n$ tels que $2 \le n \le 9$, combien ont la propriété que $\sqrt{n}$ est un nombre irrationnel ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Reconnaître des racines rationnelles`, prompt: r`Parmi les quatre nombres suivants, lesquels sont des nombres rationnels ?`, type: "multi", options: [r`$\sqrt{4}$`, r`$\sqrt{5}$`, r`$\dfrac{\sqrt{2}}{2}$`, r`$\sqrt{0{,}25}$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Pourquoi la preuve échoue-t-elle pour $\sqrt{4}$`, prompt: r`Pourquoi la démonstration de l'irrationalité de $\sqrt{2}$ ne fonctionne-t-elle pas avec $\sqrt{4}$ ?`, type: "qcm", options: [r`Parce que $4$ est pair, donc la parité ne s'applique pas.`, r`Parce que $\sqrt{4}$ n'existe pas.`, r`Parce que $p$ et $q$ ne peuvent jamais être premiers entre eux.`, r`Parce que $4$ est un carré parfait : $\sqrt{4} = 2$ est rationnel, et l'égalité $p^2 = 4q^2$ donne $p = 2q$ sans forcer $q$ à être pair.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Adapter la démonstration à $\sqrt{3}$`, prompt: r`On veut démontrer que $\sqrt{3}$ est irrationnel. On suppose $\sqrt{3} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p, q$ premiers entre eux. En élevant au carré, on obtient $p^2 = 3q^2$, puis on écrit $p = 3k$. Exprimer $q^2$ en fonction de $k$.`, type: "expression", answer: { type: "expression", expected: "3*k^2", variable: "k" }, difficulty: 3 },
    { title: r`Nommer deux entiers de PGCD égal à $1$`, prompt: r`Comment appelle-t-on deux entiers relatifs dont le plus grand commun diviseur est égal à $1$ ?`, type: "short", answer: { type: "short", accepted: ["premiers entre eux", "premiers entre-eux"] }, difficulty: 4 },
    { title: r`Décimale d'une écriture périodique`, prompt: r`Le nombre $\dfrac{3}{11}$ a pour écriture décimale $0{,}272727\ldots$, de période $27$. Quelle est sa $25^\text{e}$ décimale (en partant de la première décimale après la virgule) ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Repérer les étapes de la démonstration`, prompt: r`Dans la démonstration de l'irrationalité de $\sqrt{2}$ donnée dans le cours, quelles étapes sont utilisées ?`, type: "multi", options: [r`Élever au carré l'égalité $\sqrt{2} = \dfrac{p}{q}$ pour obtenir $p^2 = 2q^2$.`, r`Utiliser le fait que le carré d'un entier impair est impair.`, r`Conclure que $p$ et $q$ sont tous deux pairs, ce qui contredit le fait qu'ils sont premiers entre eux.`, r`Vérifier que $\sqrt{2} \approx 1{,}414$ n'est pas un entier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Cent millième décimale de $\frac{1}{7}$`, prompt: r`Le nombre $\dfrac{1}{7}$ a pour écriture décimale $0{,}142857142857\ldots$, de période $6$. Quelle est sa $100^\text{e}$ décimale (en partant de la première décimale après la virgule) ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Compléter la démonstration pour $\sqrt{3}$`, prompt: r`On veut adapter la démonstration au nombre $\sqrt{3}$. On suppose par l'absurde que $\sqrt{3} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p, q$ premiers entre eux. On obtient $p^2 = 3q^2$, et on admet que si $3$ divise $p^2$, alors $3$ divise $p$. Quelle suite de déductions conduit à une contradiction ?`, type: "qcm", options: [r`On écrit $p = 3k$ ; on obtient $q^2 = 9k^2$, donc $q$ est multiple de $9$, sans autre contradiction.`, r`On écrit $p = 3k$ ; alors $9k^2 = 3q^2$, donc $q^2 = 3k^2$ ; ainsi $3$ divise $q^2$, donc $3$ divise $q$, et $p, q$ sont tous deux divisibles par $3$, ce qui contredit qu'ils sont premiers entre eux.`, r`On écrit $p = 3k$ ; alors $q^2 = 3p^2$, donc $q$ est pair, ce qui contredit la parité de $p$.`, r`Il n'y a pas de contradiction : $\sqrt{3}$ est un nombre rationnel.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Classer des racines et $\pi$`, prompt: r`Parmi les quatre nombres suivants, lesquels sont des nombres irrationnels ?`, type: "multi", options: [r`$\sqrt{\dfrac{9}{4}}$`, r`$\sqrt{\dfrac{2}{9}}$`, r`$\sqrt{0{,}01}$`, r`$\pi$`], answer: { type: "multi", correct: [1, 3] }, difficulty: 5 },
    { title: r`Compter les racines rationnelles jusqu'à 100`, prompt: r`Combien d'entiers $n$ tels que $1 \le n \le 100$ ont la propriété que $\sqrt{n}$ est un nombre rationnel ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
    { title: r`Repérer la phrase manquante dans une démonstration`, prompt: r`Un élève rédige : « Supposons que $\sqrt{2} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p, q$ premiers entre eux. Alors $p^2 = 2q^2$, donc $p$ est pair : $p = 2p'$. On en déduit $q^2 = 2p'^2$, donc $q$ est pair. Ainsi $p$ et $q$ sont tous deux pairs, donc $\sqrt{2}$ n'est pas rationnel. » Quelle phrase faudrait-il ajouter pour que la conclusion soit rigoureuse ?`, type: "qcm", options: [r`Il ne manque rien : la démonstration est complète.`, r`Il faudrait ajouter : « Donc $p$ et $q$ sont égaux. »`, r`Il faudrait ajouter : « Donc $\sqrt{2}$ est un entier. »`, r`Il faudrait ajouter que cela contredit l'hypothèse que $p$ et $q$ sont premiers entre eux, donc que l'hypothèse est fausse.`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-reels-p2-s0": [
    { title: r`Caractère total de l'ordre des réels`, prompt: r`Pour tous réels $x$ et $y$, quelle affirmation est toujours vraie ?`, type: "qcm", options: [r`$x \le y$ et $y \le x$`, r`$x \le y$ ou $y \le x$`, r`$x \le y$ et $x \ge y$`, r`$x < y$ ou $x > y$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Ajouter un même nombre aux deux membres`, prompt: r`Si $a \le b$, quelle inégalité obtient-on en ajoutant $-3$ aux deux membres ?`, type: "qcm", options: [r`$a - 3 \le b - 3$`, r`$a - 3 \ge b - 3$`, r`$a - 3 < b - 3$`, r`$a + 3 \ge b + 3$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Multiplier une inégalité par un nombre positif`, prompt: r`Si $a \le b$, quelle inégalité obtient-on en multipliant les deux membres par $4$ ?`, type: "qcm", options: [r`$4a \ge 4b$`, r`$4a = 4b$`, r`$a + 4 \ge b + 4$`, r`$4a \le 4b$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Règles de compatibilité de l'ordre avec la multiplication`, prompt: r`Cocher toutes les inégalités vraies.`, type: "multi", options: [r`Si $a \le b$ et $c < 0$, alors $ac \ge bc$`, r`Si $a \le b$ et $c < 0$, alors $ac \le bc$`, r`Si $a \le b$ et $c \ge 0$, alors $ac \le bc$`, r`Si $a \le b$ et $c = 0$, alors $ac = bc$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Position relative sur la droite réelle orientée`, prompt: r`Compléter : $x \le y$ signifie que $x$ est situé à ... de $y$ sur la droite réelle orientée. Donner le mot attendu.`, type: "short", answer: { type: "short", accepted: ["gauche", "à gauche"] }, difficulty: 2 },
    { title: r`Additionner deux inégalités de même sens`, prompt: r`On sait que $-2 \le x \le 3$ et $1 \le y \le 4$. Que peut-on dire de $x + y$ ?`, type: "qcm", options: [r`$-1 \le x+y \le 7$`, r`$-1 < x+y < 7$`, r`$1 \le x+y \le 7$`, r`$-2 \le x+y \le 12$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Opérations qui conservent ou renversent l'ordre`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $a \le b$, alors $a - 5 \le b - 5$`, r`Si $a \le b$, alors $-2a \le -2b$`, r`Si $a \le b$, alors $\frac{a}{3} \le \frac{b}{3}$`, r`Si $a \le b$, alors $-a \le -b$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Écart entre deux expressions affines`, prompt: r`Soit $a$ et $b$ deux réels tels que $a \le b$. On pose $A = 3a - 1$ et $B = 3b - 1$. Si $b - a = 4$, combien vaut $B - A$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Repérer un contre-exemple à une multiplication fausse`, prompt: r`Léa affirme : « Si $a \le b$, alors $-3a \le -3b$. » Quel contre-exemple invalide son affirmation ?`, type: "qcm", options: [r`$a = 2$, $b = 1$`, r`$a = -1$, $b = -2$`, r`$a = 1$, $b = 2$`, r`$a = 1$, $b = 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Maximum d'une somme encadrée`, prompt: r`On sait que $2 \le a \le 5$ et $-3 \le b \le -1$. Quelle est la plus grande valeur possible de $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Inégalité stricte multipliée par un nombre négatif`, prompt: r`Soit $a < b$ et $c < 0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$ac \le bc$`, r`$ac < bc$`, r`$ac > bc$`, r`$ac = bc$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Vraies règles de compatibilité de l'ordre`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $a \le b$ et $c \le d$, alors $a + c \le b + d$`, r`Si $a \le b$ et $c \le d$, alors $a - c \le b - d$`, r`Si $a \le b$, alors $a + c \le b + c$ pour tout réel $c$`, r`Si $a \le b$ et $c \ge 0$, alors $ac \le bc$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Plus grand entier multipliant sans renverser l'ordre`, prompt: r`Soit $a \le b$. On multiplie les deux membres par un entier $m$, puis on ajoute $5$. Pour que l'inégalité $ma + 5 \ge mb + 5$ soit vraie pour tous réels $a \le b$, quel est le plus grand entier $m$ possible ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 4 },
    { title: r`Factorisation dans la démonstration de la compatibilité`, prompt: r`Pour démontrer que si $a \le b$ et $c \ge 0$ alors $ac \le bc$, on calcule $bc - ac$. Quelle factorisation obtient-on ?`, type: "qcm", options: [r`$(b-a)c$`, r`$(a-b)c$`, r`$(b+a)c$`, r`$(b-a)+c$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Plus petite valeur d'une expression affine`, prompt: r`Soit $x$ un réel tel que $-4 \le x \le 1$. On pose $A = 2x + 3$. Quelle est la plus petite valeur possible de $A$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 4 },
    { title: r`Condition nécessaire et suffisante pour renverser l'ordre`, prompt: r`Soit $a < b$. On veut que $ac > bc$. Quelle condition sur $c$ est nécessaire et suffisante ?`, type: "qcm", options: [r`$c > 0$`, r`$c < 0$`, r`$c \ge 0$`, r`$c = 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Synthèse sur les propriétés de l'ordre`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Pour tous réels $x, y$, $x \le y$ ou $y \le x$`, r`Si $a \le b$ et $c < 0$, alors $ac > bc$`, r`Si $a \le b$, alors $a + c = b + c$ si et seulement si $a = b$`, r`Si $a \le b$ et $c \le d$, alors $a + d \le b + c$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 5 },
    { title: r`Écart entre deux combinaisons linéaires`, prompt: r`Soit $x \le y$. On pose $A = -2x + 3y$ et $B = 3x - 2y$. Si $y - x = 5$, combien vaut $B - A$ ?`, type: "numeric", answer: { type: "numeric", value: -25 }, difficulty: 5 },
    { title: r`Inégalité toujours vraie pour deux encadrements`, prompt: r`Soit $a \le b$ et $c \le d$. Laquelle des inégalités suivantes est toujours vraie ?`, type: "qcm", options: [r`$a - c \le b - d$`, r`$a + c \le b + d$`, r`$ac \le bd$`, r`$a - d \ge b - c$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Maximum d'une expression affine à coefficient négatif`, prompt: r`Soit $x$ un réel tel que $-2 \le x \le 5$. On pose $A = -3x + 4$. Quelle est la plus grande valeur possible de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
  ],
  "2nde-reels-p2-s1": [
    { title: r`Retrancher un même nombre aux deux membres`, prompt: r`Si $a \le b$, quelle inégalité obtient-on en retranchant $5$ aux deux membres ?`, type: "qcm", options: [r`$a - 5 \le b - 5$`, r`$a - 5 \ge b - 5$`, r`$5 - a \le 5 - b$`, r`$a - 5 > b - 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Effet de l'opposition sur une inégalité`, prompt: r`Si $a \le b$, alors :`, type: "qcm", options: [r`$-a \le -b$`, r`$-a < -b$`, r`$-a = -b$`, r`$-a \ge -b$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Vérifier une inégalité avec $5 - a$`, prompt: r`Si $a \le b$, l'inégalité $5 - a \le 5 - b$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Affirmations vraies sur la soustraction et l'opposition`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $a \le b$, alors $a - 3 \le b - 3$`, r`Si $a \le b$, alors $-a \ge -b$`, r`Si $a \le b$, alors $a - 3 \ge b - 3$`, r`Si $a \le b$, alors $3 - a \ge 3 - b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 1 },
    { title: r`Écart entre $a - d$ et $b - c$`, prompt: r`On sait que $a \le b$ et $c \le d$. On pose $A = a - d$ et $B = b - c$. Si $b - a = 2$ et $d - c = 5$, combien vaut $B - A$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Soustraire membre à membre dans le bon ordre`, prompt: r`On sait que $2 \le x \le 6$ et $-1 \le y \le 3$. Quelle inégalité obtient-on pour $x - y$ ?`, type: "qcm", options: [r`$2 - 3 \le x - y \le 6 - (-1)$`, r`$2 - (-1) \le x - y \le 6 - 3$`, r`$2 + (-1) \le x - y \le 6 + 3$`, r`$2 - 3 \ge x - y \ge 6 - (-1)$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Inégalités vraies avec des nombres et des lettres`, prompt: r`Cocher toutes les inégalités vraies.`, type: "multi", options: [r`$3 - 4 \le 5 - 1$`, r`$3 - 1 \le 5 - 4$`, r`Si $a \le b$ et $c \le d$, alors $a - d \le b - c$`, r`Si $a \le b$ et $c \le d$, alors $a - c \le b - d$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus grand entier décrit par l'opposé`, prompt: r`Soit $x$ un réel tel que $-3 \le x \le 4$. Quel est le plus grand entier appartenant à l'intervalle décrit par $-x$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Repérer l'erreur dans une soustraction d'inégalités`, prompt: r`Un élève écrit : « $5 \le 8$ et $2 \le 6$, donc $5 - 2 \le 8 - 6$. » Quelle est l'erreur commise ?`, type: "qcm", options: [r`Il a soustrait des inégalités de même sens, ce qui est interdit ; la bonne inégalité est $5 - 6 \le 8 - 2$`, r`Aucune erreur, car on peut toujours soustraire deux inégalités de même sens`, r`Il fallait multiplier les deux inégalités`, r`Il fallait écrire $5 - 2 \ge 8 - 6$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minimum d'une différence encadrée`, prompt: r`On sait que $-2 \le a \le 5$ et $-1 \le b \le 3$. Quel est le plus petit entier $m$ tel que $a - b \ge m$ pour tous ces $a$ et $b$ ?`, type: "numeric", answer: { type: "numeric", value: -5 }, difficulty: 3 },
    { title: r`Comparer $5 - a$ et $5 - b$`, prompt: r`Soit $a \le b$. Quelle inégalité est vraie ?`, type: "qcm", options: [r`$5 - a \le 5 - b$`, r`$a - 5 \ge b - 5$`, r`$5 - a \ge 5 - b$`, r`$-a \le -b$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Soustraction avec inégalités de sens opposés`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $a \le b$ et $c \ge d$, alors $a - c \le b - d$`, r`Si $a \le b$ et $c \le d$, alors $a - c \le b - d$`, r`Si $a \le b$, alors $-a \ge -b$`, r`Si $a \le b$, alors $a - c \le b - c$ pour tout réel $c$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Maximum d'une expression $2 - 3x$`, prompt: r`Soit $x$ un réel tel que $-1 \le x \le 3$. On pose $A = 2 - 3x$. Quelle est la plus grande valeur possible de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Encadrement d'une différence`, prompt: r`On sait que $-4 \le a \le 1$ et $2 \le b \le 5$. Quel encadrement obtient-on pour $a - b$ ?`, type: "qcm", options: [r`$-9 \le a - b \le -1$`, r`$-6 \le a - b \le -1$`, r`$-9 \le a - b \le 3$`, r`$-2 \le a - b \le 6$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Retrouver l'écart entre les seconds termes`, prompt: r`On sait que $a \le b$ et $c \le d$. On pose $A = a - d$ et $B = b - c$. Si $B - A = 13$ et $b - a = 5$, combien vaut $d - c$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Factoriser l'écart $(b-c)-(a-d)$`, prompt: r`Soit $a \le b$ et $c \le d$. On pose $\Delta = (b - c) - (a - d)$. Quelle est l'expression factorisée de $\Delta$ ?`, type: "qcm", options: [r`$(b-a) + (d-c)$`, r`$(b-a) - (d-c)$`, r`$(a-b) + (d-c)$`, r`$(b-a)(d-c)$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur la soustraction et l'opposition`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $a \le b$ et $c \le d$, alors $a - d \le b - c$`, r`Si $a \le b$, alors $b - a \ge 0$`, r`Si $a \le b$ et $c \le d$, alors $a - c \le b - d$`, r`Si $a \le b$, alors $-a \ge -b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Minimum d'une expression $4 - 2x$`, prompt: r`Soit $x$ un réel tel que $-3 \le x \le 2$. On pose $C = 4 - 2x$. Quelle est la plus petite valeur possible de $C$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Comparer $3 - 2a$ et $3 - 2b$`, prompt: r`Soit $a \le b$. On considère les nombres $A = 3 - 2a$ et $B = 3 - 2b$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A \le B$`, r`$A = B$`, r`$A \ge B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Valeur de $(a-d)-(b-c)$`, prompt: r`Soit $a \le b$ et $c \le d$. On pose $E = (a - d) - (b - c)$. Si $b - a = 3$ et $d - c = 5$, combien vaut $E$ ?`, type: "numeric", answer: { type: "numeric", value: -8 }, difficulty: 6 },
  ],
  "2nde-reels-p2-s2": [
    { title: r`Sens de l'inégalité après passage à l'inverse`, prompt: r`Si $0 < a \le b$, alors :`, type: "qcm", options: [r`$\frac{1}{a} \le \frac{1}{b}$`, r`$\frac{1}{b} \le \frac{1}{a}$`, r`$\frac{1}{a} < \frac{1}{b}$`, r`$\frac{1}{a} = \frac{1}{b}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Encadrement de l'inverse d'un réel positif`, prompt: r`On sait que $2 \le x \le 5$ avec $x > 0$. Quel encadrement obtient-on pour $\frac{1}{x}$ ?`, type: "qcm", options: [r`$\frac{1}{5} \le \frac{1}{x} \le \frac{1}{2}$`, r`$\frac{1}{2} \le \frac{1}{x} \le \frac{1}{5}$`, r`$2 \le \frac{1}{x} \le 5$`, r`$-5 \le \frac{1}{x} \le -2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Différence des inverses de deux nombres`, prompt: r`Si $0 < a \le b$ avec $a = 3$ et $b = 12$, combien vaut $\frac{1}{a} - \frac{1}{b}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Propriétés vraies de la fonction inverse sur les positifs`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$`, r`Si $0 < a \le b$, alors $\frac{1}{a} \le \frac{1}{b}$`, r`La fonction inverse est décroissante sur $]0\,;\,+\infty[$`, r`Si $a = b > 0$, alors $\frac{1}{a} = \frac{1}{b}$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 1 },
    { title: r`Plus petite fraction parmi quatre inverses`, prompt: r`Sachant que $3 < 5 < 7$, quel est le plus petit des nombres $\frac{1}{3}$, $\frac{1}{5}$, $\frac{1}{7}$ et $\frac{1}{2}$ ? Donner la fraction.`, type: "short", answer: { type: "short", accepted: ["1/7"] }, difficulty: 2 },
    { title: r`Inverses des réels d'un intervalle semi-ouvert`, prompt: r`L'ensemble des inverses des réels $x$ tels que $3 \le x < 8$ est :`, type: "qcm", options: [r`$]\frac{1}{8}\,;\,\frac{1}{3}]$`, r`$[\frac{1}{8}\,;\,\frac{1}{3}[$`, r`$[\frac{1}{3}\,;\,\frac{1}{8}[$`, r`$]3\,;\,8[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Comparer des inverses de nombres positifs`, prompt: r`Cocher toutes les inégalités vraies.`, type: "multi", options: [r`$\frac{1}{4} \ge \frac{1}{9}$`, r`$\frac{1}{0{,}5} \le \frac{1}{0{,}2}$`, r`$\frac{1}{3} \le \frac{1}{6}$`, r`$\frac{1}{10} \le \frac{1}{7}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Plus petit entier décrit par un inverse`, prompt: r`Soit $x$ un réel tel que $0 < x \le 4$. Quel est le plus petit entier appartenant à l'intervalle décrit par $\frac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Contre-exemple à l'inversion sans condition de signe`, prompt: r`L'affirmation « Si $a \le b$ avec $a \neq 0$ et $b \neq 0$, alors $\frac{1}{b} \le \frac{1}{a}$ » est fausse. Quel contre-exemple la contredit ?`, type: "qcm", options: [r`$a = 2$, $b = 4$`, r`$a = -2$, $b = 1$`, r`$a = 1$, $b = 2$`, r`$a = 3$, $b = 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Différence des inverses à partir du produit et de l'écart`, prompt: r`Soit $a$ et $b$ deux réels tels que $0 < a \le b$. On pose $D = \frac{1}{a} - \frac{1}{b}$. Si $b - a = 6$ et $ab = 12$, combien vaut $D$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Factorisation de la différence des inverses`, prompt: r`Pour montrer que si $0 < a \le b$ alors $\frac{1}{b} \le \frac{1}{a}$, on étudie $\frac{1}{a} - \frac{1}{b}$. Quelle expression obtient-on ?`, type: "qcm", options: [r`$\frac{b-a}{ab}$`, r`$\frac{a-b}{ab}$`, r`$\frac{b-a}{a+b}$`, r`$\frac{ab}{b-a}$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés de l'inverse sur les réels strictement positifs`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$`, r`Si $0 < a < b$, alors $\frac{1}{b} < \frac{1}{a}$`, r`Si $0 < a \le b$, alors $\frac{1}{a} - \frac{1}{b} = \frac{b-a}{ab}$`, r`Si $0 < a \le b$, alors $\frac{1}{a} \le \frac{1}{b}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Minimum d'une expression avec inverse`, prompt: r`Soit $x$ un réel tel que $0 < x \le 5$. On pose $A = \frac{1}{x} + 2$. Quelle est la plus petite valeur possible de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 2.2 }, difficulty: 4 },
    { title: r`Inverser une inégalité entre inverses`, prompt: r`Sachant que $0 < \frac{1}{a} \le \frac{1}{b}$, quelle inégalité peut-on en déduire pour $a$ et $b$ ?`, type: "qcm", options: [r`$a \le b$`, r`$a \ge b$`, r`$a = b$`, r`$ab \le 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver le produit à partir de la différence des inverses`, prompt: r`Soit $a$ et $b$ deux réels tels que $0 < a \le b$, $b - a = 3$ et $\frac{1}{a} - \frac{1}{b} = \frac{1}{2}$. Combien vaut le produit $ab$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Comparer quatre nombres entre 0 et 1`, prompt: r`Soit $0 < a < b < 1$. Parmi les nombres suivants, lequel est le plus grand ?`, type: "qcm", options: [r`$\frac{1}{a}$`, r`$\frac{1}{b}$`, r`$a$`, r`$b$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Synthèse sur l'inverse et le quotient`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$`, r`Si $0 < a \le b$, alors $\frac{1}{a} \le \frac{1}{b}$`, r`Si $0 < a \le b$, alors $\frac{a}{b} \le 1$`, r`Si $0 < a \le b$, alors $\frac{1}{a} - \frac{1}{b} \ge 0$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Minimum de $\frac{3}{x} - 1$`, prompt: r`Soit $x$ un réel tel que $0 < x \le 2$. On pose $A = \frac{3}{x} - 1$. Quelle est la plus petite valeur possible de $A$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Comparer $\frac{k}{a}$ et $\frac{k}{b}$ pour $k > 0$`, prompt: r`Soit $0 < a \le b$ et $k > 0$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$\frac{k}{a} \le \frac{k}{b}$`, r`$\frac{k}{a} < \frac{k}{b}$`, r`$\frac{k}{a} \ge \frac{k}{b}$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
    { title: r`Retrouver l'écart à partir du produit et des inverses`, prompt: r`Soit $a$ et $b$ deux réels tels que $0 < a \le b$. On sait que $ab = 20$ et $\frac{1}{a} - \frac{1}{b} = \frac{1}{5}$. Combien vaut $b - a$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "2nde-reels-p2-s3": [
    { title: r`Équivalence entre carrés et valeurs absolues`, prompt: r`Pour tous réels $x$ et $y$, l'inégalité $x^2 \le y^2$ équivaut à :`, type: "qcm", options: [r`$|x| \le |y|$`, r`$x \le y$`, r`$x \ge y$`, r`$x^2 = y^2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Signe du carré d'un réel`, prompt: r`Pour tout réel $x$, le nombre $x^2$ est :`, type: "qcm", options: [r`strictement positif`, r`strictement négatif`, r`positif ou nul`, r`négatif ou nul`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Carré de deux réels positifs rangés dans l'ordre croissant`, prompt: r`Si $0 \le x \le y$, alors :`, type: "qcm", options: [r`$x^2 \ge y^2$`, r`$x^2 \le y^2$`, r`$x^2 = y^2$`, r`on ne peut pas comparer $x^2$ et $y^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Unique réel dont le carré est nul`, prompt: r`Quel réel $x$ vérifie $x^2 = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Affirmations vraies sur le carré d'un réel`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$x^2 \ge 0$ pour tout réel $x$`, r`$x^2 = 0$ si et seulement si $x = 0$`, r`$x^2 > 0$ pour tout réel $x$`, r`$(-3)^2 = 9$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Carré de deux réels négatifs rangés dans l'ordre croissant`, prompt: r`Si $x \le y \le 0$, alors :`, type: "qcm", options: [r`$x^2 \ge y^2$`, r`$x^2 \le y^2$`, r`$x^2 < y^2$`, r`$x^2 \le 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Encadrement du carré d'un réel négatif`, prompt: r`On sait que $-3 \le x \le -1$. Quel encadrement obtient-on pour $x^2$ ?`, type: "qcm", options: [r`$1 \le x^2 \le 9$`, r`$9 \le x^2 \le 1$`, r`$1 < x^2 < 9$`, r`$-9 \le x^2 \le -1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Maximum du carré sur un intervalle contenant zéro`, prompt: r`Soit $x$ un réel tel que $-2 \le x \le 3$. Quelle est la plus grande valeur possible de $x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Comparer des carrés de nombres de signes opposés`, prompt: r`Cocher toutes les inégalités vraies.`, type: "multi", options: [r`$(-4)^2 \ge 2^2$`, r`$(-1)^2 \le 2^2$`, r`$(-3)^2 \le (-5)^2$`, r`$0^2 \ge (-2)^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Solution négative d'une équation carrée`, prompt: r`Quel réel négatif ou nul vérifie $x^2 = 16$ ? Donner la réponse.`, type: "short", answer: { type: "short", accepted: ["-4"] }, difficulty: 3 },
    { title: r`Encadrement du carré d'un réel changeant de signe`, prompt: r`On sait que $-4 \le x \le 2$. Quel encadrement obtient-on pour $x^2$ ?`, type: "qcm", options: [r`$0 \le x^2 \le 4$`, r`$16 \le x^2 \le 4$`, r`$0 \le x^2 \le 16$`, r`$-16 \le x^2 \le 16$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimum du carré sur un intervalle contenant zéro`, prompt: r`Soit $x$ un réel tel que $-2 \le x \le 5$. Quelle est la plus petite valeur possible de $x^2$ ?`, type: "qcm", options: [r`$4$`, r`$0$`, r`$5$`, r`$25$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Plus grand réel dont le carré est majoré`, prompt: r`Quel est le plus grand réel $x$ tel que $x^2 \le 9$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Réels $x$ et $y$ tels que $x^2 \le y^2$`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $x^2 \le y^2$, alors $|x| \le |y|$`, r`Si $|x| \le |y|$, alors $x^2 \le y^2$`, r`Si $x \le y$, alors $x^2 \le y^2$`, r`Si $x^2 \le y^2$, alors $x \le y$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Plus petit entier dont le carré dépasse 50`, prompt: r`Quel est le plus petit entier naturel $n$ tel que $n^2 \ge 50$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Maximum du carré d'un réel appartenant à un intervalle asymétrique`, prompt: r`Soit $x$ un réel tel que $-3 \le x \le 5$. On pose $A = x^2$. Quelle est la plus grande valeur possible de $A$ ?`, type: "qcm", options: [r`$9$`, r`$15$`, r`$25$`, r`$34$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Affirmation toujours vraie pour le carré d'un réel`, prompt: r`Pour tous réels $a$ et $b$, quelle affirmation est toujours vraie ?`, type: "qcm", options: [r`$a^2 \le b^2$ équivaut à $a \le b$`, r`$a^2 = b^2$ équivaut à $a = b$`, r`$a^2 > 0$ pour tout réel $a$`, r`$a^2 \ge 0$, avec égalité si et seulement si $a = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Synthèse sur le carré et le signe`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $0 \le x \le y$, alors $x^2 \le y^2$`, r`Si $x \le y \le 0$, alors $x^2 \ge y^2$`, r`Si $x^2 \le y^2$, alors $|x| \le |y|$`, r`Si $x \le y$, alors $x^2 \ge y^2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Nombre d'entiers dont le carré est inférieur ou égal à 4`, prompt: r`Soit $x$ un entier relatif tel que $-2 \le x \le 3$ et $x^2 \le 4$. Combien de valeurs de $x$ conviennent ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Somme de deux réels déterminés par leur carré et leur signe`, prompt: r`Soit $a$ et $b$ deux réels tels que $a^2 = 16$, $b^2 = 9$, $a \le 0$ et $b \ge 0$. Combien vaut $a + b$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
  ],
  "2nde-reels-p2-s4": [
    { title: r`Fondement de la méthode de comparaison`, prompt: r`Pour comparer deux réels $A$ et $B$, on étudie le signe de :`, type: "qcm", options: [r`$A + B$`, r`$A - B$`, r`$A \times B$`, r`$\frac{B}{A}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Traduction de l'inégalité par la différence`, prompt: r`Pour tous réels $A$ et $B$, l'inégalité $A \le B$ équivaut à :`, type: "qcm", options: [r`$A - B \ge 0$`, r`$A - B > 0$`, r`$A - B \le 0$`, r`$A - B = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Conclusion à partir d'une différence positive`, prompt: r`Si $A - B = 7$, alors :`, type: "qcm", options: [r`$A > B$`, r`$A < B$`, r`$A = B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Passer de $A - B$ à $B - A$`, prompt: r`On pose $D = A - B$. Si $D = -4$, combien vaut $B - A$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Égalité de deux réels par différence nulle`, prompt: r`Si $A - B = 0$, comment sont les réels $A$ et $B$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["égaux"] }, difficulty: 2 },
    { title: r`Comparer deux expressions affines de même coefficient directeur`, prompt: r`Pour tout réel $x$, on pose $A = 3x + 1$ et $B = 3x - 2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A < B$`, r`$A = B$`, r`$A > B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Comparer deux expressions affines de coefficient directeur négatif`, prompt: r`Pour tout réel $x$, on pose $A = -x + 3$ et $B = -x + 7$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A > B$`, r`$A < B$`, r`$A = B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer la différence de deux expressions affines`, prompt: r`On pose $A = 4x - 1$ et $B = 4x + 3$. Combien vaut $A - B$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Équivalences vraies pour comparer deux réels`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`$A \le B$ équivaut à $A - B \le 0$`, r`$A > B$ équivaut à $A - B > 0$`, r`$A = B$ équivaut à $A - B = 0$`, r`$A < B$ équivaut à $A - B \ge 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Différence de deux expressions avec des tiers`, prompt: r`Pour tout réel $x$, on pose $A = \frac{x}{3} + 1$ et $B = \frac{x}{3} + \frac{1}{2}$. Combien vaut $A - B$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 3 },
    { title: r`Comparer deux expressions du second degré`, prompt: r`Pour tout réel $x$, on pose $A = (x+1)^2$ et $B = x^2 + 2x + 3$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A > B$`, r`$A = B$`, r`on ne peut pas savoir`, r`$A < B$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Comparer deux quotients de même dénominateur`, prompt: r`Pour tout réel $x$, on pose $A = \frac{2x-1}{3}$ et $B = \frac{2x+5}{3}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A > B$`, r`$A < B$`, r`$A = B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer $B - A$ pour deux expressions affines`, prompt: r`On pose $A = 5x - 2$ et $B = 5x + 7$. Combien vaut $B - A$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Comparaisons de fractions justifiées par la différence`, prompt: r`Cocher toutes les comparaisons vraies.`, type: "multi", options: [r`$\frac{2}{3} > \frac{3}{5}$ car $\frac{2}{3} - \frac{3}{5} = \frac{1}{15} > 0$`, r`$\frac{5}{4} < \frac{6}{5}$ car $\frac{5}{4} - \frac{6}{5} = \frac{1}{20} > 0$`, r`$-\frac{2}{3} < -\frac{3}{4}$ car $-\frac{2}{3} - \left(-\frac{3}{4}\right) = \frac{1}{12} > 0$`, r`$\frac{7}{6} > \frac{8}{7}$ car $\frac{7}{6} - \frac{8}{7} = \frac{1}{42} > 0$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Différence de quotients de même dénominateur`, prompt: r`Pour tout réel $x$, on pose $A = \frac{3x+1}{4}$ et $B = \frac{3x-7}{4}$. Combien vaut $A - B$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Comparer deux inverses pour $x \ge 1$`, prompt: r`Soit $x$ un réel tel que $x \ge 1$. On pose $A = \frac{1}{x+1}$ et $B = \frac{1}{x}$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A > B$`, r`$A = B$`, r`$A < B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Comparer un produit développé et son développement`, prompt: r`Pour tout réel $x$, on pose $A = (x-1)(x+2)$ et $B = x^2 + x - 2$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$A > B$`, r`$A = B$`, r`$A < B$`, r`on ne peut pas savoir`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Portée de la méthode par la différence`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $A - B < 0$, alors $A < B$`, r`Si $A - B > 0$, alors $A > B$`, r`Si $A - B = 0$, alors $A = B$`, r`Tester quelques valeurs numériques suffit à comparer $A$ et $B$ pour tous les réels`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Plus grand entier vérifiant une inégalité du second degré`, prompt: r`Quel est le plus grand entier relatif $x$ tel que $(x+1)^2 \le x^2 + 3$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Produit par le dénominateur commun de la différence`, prompt: r`Soit $x$ un réel tel que $x \ge 1$. On pose $A = \frac{3}{x+1}$ et $B = \frac{3}{x+2}$. Combien vaut $(x+1)(x+2)(A-B)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "2nde-reels-p3-s0": [
    { title: r`Traduire un intervalle semi-ouvert par des inégalités`, prompt: r`Le nombre réel $x$ appartient à l'intervalle $[2\,;\,5[$ si et seulement si :`, type: "qcm", options: [r`$2 \le x \le 5$`, r`$2 \le x < 5$`, r`$2 < x \le 5$`, r`$2 < x < 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Une borne exclue par un crochet tourné vers l'extérieur`, prompt: r`Le réel $3$ appartient-il à l'intervalle $]3\,;\,+\infty[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Traduire $x \le -1$ par un intervalle`, prompt: r`L'ensemble des nombres réels $x$ tels que $x \le -1$ s'écrit :`, type: "qcm", options: [r`$[-1\,;\,+\infty[$`, r`$]-1\,;\,+\infty[$`, r`$]-\infty\,;\,-1]$`, r`$]-\infty\,;\,-1[$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Nombre de réels dans un intervalle réduit à un point`, prompt: r`Combien de nombres réels l'intervalle $[4\,;\,4]$ contient-il ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 1 },
    { title: r`Appartenance à une demi-droite fermée`, prompt: r`Le réel $-5$ appartient-il à l'intervalle $[-2\,;\,+\infty[$ ?`, type: "qcm", options: [r`Non, car $-5 < -2$.`, r`Oui, car $-5$ est un réel.`, r`Oui, car on peut écrire $-5 \le -2$.`, r`Oui, car l'intervalle $[-2\,;\,+\infty[$ contient tous les nombres négatifs.`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Cas $a = b$ : quelle égalité est vraie ?`, prompt: r`Soit $a$ un réel et $b = a$. Laquelle de ces égalités est vraie ?`, type: "qcm", options: [r`$[a\,;\,a] = \varnothing$`, r`$]a\,;\,a] = \{a\}$`, r`$]a\,;\,a[ = \{a\}$`, r`$]a\,;\,a[ = \varnothing$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Convention lorsque $a > b$`, prompt: r`On convient que, pour $a > b$, l'intervalle $[a\,;\,b]$ est vide. Pour $a = 3$ et $b = 1$, combien de nombres réels l'intervalle $[a\,;\,b]$ contient-il ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Reconnaître l'ensemble vide`, prompt: r`Lesquelles de ces écritures désignent l'ensemble vide ?`, type: "multi", options: [r`$[0\,;\,0]$`, r`$]0\,;\,0[$`, r`$[2\,;\,-1]$`, r`$]3\,;\,3]$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`L'intervalle $]-\infty\,;\,+\infty[$`, prompt: r`Quel ensemble de nombres réels l'intervalle $]-\infty\,;\,+\infty[$ désigne-t-il ?`, type: "short", answer: { type: "short", accepted: ["R", "l'ensemble des reels", "l'ensemble R"] }, difficulty: 3 },
    { title: r`Rôle d'un crochet tourné vers l'extérieur`, prompt: r`Parmi les nombres suivants, lequel n'appartient pas à l'intervalle $]-2\,;\,+\infty[$ ?`, type: "qcm", options: [r`$-2$`, r`$0$`, r`$5$`, r`$-1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Tester l'appartenance d'un réel à plusieurs intervalles`, prompt: r`Lesquels de ces intervalles contiennent le réel $-2$ ?`, type: "multi", options: [r`$]-\infty\,;\,-2]$`, r`$]-2\,;\,3]$`, r`$[-3\,;\,-1[$`, r`$[-2\,;\,-2[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Encadrement d'une borne pour contenir $0$ mais pas $1$`, prompt: r`On considère l'intervalle $I_a = ]-3\,;\,a]$. Pour que $I_a$ contienne $0$ mais ne contienne pas $1$, il faut et il suffit que :`, type: "qcm", options: [r`$0 \le a < 1$`, r`$0 < a \le 1$`, r`$a = 0$`, r`$0 \le a \le 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intervalle réduit à un singleton dépendant d'un paramètre`, prompt: r`Pour quelle valeur de $a$ l'intervalle $[a\,;\,2a-3]$ est-il réduit à un singleton ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Intervalle de bornes inversées`, prompt: r`On suppose $a > b$. Que vaut l'intervalle $]a\,;\,b]$ ? Répondre par « vide » ou par un intervalle.`, type: "short", answer: { type: "short", accepted: ["vide", "ensemble vide", "le vide"] }, difficulty: 4 },
    { title: r`Ne pas confondre $\varnothing$ et $\{0\}$`, prompt: r`Laquelle de ces affirmations est vraie ?`, type: "qcm", options: [r`$0 \in \varnothing$`, r`$\varnothing = \{0\}$`, r`$\{0\} \subset \varnothing$`, r`$0 \notin \varnothing$ et $\{0\} \neq \varnothing$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Valeur minimale pour qu'un intervalle ne soit pas vide`, prompt: r`Pour quelle valeur minimale de $a$ l'intervalle $[a-1\,;\,2a+1]$ est-il non vide ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Vrai ou faux sur les cas limites`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $a$, $[a\,;\,a] = \{a\}$.`, r`Si $a > b$, alors $]a\,;\,b[ = \varnothing$.`, r`Le réel $0$ n'appartient à aucun intervalle de $\mathbb{R}$.`, r`Ni $+\infty$ ni $-\infty$ n'appartiennent à un intervalle de $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Compter les paramètres entiers donnant un singleton`, prompt: r`Combien y a-t-il d'entiers $m$ tels que l'intervalle $[m\,;\,2m-1]$ contienne exactement un nombre réel ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Nombre d'entiers dans un intervalle de longueur $2$`, prompt: r`Soit $a$ un réel. L'intervalle $[a-1\,;\,a+1]$ contient exactement deux nombres entiers si et seulement si :`, type: "qcm", options: [r`$a$ est un entier relatif.`, r`$a$ n'est pas un entier relatif.`, r`$a \ge 2$.`, r`$a = 0$.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Intervalle $[a^2\,;\,a]$ non vide`, prompt: r`Pour quels nombres réels $a$ l'intervalle $[a^2\,;\,a]$ est-il non vide ?`, type: "qcm", options: [r`$a \le 0$ ou $a \ge 1$`, r`$0 < a < 1$`, r`$a \le 1$`, r`$0 \le a \le 1$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-reels-p3-s1": [
    { title: r`Intersection directe de deux intervalles fermés`, prompt: r`L'intersection $[1\,;\,4] \cap [2\,;\,6]$ est égale à :`, type: "qcm", options: [r`$[2\,;\,4]$`, r`$[1\,;\,6]$`, r`$]2\,;\,4[$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Réunion directe de deux intervalles fermés`, prompt: r`La réunion $[1\,;\,4] \cup [2\,;\,6]$ est égale à :`, type: "qcm", options: [r`$[2\,;\,4]$`, r`$[1\,;\,2] \cup [4\,;\,6]$`, r`$[1\,;\,6]$`, r`$\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Intersection vide à cause d'une borne exclue`, prompt: r`Que vaut l'intersection $[-3\,;\,1[ \cap [1\,;\,4]$ ? Répondre par « vide » ou par un intervalle.`, type: "short", answer: { type: "short", accepted: ["vide", "ensemble vide", "le vide"] }, difficulty: 1 },
    { title: r`Intersection réduite à un point`, prompt: r`L'intersection des intervalles $[0\,;\,2]$ et $[2\,;\,5]$ est réduite à un singleton. Quel est l'unique réel qu'elle contient ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Réunion de deux intervalles qui se touchent`, prompt: r`La réunion $[2\,;\,4] \cup [4\,;\,6]$ est égale à :`, type: "qcm", options: [r`$]2\,;\,6[$`, r`$[2\,;\,6]$`, r`$\{4\}$`, r`$[2\,;\,4] \cap [4\,;\,6]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Vrai ou faux sur des Intersections et réunions`, prompt: r`Lesquelles de ces égalités sont vraies ?`, type: "multi", options: [r`$]-\infty\,;\,2] \cap [0\,;\,+\infty[ = [0\,;\,2]$`, r`$]-\infty\,;\,1[ \cup [1\,;\,+\infty[ = \mathbb{R}$`, r`$]-\infty\,;\,0] \cap ]0\,;\,+\infty[ = \varnothing$`, r`$]-\infty\,;\,2[ \cup ]2\,;\,+\infty[ = \mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Intersections vides`, prompt: r`Lesquelles de ces intersections sont vides ?`, type: "multi", options: [r`$[1\,;\,3] \cap [4\,;\,6]$`, r`$]-2\,;\,1] \cap [1\,;\,5[$`, r`$[0\,;\,1[ \cap [1\,;\,2]$`, r`$]-\infty\,;\,0] \cap [0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Deux demi-droites dont la réunion est $\mathbb{R}$`, prompt: r`La réunion $]-\infty\,;\,3[ \cup ]1\,;\,+\infty[$ est égale à :`, type: "qcm", options: [r`$\mathbb{R}$`, r`$]1\,;\,3[$`, r`$]-\infty\,;\,1[ \cup ]3\,;\,+\infty[$`, r`$\varnothing$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Le mot de liaison de l'intersection`, prompt: r`Soient $I$ et $J$ deux intervalles. Le réel $x$ appartient à l'intersection $I \cap J$ si et seulement si $x \in I$ ...... $x \in J$. Quel mot de liaison complète cette définition ?`, type: "short", answer: { type: "short", accepted: ["et"] }, difficulty: 3 },
    { title: r`Une réunion qui n'est pas un intervalle`, prompt: r`Que peut-on dire de l'ensemble $[0\,;\,2] \cup [3\,;\,5]$ ?`, type: "qcm", options: [r`$[0\,;\,2] \cup [3\,;\,5] = [0\,;\,5]$`, r`$[0\,;\,2] \cup [3\,;\,5] = \varnothing$`, r`$[0\,;\,2] \cup [3\,;\,5] = ]2\,;\,3[$`, r`$[0\,;\,2] \cup [3\,;\,5]$ n'est pas un intervalle, car le réel $2{,}5$ n'appartient ni à l'un ni à l'autre`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Intersection et réunion de deux intervalles semi-ouverts`, prompt: r`Soient $I = [-4\,;\,2[$ et $J = ]-1\,;\,6]$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$I \cap J = ]-1\,;\,2[$`, r`$I \cup J = [-4\,;\,6]$`, r`$I \cap J = [-1\,;\,2[$`, r`$I \cup J = ]-4\,;\,6]$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Compter les entiers d'une intersection`, prompt: r`Combien de nombres entiers contient l'intersection $]-2\,;\,3] \cap [3\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Intersection d'un intervalle semi-ouvert et d'une demi-droite`, prompt: r`Combien de nombres entiers contient l'intersection $]0\,;\,4] \cap [2\,;\,+\infty[$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Borne incluse dans la réunion seulement`, prompt: r`On considère $I = [1\,;\,4[$ et $J = [4\,;\,7]$. Le réel $4$ appartient-il à la réunion $I \cup J$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Intersection vide aux bornes opposées`, prompt: r`On considère $I = ]-1\,;\,2[$ et $J = [2\,;\,5]$. Que vaut l'intersection $I \cap J$ ?`, type: "qcm", options: [r`$\{2\}$`, r`$]-1\,;\,2]$`, r`$\varnothing$`, r`$]-1\,;\,5]$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Paramètre pour une intersection réduite à un point`, prompt: r`On considère $I = [1\,;\,3]$ et $J_a = [a\,;\,+\infty[$, où $a$ est un réel. Pour quelle valeur de $a$ l'intersection $I \cap J_a$ est-elle réduite au singleton $\{3\}$ ?`, type: "qcm", options: [r`$a = 1$`, r`$a = 2$`, r`$a = 3$`, r`$a = 4$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Règles sur les bornes d'une intersection et d'une réunion`, prompt: r`Soient $I$ et $J$ deux intervalles de $\mathbb{R}$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Une borne appartient à $I \cap J$ si et seulement si elle appartient à $I$ et à $J$.`, r`Pour la réunion $I \cup J$, une borne est incluse dès qu'elle est incluse dans l'un au moins des deux intervalles.`, r`La réunion de deux intervalles est toujours un intervalle.`, r`$x \in I \cup J$ signifie que $x \in I$ ou $x \in J$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Paramètre pour une intersection réduite à un singleton`, prompt: r`On considère les intervalles $I = ]-\infty\,;\,2a]$ et $J = [a+1\,;\,+\infty[$, où $a$ est un réel. Pour quelle valeur de $a$ l'intersection $I \cap J$ est-elle réduite à un singleton ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Condition pour qu'un intervalle soit inclus dans un autre`, prompt: r`Pour quels nombres réels $a$ l'intersection $[a\,;\,a+2] \cap [0\,;\,3]$ est-elle égale à l'intervalle $[a\,;\,a+2]$ ?`, type: "qcm", options: [r`$0 \le a \le 1$`, r`$a \ge 0$`, r`$a \le 1$`, r`$0 < a < 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Enchaîner intersection et réunion`, prompt: r`On pose $I = [0\,;\,4]$, $J = [2\,;\,6]$ et $K = [5\,;\,7]$. L'ensemble $I \cup (J \cap K)$ est égal à :`, type: "qcm", options: [r`$[0\,;\,6]$`, r`$[0\,;\,4] \cup [5\,;\,6]$`, r`$[2\,;\,6]$`, r`$[0\,;\,4] \cup [5\,;\,7]$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-reels-p3-s2": [
    { title: r`Pourquoi une réunion n'est pas un intervalle`, prompt: r`Pourquoi l'ensemble $[0\,;\,1] \cup [2\,;\,3]$ n'est-il pas un intervalle de $\mathbb{R}$ ?`, type: "qcm", options: [r`Parce qu'il contient $1$ et $2$ mais pas $1{,}5$, qui est compris entre eux.`, r`Parce qu'il est vide.`, r`Parce qu'il ne contient pas $0$.`, r`Parce qu'il contient une infinité de réels.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Borne de l'ensemble solution d'une inéquation`, prompt: r`L'ensemble des solutions de l'inéquation $2x - 1 \le 3$ est de la forme $]-\infty\,;\,a]$. Quel est le réel $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Un ensemble fini est-il un intervalle ?`, prompt: r`L'ensemble $\{0\,;\,1\,;\,2\}$ est-il un intervalle de $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Compléter la caractérisation d'un intervalle`, prompt: r`On lit : « Un ensemble $I$ de réels est un intervalle si et seulement si, dès qu'il contient deux réels $x$ et $y$, il contient tout réel compris entre eux : c'est la propriété ...... trou. » Quel groupe de deux mots complète cette phrase ?`, type: "short", answer: { type: "short", accepted: ["sans trou"] }, difficulty: 1 },
    { title: r`Reconnaître un intervalle parmi quatre ensembles`, prompt: r`Parmi ces ensembles, lequel est un intervalle de $\mathbb{R}$ ?`, type: "qcm", options: [r`$\{0\,;\,1\}$`, r`$]0\,;\,1[ \cup ]1\,;\,2[$`, r`$]-\infty\,;\,0] \cup [1\,;\,+\infty[$`, r`$[-1\,;\,1]$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Inéquation linéaire et crochet`, prompt: r`L'ensemble des solutions de l'inéquation $3x + 2 > 0$ est :`, type: "qcm", options: [r`$\left[-\dfrac{2}{3}\,;\,+\infty\right[$`, r`$\left]-\infty\,;\,-\dfrac{2}{3}\right[$`, r`$\left]-\dfrac{2}{3}\,;\,+\infty\right[$`, r`$\left]-\infty\,;\,-\dfrac{2}{3}\right]$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Traduire un encadrement en intervalle`, prompt: r`L'ensemble $S = \{x \in \mathbb{R} \mid 1 \le x < 4\}$ s'écrit :`, type: "qcm", options: [r`$]1\,;\,4[$`, r`$[1\,;\,4[$`, r`$[1\,;\,4]$`, r`$]1\,;\,4]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Repérer les ensembles qui sont des intervalles`, prompt: r`Lesquels de ces ensembles sont des intervalles de $\mathbb{R}$ ?`, type: "multi", options: [r`$[2\,;\,+\infty[$`, r`$]-1\,;\,1[ \cup ]1\,;\,3]$`, r`$\{0\}$`, r`$]-\infty\,;\,0[ \cup ]0\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Compter les entiers solutions de $x^2 \le 9$`, prompt: r`Combien de nombres entiers sont solutions de l'inéquation $x^2 \le 9$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Deux intervalles qui se rejoignent`, prompt: r`On considère $S = [0\,;\,1] \cup [1\,;\,2]$. Cet ensemble est-il un intervalle de $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Inéquation produit et intervalle des solutions`, prompt: r`L'ensemble des solutions de l'inéquation $(x-1)(x+3) \le 0$ est :`, type: "qcm", options: [r`$[-3\,;\,1]$`, r`$]-\infty\,;\,-3] \cup [1\,;\,+\infty[$`, r`$[-1\,;\,3]$`, r`$]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inéquation $x^2 \ge 9$ : une réunion de deux intervalles`, prompt: r`L'ensemble des solutions de l'inéquation $x^2 \ge 9$ est :`, type: "qcm", options: [r`$[3\,;\,+\infty[$`, r`$[-3\,;\,3]$`, r`$]-\infty\,;\,-3] \cup [3\,;\,+\infty[$`, r`$]-\infty\,;\,-3[ \cup ]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compter les entiers solutions d'un produit strict`, prompt: r`Combien de nombres entiers appartiennent à l'ensemble des solutions de l'inéquation $(x-2)(x+1) < 0$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Vrai ou faux sur la propriété « sans trou »`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Un ensemble $I$ de réels est un intervalle si et seulement si, dès qu'il contient deux réels $x$ et $y$, il contient tout réel compris entre eux.`, r`L'ensemble $[0\,;\,1] \cup ]1\,;\,2]$ est un intervalle de $\mathbb{R}$.`, r`L'ensemble $\mathbb{Z}$ des nombres entiers relatifs est un intervalle de $\mathbb{R}$.`, r`Un intervalle de $\mathbb{R}$ qui contient $0$ et $2$ contient nécessairement le réel $1$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Inéquation quotient et valeur interdite`, prompt: r`L'ensemble des solutions de l'inéquation $\dfrac{x-2}{x+1} \ge 0$ est :`, type: "qcm", options: [r`$[2\,;\,+\infty[$`, r`$]-1\,;\,2]$`, r`$]-\infty\,;\,-1] \cup ]2\,;\,+\infty[$`, r`$]-\infty\,;\,-1[ \cup [2\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inéquation $x^2 \le 2x$`, prompt: r`On pose $S = \{x \in \mathbb{R} \mid x^2 \le 2x\}$. L'ensemble $S$ est égal à :`, type: "qcm", options: [r`$]-2\,;\,0]$`, r`$]-\infty\,;\,0] \cup [2\,;\,+\infty[$`, r`$[0\,;\,2]$`, r`$]0\,;\,2[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Inéquation $(x-1)^2 \le 4$`, prompt: r`L'ensemble des solutions de l'inéquation $(x-1)^2 \le 4$ est :`, type: "qcm", options: [r`$]-\infty\,;\,-1] \cup [3\,;\,+\infty[$`, r`$[-1\,;\,3]$`, r`$[-3\,;\,1]$`, r`$[1\,;\,3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Réunion d'intervalles accolés`, prompt: r`Un ensemble $S$ de réels est défini par $S = [0\,;\,2] \cup ]2\,;\,+\infty[$. Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$S = [0\,;\,+\infty[$`, r`$S$ est un intervalle de $\mathbb{R}$.`, r`$S = ]0\,;\,+\infty[$`, r`$S = [0\,;\,2] \cup [2\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Compter les entiers $n$ donnant exactement $5$ solutions entières`, prompt: r`Combien y a-t-il de nombres entiers $n$ tels que l'ensemble des solutions de l'inéquation $x^2 \le n$ contienne exactement $5$ nombres entiers ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Inéquation produit à trois facteurs`, prompt: r`L'ensemble des solutions de l'inéquation $(x+1)(x-2)(x-4) \le 0$ est :`, type: "qcm", options: [r`$[-1\,;\,2] \cup [4\,;\,+\infty[$`, r`$]-\infty\,;\,-1] \cup [2\,;\,4]$`, r`$]-\infty\,;\,-1] \cup [2\,;\,4[$`, r`$]-\infty\,;\,-1[ \cup ]2\,;\,4]$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-reels-p4-s0": [
    { title: r`Valeur absolue d'une expression avec racine carrée`, prompt: r`Quelle est la valeur exacte de $|1 - \sqrt{2}|$ ?`, type: "qcm", options: [r`$1 - \sqrt{2}$`, r`$\sqrt{2} - 1$`, r`$\sqrt{2} + 1$`, r`$0$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Produit de deux valeurs absolues`, prompt: r`Calculer $|-3| \times |7|$.`, type: "numeric", answer: { type: "numeric", value: 21 }, difficulty: 1 },
    { title: r`Supprimer une valeur absolue pour un réel négatif`, prompt: r`Soit $x$ un réel tel que $x < 0$. Exprimer $|x|$ sans valeur absolue, en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-x", variable: "x" }, difficulty: 1 },
    { title: r`Simplifier la racine carrée d'un carré`, prompt: r`Pour tout réel $x$, à quoi est égal $\sqrt{x^2}$ ?`, type: "qcm", options: [r`$x$`, r`$x^2$`, r`$|x|$`, r`$-x$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compter les entiers vérifiant une inégalité`, prompt: r`Combien d'entiers relatifs $x$ vérifient l'inégalité $|x| \le 3$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Valeur absolue d'une expression affine pour $x < 2$`, prompt: r`Soit $x$ un réel tel que $x < 2$. À quoi est égal $|x - 4|$ ?`, type: "qcm", options: [r`$4 - x$`, r`$x - 4$`, r`$x + 4$`, r`$-x - 4$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Compter les entiers d'une réunion d'intervalles`, prompt: r`Combien d'entiers relatifs $x$ tels que $-5 \le x \le 5$ vérifient l'inégalité $|x| \ge 3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Simplifier une valeur absolue avec un réel positif`, prompt: r`Soit $x$ un réel tel que $x \ge \frac{1}{2}$. Exprimer $|2x - 1|$ sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "2*x-1", variable: "x" }, difficulty: 2 },
    { title: r`Calculer avec un quotient et un produit`, prompt: r`Calculer $\left|\dfrac{-15}{3}\right| \times |-2|$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 3 },
    { title: r`Traduire $|x| \ge 5$`, prompt: r`Pour $r \ge 0$, l'inégalité $|x| \ge r$ équivaut à $x \le -r$ ou $x \ge r$. Pour $r = 5$, à quelle condition $x$ vérifie-t-il $|x| \ge 5$ ?`, type: "qcm", options: [r`$x \ge 5$`, r`$-5 \le x \le 5$`, r`$x \le -5$`, r`$x \le -5$ ou $x \ge 5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Compter les entiers solutions d'une inégalité`, prompt: r`Combien d'entiers relatifs $x$ vérifient l'inégalité $|3x - 2| \le 7$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Identifier une égalité vraie pour tous réels`, prompt: r`Parmi les quatre égalités suivantes, laquelle est vraie pour tous réels $x$ et $y$ ?`, type: "qcm", options: [r`$|xy| = |x|\,|y|$`, r`$|x + y| = |x| + |y|$`, r`$|x - y| = |x| - |y|$`, r`$|-x| = -|x|$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Simplifier une somme avec une valeur absolue`, prompt: r`Soit $x$ un réel tel que $x \le 3$. Simplifier l'expression $|x - 3| + x$.`, type: "expression", answer: { type: "expression", expected: "3", variable: "x" }, difficulty: 4 },
    { title: r`Compter des entiers vérifiant une inégalité décalée`, prompt: r`Combien d'entiers relatifs $x$ tels que $-4 \le x \le 6$ vérifient l'inégalité $|x - 1| \ge 2$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Résoudre $|x - 2| \le 4$`, prompt: r`Quel est l'ensemble des réels $x$ tels que $|x - 2| \le 4$ ?`, type: "qcm", options: [r`$[-6\,;\,2]$`, r`$[2\,;\,6]$`, r`$]-\infty\,;\,-2] \cup [6\,;\,+\infty[$`, r`$[-2\,;\,6]$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équation avec paramètre et solution unique`, prompt: r`Soit $m$ un réel. On suppose que l'équation $|x + 2| = m$ admet exactement une solution réelle $x$. Quelle est cette solution ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Produit de deux valeurs absolues conjuguées`, prompt: r`Calculer $|1 - \sqrt{2}| \times |1 + \sqrt{2}|$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 5 },
    { title: r`Simplifier une somme de valeurs absolues`, prompt: r`Soit $x$ un réel tel que $x \le 1$. Simplifier l'expression $|x - 2| + |x - 1|$ sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "3-2*x", variable: "x" }, difficulty: 5 },
    { title: r`Reconnaître les propriétés fondamentales`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$|x| \ge 0$ et $|x| = 0 \iff x = 0$`, r`$|xy| = |x|\,|y|$`, r`$\sqrt{x^2} = |x|$`, r`Il existe un réel $x$ tel que $|x| < 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Compter des solutions entières d'une somme de valeurs absolues`, prompt: r`Pour tout réel $x$, on pose $f(x) = |x - 1| + |x + 1|$. Combien d'entiers $x$ de l'intervalle $[-3\,;\,3]$ vérifient $f(x) = 4$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "2nde-reels-p4-s1": [
    { title: r`Reconnaître l'inégalité triangulaire`, prompt: r`Pour tous réels $x$ et $y$, quelle inégalité est toujours vraie ?`, type: "qcm", options: [r`$|x+y| \ge |x|+|y|$`, r`$|x+y| = |x|+|y|$`, r`$|x+y| \le |x|+|y|$`, r`$|x+y| \le \lvert |x|-|y| \rvert$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer une somme de valeurs absolues`, prompt: r`Pour $x = -2$ et $y = 7$, calculer $|x|+|y|$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 1 },
    { title: r`Cas d'égalité dans l'inégalité triangulaire`, prompt: r`Pour quels réels $x$ et $y$ a-t-on l'égalité $|x+y| = |x|+|y|$ ? Répondre par « même signe » si $xy \ge 0$, ou par « signes contraires » si $xy < 0$.`, type: "short", answer: { type: "short", accepted: ["même signe"] }, difficulty: 1 },
    { title: r`Inégalité stricte pour des réels de signes contraires`, prompt: r`Si $x$ et $y$ sont deux réels non nuls de signes contraires, alors :`, type: "qcm", options: [r`$|x+y| = |x|+|y|$`, r`$|x+y| > |x|+|y|$`, r`On ne peut rien affirmer`, r`$|x+y| < |x|+|y|$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Mesurer l'écart à l'égalité`, prompt: r`Pour $x = -4$ et $y = 7$, calculer $|x|+|y| - |x+y|$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Calculer l'écart entre les valeurs absolues`, prompt: r`Pour $x = 3$ et $y = -8$, calculer $\lvert |x|-|y| \rvert$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Tester l'égalité pour deux réels négatifs`, prompt: r`Vrai ou faux : pour $x = -4$ et $y = -6$, on a l'égalité $|x+y| = |x|+|y|$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 2 },
    { title: r`Majorer une somme avec des valeurs absolues bornées`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x| \le 3$ et $|y| \le 2$. Quelle est la plus grande valeur possible de $|x+y|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Valeur impossible pour une somme`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x| = 4$ et $|y| = 7$. Laquelle des valeurs suivantes est une valeur possible de $|x+y|$ ?`, type: "qcm", options: [r`$1$`, r`$3$`, r`$5$`, r`$8$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Minorer une différence de valeurs absolues`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x| = 7$ et $|y| = 3$. Quelle est la plus petite valeur possible de $|x-y|$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Repérer l'argument clé de la démonstration`, prompt: r`Dans la démonstration de l'inégalité triangulaire, on compare $(x+y)^2$ et $(|x|+|y|)^2$. Quelle inégalité permet de passer de $x^2+2xy+y^2$ à $x^2+2|x||y|+y^2$ ?`, type: "qcm", options: [r`$xy \le |xy| = |x|\,|y|$`, r`$xy \ge |xy| = |x|\,|y|$`, r`$xy = |xy|$ pour tous réels $x$ et $y$`, r`$xy \le -|xy|$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Majorer une expression linéaire`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x| \le 5$ et $|y| \le 3$. Quelle est la plus grande valeur possible de $|2x-y|$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 3 },
    { title: r`Retrouver $|x|+|y|$ connaissant la somme et la différence`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x+y| = 5$ et $|x-y| = 1$. Que vaut $|x|+|y|$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Reconnaître les inégalités du cours`, prompt: r`Pour tous réels $x$ et $y$, parmi les propositions suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$|x+y| \le |x|+|y|$`, r`$|x-y| \le |x|+|y|$`, r`$\lvert |x|-|y| \rvert \le |x-y|$`, r`$|x+y| = |x|+|y| \iff xy > 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Différence des carrés dans la démonstration`, prompt: r`Pour $x = 2$ et $y = -5$, calculer $(|x|+|y|)^2 - (x+y)^2$.`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 4 },
    { title: r`Majorer $|x+1|$ connaissant $|x-2|$`, prompt: r`Soit $x$ un réel tel que $|x-2| \le 3$. Quelle est la plus grande valeur possible de $|x+1|$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Caractériser les cas d'égalité`, prompt: r`Pour tous réels $x$ et $y$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$|x+y| = |x|+|y| \iff xy \ge 0$`, r`$|x-y| = |x|+|y| \iff xy \le 0$`, r`$|x+y| < |x|+|y| \iff xy < 0$`, r`$|x-y| = |x|+|y| \iff xy \ge 0$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Deux égalités simultanées`, prompt: r`Pour tous réels $x$ et $y$, on a à la fois $|x+y| = |x|+|y|$ et $|x-y| = |x|+|y|$ si et seulement si :`, type: "qcm", options: [r`$xy \ge 0$`, r`$xy \le 0$`, r`$xy = 0$`, r`$x = y = 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Maximiser une somme sous deux contraintes`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x-1| \le 2$ et $|y+3| \le 1$. Quelle est la plus grande valeur possible de $|x|+|y|$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Maximiser $|y|$ par l'inégalité triangulaire`, prompt: r`Soit $x$ et $y$ deux réels tels que $|x| = 4$ et $|x-y| = 9$. Quelle est la plus grande valeur possible de $|y|$ ?`, type: "qcm", options: [r`$5$`, r`$9$`, r`$14$`, r`$13$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-reels-p4-s2": [
    { title: r`Calculer une distance entre deux réels`, prompt: r`Que vaut la distance $d(-3\,;\,5)$ ?`, type: "qcm", options: [r`$-8$`, r`$2$`, r`$8$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Distance entre un positif et un négatif`, prompt: r`Calculer la distance $d(4\,;\,-7)$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Symétrie de la distance`, prompt: r`Vrai ou faux : pour tous réels $a$ et $b$, on a $d(a\,;\,b) = d(b\,;\,a)$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Distance nulle`, prompt: r`Pour quels réels $a$ et $b$ a-t-on $d(a\,;\,b) = 0$ ?`, type: "qcm", options: [r`$a = -b$`, r`$a = 0$ et $b = 0$`, r`$a \neq b$`, r`$a = b$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Reconnaître les réels à une distance donnée`, prompt: r`Parmi les réels suivants, lesquels sont à distance $5$ du réel $2$ ?`, type: "multi", options: [r`$-3$`, r`$7$`, r`$-7$`, r`$12$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Distance entre deux fractions`, prompt: r`Calculer la distance $d\left(-\dfrac{5}{3}\,;\,\dfrac{1}{3}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Traduire « à distance au plus » par un intervalle`, prompt: r`Quel est l'ensemble des réels $x$ tels que $d(x\,;\,2) \le 3$ ?`, type: "qcm", options: [r`$[-1\,;\,5]$`, r`$[-5\,;\,1]$`, r`$[2\,;\,3]$`, r`$]-\infty\,;\,-1] \cup [5\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Compter des entiers dans une boule`, prompt: r`Combien d'entiers relatifs $x$ vérifient $d(x\,;\,4) \le 1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Traduire une distance en valeur absolue`, prompt: r`La phrase « $x$ est à distance au plus $4$ de $-1$ » s'écrit :`, type: "qcm", options: [r`$|x+4| \le 1$`, r`$|x+1| \le 4$`, r`$|x-1| \le 4$`, r`$|x+1| \ge 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Majorer une distance par l'inégalité triangulaire`, prompt: r`Soit $a$, $b$ et $c$ trois réels tels que $d(a\,;\,b) = 6$ et $d(b\,;\,c) = 5$. Quelle est la plus grande valeur possible de $d(a\,;\,c)$ ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 3 },
    { title: r`Résoudre une équation de distance`, prompt: r`Quelle est la plus petite solution de l'équation $d(x\,;\,-1) = 6$ ?`, type: "numeric", answer: { type: "numeric", value: -7 }, difficulty: 3 },
    { title: r`Résoudre une inéquation de distance`, prompt: r`Quel est l'ensemble des réels $x$ tels que $d(x\,;\,1) \ge 3$ ?`, type: "qcm", options: [r`$[-2\,;\,4]$`, r`$]-\infty\,;\,-2] \cup [4\,;\,+\infty[$`, r`$]-\infty\,;\,4] \cup [-2\,;\,+\infty[$`, r`$[4\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Compter des entiers dans un intervalle ouvert`, prompt: r`Combien d'entiers relatifs $x$ vérifient $d(x\,;\,-1) < 4$ ?`, type: "qcm", options: [r`$5$`, r`$6$`, r`$7$`, r`$8$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Intersection de deux conditions de distance`, prompt: r`Quel est l'unique réel $x$ tel que $d(x\,;\,4) \le 2$ et $d(x\,;\,8) \le 2$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Calculer des distances et tester l'inégalité triangulaire`, prompt: r`Pour $a = 1$, $b = 5$ et $c = -2$, parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$d(a\,;\,b) = 4$`, r`$d(b\,;\,c) = 7$`, r`$d(a\,;\,c) = 3$`, r`$d(a\,;\,c) = d(a\,;\,b) + d(b\,;\,c)$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Longueur d'une intersection d'intervalles`, prompt: r`Quelle est la longueur de l'ensemble des réels $x$ tels que $d(x\,;\,2) \le 5$ et $d(x\,;\,6) \le 3$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Analyser une égalité triangulaire erronée`, prompt: r`Un élève affirme : « Pour tous réels $a$, $b$ et $c$, on a $d(a\,;\,c) = d(a\,;\,b) + d(b\,;\,c)$. » Quelle réponse est correcte ?`, type: "qcm", options: [r`C'est vrai, car la distance est symétrique.`, r`C'est faux en général : on a seulement $d(a\,;\,c) \le d(a\,;\,b) + d(b\,;\,c)$.`, r`C'est faux en général : on a seulement $d(a\,;\,c) \ge d(a\,;\,b) + d(b\,;\,c)$.`, r`C'est vrai uniquement lorsque $a = b = c$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Deux boules trop éloignées`, prompt: r`Soit $a$ et $b$ deux réels tels que $d(a\,;\,b) = 10$. Combien de réels $x$ vérifient à la fois $d(x\,;\,a) \le 2$ et $d(x\,;\,b) \le 2$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 5 },
    { title: r`Résoudre une équation avec deux distances`, prompt: r`Quelle est la plus petite solution de l'équation $d(x\,;\,1) = 2\,d(x\,;\,4)$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
    { title: r`Nombre d'entiers réalisant le minimum d'une somme de distances`, prompt: r`Pour tout réel $x$, on pose $f(x) = d(x\,;\,3) + d(x\,;\,8)$. Pour combien d'entiers $x$ la fonction $f$ atteint-elle sa valeur minimale ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "2nde-reels-p5-s0": [
    { title: r`Résoudre une équation de la forme $|x-a|=r$`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x - 3| = 2$ ?`, type: "qcm", options: [r`$\{-1\,;\,5\}$`, r`$\{1\,;\,-5\}$`, r`$\{1\,;\,5\}$`, r`$\{-1\,;\,-5\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Donner la plus grande solution d'une équation`, prompt: r`Résoudre l'équation $|x - 4| = 7$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Équation avec un second membre strictement négatif`, prompt: r`L'équation $|x - 2| = -3$ admet-elle des solutions réelles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Équation avec un second membre nul`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x + 5| = 0$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$\{-5\}$`, r`$\{5\}$`, r`$\{-5\,;\,5\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Compter les solutions d'une équation`, prompt: r`Combien de solutions réelles l'équation $|x - 1| = 6$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Équation centrée en un réel négatif`, prompt: r`Quel est l'ensemble des solutions de l'équation $|x + 2| = 5$ ?`, type: "qcm", options: [r`$\{-3\,;\,7\}$`, r`$\{-7\,;\,-3\}$`, r`$\{3\,;\,7\}$`, r`$\{-7\,;\,3\}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Utiliser la symétrie de $|5-x|$`, prompt: r`Résoudre l'équation $|5 - x| = 3$. Quelle est la somme des solutions ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Résoudre une équation avec coefficient`, prompt: r`Quel est l'ensemble des solutions de l'équation $|2x - 1| = 5$ ?`, type: "qcm", options: [r`$\{-3\,;\,2\}$`, r`$\{-2\,;\,3\}$`, r`$\{-3\,;\,3\}$`, r`$\{-2\,;\,2\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Reconnaître un ensemble de solutions vide`, prompt: r`Compléter : si $r < 0$, l'ensemble des solutions de l'équation $|x - a| = r$ est l'ensemble ... . Répondre par un seul mot.`, type: "short", answer: { type: "short", accepted: ["vide"] }, difficulty: 3 },
    { title: r`Résoudre une équation avec une fraction`, prompt: r`Résoudre l'équation $\left|\frac{x}{2} - 1\right| = 3$. Quelle est la plus petite solution ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 3 },
    { title: r`Déterminer quand une équation a une unique solution`, prompt: r`On considère l'équation $|x - 3| = r$, où $r$ est un réel. Pour quelle valeur de $r$ cette équation admet-elle une unique solution ?`, type: "qcm", options: [r`$r = -2$`, r`$r = 3$`, r`$r = 1$`, r`$r = 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Retrouver des équations à partir de leur ensemble de solutions`, prompt: r`Parmi les équations suivantes, lesquelles ont pour ensemble de solutions $\{-2\,;\,6\}$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$|x - 2| = 4$`, r`$|x + 2| = 4$`, r`$|x - 2| = 8$`, r`$|2x - 4| = 8$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Calculer le produit des solutions`, prompt: r`Résoudre l'équation $\left|\frac{x}{3} + 2\right| = 4$. Quel est le produit de ses solutions ?`, type: "numeric", answer: { type: "numeric", value: -108 }, difficulty: 4 },
    { title: r`Traduire un problème de distance sur une droite graduée`, prompt: r`Sur une droite graduée, le point $A$ a pour abscisse $-4$. Quelles sont les abscisses des points $M$ tels que la distance $AM$ soit égale à $3$ ?`, type: "qcm", options: [r`$-7$ et $-1$`, r`$-1$ et $7$`, r`$-7$ et $1$`, r`$-3$ et $3$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Résoudre une équation avec un signe négatif devant $x$`, prompt: r`Résoudre l'équation $|2 - 5x| = 7$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 1.8 }, difficulty: 4 },
    { title: r`Retrouver le rayon à partir de l'écart des solutions`, prompt: r`Soit $m > 0$. L'équation $|x - 2| = m$ admet deux solutions dont l'écart vaut $10$. Quelle est la valeur de $m$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Discuter le nombre de solutions selon le paramètre`, prompt: r`Pour quelles valeurs du réel $r$ l'équation $|x + 1| = r$ admet-elle exactement deux solutions distinctes ?`, type: "qcm", options: [r`$r < 0$`, r`$r = 0$`, r`$r > 0$`, r`$r \ge 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Vrai ou faux sur des équations avec valeur absolue`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'équation $|x - 4| = -1$ n'a aucune solution`, r`L'équation $|x + 3| = 0$ a pour unique solution $x = 3$`, r`L'équation $|2x - 6| = 4$ a pour solutions $x = 1$ et $x = 5$`, r`L'équation $|3 - x| = 2$ a pour solutions $x = 1$ et $x = 5$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Résoudre une égalité de distances`, prompt: r`Quel réel $x$ vérifie l'égalité $|x - 2| = |x + 4|$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 6 },
    { title: r`Étudier la somme des solutions`, prompt: r`On considère l'équation $|x - 5| = r$ avec $r > 0$. Pour quelle(s) valeur(s) de $r$ la somme des solutions vaut-elle $10$ ?`, type: "qcm", options: [r`$r = 0$`, r`aucune valeur de $r > 0$`, r`$r = 10$`, r`tout réel $r > 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
  ],
  "2nde-reels-p5-s1": [
    { title: r`Résoudre une inéquation de la forme $|x-a| \le r$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x - 2| \le 3$ ?`, type: "qcm", options: [r`$[-5\,;\,1]$`, r`$[-1\,;\,5]$`, r`$]-1\,;\,5[$`, r`$[-3\,;\,3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Déterminer la borne supérieure d'un intervalle solution`, prompt: r`Résoudre l'inéquation $|x - 4| \le 2$. Quelle est la borne supérieure de l'intervalle des solutions ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 1 },
    { title: r`Inéquation avec un second membre strictement négatif`, prompt: r`L'inéquation $|x - 3| \le -2$ admet-elle des solutions réelles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Résoudre une inéquation centrée en $0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x| \le 5$ ?`, type: "qcm", options: [r`$[0\,;\,5]$`, r`$]-5\,;\,5[$`, r`$[-5\,;\,5]$`, r`$[-5\,;\,0]$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Compter les entiers solutions d'une inéquation`, prompt: r`Combien d'entiers relatifs vérifient l'inéquation $|x - 1| \le 4$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Résoudre une inéquation stricte centrée en un négatif`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x + 2| < 3$ ?`, type: "qcm", options: [r`$]-1\,;\,5[$`, r`$[-5\,;\,1]$`, r`$]1\,;\,5[$`, r`$]-5\,;\,1[$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Résoudre une inéquation avec coefficient`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x - 1| \le 5$ ?`, type: "qcm", options: [r`$[-3\,;\,2]$`, r`$[-2\,;\,3]$`, r`$[-2\,;\,3[$`, r`$[-3\,;\,3]$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Utiliser la symétrie de $|3-x|$`, prompt: r`Résoudre l'inéquation $|3 - x| \le 1$. Quelle est la borne inférieure de l'intervalle des solutions ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inéquation stricte avec second membre nul`, prompt: r`L'inéquation $|x - 5| < 0$ admet-elle des solutions réelles ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Inéquation avec second membre nul`, prompt: r`Combien de solutions réelles l'inéquation $|x + 1| \le 0$ admet-elle ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Reconnaître un intervalle réduit à un point`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x - 2| \le 0$ ?`, type: "qcm", options: [r`$\varnothing$`, r`$[-2\,;\,2]$`, r`$\{2\}$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver des inéquations à partir de leur intervalle solution`, prompt: r`Parmi les inéquations suivantes, lesquelles ont pour ensemble de solutions $[-3\,;\,1]$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$|x + 1| \le 2$`, r`$|x - 1| \le 2$`, r`$|x + 1| < 2$`, r`$|2x + 2| \le 4$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Compter les entiers solutions avec une fraction`, prompt: r`Combien d'entiers relatifs vérifient l'inéquation $\left|\frac{x}{2} - 1\right| \le 3$ ?`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 4 },
    { title: r`Résoudre un problème de tolérance`, prompt: r`Un thermostat est réglé pour que la température $T$ vérifie $|T - 20| \le 1{,}5$. Quel est l'intervalle des températures acceptées ?`, type: "qcm", options: [r`$[18{,}5\,;\,21{,}5]$`, r`$[18{,}5\,;\,20]$`, r`$[20\,;\,21{,}5]$`, r`$[17\,;\,23]$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Résoudre une inéquation avec un coefficient négatif`, prompt: r`Résoudre l'inéquation $|4 - 2x| \le 6$. Quelle est la borne supérieure de l'intervalle des solutions ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Retrouver le centre et le rayon d'un intervalle solution`, prompt: r`L'ensemble des solutions de l'inéquation $|x - a| \le r$ (avec $a$ et $r$ réels) est l'intervalle $[-2\,;\,8]$. Déterminer $a$ et $r$, puis donner le produit $a \times r$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Discuter l'existence de solutions selon le paramètre`, prompt: r`Pour quelles valeurs du réel $m$ l'inéquation $|x - 4| \le m$ admet-elle au moins une solution ?`, type: "qcm", options: [r`$m > 0$`, r`$m \ge 0$`, r`$m \le 0$`, r`$m < 0$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Vrai ou faux sur des inéquations avec valeur absolue`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'inéquation $|x - 1| \le 3$ a pour ensemble de solutions $[-2\,;\,4]$`, r`L'inéquation $|x + 2| < 0$ n'a aucune solution`, r`Si $r = 0$, l'inéquation $|x - a| \le r$ a pour ensemble de solutions $\varnothing$`, r`L'inéquation $|x - 5| \le -1$ a pour ensemble de solutions $[-6\,;\,4]$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Compter les entiers solutions avec un rayon décimal`, prompt: r`Combien d'entiers relatifs $n$ vérifient l'inéquation $|n - 5| \le 2{,}5$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 6 },
    { title: r`Déterminer le rayon minimal pour contenir deux valeurs`, prompt: r`Quelle est la plus petite valeur du réel $r$ pour laquelle l'ensemble des solutions de l'inéquation $|x - 2| \le r$ contient à la fois $0$ et $5$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "2nde-reels-p5-s2": [
    { title: r`Résoudre une inéquation de la forme $|x-a| \ge r$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x - 3| \ge 2$ ?`, type: "qcm", options: [r`$[1\,;\,5]$`, r`$]-\infty\,;\,5] \cup [1\,;\,+\infty[$`, r`$]-\infty\,;\,1] \cup [5\,;\,+\infty[$`, r`$]-\infty\,;\,1[ \cup ]5\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Déterminer la borne d'un intervalle solution`, prompt: r`Résoudre l'inéquation $|x - 2| \ge 5$. Quelle est la borne supérieure de l'intervalle de gauche ?`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Inéquation avec un second membre nul`, prompt: r`L'inéquation $|x - 1| \ge 0$ est-elle vraie pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Résoudre une inéquation centrée en un négatif`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x + 3| \ge 4$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-1] \cup [7\,;\,+\infty[$`, r`$[-7\,;\,1]$`, r`$]-\infty\,;\,-7[ \cup ]1\,;\,+\infty[$`, r`$]-\infty\,;\,-7] \cup [1\,;\,+\infty[$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Compter les entiers solutions d'une inéquation`, prompt: r`Combien d'entiers relatifs de l'intervalle $[-5\,;\,5]$ vérifient l'inéquation $|x| \ge 3$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Résoudre une inéquation stricte centrée en un négatif`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x + 1| > 2$ ?`, type: "qcm", options: [r`$[-3\,;\,1]$`, r`$]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$`, r`$]-\infty\,;\,-3] \cup [1\,;\,+\infty[$`, r`$]-\infty\,;\,-1[ \cup ]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre une inéquation avec coefficient`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|2x - 1| \ge 5$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-2] \cup [3\,;\,+\infty[$`, r`$[-2\,;\,3]$`, r`$]-\infty\,;\,-3] \cup [2\,;\,+\infty[$`, r`$]-\infty\,;\,-2[ \cup ]3\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Utiliser la symétrie de $|3-x|$`, prompt: r`Résoudre l'inéquation $|3 - x| \ge 1$. Quelle est la plus grande solution réelle strictement inférieure à $3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Inéquation avec un second membre strictement négatif`, prompt: r`L'inéquation $|x - 5| \ge -2$ est-elle vraie pour tout réel $x$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Lire la borne inférieure de l'intervalle de droite`, prompt: r`Résoudre l'inéquation $|x + 2| > 3$. Quelle est la borne inférieure de l'intervalle de droite ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Cas particulier d'une inégalité stricte avec $r = 0$`, prompt: r`Quel est l'ensemble des solutions de l'inéquation $|x - 3| > 0$ ?`, type: "qcm", options: [r`$\mathbb{R}$`, r`$\mathbb{R} \setminus \{3\}$`, r`$\{3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver des inéquations à partir de leur ensemble de solutions`, prompt: r`Parmi les inéquations suivantes, lesquelles ont pour ensemble de solutions $]-\infty\,;\,-1] \cup [5\,;\,+\infty[$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$|x - 2| \ge 3$`, r`$|x - 2| > 3$`, r`$|x + 2| \ge 3$`, r`$|2x - 4| \ge 6$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 3 },
    { title: r`Compter les entiers solutions avec une fraction`, prompt: r`Combien d'entiers relatifs de l'intervalle $[-6\,;\,10]$ vérifient l'inéquation $\left|\frac{x}{2} - 1\right| \ge 2$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Résoudre un problème de seuil d'alerte`, prompt: r`Un contrôle qualité déclenche une alerte lorsque la température $T$ vérifie $|T - 50| \ge 4$. Pour quelles températures l'alerte est-elle déclenchée ?`, type: "qcm", options: [r`$[46\,;\,54]$`, r`$]-\infty\,;\,46[ \cup ]54\,;\,+\infty[$`, r`$]-\infty\,;\,46] \cup [54\,;\,+\infty[$`, r`$]-\infty\,;\,50] \cup [54\,;\,+\infty[$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Résoudre une inéquation avec un coefficient négatif`, prompt: r`Résoudre l'inéquation $|4 - 2x| \ge 6$. Quelle est la plus petite solution positive ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Retrouver le centre et le rayon à partir de la réunion d'intervalles`, prompt: r`L'ensemble des solutions de l'inéquation $|x - a| \ge r$ (avec $a$ et $r$ réels, $r > 0$) est $]-\infty\,;\,-2] \cup [8\,;\,+\infty[$. Déterminer $a$ et $r$, puis donner le produit $a \times r$.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 4 },
    { title: r`Discuter le paramètre pour une inéquation vraie partout`, prompt: r`Pour quelles valeurs du réel $r$ l'inéquation $|x - 5| \ge r$ est-elle vraie pour tout réel $x$ ?`, type: "qcm", options: [r`$r > 0$`, r`$r = 0$ seulement`, r`$r \le 0$`, r`$r \ge 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Vrai ou faux sur des inéquations avec valeur absolue`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'inéquation $|x - 2| > 3$ a pour ensemble de solutions $]-\infty\,;\,-1[ \cup ]5\,;\,+\infty[$`, r`L'inéquation $|x + 4| \ge 1$ a pour ensemble de solutions $]-\infty\,;\,-5] \cup [-3\,;\,+\infty[$`, r`L'inéquation $|x - 1| > -2$ n'a aucune solution`, r`L'inéquation $|x - 3| \ge 4$ a pour ensemble de solutions $]-\infty\,;\,-1] \cup [7\,;\,+\infty[$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Compter les entiers solutions dans un intervalle borné`, prompt: r`Combien d'entiers relatifs $n$ de l'intervalle $[-10\,;\,10]$ vérifient l'inéquation $|n - 2| \ge 5$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 6 },
    { title: r`Compter les entiers solutions d'une inéquation stricte`, prompt: r`Combien d'entiers relatifs $n$ vérifient à la fois $-6 \le n \le 8$ et $|n + 1| > 4$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 6 },
  ],
  "2nde-reels-p6-s0": [
    { title: r`Définition de la racine carrée`, prompt: r`Pour tout réel $a \ge 0$, la racine carrée $\sqrt{a}$ est :`, type: "qcm", options: [r`l'unique réel $x$ tel que $x^2 = a$, sans condition sur le signe de $x$`, r`l'unique réel $x \ge 0$ tel que $x^2 = a$`, r`l'unique réel $x \le 0$ tel que $x^2 = a$`, r`le réel positif ou nul tel que $x^3 = a$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $(\sqrt{13})^2$`, prompt: r`Calculer $(\sqrt{13})^2$.`, type: "numeric", answer: { type: "numeric", value: 13 }, difficulty: 1 },
    { title: r`Calculer $\sqrt{(-7)^2}$`, prompt: r`Calculer $\sqrt{(-7)^2}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Domaine de définition de $\sqrt{a}$`, prompt: r`Pour quels réels $a$ l'expression $\sqrt{a}$ est-elle définie dans $\mathbb{R}$ ?`, type: "qcm", options: [r`Pour tous les réels $a$, qu'ils soient positifs ou négatifs`, r`Pour les réels $a > 0$`, r`Pour les réels $a \ge 0$`, r`Pour les réels $a \le 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Simplifier $\sqrt{12}$`, prompt: r`Simplifier $\sqrt{12}$ sous la forme $a\sqrt{b}$, où $a$ et $b$ sont des entiers avec $b$ le plus petit possible.`, type: "expression", answer: { type: "expression", expected: "2*sqrt(3)" }, difficulty: 2 },
    { title: r`Simplifier $\sqrt{(a-3)^2}$`, prompt: r`Soit $a$ un réel. L'expression $\sqrt{(a-3)^2}$ est égale à :`, type: "qcm", options: [r`$a - 3$, car un carré est toujours positif`, r`$(a - 3)^2$`, r`$3 - a$`, r`$\lvert a - 3 \rvert$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Simplifier $\sqrt{20} - \sqrt{5}$`, prompt: r`Simplifier l'expression $\sqrt{20} - \sqrt{5}$.`, type: "expression", answer: { type: "expression", expected: "sqrt(5)" }, difficulty: 2 },
    { title: r`Combiner $\sqrt{(-5)^2}$ et $(\sqrt{5})^2$`, prompt: r`Calculer $\sqrt{(-5)^2} + (\sqrt{5})^2$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Propriétés vraies pour $a \ge 0$ et $b > 0$`, prompt: r`Soient $a$ et $b$ deux réels tels que $a \ge 0$ et $b > 0$. Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{ab} = \sqrt{a}\,\sqrt{b}$`, r`$\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$`, r`$\sqrt{a^2 b} = a\sqrt{b}$`, r`$\sqrt{a+b} = \sqrt{a} + \sqrt{b}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Côté d'un carré d'aire $\frac{49}{25}$`, prompt: r`Un carré a pour aire $\frac{49}{25}$ cm$^2$. Combien mesure son côté, en cm ?`, type: "numeric", answer: { type: "numeric", value: 1.4 }, difficulty: 3 },
    { title: r`Hypoténuse d'un triangle rectangle avec $2\sqrt{3}$`, prompt: r`$ABC$ est un triangle rectangle en $A$ tel que $AB = 2\sqrt{3}$ cm et $AC = 2$ cm. Calculer la longueur $BC$, en cm.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Croissance de la fonction racine carrée`, prompt: r`Soient $a$ et $b$ deux réels positifs. Laquelle des affirmations suivantes est vraie ?`, type: "qcm", options: [r`$a \le b \iff \sqrt{a} \le \sqrt{b}$`, r`$a \le b \iff \sqrt{a} \ge \sqrt{b}$`, r`$\sqrt{a} + \sqrt{b} = \sqrt{a+b}$ pour tous réels positifs $a$ et $b$`, r`$\sqrt{a^2+b^2} = a+b$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Compter les entiers tels que $\sqrt{x^2} = x$`, prompt: r`Combien y a-t-il d'entiers $x$ tels que $-3 \le x \le 3$ et $\sqrt{x^2} = x$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Égalités avec $\sqrt{a^2}$ pour tout réel $a$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tout réel $a$, $\sqrt{a^2} = a$.`, r`Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$.`, r`Pour tout réel $a \le 0$, $\sqrt{a^2} = -a$.`, r`Pour tout réel $a \ge 0$, $\sqrt{a^2} = a$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Simplifier $\sqrt{50} + \sqrt{18} - \sqrt{8}$`, prompt: r`Simplifier l'expression $\sqrt{50} + \sqrt{18} - \sqrt{8}$.`, type: "expression", answer: { type: "expression", expected: "6*sqrt(2)" }, difficulty: 4 },
    { title: r`Compter les entiers tels que $\sqrt{(x-2)^2} = 2 - x$`, prompt: r`Combien y a-t-il d'entiers $x$ tels que $-5 \le x \le 5$ et $\sqrt{(x-2)^2} = 2 - x$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 4 },
    { title: r`Égalité vraie pour tous réels $a$ et $b$`, prompt: r`Parmi les égalités suivantes, laquelle est vraie pour tous réels $a$ et $b$ ?`, type: "qcm", options: [r`$\sqrt{a^2+b^2} = a+b$`, r`$\sqrt{a^2 b^2} = ab$ pour tous réels $a$ et $b$`, r`$\sqrt{a^2 b^2} = \lvert ab \rvert$`, r`$\sqrt{a}\,\sqrt{b} = \sqrt{ab}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Diagonale d'un rectangle de côtés $\sqrt{5} \pm 1$`, prompt: r`Un rectangle a pour longueur $\sqrt{5} + 1$ et pour largeur $\sqrt{5} - 1$. Calculer la longueur de sa diagonale.`, type: "expression", answer: { type: "expression", expected: "2*sqrt(3)" }, difficulty: 5 },
    { title: r`Propriétés vraies pour $0 \le a \le b$`, prompt: r`Soient $a$ et $b$ deux réels tels que $0 \le a \le b$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{a} \le \sqrt{b}$`, r`$a^2 \le b^2$`, r`$\sqrt{a} \ge \sqrt{b}$`, r`$(\sqrt{a} + \sqrt{b})^2 = a + b$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 6 },
    { title: r`Résoudre $\sqrt{(x-3)^2} = 5$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\sqrt{(x-3)^2} = 5$ et donner sa plus grande solution.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
  ],
  "2nde-reels-p6-s1": [
    { title: r`Comparer $\sqrt{a+b}$ et $\sqrt{a}+\sqrt{b}$ pour $a=b=1$`, prompt: r`Pour $a = b = 1$, quelles sont les valeurs respectives de $\sqrt{a+b}$ et de $\sqrt{a} + \sqrt{b}$ ?`, type: "qcm", options: [r`$\sqrt{a+b} = 2$ et $\sqrt{a} + \sqrt{b} = \sqrt{2}$`, r`$\sqrt{a+b} = \sqrt{2}$ et $\sqrt{a} + \sqrt{b} = 2$`, r`$\sqrt{a+b} = 2$ et $\sqrt{a} + \sqrt{b} = 2$, car $1 + 1 = 2$`, r`$\sqrt{a+b} = \sqrt{2}$ et $\sqrt{a} + \sqrt{b} = \sqrt{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $\sqrt{9+16}$`, prompt: r`Calculer $\sqrt{9 + 16}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Calculer $\sqrt{9}+\sqrt{16}$`, prompt: r`Calculer $\sqrt{9} + \sqrt{16}$.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Domaine de définition de $\sqrt{a-b}$`, prompt: r`Pour quels réels $a$ et $b$ l'expression $\sqrt{a-b}$ est-elle définie dans $\mathbb{R}$ ?`, type: "qcm", options: [r`Lorsque $a \le b$`, r`Lorsque $b \ge 0$`, r`Lorsque $a \ge 0$`, r`Lorsque $a \ge b$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Expressions sans sens dans $\mathbb{R}$`, prompt: r`Parmi les expressions suivantes, lesquelles n'ont pas de sens dans $\mathbb{R}$ ?`, type: "multi", options: [r`$\sqrt{-4}$`, r`$\sqrt{(-3)^2}$`, r`$\sqrt{2-5}$`, r`$\sqrt{0}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Analyser l'égalité $\sqrt{16-9} = \sqrt{16} - \sqrt{9}$`, prompt: r`Un élève écrit : « $\sqrt{16-9} = \sqrt{16} - \sqrt{9}$ ». Que peut-on dire de cette égalité ?`, type: "qcm", options: [r`Elle est vraie, car la racine carrée se distribue sur une différence comme sur un produit : $\sqrt{a-b} = \sqrt{a} - \sqrt{b}$.`, r`Elle est fausse, car $\sqrt{16-9}$ n'existe pas dans $\mathbb{R}$.`, r`Elle est fausse, car $\sqrt{16-9} = \sqrt{7}$ et $\sqrt{16} - \sqrt{9} = 1$, or $\sqrt{7} \neq 1$.`, r`Elle est vraie, car $\sqrt{7} = 1$.`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Calculer $\sqrt{ab}$ pour $a=b=-1$`, prompt: r`On pose $a = b = -1$. Calculer $\sqrt{ab}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Condition pour $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$`, prompt: r`L'égalité $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ est vraie pour tous réels $a$ et $b$ tels que :`, type: "qcm", options: [r`$a \ge 0$ et $b \ge 0$`, r`$a \le 0$ et $b \le 0$`, r`$a$ et $b$ ont le même signe`, r`$ab \ge 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer $\sqrt{2} \times \sqrt{18}$`, prompt: r`Calculer $\sqrt{2} \times \sqrt{18}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Développer $(\sqrt{3}+\sqrt{2})^2$`, prompt: r`Développer et réduire l'expression $(\sqrt{3} + \sqrt{2})^2$.`, type: "expression", answer: { type: "expression", expected: "5+2*sqrt(6)" }, difficulty: 3 },
    { title: r`Vraies ou fausses égalités avec racines`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies pour tous réels $a$ et $b$ vérifiant les conditions indiquées ?`, type: "multi", options: [r`$\sqrt{a+b} = \sqrt{a} + \sqrt{b}$ pour tous $a \ge 0$ et $b \ge 0$`, r`$\sqrt{a-b} = \sqrt{a} - \sqrt{b}$ pour tous $a \ge b \ge 0$`, r`$\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ pour tous $a \ge 0$ et $b \ge 0$`, r`$\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ pour tous $a \ge 0$ et $b > 0$`], answer: { type: "multi", correct: [2, 3] }, difficulty: 3 },
    { title: r`Contre-exemple à $\sqrt{a-b} = \sqrt{a} - \sqrt{b}$`, prompt: r`Quel couple $(a\,;\,b)$ permet de montrer que l'égalité $\sqrt{a-b} = \sqrt{a} - \sqrt{b}$ est fausse ?`, type: "qcm", options: [r`$(a\,;\,b) = (4\,;\,0)$`, r`$(a\,;\,b) = (0\,;\,0)$`, r`$(a\,;\,b) = (4\,;\,4)$`, r`$(a\,;\,b) = (9\,;\,4)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Mesurer l'écart pour $a=25$ et $b=9$`, prompt: r`Calculer la différence $\sqrt{25 - 9} - \left(\sqrt{25} - \sqrt{9}\right)$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Développer $(\sqrt{7}-\sqrt{2})^2$`, prompt: r`Développer et réduire l'expression $(\sqrt{7} - \sqrt{2})^2$.`, type: "expression", answer: { type: "expression", expected: "9-2*sqrt(14)" }, difficulty: 4 },
    { title: r`Plus petit entier rendant $\sqrt{2x+5}$ définie`, prompt: r`Quel est le plus petit nombre entier $x$ tel que l'expression $\sqrt{2x + 5}$ soit définie dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Compter les entiers rendant une somme de racines définie`, prompt: r`Combien y a-t-il d'entiers $n$ tels que $1 \le n \le 100$ et l'expression $\sqrt{n - 1} + \sqrt{10 - n}$ soit définie dans $\mathbb{R}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Racine d'un produit de deux négatifs`, prompt: r`Soient $a$ et $b$ deux réels strictement négatifs. Laquelle des expressions suivantes est définie et égale à $\sqrt{ab}$ ?`, type: "qcm", options: [r`$\sqrt{a}\,\sqrt{b}$, car $a$ et $b$ sont négatifs`, r`$-\sqrt{a}\,\sqrt{b}$`, r`$\sqrt{-a}\,\sqrt{-b}$`, r`$-\sqrt{(-a)(-b)}$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Développer $(\sqrt{6}+\sqrt{2})^2$`, prompt: r`Développer et réduire l'expression $(\sqrt{6} + \sqrt{2})^2$.`, type: "expression", answer: { type: "expression", expected: "8+4*sqrt(3)" }, difficulty: 5 },
    { title: r`Vraies affirmations sur $\sqrt{a}+\sqrt{b}$`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour tous réels $a \ge 0$ et $b \ge 0$, $(\sqrt{a} + \sqrt{b})^2 = a + b$.`, r`Pour tous réels $a \ge 0$ et $b \ge 0$, $(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab}$.`, r`Pour tous réels $a \ge 0$ et $b > 0$, $\sqrt{a+b} > \sqrt{a}$.`, r`Pour tous réels $a \ge 0$ et $b \ge 0$, $\sqrt{a+b} = \sqrt{a} + \sqrt{b}$ équivaut à $ab = 0$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Résoudre $\sqrt{x} = x - 2$`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $\sqrt{x} = x - 2$ et donner sa solution.`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 6 },
  ],
  "2nde-reels-p6-s2": [
    { title: r`Simplifier $\sqrt{50} + \sqrt{18}$`, prompt: r`Simplifier l'expression $\sqrt{50} + \sqrt{18}$ sous la forme $a\sqrt{b}$, où $a$ et $b$ sont des entiers avec $b$ le plus petit possible.`, type: "expression", answer: { type: "expression", expected: "8*sqrt(2)" }, difficulty: 1 },
    { title: r`Dénominateur de $\frac{1}{\sqrt{2}}$`, prompt: r`On écrit $\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{a}$ où $a$ est un entier. Quelle est la valeur de $a$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Simplifier $\sqrt{(3-\sqrt{5})^2}$`, prompt: r`Simplifier l'expression $\sqrt{(3 - \sqrt{5})^2}$.`, type: "qcm", options: [r`$3 - \sqrt{5}$`, r`$\sqrt{5} - 3$`, r`$3 + \sqrt{5}$`, r`$9 - \sqrt{5}$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Simplifier $\sqrt{(1-\sqrt{2})^2}$`, prompt: r`Simplifier l'expression $\sqrt{(1 - \sqrt{2})^2}$ en écrivant le résultat sans valeur absolue.`, type: "expression", answer: { type: "expression", expected: "sqrt(2)-1" }, difficulty: 1 },
    { title: r`Reconnaître des racines simplifiées`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{50} = 5\sqrt{2}$`, r`$\sqrt{18} = 3\sqrt{2}$`, r`$\sqrt{12} = 4\sqrt{3}$`, r`$\sqrt{72} = 6\sqrt{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Calculer $(\sqrt{3}+\sqrt{2})^2 + (\sqrt{3}-\sqrt{2})^2$`, prompt: r`Calculer $(\sqrt{3} + \sqrt{2})^2 + (\sqrt{3} - \sqrt{2})^2$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Simplifier $\sqrt{20} + \sqrt{45}$`, prompt: r`Simplifier l'expression $\sqrt{20} + \sqrt{45}$ sous la forme $a\sqrt{5}$, où $a$ est un entier.`, type: "expression", answer: { type: "expression", expected: "5*sqrt(5)" }, difficulty: 2 },
    { title: r`Rationaliser $\frac{1}{\sqrt{5}+2}$`, prompt: r`Quelle est l'écriture sans radical au dénominateur de $\frac{1}{\sqrt{5} + 2}$ ?`, type: "qcm", options: [r`$\sqrt{5} + 2$`, r`$\frac{\sqrt{5} - 2}{9}$`, r`$2 - \sqrt{5}$`, r`$\sqrt{5} - 2$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Simplifier $\sqrt{u^2}$ quand $u$ contient une racine`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{(2 - \sqrt{3})^2} = \sqrt{3} - 2$`, r`$\sqrt{(\sqrt{7} - 3)^2} = 3 - \sqrt{7}$`, r`$\sqrt{(5 - \sqrt{2})^2} = 5 - \sqrt{2}$`, r`$\sqrt{(1 - \sqrt{5})^2} = \sqrt{5} - 1$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 3 },
    { title: r`Simplifier $\sqrt{75} - \sqrt{27} + \sqrt{48}$`, prompt: r`Simplifier l'expression $\sqrt{75} - \sqrt{27} + \sqrt{48}$.`, type: "expression", answer: { type: "expression", expected: "6*sqrt(3)" }, difficulty: 3 },
    { title: r`Somme de deux racines carrées`, prompt: r`Simplifier l'expression $\sqrt{(3 - \sqrt{5})^2} + \sqrt{(1 - \sqrt{2})^2}$.`, type: "qcm", options: [r`$2 - \sqrt{2} + \sqrt{5}$`, r`$4 - \sqrt{2} - \sqrt{5}$`, r`$2 + \sqrt{2} - \sqrt{5}$`, r`$2 + \sqrt{2} + \sqrt{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Différence de deux carrés conjugués`, prompt: r`Développer et réduire l'expression $(\sqrt{5} + \sqrt{2})^2 - (\sqrt{5} - \sqrt{2})^2$.`, type: "expression", answer: { type: "expression", expected: "4*sqrt(10)" }, difficulty: 3 },
    { title: r`Somme de fractions conjuguées`, prompt: r`Calculer $\frac{\sqrt{5} + 1}{\sqrt{5} - 1} + \frac{\sqrt{5} - 1}{\sqrt{5} + 1}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Rationaliser puis simplifier`, prompt: r`Simplifier l'expression $\frac{3}{\sqrt{5} - \sqrt{2}} - \sqrt{5}$.`, type: "expression", answer: { type: "expression", expected: "sqrt(2)" }, difficulty: 4 },
    { title: r`Reconnaître des expressions égales à $\sqrt{6}$`, prompt: r`Parmi les expressions suivantes, lesquelles sont égales à $\sqrt{6}$ ?`, type: "multi", options: [r`$\frac{12}{\sqrt{6}} \times \frac{1}{2}$`, r`$\sqrt{12} \times \sqrt{2}$`, r`$\sqrt{54} \div \sqrt{9}$`, r`$\sqrt{54} - \sqrt{24} + \sqrt{6}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Simplifier $\sqrt{8 - 4\sqrt{3}}$`, prompt: r`Simplifier l'expression $\sqrt{8 - 4\sqrt{3}}$ sous la forme $\sqrt{a} - \sqrt{b}$, où $a$ et $b$ sont des entiers.`, type: "expression", answer: { type: "expression", expected: "sqrt(6)-sqrt(2)" }, difficulty: 4 },
    { title: r`Simplifier $\sqrt{7 - 4\sqrt{3}}$`, prompt: r`Simplifier l'expression $\sqrt{7 - 4\sqrt{3}}$.`, type: "qcm", options: [r`$\sqrt{3} - 2$`, r`$2 - \sqrt{3}$`, r`$2 + \sqrt{3}$`, r`$\sqrt{7} - 2\sqrt{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Carré d'une somme de racines imbriquées`, prompt: r`Calculer $\left(\sqrt{3 + \sqrt{5}} + \sqrt{3 - \sqrt{5}}\right)^2$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Rationalisations correctes`, prompt: r`Parmi les égalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$`, r`$\frac{1}{\sqrt{5} + \sqrt{3}} = \frac{\sqrt{5} - \sqrt{3}}{2}$`, r`$\frac{1}{\sqrt{7} - 2} = \sqrt{7} - 2$`, r`$\frac{1}{\sqrt{3} + \sqrt{2}} = \sqrt{3} - \sqrt{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Simplifier $\sqrt{9 - 4\sqrt{5}}$`, prompt: r`Simplifier l'expression $\sqrt{9 - 4\sqrt{5}}$.`, type: "expression", answer: { type: "expression", expected: "sqrt(5)-2" }, difficulty: 6 },
  ],
  "2nde-reels-p6-s3": [
    { title: r`Quel est le plus grand nombre ?`, prompt: r`Parmi les nombres suivants, lequel est le plus grand ?`, type: "qcm", options: [r`$\sqrt{5}$`, r`$\sqrt{3} + \sqrt{2}$`, r`$\sqrt{10}$`, r`$2\sqrt{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus petit entier $n$ tel que $\sqrt{n} > \sqrt{5} + \sqrt{2}$`, prompt: r`Quel est le plus petit entier naturel $n$ tel que $\sqrt{n} > \sqrt{5} + \sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Comparer $\sqrt{11}$ et $3{,}3$`, prompt: r`Que peut-on dire de la comparaison de $\sqrt{11}$ et de $3{,}3$ ?`, type: "qcm", options: [r`$\sqrt{11} < 3{,}3$`, r`$\sqrt{11} = 3{,}3$`, r`$\sqrt{11} > 3{,}3$`, r`On ne peut pas les comparer sans calculatrice`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Plus grand entier $n$ tel que $\sqrt{n} < \sqrt{20}$`, prompt: r`Quel est le plus grand entier naturel $n$ tel que $\sqrt{n} < \sqrt{20}$ ?`, type: "numeric", answer: { type: "numeric", value: 19 }, difficulty: 1 },
    { title: r`Inégalités avec $\sqrt{2} + \sqrt{3}$`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{2} + \sqrt{3} < \sqrt{10}$`, r`$\sqrt{2} + \sqrt{3} > \sqrt{10}$`, r`$\sqrt{2} + \sqrt{3} < 4$`, r`$(\sqrt{2} + \sqrt{3})^2 < 10$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Développer $(\sqrt{5} - \sqrt{2})^2$`, prompt: r`Développer l'expression $(\sqrt{5} - \sqrt{2})^2$.`, type: "expression", answer: { type: "expression", expected: "7-2*sqrt(10)" }, difficulty: 2 },
    { title: r`Plus petit entier $n \ge \sqrt{5} + \sqrt{8}$`, prompt: r`Quel est le plus petit entier naturel $n$ tel que $n \ge \sqrt{5} + \sqrt{8}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Comparer $\sqrt{6} + \sqrt{2}$ et $\sqrt{15}$`, prompt: r`Laquelle des inégalités suivantes est vraie ?`, type: "qcm", options: [r`$\sqrt{6} + \sqrt{2} < \sqrt{15}$`, r`$\sqrt{6} + \sqrt{2} > \sqrt{15}$`, r`$\sqrt{6} + \sqrt{2} = \sqrt{15}$`, r`On ne peut pas comparer ces deux nombres`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Comparer $\sqrt{3} + \sqrt{5}$ à $\sqrt{15}$, $4$ et $\sqrt{17}$`, prompt: r`Parmi les inégalités suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$\sqrt{3} + \sqrt{5} > \sqrt{15}$`, r`$\sqrt{3} + \sqrt{5} < 4$`, r`$\sqrt{3} + \sqrt{5} > 4$`, r`$\sqrt{3} + \sqrt{5} < \sqrt{17}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Plus grand entier $n < \sqrt{10} + \sqrt{2}$`, prompt: r`Quel est le plus grand entier naturel $n$ tel que $n < \sqrt{10} + \sqrt{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Comparer quatre sommes de racines`, prompt: r`Parmi les quatre nombres suivants, lequel est le plus grand ?`, type: "qcm", options: [r`$\sqrt{2} + \sqrt{7}$`, r`$\sqrt{3} + \sqrt{6}$`, r`$\sqrt{4} + \sqrt{5}$`, r`$\sqrt{1} + \sqrt{8}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nombres strictement inférieurs à $3$`, prompt: r`Parmi les nombres suivants, lesquels sont strictement inférieurs à $3$ ?`, type: "multi", options: [r`$2\sqrt{2}$`, r`$\sqrt{3} + 1$`, r`$\sqrt{2} + \sqrt{3}$`, r`$2 + \sqrt{5}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Quel est le plus grand nombre ?`, prompt: r`Parmi les quatre nombres suivants, lequel est le plus grand ?`, type: "qcm", options: [r`$\frac{\sqrt{3} - 1}{2}$`, r`$\frac{1}{2}$`, r`$\frac{\sqrt{5} - 1}{2}$`, r`$\frac{\sqrt{2}}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Plus petit entier $n$ tel que $\sqrt{n} > \sqrt{7} + \sqrt{3}$`, prompt: r`Quel est le plus petit entier naturel $n$ tel que $\sqrt{n} > \sqrt{7} + \sqrt{3}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Développer $(\sqrt{7} + \sqrt{3})^2$`, prompt: r`Développer et réduire l'expression $(\sqrt{7} + \sqrt{3})^2$.`, type: "expression", answer: { type: "expression", expected: "10+2*sqrt(21)" }, difficulty: 4 },
    { title: r`Comparer $\sqrt{10} - \sqrt{7}$ et $\sqrt{6} - \sqrt{5}$`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\sqrt{10} - \sqrt{7} < \sqrt{6} - \sqrt{5}$`, r`$\sqrt{10} - \sqrt{7} > \sqrt{6} - \sqrt{5}$`, r`$\sqrt{10} - \sqrt{7} = \sqrt{6} - \sqrt{5}$`, r`$\sqrt{10} - \sqrt{7} > 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Différence de deux racines imbriquées`, prompt: r`Calculer $\sqrt{6 + 2\sqrt{5}} - \sqrt{6 - 2\sqrt{5}}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Simplifier $\sqrt{9 + 4\sqrt{2}}$`, prompt: r`Simplifier l'expression $\sqrt{9 + 4\sqrt{2}}$ sous la forme $a + b\sqrt{2}$, où $a$ et $b$ sont des entiers positifs.`, type: "expression", answer: { type: "expression", expected: "1+2*sqrt(2)" }, difficulty: 5 },
    { title: r`Ordre, carrés et racines carrées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $0 \le a < b$, alors $a^2 < b^2$ et $\sqrt{a} < \sqrt{b}$.`, r`Si $a < b \le 0$, alors $a^2 < b^2$.`, r`Pour tous réels $a$ et $b$, $a < b \iff a^2 < b^2$.`, r`Pour tous réels $a \ge 0$ et $b \ge 0$, $a < b \iff \sqrt{a} < \sqrt{b}$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 6 },
    { title: r`Comparer $\sqrt{17} - 4$ et $4 - \sqrt{15}$`, prompt: r`Parmi les affirmations suivantes, laquelle est vraie ?`, type: "qcm", options: [r`$\sqrt{17} - 4 > 4 - \sqrt{15}$`, r`$\sqrt{17} - 4 < 4 - \sqrt{15}$`, r`$\sqrt{17} - 4 = 4 - \sqrt{15}$`, r`$\sqrt{17} - 4 > 1$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-reels-p7-s0": [
    { title: r`Traduire une appartenance en encadrement`, prompt: r`Quelle inégalité traduit exactement l'appartenance du réel $x$ à l'intervalle $[-3\,;\,5]$ ?`, type: "qcm", options: [r`$-3 < x < 5$`, r`$-3 \le x \le 5$`, r`$-3 \le x < 5$`, r`$-3 < x \le 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Nommer un nombre qui majore $x$`, prompt: r`Un réel $M$ vérifie la condition $x \le M$ pour un réel $x$ donné. Comment appelle-t-on le nombre $M$ ? (On attend un mot.)`, type: "short", answer: { type: "short", accepted: ["majorant", "majoration", "un majorant", "une majoration"] }, difficulty: 1 },
    { title: r`Plus petit entier majorant un décimal`, prompt: r`Quel est le plus petit entier $M$ tel que $7{,}2 \le M$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Différence à étudier pour comparer deux nombres`, prompt: r`Pour démontrer que $A \le B$, quelle quantité peut-on étudier pour montrer qu'elle est positive ou nulle ?`, type: "qcm", options: [r`$A + B$`, r`$B - A \le 0$`, r`$A - B$`, r`$B - A$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Vérifier des encadrements d'une fraction`, prompt: r`Parmi les quatre encadrements suivants, lesquels sont corrects pour le réel $x = \dfrac{5}{3}$ ?`, type: "multi", options: [r`$1 \le \dfrac{5}{3} \le 2$`, r`$1{,}6 \le \dfrac{5}{3} \le 1{,}7$`, r`$1{,}7 \le \dfrac{5}{3} \le 1{,}8$`, r`$0 \le \dfrac{5}{3} \le 2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Encadrer une racine carrée par deux entiers`, prompt: r`Quel est l'entier naturel $n$ tel que $n \le \sqrt{7} \le n+1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Passer d'une inéquation à un intervalle`, prompt: r`Quel intervalle représente l'ensemble des réels $x$ tels que $x \ge -1$ ?`, type: "qcm", options: [r`$]-\infty\,;\,-1]$`, r`$[-1\,;\,+\infty[$`, r`$]-1\,;\,+\infty[$`, r`$]-\infty\,;\,-1[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Calculer une différence de deux expressions affines`, prompt: r`Pour tout réel $x$, on pose $D(x) = (2x+3) - (x+5)$. Développer et réduire $D(x)$.`, type: "expression", answer: { type: "expression", expected: "x-2", variable: "x" }, difficulty: 2 },
    { title: r`Minorations de $\pi - 3{,}14$`, prompt: r`On sait que $3{,}1415 < \pi$. Quelle minoration de $\pi - 3{,}14$ obtient-on en retranchant $3{,}14$ aux deux membres ? Donner la valeur exacte en écriture décimale.`, type: "numeric", answer: { type: "numeric", value: 0.0015, tolerance: 0.00005 }, difficulty: 3 },
    { title: r`Signe d'un réel et majoration`, prompt: r`Un réel $x$ vérifie $x \le -2$. Que peut-on en déduire ?`, type: "qcm", options: [r`$x \ge 2$`, r`$x$ est positif.`, r`$x$ est négatif.`, r`$x = -2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus petite majoration de $x+1$`, prompt: r`Un réel $x$ vérifie $-2 \le x \le 5$. Quelle est la plus petite valeur de $M$ telle que $x+1 \le M$ pour tout un tel $x$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Étudier la différence avec $-4$`, prompt: r`Pour tout réel $x$, on pose $A(x) = (x-3)(x+1)$ et $B = -4$. Pour démontrer que $A(x) \ge B$ pour tout réel $x$, on étudie $A(x) - B$. Développer et réduire $A(x) - B$.`, type: "expression", answer: { type: "expression", expected: "x^2-2*x+1", variable: "x" }, difficulty: 3 },
    { title: r`Maximiser $3-x$ sur un intervalle`, prompt: r`Un réel $x$ vérifie $-4 \le x \le 2$. Quelle est la plus grande valeur possible de $3 - x$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Vrai ou faux sur une inégalité stricte`, prompt: r`L'affirmation « si $x \le 3$, alors $x < 3$ » est-elle vraie ou fausse pour tous les réels $x$ ? Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 4 },
    { title: r`Reconnaître les affirmations vraies sur les encadrements`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Pour montrer que $A \le B$, on peut montrer que $B - A \ge 0$.`, r`Si $x \le M$, alors $M$ est une minoration de $x$.`, r`L'écriture $a \le x \le b$ signifie que $x \in [a\,;\,b]$.`, r`Si $x \ge m$, alors $m$ est un minorant de $x$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Maximiser $5-2x$ sur un intervalle`, prompt: r`Un réel $x$ vérifie $-2 \le x \le 3$. Quelle est la plus grande valeur possible de $5 - 2x$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 4 },
    { title: r`Cas d'égalité dans une minoration`, prompt: r`On veut montrer que, pour tout réel $x$, $(x+1)(x-5) \ge -9$. Pour quelle valeur de $x$ l'égalité est-elle atteinte ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 5 },
    { title: r`Identifier l'identité qui prouve une inégalité`, prompt: r`Quelle identité permet de démontrer que, pour tout réel $x$, $x^2 + 1 \ge 2x$ ?`, type: "qcm", options: [r`$x^2 + 1 - 2x = (x-1)^2$`, r`$x^2 + 1 - 2x = (x+1)^2$`, r`$2x - (x^2 + 1) = (x-1)^2$`, r`$x^2 + 1 - 2x = x^2 + 1$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Traductions équivalentes d'un encadrement`, prompt: r`Parmi les quatre propositions suivantes, lesquelles sont équivalentes à l'encadrement $2 \le x \le 5$ ?`, type: "multi", options: [r`$2 \le x$ et $x \le 5$`, r`$x - 2 \ge 0$ et $5 - x \ge 0$`, r`$x \in ]2\,;\,5[$`, r`$x - 5 \le 0$ et $2 - x \le 0$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Différence de deux expressions rationnelles`, prompt: r`Pour tout réel $x$, on pose $A(x) = \dfrac{2x+3}{4}$ et $B(x) = \dfrac{x+5}{2}$. Calculer $B(x) - A(x)$ et donner le résultat sous la forme d'une fraction irréductible.`, type: "expression", answer: { type: "expression", expected: "7/4", variable: "x" }, difficulty: 6 },
  ],
  "2nde-reels-p7-s1": [
    { title: r`Additionner deux encadrements`, prompt: r`On sait que $1 \le x \le 4$ et $2 \le y \le 6$. Quel encadrement obtient-on pour $x+y$ en additionnant membre à membre ces deux inégalités ?`, type: "qcm", options: [r`$3 \le x+y \le 10$`, r`$2 \le x+y \le 24$`, r`$3 \le x+y \le 8$`, r`$2 \le x+y \le 10$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minorer une somme de deux réels`, prompt: r`Si $x \ge 2$ et $y \ge 5$, quelle minoration de $x+y$ obtient-on ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Condition de signe pour additionner des inégalités`, prompt: r`Peut-on additionner membre à membre deux inégalités de même sens $a \le x \le b$ et $c \le y \le d$ sans aucune condition de signe sur les nombres ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Majorer une somme`, prompt: r`Si $-3 \le x \le 1$ et $0 \le y \le 4$, quelle majoration obtient-on pour $x+y$ en additionnant les deux encadrements ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 1 },
    { title: r`Inégalités vraies pour une somme`, prompt: r`Sachant que $2 \le a \le 5$ et $-4 \le b \le -1$, lesquelles des inégalités suivantes sont vraies ?`, type: "multi", options: [r`$a+b \ge -2$`, r`$a+b \le 4$`, r`$a+b \le 1$`, r`$a+b \ge 0$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Demi-périmètre d'un rectangle encadré`, prompt: r`Un rectangle a une longueur $L$ comprise entre $12{,}4$ cm et $12{,}6$ cm, et une largeur $\ell$ comprise entre $7{,}1$ cm et $7{,}3$ cm. Quelle est la plus grande valeur possible du demi-périmètre $L + \ell$ ?`, type: "numeric", answer: { type: "numeric", value: 19.9 }, difficulty: 2 },
    { title: r`Encadrement avec des inégalités strictes`, prompt: r`On sait que $0 < x \le 2$ et $3 \le y < 7$. Quel est l'encadrement le plus précis de $x+y$ ?`, type: "qcm", options: [r`$3 \le x+y \le 9$`, r`$3 < x+y < 9$`, r`$3 < x+y \le 9$`, r`$3 \le x+y < 9$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Maximum d'une somme de trois réels`, prompt: r`Trois réels vérifient $1 \le a \le 4$, $-2 \le b \le 3$ et $-5 \le c \le 0$. Quelle est la plus grande valeur possible de $a+b+c$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Repérer une addition d'inégalités inverses`, prompt: r`Un élève écrit : « $x \le 4$ et $y \ge 3$, donc $x+y \le 7$. » Cette conclusion est-elle correcte pour tous les réels $x$ et $y$ vérifiant ces conditions ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Dépense totale encadrée`, prompt: r`Marc achète un livre dont le prix est compris entre $12{,}50$ € et $14{,}90$ €, et un cahier dont le prix est compris entre $2{,}10$ € et $3{,}20$ €. Quelle est la plus grande dépense totale possible ?`, type: "numeric", answer: { type: "numeric", value: 18.1 }, difficulty: 3 },
    { title: r`Encadrer une somme quand $x$ est négatif`, prompt: r`On sait que $-5 \le x \le -1$ et $2 \le y \le 6$. Quel est l'encadrement le plus précis de $x+y$ ?`, type: "qcm", options: [r`$-11 \le x+y \le 5$`, r`$-3 \le x+y \le 1$`, r`$-3 \le x+y \le 5$`, r`$-11 \le x+y \le 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Simplifier une somme dont les $x$ s'annulent`, prompt: r`Pour tout réel $x$, on pose $f(x) = (x+4) + (-x+7)$. Simplifier $f(x)$.`, type: "expression", answer: { type: "expression", expected: "11", variable: "x" }, difficulty: 3 },
    { title: r`Simplifier avant d'encadrer une somme`, prompt: r`On sait que $-2 \le x \le 5$ et $-4 \le y \le 1$. On pose $S = x + y + (x - y)$. Simplifier $S$, puis donner la plus grande valeur possible de $S$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Vrai ou faux sur l'addition d'inégalités`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $a \le x \le b$ et $c \le y \le d$, alors $a+c \le x+y \le b+d$.`, r`Si $x \le 5$ et $y \le 3$, alors $x+y \le 8$.`, r`Si $x \le 5$ et $y \ge -2$, alors $x+y \le 3$.`, r`Si $-1 \le x \le 4$, alors $-1+a \le x+a \le 4+a$ pour tout réel $a$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Repérer l'erreur dans une majoration`, prompt: r`Un élève écrit : « $x \ge -2$ et $y \le 4$, donc $x+y \le 2$. » Quelle phrase décrit correctement ce qui ne va pas dans ce raisonnement ?`, type: "qcm", options: [r`Il devrait obtenir $x+y \ge 2$.`, r`Il a oublié de multiplier les membres par $2$.`, r`Aucune erreur : la conclusion est correcte.`, r`Il additionne des inégalités de sens différents, ce qui ne permet pas de majorer $x+y$.`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Durée totale d'un enchaînement`, prompt: r`Un gymnaste enchaîne trois figures. La durée de la première est comprise entre $4{,}2$ s et $4{,}5$ s, celle de la deuxième entre $3{,}1$ s et $3{,}4$ s, celle de la troisième entre $5{,}0$ s et $5{,}3$ s. Une bonification fixe de $0{,}8$ s est retranchée de la durée totale. Quelle est la plus petite durée totale possible après bonification, en secondes ?`, type: "numeric", answer: { type: "numeric", value: 11.5 }, difficulty: 4 },
    { title: r`Somme de trois expressions qui devient constante`, prompt: r`Pour tout réel $x$, on pose $A(x) = (x+1) + (x-2) + (7-2x)$. Simplifier $A(x)$.`, type: "expression", answer: { type: "expression", expected: "6", variable: "x" }, difficulty: 5 },
    { title: r`Reconnaître des encadrements valides d'une somme`, prompt: r`On sait que $-2 \le x \le 1$ et $3 \le y \le 5$. Parmi les quatre encadrements suivants de $x+y$, lesquels sont corrects (pas nécessairement les plus précis) ?`, type: "multi", options: [r`$1 \le x+y \le 6$`, r`$0 \le x+y \le 6$`, r`$2 \le x+y \le 6$`, r`$1 \le x+y \le 8$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Masse totale de trois colis`, prompt: r`Un livreur transporte trois colis. La masse du premier est comprise entre $2{,}4$ kg et $2{,}6$ kg, celle du deuxième entre $1{,}8$ kg et $2{,}0$ kg. Le troisième pèse exactement $0{,}7$ kg de moins que le double du premier. Quelle est la plus grande masse totale possible des trois colis, en kilogrammes ?`, type: "numeric", answer: { type: "numeric", value: 9.1 }, difficulty: 6 },
    { title: r`Une majoration est-elle la meilleure possible`, prompt: r`Deux réels $x$ et $y$ vérifient $x \le 4$ et $y \le 6$. Un élève affirme que $x+y \le 10$. Cette majoration est-elle la meilleure possible ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "2nde-reels-p7-s2": [
    { title: r`Multiplier deux encadrements de réels positifs`, prompt: r`On sait que $2 \le x \le 5$ et $3 \le y \le 4$. Quel encadrement obtient-on pour $xy$ ?`, type: "qcm", options: [r`$6 \le xy \le 20$`, r`$5 \le xy \le 9$`, r`$6 \le xy \le 9$`, r`$5 \le xy \le 20$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grand produit de deux réels positifs`, prompt: r`Si $1 \le x \le 4$ et $2 \le y \le 3$, quelle est la plus grande valeur possible du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Multiplication terme à terme et signes`, prompt: r`Peut-on en général, pour $a \le x \le b$ et $c \le y \le d$, multiplier terme à terme ces deux inégalités de même sens sans aucune condition de signe sur les nombres ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Plus petit produit d'un négatif par un positif`, prompt: r`Si $-4 \le x \le -2$ et $3 \le y \le 5$, quelle est la plus petite valeur possible du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: -20 }, difficulty: 1 },
    { title: r`Inégalités vraies pour un produit`, prompt: r`Sachant que $0 \le x \le 2$ et $-3 \le y \le 4$, lesquelles des inégalités suivantes sont vraies pour tous ces réels ?`, type: "multi", options: [r`$xy \ge -6$`, r`$xy \le 8$`, r`$xy \ge 0$`, r`$xy \le 6$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 2 },
    { title: r`Maximum d'un produit avec $y$ négatif ou positif`, prompt: r`Si $1 \le x \le 3$ et $-2 \le y \le 4$, quelle est la plus grande valeur possible du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Produit de deux réels négatifs`, prompt: r`On sait que $-3 \le x \le -1$ et $-4 \le y \le -2$. Quel est l'encadrement le plus précis de $xy$ ?`, type: "qcm", options: [r`$3 \le xy \le 8$`, r`$-12 \le xy \le -2$`, r`$6 \le xy \le 12$`, r`$2 \le xy \le 12$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Aire maximale d'un rectangle encadré`, prompt: r`Un rectangle a une longueur $L$ comprise entre $4{,}2$ cm et $4{,}5$ cm et une largeur $\ell$ comprise entre $2{,}1$ cm et $2{,}3$ cm. Quelle est la plus grande aire possible de ce rectangle, en cm² ?`, type: "numeric", answer: { type: "numeric", value: 10.35 }, difficulty: 2 },
    { title: r`Vérifier une majoration d'un produit`, prompt: r`Deux réels $x$ et $y$ vérifient $-2 \le x \le 3$ et $-1 \le y \le 4$. L'inégalité $xy \le 12$ est-elle vraie pour tous ces réels ? Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Développer un produit de deux facteurs`, prompt: r`Pour tout réel $x$, on pose $P(x) = (2x+1)(3-x)$. Développer et réduire $P(x)$.`, type: "expression", answer: { type: "expression", expected: "-2*x^2+5*x+3", variable: "x" }, difficulty: 3 },
    { title: r`Minimum d'un produit de signes opposés`, prompt: r`On sait que $-2 \le x \le 3$ et $-5 \le y \le 4$. Quelle est la plus petite valeur possible du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 3 },
    { title: r`Repérer une borne inférieure mal calculée`, prompt: r`Un élève écrit : « $-2 \le x \le 3$ et $1 \le y \le 5$, donc $-2 \le xy \le 15$. » Quelle phrase explique correctement l'erreur commise ?`, type: "qcm", options: [r`Il fallait additionner les bornes : $-2+1 \le xy \le 3+5$.`, r`Il a multiplié les deux bornes inférieures alors que $x$ peut être négatif : la borne inférieure est $(-2) \times 5 = -10$.`, r`Il n'y a aucune erreur : l'encadrement est correct.`, r`Il fallait inverser les bornes de $y$ : $1 \le y \le 5$ devient $5 \le y \le 1$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Maximum d'un produit négatif`, prompt: r`Si $2 \le x \le 5$ et $-3 \le y \le -1$, quelle est la plus grande valeur possible du produit $xy$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 4 },
    { title: r`Reconnaître des encadrements corrects d'un produit`, prompt: r`On sait que $-4 \le x \le 2$ et $-1 \le y \le 5$. Parmi les quatre encadrements suivants de $xy$, lesquels sont corrects (pas nécessairement les plus précis) ?`, type: "multi", options: [r`$-20 \le xy \le 10$`, r`$-4 \le xy \le 10$`, r`$-20 \le xy \le 8$`, r`$-20 \le xy \le 12$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 4 },
    { title: r`Encadrement le plus précis d'un produit`, prompt: r`On sait que $-3 \le x \le 2$ et $1 \le y \le 4$. Quel est l'encadrement le plus précis de $xy$ ?`, type: "qcm", options: [r`$-3 \le xy \le 8$`, r`$-12 \le xy \le 2$`, r`$-12 \le xy \le 8$`, r`$-3 \le xy \le 2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Aire minimale d'un triangle encadré`, prompt: r`Un triangle a une base $b$ comprise entre $4$ cm et $6$ cm et une hauteur $h$ comprise entre $2$ cm et $5$ cm. Quelle est la plus petite aire possible de ce triangle, en cm² ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Développer un produit de deux binômes`, prompt: r`Pour tout réel $x$, on pose $f(x) = (2x-3)(x+4)$. Développer et réduire $f(x)$.`, type: "expression", answer: { type: "expression", expected: "2*x^2+5*x-12", variable: "x" }, difficulty: 5 },
    { title: r`Analyser les quatre produits aux bornes`, prompt: r`On sait que $-3 \le x \le 4$ et $-2 \le y \le 5$. On note $a = -3$, $b = 4$, $c = -2$ et $d = 5$. Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le plus petit des quatre produits $ac$, $ad$, $bc$, $bd$ vaut $-15$.`, r`Le plus grand des quatre produits $ac$, $ad$, $bc$, $bd$ vaut $20$.`, r`On peut obtenir l'encadrement en multipliant terme à terme : $-6 \le xy \le 20$.`, r`Le produit $xy$ peut être négatif.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Maximiser $x(y-1)$ sur un rectangle de valeurs`, prompt: r`Deux réels $x$ et $y$ vérifient $-1 \le x \le 2$ et $3 \le y \le 5$. On pose $P = x(y-1)$. Quelle est la plus grande valeur possible de $P$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 6 },
    { title: r`Un produit peut-il dépasser $15$`, prompt: r`Deux réels $x$ et $y$ vérifient $1 \le x \le 3$ et $2 \le y \le 5$. Le produit $xy$ peut-il être strictement supérieur à $15$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "2nde-reels-p7-s3": [
    { title: r`Encadrer le carré d'un réel positif`, prompt: r`Un réel $x$ vérifie $2 \le x \le 5$. Quel encadrement obtient-on pour $x^2$ ?`, type: "qcm", options: [r`$4 \le x^2 \le 25$`, r`$4 \le x^2 \le 10$`, r`$2 \le x^2 \le 25$`, r`$2 \le x^2 \le 5$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Encadrer une racine carrée par deux entiers`, prompt: r`Quel est l'entier naturel $n$ tel que $n \le \sqrt{7} \le n+1$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Sens de variation de la fonction racine carrée`, prompt: r`Sur l'intervalle $[0\,;\,+\infty[$, la fonction racine carrée est-elle croissante ou décroissante ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["croissante"] }, difficulty: 1 },
    { title: r`Plus grand carré d'un réel négatif`, prompt: r`Si $-5 \le x \le -2$, quelle est la plus grande valeur possible de $x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Inégalités vraies pour le carré d'un réel`, prompt: r`Sachant que $-3 \le x \le 2$, lesquelles des inégalités suivantes sont vraies pour tous ces réels ?`, type: "multi", options: [r`$x^2 \le 9$`, r`$x^2 \ge 4$`, r`$x^2 \ge 0$`, r`$x^2 \le 4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Plus grande racine carrée sur un intervalle`, prompt: r`Si $1 \le x \le 4$, quelle est la plus grande valeur possible de $\sqrt{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Carré d'un réel encadré par deux nombres négatifs`, prompt: r`On sait que $-4 \le x \le -1$. Quel est l'encadrement le plus précis de $x^2$ ?`, type: "qcm", options: [r`$16 \le x^2 \le 1$`, r`$1 \le x^2 \le 16$`, r`$-16 \le x^2 \le -1$`, r`$1 \le x^2 \le 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver $x$ à partir de son carré`, prompt: r`Un réel positif $x$ vérifie $4 \le x^2 \le 49$. Quelle est la plus grande valeur possible de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 2 },
    { title: r`Vrai ou faux sur le carré d'un réel négatif`, prompt: r`L'affirmation « si $a \le x \le b \le 0$, alors $a^2 \le x^2 \le b^2$ » est-elle vraie ou fausse ? Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Développer le carré d'une différence`, prompt: r`Pour tout réel $x$, on pose $f(x) = (x-2)^2$. Développer et réduire $f(x)$.`, type: "expression", answer: { type: "expression", expected: "x^2-4*x+4", variable: "x" }, difficulty: 3 },
    { title: r`Plus grand carré sur un intervalle contenant $0$`, prompt: r`On sait que $-4 \le x \le 6$. Quelle est la plus grande valeur possible de $x^2$ ?`, type: "numeric", answer: { type: "numeric", value: 36 }, difficulty: 3 },
    { title: r`Traduire une inégalité sur $x^2$`, prompt: r`L'inégalité $x^2 \le 9$ est équivalente à laquelle des conditions suivantes ?`, type: "qcm", options: [r`$0 \le x \le 3$`, r`$x \le 3$`, r`$-3 \le x \le 3$`, r`$-9 \le x \le 9$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus petite valeur possible de $x$`, prompt: r`Un réel $x$ vérifie $x^2 \le 16$. Quelle est la plus petite valeur possible de $x$ ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 4 },
    { title: r`Vrai ou faux sur les carrés et les racines`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $0 \le x \le 3$, alors $0 \le x^2 \le 9$ et $0 \le \sqrt{x} \le \sqrt{3}$.`, r`Si $x^2 \le 25$, alors $-5 \le x \le 5$.`, r`Si $-4 \le x \le -1$, alors $1 \le x^2 \le 16$.`, r`Si $x^2 \le 9$, alors $0 \le x \le 3$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Encadrer $\sqrt{x^2}$ pour $x$ négatif`, prompt: r`On sait que $-3 \le x \le -1$. Quel est l'encadrement le plus précis de $\sqrt{x^2}$ ?`, type: "qcm", options: [r`$3 \le \sqrt{x^2} \le 1$`, r`$-3 \le \sqrt{x^2} \le -1$`, r`$0 \le \sqrt{x^2} \le 3$`, r`$1 \le \sqrt{x^2} \le 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Encadrer une somme de carrés`, prompt: r`On sait que $1 \le x \le 2$ et $3 \le y \le 4$. Quel est l'encadrement le plus précis de $x^2 + y^2$ ?`, type: "qcm", options: [r`$10 \le x^2+y^2 \le 20$`, r`$4 \le x^2+y^2 \le 20$`, r`$10 \le x^2+y^2 \le 16$`, r`$9 \le x^2+y^2 \le 20$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Maximum de $x^2 + y^2$ sur deux intervalles`, prompt: r`Deux réels vérifient $-3 \le x \le 2$ et $-1 \le y \le 4$. Quelle est la plus grande valeur possible de $x^2 + y^2$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Propriétés des carrés et des racines`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies pour tous réels $x$ et $y$ (avec $M \ge 0$) ?`, type: "multi", options: [r`$\sqrt{x^2} = x$ pour tout réel $x$.`, r`Si $x^2 \le M^2$ avec $M \ge 0$, alors $-M \le x \le M$.`, r`Si $0 \le x \le y$, alors $x^2 \le y^2$ et $\sqrt{x} \le \sqrt{y}$.`, r`Si $x \le y \le 0$, alors $x^2 \le y^2$.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 5 },
    { title: r`Plus grand côté entier d'un carré d'aire bornée`, prompt: r`Un carré a une aire inférieure ou égale à $50$ cm². Quelle est la plus grande longueur entière possible de son côté, en cm ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
    { title: r`Développer et réduire $(x+3)^2 - x^2$`, prompt: r`Pour tout réel $x$, on pose $g(x) = (x+3)^2 - x^2$. Développer et réduire $g(x)$.`, type: "expression", answer: { type: "expression", expected: "6*x+9", variable: "x" }, difficulty: 6 },
  ],
  "2nde-reels-p7-s4": [
    { title: r`Encadrer l'inverse d'un réel positif`, prompt: r`Un réel $x$ vérifie $2 \le x \le 4$. Quel encadrement obtient-on pour $\dfrac{1}{x}$ ?`, type: "qcm", options: [r`$0{,}25 \le \dfrac{1}{x} \le 0{,}5$`, r`$0{,}5 \le \dfrac{1}{x} \le 0{,}25$`, r`$0{,}25 \le \dfrac{1}{x} \le 2$`, r`$2 \le \dfrac{1}{x} \le 4$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus grand inverse d'un réel positif`, prompt: r`Si $4 \le x \le 8$, quelle est la plus grande valeur possible de $\dfrac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 1 },
    { title: r`Sens de variation de la fonction inverse`, prompt: r`Sur l'intervalle $]0\,;\,+\infty[$, la fonction inverse $x \mapsto \dfrac{1}{x}$ est-elle croissante ou décroissante ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["décroissante"] }, difficulty: 1 },
    { title: r`Plus petit inverse d'un réel négatif`, prompt: r`Si $-8 \le x \le -2$, quelle est la plus petite valeur possible de $\dfrac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: -0.5 }, difficulty: 1 },
    { title: r`Encadrements corrects d'un inverse`, prompt: r`Sachant que $1 \le x \le 2$, lesquelles des propositions suivantes sont vraies pour tous ces réels ?`, type: "multi", options: [r`$0{,}5 \le \dfrac{1}{x} \le 1$`, r`$\dfrac{1}{x} \ge 1$`, r`$\dfrac{1}{x} \le 0{,}5$`, r`$0{,}4 \le \dfrac{1}{x} \le 1{,}2$`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Inverse d'un petit décimal`, prompt: r`Si $0{,}02 \le x \le 0{,}05$, quelle est la plus petite valeur possible de $\dfrac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Inverse d'un réel encadré par deux nombres négatifs`, prompt: r`On sait que $-4 \le x \le -2$. Quel est l'encadrement le plus précis de $\dfrac{1}{x}$ ?`, type: "qcm", options: [r`$-2 \le \dfrac{1}{x} \le -1$`, r`$-\dfrac{1}{2} \le \dfrac{1}{x} \le -\dfrac{1}{4}$`, r`$-\dfrac{1}{4} \le \dfrac{1}{x} \le -\dfrac{1}{2}$`, r`$\dfrac{1}{4} \le \dfrac{1}{x} \le \dfrac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Plus grand quotient de deux réels positifs`, prompt: r`Si $6 \le x \le 12$ et $2 \le y \le 3$, quelle est la plus grande valeur possible du quotient $\dfrac{x}{y}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Vrai ou faux sur l'inverse d'un négatif`, prompt: r`L'affirmation « si $a \le x \le b < 0$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$ » est-elle vraie ou fausse ? Répondre vrai ou faux.`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Simplifier un quotient de polynômes`, prompt: r`Pour tout réel $x \neq 3$, simplifier l'expression $\dfrac{x^2-9}{x-3}$.`, type: "expression", answer: { type: "expression", expected: "x+3", variable: "x" }, difficulty: 3 },
    { title: r`Quotient par un réel négatif`, prompt: r`On sait que $6 \le x \le 12$ et $-4 \le y \le -2$. Quel est l'encadrement le plus précis de $\dfrac{x}{y}$ ?`, type: "qcm", options: [r`$-\dfrac{1}{2} \le \dfrac{x}{y} \le -\dfrac{1}{4}$`, r`$-3 \le \dfrac{x}{y} \le -1{,}5$`, r`$-6 \le \dfrac{x}{y} \le -1{,}5$`, r`$-6 \le \dfrac{x}{y} \le -3$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Plus grand inverse d'un réel négatif décimal`, prompt: r`Si $-0{,}5 \le x \le -0{,}2$, quelle est la plus grande valeur possible de $\dfrac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 3 },
    { title: r`Inégalités vraies pour un quotient négatif`, prompt: r`Sachant que $6 \le x \le 9$ et $-3 \le y \le -1$, lesquelles des inégalités suivantes sont vraies pour tous ces réels ?`, type: "multi", options: [r`$-9 \le \dfrac{x}{y} \le -2$`, r`$-3 \le \dfrac{x}{y} \le -2$`, r`$\dfrac{x}{y} \le -2$`, r`$\dfrac{x}{y} \ge -9$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Simplifier un quotient avec un coefficient`, prompt: r`Pour tout réel $x \neq \dfrac{3}{2}$, simplifier l'expression $\dfrac{4x^2-9}{2x-3}$.`, type: "expression", answer: { type: "expression", expected: "2*x+3", variable: "x" }, difficulty: 4 },
    { title: r`Plus grand inverse d'une expression affine`, prompt: r`Si $2 \le x \le 5$, quelle est la plus grande valeur possible de $\dfrac{1}{x-1}$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Plus petite valeur d'un quotient de sommes`, prompt: r`Si $2 \le x \le 5$ et $1 \le y \le 4$, quelle est la plus petite valeur possible de $\dfrac{x+1}{y}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.75 }, difficulty: 4 },
    { title: r`Quotient d'un négatif par un positif`, prompt: r`On sait que $-3 \le x \le -1$ et $2 \le y \le 4$. Quel est l'encadrement le plus précis de $\dfrac{x}{y}$ ?`, type: "qcm", options: [r`$-1{,}5 \le \dfrac{x}{y} \le -0{,}75$`, r`$-0{,}75 \le \dfrac{x}{y} \le -0{,}25$`, r`$-3 \le \dfrac{x}{y} \le -1$`, r`$-1{,}5 \le \dfrac{x}{y} \le -0{,}25$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Propriétés vraies sur les inverses`, prompt: r`Parmi les quatre affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si $0 < a \le x \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$.`, r`Si $a \le x \le b < 0$, alors $\dfrac{1}{a} \le \dfrac{1}{x} \le \dfrac{1}{b}$.`, r`Si $2 \le x \le 5$, alors $0{,}2 \le \dfrac{1}{x} \le 0{,}5$.`, r`Si $-3 \le x \le -1$, alors $-1 \le \dfrac{1}{x} \le -\dfrac{1}{3}$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 5 },
    { title: r`Plus petite valeur d'un quotient de sommes`, prompt: r`Si $3 \le x \le 7$ et $1 \le y \le 4$, quelle est la plus petite valeur possible de $\dfrac{x-1}{y+1}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.4 }, difficulty: 6 },
    { title: r`Une borne supérieure de quotient est-elle correcte`, prompt: r`Si $1 \le x \le 4$ et $2 \le y \le 3$, la plus grande valeur possible de $\dfrac{x}{y}$ est-elle $2$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 6 },
  ],
  "2nde-reels-p8-s0": [
    { title: r`Multiplier une inégalité par un nombre négatif`, prompt: r`On sait que $2 \le 5$. En multipliant les deux membres par $-3$, quelle inégalité obtient-on ?`, type: "qcm", options: [r`$-6 \le -15$`, r`$-6 \ge -15$`, r`$6 \ge 15$`, r`$-6 = -15$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Piège de la racine carrée d'un carré`, prompt: r`L'égalité $\sqrt{(-3)^2} = -3$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 1 },
    { title: r`Racine carrée d'une somme`, prompt: r`Que vaut $\sqrt{9+16}$ ?`, type: "qcm", options: [r`$7$`, r`$12$`, r`$5$`, r`$25$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer la racine d'un carré`, prompt: r`Calculer $\sqrt{(-3)^2}$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Vraies égalités avec la valeur absolue`, prompt: r`Quelles égalités sont vraies pour tout réel $a$ ?`, type: "multi", options: [r`$\sqrt{a^2} = \lvert a \rvert$`, r`$\sqrt{a^2} = a$`, r`$\lvert a \rvert \ge 0$`, r`$\lvert a \rvert = a$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Comparer les carrés de deux nombres`, prompt: r`On a $-3 \le 2$. Les carrés de ces deux nombres sont $9$ et $4$. Quelle inégalité est vraie ?`, type: "qcm", options: [r`$9 \le 4$`, r`$9 \ge 4$`, r`$9 < 4$`, r`$9 = 4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Résoudre une inéquation avec valeur absolue`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\lvert x+2 \rvert < 3$. L'ensemble des solutions est :`, type: "qcm", options: [r`$]-5\,;\,1[$`, r`$]-1\,;\,5[$`, r`$[-5\,;\,1]$`, r`$]-5\,;\,1]$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Les deux solutions d'une équation avec valeur absolue`, prompt: r`L'équation $\lvert x-1 \rvert = 3$ admet deux solutions réelles. Donner la plus petite des deux.`, type: "numeric", answer: { type: "numeric", value: -2 }, difficulty: 2 },
    { title: r`Valeur absolue et nombre strictement négatif`, prompt: r`L'inéquation $\lvert x \rvert \le -2$ a-t-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non", "faux"] }, difficulty: 3 },
    { title: r`Solutions de l'équation x carré égale 9`, prompt: r`Résoudre dans $\mathbb{R}$ l'équation $x^2 = 9$. L'ensemble des solutions est :`, type: "qcm", options: [r`$\{3\}$`, r`$\{-3\}$`, r`$\{-3\,;\,3\}$`, r`$\varnothing$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Inégalité large avec valeur absolue`, prompt: r`Résoudre dans $\mathbb{R}$ l'inéquation $\lvert x-1 \rvert \le 3$. L'ensemble des solutions est :`, type: "qcm", options: [r`$]-2\,;\,4[$`, r`$[-2\,;\,4]$`, r`$[-4\,;\,2]$`, r`$]-4\,;\,2[$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Trier des écritures avec des racines carrées`, prompt: r`Parmi les écritures suivantes, lesquelles sont correctes ?`, type: "multi", options: [r`$\sqrt{(-5)^2} = 5$`, r`$\sqrt{a^2} = \lvert a \rvert$ pour tout réel $a$`, r`$\sqrt{9+16} = \sqrt{9} + \sqrt{16}$`, r`$\sqrt{(-4) \times (-9)} = \sqrt{-4} \times \sqrt{-9}$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Ensemble vide ou singleton zéro`, prompt: r`L'ensemble des solutions réelles de l'équation $\lvert x \rvert = -1$ est :`, type: "qcm", options: [r`$\varnothing$`, r`$\{0\}$`, r`$\{-1\,;\,1\}$`, r`$\mathbb{R}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compter les solutions d'une équation`, prompt: r`Combien de nombres réels $x$ vérifient l'équation $\lvert x+2 \rvert = 3$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Inéquation toujours vraie`, prompt: r`Pour un réel $a$ fixé, l'inéquation $\lvert x-a \rvert \ge -2$ est-elle vérifiée par tout réel $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui", "vrai"] }, difficulty: 4 },
    { title: r`Intersection de deux intervalles`, prompt: r`Soient $A = [-2\,;\,3]$ et $B = ]1\,;\,5]$. L'ensemble $A \cap B$ est :`, type: "qcm", options: [r`$[-2\,;\,5]$`, r`$]1\,;\,3]$`, r`$]1\,;\,3[$`, r`$[-2\,;\,1[$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Intersection, réunion et crochets`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$[-2\,;\,3] \cap ]1\,;\,5] = ]1\,;\,3]$`, r`$[-2\,;\,3] \cup ]1\,;\,5] = [-2\,;\,5]$`, r`$[-3\,;\,1[ \cap [1\,;\,4] = \{1\}$`, r`Si $x < 2$, alors $x^2 < 4$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 5 },
    { title: r`Compter les entiers solutions d'une inéquation`, prompt: r`Combien de nombres entiers relatifs $x$ vérifient l'inégalité $\lvert x+2 \rvert < 3$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 5 },
    { title: r`Repérer l'oubli dans une résolution`, prompt: r`Pour résoudre $\lvert x+2 \rvert < 3$, un élève écrit $x+2 < 3$ donc $x < 1$ et conclut $S = ]-\infty\,;\,1[$. Quelle erreur a-t-il commise ?`, type: "qcm", options: [r`Il a confondu $\le$ et $<$`, r`Il a oublié de multiplier par $-1$`, r`Il a oublié que la valeur absolue est toujours négative`, r`Il a oublié la seconde inégalité $x+2 > -3$ (double inégalité)`], answer: { type: "qcm", correct: [3] }, difficulty: 6 },
    { title: r`Division par une inconnue sans discussion du signe`, prompt: r`Un élève écrit : « $x^2 \le x \iff x \le 1$ en divisant par $x$ ». Pourquoi ce raisonnement est-il faux ?`, type: "qcm", options: [r`Parce que $x^2 \le x$ n'a pas de solution`, r`Parce que $x$ est toujours strictement positif`, r`Parce que le sens change quand $x<0$ et que la division par $0$ est interdite`, r`Parce qu'il faut élever au carré`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-reels-p9-s0": [
    { title: r`Reconnaître le carré d'une différence`, prompt: r`Pour tous réels $a$ et $b$, l'expression $a^2 + b^2 - 2ab$ est égale à :`, type: "qcm", options: [r`$(a+b)^2$`, r`$(a-b)^2$`, r`$a^2 + b^2$`, r`$2ab$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Première inégalité issue d'un carré`, prompt: r`Pour tous réels $a$ et $b$, l'inégalité $(a-b)^2 \ge 0$ permet d'affirmer que :`, type: "qcm", options: [r`$a^2 + b^2 \ge 2ab$`, r`$a^2 + b^2 \le 2ab$`, r`$a^2 + b^2 \ge 4ab$`, r`$a^2 + b^2 \le ab$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Unicidade de la valeur d'égalité pour $x + \frac1x = 2$`, prompt: r`Pour $x > 0$, l'égalité $x + \dfrac{1}{x} = 2$ a-t-elle lieu pour une seule valeur de $x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Traduire $(x-1)^2 \ge 0$ en inégalité`, prompt: r`Pour tout réel $x$, l'inégalité $(x-1)^2 \ge 0$ équivaut à :`, type: "qcm", options: [r`$x^2 + 1 \le 2x$`, r`$x^2 \ge 1$`, r`$x^2 + 1 \ge 2x$`, r`$x \ge 1$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Valeur minimale de $x^2 + \frac{1}{x^2}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x^2 + \dfrac{1}{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Égalités pour une valeur particulière`, prompt: r`Pour $x = 3$, laquelle de ces égalités est réalisée ?`, type: "qcm", options: [r`$x + \dfrac{1}{x} = 2$`, r`$x^2 + \dfrac{1}{x^2} = 2$`, r`$(x-1)^2 = 0$`, r`Aucune de ces trois égalités n'est réalisée pour $x = 3$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Reconnaître des expressions égales à $a^2 + b^2 - 2ab$`, prompt: r`Lesquelles de ces expressions sont égales à $a^2 + b^2 - 2ab$ pour tous réels $a$ et $b$ ?`, type: "multi", options: [r`$(a-b)^2$`, r`$(b-a)^2$`, r`$a^2 + b^2 + 2ab$`, r`$(a+b)^2 - 4ab$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Calcul direct de $a^2 + b^2 - 2ab$`, prompt: r`Pour $a = 5$ et $b = 2$, calculer $a^2 + b^2 - 2ab$.`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Mettre $x + \frac1x - 2$ sous forme de carré`, prompt: r`Pour $x > 0$, l'inégalité $x + \dfrac{1}{x} \ge 2$ se démontre en écrivant :`, type: "qcm", options: [r`$x + \dfrac{1}{x} - 2 = \dfrac{(x+1)^2}{x}$`, r`$x + \dfrac{1}{x} - 2 = \dfrac{(x-1)^2}{x}$`, r`$x + \dfrac{1}{x} - 2 = \dfrac{x^2+1}{x}$`, r`$x + \dfrac{1}{x} - 2 = (x-1)^2$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Valeur d'égalité pour $x + \frac1x$`, prompt: r`Quelle valeur de $x > 0$ rend $x + \dfrac{1}{x}$ égal à $2$ ?`, type: "qcm", options: [r`$x = 1$`, r`$x = 2$`, r`$x = \dfrac{1}{2}$`, r`$x = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Inégalité avec la moyenne des carrés`, prompt: r`Pour tous réels $a$ et $b$, laquelle de ces inégalités est vraie ?`, type: "qcm", options: [r`$a^2 + b^2 \le 2ab$`, r`$(a+b)^2 \ge 2(a^2 + b^2)$`, r`$a^2 + b^2 \ge \dfrac{(a+b)^2}{2}$`, r`$a^2 + b^2 \le \dfrac{(a+b)^2}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Minimiser $x + \frac{9}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x + \dfrac{9}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 3 },
    { title: r`Inégalités vraies pour tout $x > 0$`, prompt: r`Lesquelles de ces inégalités sont vraies pour tout réel $x > 0$ ?`, type: "multi", options: [r`$x + \dfrac{1}{x} \ge 2$`, r`$x^2 + \dfrac{1}{x^2} \ge 2$`, r`$x + \dfrac{1}{x} \ge x^2 + \dfrac{1}{x^2}$`, r`$x^2 + 1 \ge 2x$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Égalité entre $x + \frac1x$ et $x^2 + \frac{1}{x^2}$`, prompt: r`Pour $x > 0$, l'égalité $x + \dfrac{1}{x} = x^2 + \dfrac{1}{x^2}$ a lieu si et seulement si :`, type: "qcm", options: [r`$x = 1$`, r`$x = 2$`, r`$x = \dfrac{1}{2}$`, r`elle n'a jamais lieu`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Maximiser un produit à somme fixée`, prompt: r`Soient $a$ et $b$ deux réels tels que $a + b = 4$. Quelle est la valeur maximale de $ab$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Inégalité à trois variables`, prompt: r`Pour tous réels $a$, $b$ et $c$, on a $a^2 + b^2 + c^2 \ge ab + bc + ca$. Quel est le plus grand réel $m$ tel que $a^2 + b^2 + c^2 \ge m(ab + bc + ca)$ pour tous réels $a$, $b$ et $c$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Produit maximal sous contrainte de carrés`, prompt: r`Soient $a$ et $b$ deux réels tels que $a^2 + b^2 = 1$. Quelle est la valeur maximale de $ab$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 5 },
    { title: r`Signe de $a^2 + b^2 - ab$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $a^2 + b^2 - ab$ est :`, type: "qcm", options: [r`toujours nulle`, r`toujours strictement positive, sauf si $a = b = 0$ où elle est nulle`, r`toujours strictement négative`, r`nulle si et seulement si $a = b$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Démarche correcte pour $a^2 + b^2 \ge 2ab$`, prompt: r`On veut démontrer que pour tous réels $a$ et $b$, $a^2 + b^2 \ge 2ab$. Laquelle de ces démarches est correcte ?`, type: "qcm", options: [r`On teste l'inégalité pour $a = 1$, $b = 2$ et on conclut qu'elle est vraie pour tous les réels.`, r`On écrit $a^2 + b^2 - 2ab = (a-b)^2 \ge 0$, ce qui donne $a^2 + b^2 \ge 2ab$.`, r`On écrit $a^2 + b^2 - 2ab = (a+b)^2 \ge 0$, ce qui donne l'inégalité voulue.`, r`On divise les deux membres par $ab$ puis on conclut.`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Constante optimale dans $(a+b)^2 \le m(a^2+b^2)$`, prompt: r`Quel est le plus petit réel $m$ tel que $(a+b)^2 \le m(a^2 + b^2)$ pour tous réels $a$ et $b$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "2nde-reels-p9-s1": [
    { title: r`Énoncé de l'inégalité AM-GM pour deux réels positifs`, prompt: r`Pour tous réels $a \ge 0$ et $b \ge 0$, l'inégalité $\dfrac{a+b}{2} \ge \sqrt{ab}$ est :`, type: "qcm", options: [r`toujours vraie, avec égalité si et seulement si $a = b$`, r`vraie seulement lorsque $a$ et $b$ sont des entiers`, r`toujours fausse`, r`vraie avec égalité si et seulement si $a = 0$ ou $b = 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de $x + \dfrac{4}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x + \dfrac{4}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Comparer moyenne arithmétique et moyenne géométrique`, prompt: r`Pour $a = 2$ et $b = 8$, on a $\dfrac{a+b}{2} = 5$ et $\sqrt{ab} = 4$. Quelle comparaison est vraie ?`, type: "qcm", options: [r`$\dfrac{a+b}{2} = \sqrt{ab}$`, r`$\dfrac{a+b}{2} > \sqrt{ab}$`, r`$\dfrac{a+b}{2} < \sqrt{ab}$`, r`$\sqrt{ab} = 8$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Cas d'égalité avec deux nombres égaux`, prompt: r`Pour $a = b = 5$, l'égalité $\dfrac{a+b}{2} = \sqrt{ab}$ a-t-elle lieu ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Développer une expression avec $\sqrt{x}$`, prompt: r`Pour $x > 0$, l'expression $\left(\sqrt{x} - \dfrac{2}{\sqrt{x}}\right)^2 + 4$ est égale à une expression de la forme $x + \dfrac{a}{x}$. Donner cette expression (par exemple $x+3/x$).`, type: "expression", answer: { type: "expression", expected: "x+4/x", variable: "x" }, difficulty: 2 },
    { title: r`Valeur d'égalité pour $x + \dfrac{16}{x}$`, prompt: r`Pour $x > 0$, on sait que $x + \dfrac{16}{x} \ge 8$. Pour quelle valeur de $x$ l'égalité a-t-elle lieu ?`, type: "qcm", options: [r`$x = 2$`, r`$x = 8$`, r`$x = 4$`, r`$x = 16$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Minimum de $x + \dfrac{25}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $x + \dfrac{25}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 2 },
    { title: r`Reconnaître l'inégalité AM-GM`, prompt: r`Pour tous réels $a > 0$ et $b > 0$, laquelle de ces inégalités est l'inégalité arithmético-géométrique ?`, type: "qcm", options: [r`$\sqrt{ab} \ge \dfrac{a+b}{2}$`, r`$\sqrt{a} + \sqrt{b} \le \sqrt{a+b}$`, r`$ab \ge (a+b)^2$`, r`$\dfrac{a+b}{2} \ge \sqrt{ab}$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Nommer la moyenne géométrique`, prompt: r`Pour $a = 1$ et $b = 4$, on a $\dfrac{a+b}{2} = 2{,}5$ et $\sqrt{ab} = 2$. Comment appelle-t-on le nombre $\sqrt{ab}$ ? Répondre par un adjectif.`, type: "short", answer: { type: "short", accepted: ["géométrique"] }, difficulty: 3 },
    { title: r`Inégalités vraies pour $a,b \ge 0$`, prompt: r`Lesquelles de ces inégalités sont vraies pour tous réels $a \ge 0$ et $b \ge 0$ ?`, type: "multi", options: [r`$\dfrac{a+b}{2} \ge \sqrt{ab}$`, r`$a+b \ge 2\sqrt{ab}$`, r`$ab \le \left(\dfrac{a+b}{2}\right)^2$`, r`$\dfrac{a+b}{2} \le \sqrt{ab}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Minimum de $x + \dfrac{4}{x-1}$`, prompt: r`Pour $x > 1$, quelle est la valeur minimale de $x + \dfrac{4}{x-1}$ ?`, type: "qcm", options: [r`$3$`, r`$4$`, r`$6$`, r`$5$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum de $2x + \dfrac{8}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $2x + \dfrac{8}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Maximum d'un produit $x(4-x)$`, prompt: r`Pour tout réel $x$, quelle est la valeur maximale de $x(4-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Cas d'égalité dans AM-GM`, prompt: r`Pour $a,b > 0$, lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\dfrac{a+b}{2} \ge \sqrt{ab}$, avec égalité si et seulement si $a = b$`, r`Pour $x > 0$, $x + \dfrac{9}{x} \ge 6$, avec égalité si et seulement si $x = 3$`, r`Pour $a = 1$ et $b = 4$, on a $\dfrac{a+b}{2} = \sqrt{ab}$`, r`Pour $x > 0$, $2x + \dfrac{8}{x} \ge 8$, avec égalité si et seulement si $x = 2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Le minimum de $x + \dfrac{9}{x}$ est-il atteint ?`, prompt: r`Pour $x > 0$, le minimum de $x + \dfrac{9}{x}$ vaut $6$ et est atteint pour $x = 3$. Répondre par oui ou non : ce minimum est-il effectivement atteint ?`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Inégalité $(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right) \ge 4$`, prompt: r`Pour tous réels $a > 0$ et $b > 0$, l'expression $(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right)$ est :`, type: "qcm", options: [r`toujours égale à $4$`, r`toujours supérieure ou égale à $4$, avec égalité si et seulement si $a = b$`, r`toujours inférieure ou égale à $4$`, r`toujours supérieure ou égale à $2$, avec égalité si $a = 2b$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Produit maximal à somme fixée`, prompt: r`Pour $x > 0$ et $y > 0$ tels que $x + y = 10$, quelle est la valeur maximale de $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Simplifier $\dfrac{x^2+9}{x}$`, prompt: r`Pour $x > 0$, écrire l'expression $\dfrac{x^2+9}{x}$ sous la forme $x + \dfrac{a}{x}$. Donner cette expression (par exemple $x+2/x$).`, type: "expression", answer: { type: "expression", expected: "x+9/x", variable: "x" }, difficulty: 5 },
    { title: r`Trois inégalités classiques`, prompt: r`Lesquelles de ces affirmations sont vraies pour tous réels strictement positifs $a$ et $b$ ?`, type: "multi", options: [r`$(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right) \ge 4$`, r`Pour $x > 0$, $x^2 + \dfrac{1}{x^2} \ge 2$`, r`$ab \le \left(\dfrac{a+b}{2}\right)^2$`, r`$\dfrac{a+b}{2} \le 2\sqrt{ab}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Minimum de $\dfrac{x^2+3x+4}{x}$`, prompt: r`Pour $x > 0$, quelle est la valeur minimale de $\dfrac{x^2+3x+4}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
  "2nde-reels-p9-s2": [
    { title: r`Formule de $\max(x\,;\,y)$`, prompt: r`Pour tous réels $x$ et $y$, l'expression $\max(x\,;\,y)$ est égale à :`, type: "qcm", options: [r`$\dfrac{x+y-\lvert x-y \rvert}{2}$`, r`$\dfrac{x+y+\lvert x+y \rvert}{2}$`, r`$\dfrac{x+y+\lvert x-y \rvert}{2}$`, r`$\dfrac{\lvert x-y \rvert}{2}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calcul direct d'un maximum`, prompt: r`Calculer $\max(3\,;\,-5)$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Somme du max et du min`, prompt: r`Pour tous réels $x$ et $y$, a-t-on $\max(x\,;\,y) + \min(x\,;\,y) = x + y$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Calcul direct d'un minimum`, prompt: r`Calculer $\min(-2\,;\,5)$.`, type: "qcm", options: [r`$-2$`, r`$5$`, r`$3$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de deux nombres négatifs`, prompt: r`Calculer $\max(-4\,;\,-1)$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 2 },
    { title: r`Simplifier $\max(x\,;\,-x)$`, prompt: r`Pour tout réel $x$, l'expression $\max(x\,;\,-x)$ est égale à :`, type: "qcm", options: [r`$x$`, r`$-x$`, r`$\lvert x \rvert$`, r`$0$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Signe de $\max(x\,;\,-x)$ pour $x = -5$`, prompt: r`Pour $x = -5$, le réel $\max(x\,;\,-x)$ est-il strictement positif ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Calculer $\max(x\,;\,2-x)$ en $x = 1$`, prompt: r`Pour $x = 1$, calculer $\max(x\,;\,2-x)$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Égalités vraies entre max et min`, prompt: r`Lesquelles de ces égalités sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$\max(x\,;\,y) - \min(x\,;\,y) = \lvert x-y \rvert$`, r`$\max(x\,;\,y) + \min(x\,;\,y) = x+y$`, r`$\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$`, r`$\max(x\,;\,y) = \dfrac{\lvert x+y \rvert + x + y}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Simplifier $\min(x\,;\,-x)$`, prompt: r`Pour tout réel $x$, l'expression $\min(x\,;\,-x)$ est égale à :`, type: "qcm", options: [r`$x$`, r`$\lvert x \rvert$`, r`$0$`, r`$-\lvert x \rvert$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Minimum de $\max(x\,;\,1-x)$`, prompt: r`Lorsque $x$ décrit $\mathbb{R}$, quelle est la valeur minimale de $\max(x\,;\,1-x)$ ?`, type: "qcm", options: [r`$\dfrac{1}{2}$`, r`$1$`, r`$0$`, r`$2$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Maximum de $\min(x\,;\,3-x)$ sur $[0\,;\,3]$`, prompt: r`Pour $x \in [0\,;\,3]$, quelle est la valeur maximale de $\min(x\,;\,3-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 1.5 }, difficulty: 3 },
    { title: r`Somme de $\max(x\,;\,1)$ et $\min(x\,;\,1)$`, prompt: r`Pour $x \ge 1$, on a $\max(x\,;\,1) = x$ et $\min(x\,;\,1) = 1$. Donner l'expression de $\max(x\,;\,1) + \min(x\,;\,1)$ (par exemple $x+2$).`, type: "expression", answer: { type: "expression", expected: "x+1", variable: "x" }, difficulty: 4 },
    { title: r`Inégalités vraies avec max et min`, prompt: r`Lesquelles de ces inégalités ou égalités sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$\max(x\,;\,y) \ge \dfrac{x+y}{2}$`, r`$\min(x\,;\,y) \le \dfrac{x+y}{2}$`, r`$\max(x\,;\,y) \ge \lvert x-y \rvert$`, r`$\max(x\,;\,y) + \min(x\,;\,y) = x+y$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Minimum de $\max(2x\,;\,3-x)$`, prompt: r`Lorsque $x$ décrit $\mathbb{R}$, quelle est la valeur minimale de $\max(2x\,;\,3-x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 4 },
    { title: r`Identifier $\max(x\,;\,y) - \min(x\,;\,y)$`, prompt: r`Pour tous réels $x$ et $y$, l'expression $\max(x\,;\,y) - \min(x\,;\,y)$ est égale à :`, type: "qcm", options: [r`$x-y$`, r`$\lvert x-y \rvert$`, r`$\lvert x+y \rvert$`, r`$\dfrac{\lvert x-y \rvert}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Retrouver $\lvert x-y \rvert$ à partir de max et min`, prompt: r`Soient $x$ et $y$ deux réels tels que $\max(x\,;\,y) = 5$ et $\min(x\,;\,y) = -2$. Que vaut $\lvert x-y \rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 5 },
    { title: r`Maximum de trois réels`, prompt: r`Pour tous réels $x$, $y$ et $z$, l'expression $\max(x\,;\,y\,;\,z)$ est égale à :`, type: "qcm", options: [r`$\max(\max(x\,;\,y)\,;\,z)$`, r`$\max(x\,;\,y) + z$`, r`$\dfrac{x+y+z}{3}$`, r`$\min(x\,;\,y) + z$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Égalités vraies avec max, min et valeur absolue`, prompt: r`Lesquelles de ces égalités sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$\max(x\,;\,y) = -\min(-x\,;\,-y)$`, r`$\lvert x-y \rvert = \max(x\,;\,y) - \min(x\,;\,y)$`, r`$\max(x\,;\,y)^2 = \max(x^2\,;\,y^2)$`, r`$\min(x\,;\,y) = \dfrac{x+y-\lvert x-y \rvert}{2}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Constance de $\max(x\,;\,2-x) + \min(x\,;\,2-x)$`, prompt: r`Pour tout réel $x$, on pose $f(x) = \max(x\,;\,2-x) + \min(x\,;\,2-x)$. Quelle est la valeur de $f(x)$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 6 },
  ],
  "2nde-reels-p9-s3": [
    { title: r`Contenu de l'intervalle entre deux réels distincts`, prompt: r`Entre deux réels distincts $a$ et $b$ avec $a < b$, il existe toujours :`, type: "qcm", options: [r`un entier`, r`un rationnel`, r`aucun nombre`, r`seulement un irrationnel`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Position de l'entier $p$ dans la preuve de densité`, prompt: r`Dans la preuve de la densité de $\mathbb{Q}$ dans $\mathbb{R}$, on pose $p = \lfloor 10^n a \rfloor + 1$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`$p \le 10^n a$`, r`$p < 10^n a$`, r`$p > 10^n a$`, r`$p = 10^n a$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Partie entière d'une fraction positive`, prompt: r`Calculer $\lfloor \frac{7}{3} \rfloor$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Partie entière d'un nombre décimal négatif`, prompt: r`Calculer $\lfloor -2{,}3 \rfloor$.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 1 },
    { title: r`Vocabulaire de la partie entière`, prompt: r`Le plus grand entier inférieur ou égal à un réel $t$ s'appelle la ... de $t$. Donner le nom attendu.`, type: "short", answer: { type: "short", accepted: ["partie entière"] }, difficulty: 2 },
    { title: r`Trouver un rationnel entre deux fractions`, prompt: r`Lequel de ces nombres est strictement compris entre $\frac{1}{3}$ et $\frac{1}{2}$ ?`, type: "qcm", options: [r`$\frac{2}{5}$`, r`$\frac{1}{6}$`, r`$\frac{3}{5}$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Caractérisation de la partie entière`, prompt: r`Pour tout réel $x$, la partie entière $\lfloor x \rfloor$ est l'unique entier tel que :`, type: "qcm", options: [r`$\lfloor x \rfloor < x < \lfloor x \rfloor + 1$`, r`$\lfloor x \rfloor \le x \le \lfloor x \rfloor + 1$`, r`$\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$`, r`$\lfloor x \rfloor > x$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Premier entier $n$ pour un intervalle de longueur $0{,}3$`, prompt: r`Quel est le plus petit entier $n \ge 0$ tel que $10^n \times 0{,}3 > 1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 2 },
    { title: r`Densité des rationnels et des irrationnels`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Entre $\frac{1}{3}$ et $\frac{1}{2}$, il existe un rationnel.`, r`Entre $\frac{1}{3}$ et $\frac{1}{2}$, il existe un irrationnel.`, r`L'ensemble $\mathbb{Q}$ est dense dans $\mathbb{R}$.`, r`Entre deux réels distincts, il existe toujours un entier.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Compter des dixièmes dans un intervalle`, prompt: r`Combien d'entiers $p$ vérifient $0{,}2 < \frac{p}{10} < 0{,}8$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 3 },
    { title: r`Rôle de la condition $10^n(b-a) > 1$`, prompt: r`Dans la preuve de la densité de $\mathbb{Q}$ dans $\mathbb{R}$, pourquoi choisit-on $n$ tel que $10^n(b-a) > 1$ ?`, type: "qcm", options: [r`Pour rendre $a$ et $b$ entiers`, r`Pour que $10^n(b-a)$ soit un entier`, r`Pour que $\frac{p}{10^n}$ soit un entier naturel`, r`Pour que l'intervalle $]10^n a\,;\,10^n b[$ contienne un entier`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Rationnel obtenu par la méthode pour $\frac{2}{7}$ et $\frac{3}{7}$`, prompt: r`On pose $a = \frac{2}{7}$ et $b = \frac{3}{7}$, puis $n = 1$ et $p = \lfloor 10^n a \rfloor + 1$. Combien vaut $\frac{p}{10^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 3 },
    { title: r`Plus petit $n$ pour un très petit intervalle`, prompt: r`On pose $a = 0{,}01$ et $b = 0{,}013$. Quel est le plus petit entier $n \ge 0$ tel que $10^n(b-a) > 1$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 4 },
    { title: r`Propriétés vraies de la partie entière`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Pour tout réel $x$, $\lfloor x \rfloor \le x$`, r`Pour tout réel $x$, $\lfloor x+1 \rfloor = \lfloor x \rfloor + 1$`, r`Pour tous réels $x$ et $y$, $\lfloor x \rfloor + \lfloor y \rfloor = \lfloor x+y \rfloor$`, r`Pour tout réel $x$, $\lfloor -x \rfloor = -\lfloor x \rfloor$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Compter des centièmes dans un intervalle`, prompt: r`Combien d'entiers $p$ vérifient $\frac{1}{4} < \frac{p}{100} < \frac{1}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Compter des millièmes entre $\frac{1}{3}$ et $\frac{1}{2}$`, prompt: r`Combien d'entiers $p$ vérifient $\frac{1}{3} < \frac{p}{1000} < \frac{1}{2}$ ?`, type: "numeric", answer: { type: "numeric", value: 166 }, difficulty: 4 },
    { title: r`Plus petit entier $q$ pour un irrationnel dans un intervalle`, prompt: r`On pose $x_q = \frac{q}{100} + \frac{\sqrt{2}}{100}$. Quel est le plus petit entier $q$ tel que $0{,}3 < x_q < 0{,}4$ ?`, type: "numeric", answer: { type: "numeric", value: 29 }, difficulty: 5 },
    { title: r`Synthèse sur la densité`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Entre deux réels distincts, il existe une infinité de rationnels.`, r`Entre deux réels distincts, il existe un irrationnel.`, r`Il existe un plus grand rationnel strictement inférieur à $\sqrt{2}$.`, r`L'ensemble des irrationnels est dense dans $\mathbb{R}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Rationnel obtenu par la méthode pour $\frac{1}{7}$ et $\frac{1}{6}$`, prompt: r`On pose $a = \frac{1}{7}$ et $b = \frac{1}{6}$, puis $n = 2$ et $p = \lfloor 10^n a \rfloor + 1$. Combien vaut $\frac{p}{10^n}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 6 },
    { title: r`Entier contenu dans un intervalle de longueur 1`, prompt: r`Pour tout réel $x$, l'intervalle $[x\,;\,x+1[$ contient :`, type: "qcm", options: [r`aucun entier`, r`exactement un entier`, r`exactement deux entiers`, r`une infinité d'entiers`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-reels-p9-s4": [
    { title: r`Inégalité triangulaire`, prompt: r`Pour tous réels $u$ et $v$, l'inégalité $\lvert u+v \rvert \le \lvert u \rvert + \lvert v \rvert$ est appelée inégalité :`, type: "qcm", options: [r`triangulaire`, r`de Pythagore`, r`des moyennes`, r`strictement fausse`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majorer $\lvert x+2 \rvert$ quand $\lvert x-2 \rvert \le 0{,}1$`, prompt: r`Si $\lvert x-2 \rvert \le 0{,}1$, quel majorant obtient-on pour $\lvert x+2 \rvert$ en écrivant $x+2 = (x-2)+4$ ?`, type: "qcm", options: [r`$0{,}1$`, r`$4$`, r`$4{,}1$`, r`$3{,}9$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Majorer $\lvert x+3 \rvert$ quand $\lvert x-3 \rvert \le 0{,}2$`, prompt: r`Si $\lvert x-3 \rvert \le 0{,}2$, quel majorant obtient-on pour $\lvert x+3 \rvert$ en écrivant $x+3 = (x-3)+6$ ?`, type: "qcm", options: [r`$2{,}8$`, r`$3{,}2$`, r`$6$`, r`$6{,}2$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Majorer $\lvert x^2-25 \rvert$`, prompt: r`Si $\lvert x-5 \rvert \le 0{,}1$, quel majorant obtient-on pour $\lvert x^2-25 \rvert$ par la méthode du produit de deux écarts ?`, type: "numeric", answer: { type: "numeric", value: 1.01 }, difficulty: 1 },
    { title: r`Nom de l'inégalité triangulaire`, prompt: r`Quel nom donne-t-on à l'inégalité $\lvert u+v \rvert \le \lvert u \rvert + \lvert v \rvert$ ?`, type: "short", answer: { type: "short", accepted: ["inégalité triangulaire"] }, difficulty: 2 },
    { title: r`Majorer $\lvert x+1 \rvert$ quand $\lvert x-1 \rvert \le 0{,}2$`, prompt: r`Si $\lvert x-1 \rvert \le 0{,}2$, quel majorant obtient-on pour $\lvert x+1 \rvert$ ?`, type: "qcm", options: [r`$2{,}2$`, r`$1{,}8$`, r`$1{,}2$`, r`$0{,}2$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Factorisation de $\lvert x^2-9 \rvert$`, prompt: r`Pour majorer $\lvert x^2-9 \rvert$ par un produit de deux écarts, on utilise :`, type: "qcm", options: [r`$\lvert x-3 \rvert + \lvert x+3 \rvert$`, r`$\lvert x-9 \rvert \lvert x+9 \rvert$`, r`$\lvert x-3 \rvert \lvert x+3 \rvert$`, r`$\lvert x-3 \rvert^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Majorer $\lvert x^2-4 \rvert$ quand $\lvert x-2 \rvert \le 0{,}05$`, prompt: r`Si $\lvert x-2 \rvert \le 0{,}05$, quel majorant obtient-on pour $\lvert x^2-4 \rvert$ par la méthode du produit de deux écarts ?`, type: "numeric", answer: { type: "numeric", value: 0.2025 }, difficulty: 2 },
    { title: r`Affirmations vraies sur un encadrement de $x$ autour de 2`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x+2 \rvert \le 4{,}1$.`, r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x^2-4 \rvert \le 0{,}41$.`, r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $x \in [1{,}9\,;\,2{,}1]$.`, r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x^2-4 \rvert \le 0{,}4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Majorer $\lvert x^2-4 \rvert$ quand $\lvert x-2 \rvert \le 0{,}2$`, prompt: r`Si $\lvert x-2 \rvert \le 0{,}2$, quel majorant obtient-on pour $\lvert x^2-4 \rvert$ par la méthode du produit de deux écarts ?`, type: "numeric", answer: { type: "numeric", value: 0.84 }, difficulty: 3 },
    { title: r`Meilleur majorant de $\lvert x^2-9 \rvert$ quand $\lvert x-3 \rvert \le 0{,}2$`, prompt: r`On sait que $\lvert x-3 \rvert \le 0{,}2$. Parmi les majorants suivants, lequel obtient-on par la méthode du produit de deux écarts ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}6$`, r`$0{,}64$`, r`$1{,}24$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Majorer $\lvert x^2-25 \rvert$ quand $\lvert x-5 \rvert \le 0{,}05$`, prompt: r`Si $\lvert x-5 \rvert \le 0{,}05$, quel majorant obtient-on pour $\lvert x^2-25 \rvert$ par la méthode du produit de deux écarts ?`, type: "numeric", answer: { type: "numeric", value: 0.5025 }, difficulty: 3 },
    { title: r`Majorer $\lvert x^3-1 \rvert$ quand $\lvert x-1 \rvert \le 0{,}1$`, prompt: r`Si $\lvert x-1 \rvert \le 0{,}1$, on écrit $x^3-1 = (x-1)(x^2+x+1)$. Quel majorant obtient-on pour $\lvert x^3-1 \rvert$ en majorant $x^2+x+1$ par $3{,}31$ ?`, type: "numeric", answer: { type: "numeric", value: 0.331 }, difficulty: 4 },
    { title: r`Inégalités vraies pour majorer un écart`, prompt: r`Cocher toutes les affirmations vraies.`, type: "multi", options: [r`Pour tous réels $u$ et $v$, $\lvert u+v \rvert \le \lvert u \rvert + \lvert v \rvert$.`, r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x+2 \rvert \le 4{,}1$.`, r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x^2-4 \rvert \le 0{,}41$.`, r`Si $\lvert x-2 \rvert \le 0{,}1$, alors $x \in ]1{,}9\,;\,2{,}1[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Plus petit majorant entier de $\lvert x^2-16 \rvert$`, prompt: r`Si $\lvert x-4 \rvert \le 0{,}1$, quel est le plus petit nombre entier $M$ tel que $\lvert x^2-16 \rvert \le M$ pour tous les $x$ considérés ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Plus grand $\delta$ pour $\lvert x^2-4 \rvert \le 0{,}41$`, prompt: r`Quel est le plus grand réel $\delta \ge 0$ tel que l'implication $\lvert x-2 \rvert \le \delta \Rightarrow \lvert x^2-4 \rvert \le 0{,}41$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 4 },
    { title: r`Plus grand $\delta$ pour $\lvert x^2-4 \rvert \le 0{,}84$`, prompt: r`Quel est le plus grand réel $\delta \ge 0$ tel que l'implication $\lvert x-2 \rvert \le \delta \Rightarrow \lvert x^2-4 \rvert \le 0{,}84$ soit vraie ?`, type: "numeric", answer: { type: "numeric", value: 0.2 }, difficulty: 5 },
    { title: r`Rédaction correcte d'une majoration`, prompt: r`On veut montrer que $\lvert x-2 \rvert \le 0{,}1$ entraîne $\lvert x^2-4 \rvert \le 0{,}41$. Quelle rédaction est correcte ?`, type: "qcm", options: [r`Il suffit de tester $x = 2{,}1$, car c'est la borne la plus défavorable.`, r`On écrit $\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert$, puis $\lvert x+2 \rvert = \lvert (x-2)+4 \rvert \le \lvert x-2 \rvert + 4 \le 4{,}1$, donc $\lvert x^2-4 \rvert \le 0{,}1 \times 4{,}1 = 0{,}41$.`, r`On écrit $\lvert x^2-4 \rvert = \lvert x-2 \rvert + \lvert x+2 \rvert \le 0{,}1 + 4{,}1 = 4{,}2$.`, r`On écrit $\lvert x+2 \rvert = \lvert x-2 \rvert + 4$, donc $\lvert x+2 \rvert \le 4$.`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Maximum de $\lvert x^2-2x \rvert$ quand $\lvert x-1 \rvert \le 0{,}1$`, prompt: r`Quelle est la plus grande valeur possible de $\lvert x^2-2x \rvert$ lorsque $\lvert x-1 \rvert \le 0{,}1$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
    { title: r`Majorer $\lvert x^3-8 \rvert$ quand $\lvert x-2 \rvert \le 0{,}1$`, prompt: r`Si $\lvert x-2 \rvert \le 0{,}1$, on écrit $x^3-8 = (x-2)(x^2+2x+4)$. Quel majorant obtient-on pour $\lvert x^3-8 \rvert$ en majorant $x^2+2x+4$ sur l'intervalle considéré ?`, type: "numeric", answer: { type: "numeric", value: 1.261 }, difficulty: 6 },
  ],
  "2nde-reels-p9-s5": [
    { title: r`Traduire $\lvert u_n - \ell \rvert \le \varepsilon$ en intervalle`, prompt: r`Pour un réel $\ell$ et un réel $\varepsilon > 0$, l'inégalité $\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à :`, type: "qcm", options: [r`$u_n \in ]\ell-\varepsilon\,;\,\ell+\varepsilon[$`, r`$u_n \in [\ell\,;\,\ell+\varepsilon]$`, r`$u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$`, r`$u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon[$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Seuil pour $1/n \le 0{,}01$`, prompt: r`Quel est le plus petit entier $N$ tel que $\dfrac{1}{n} \le 0{,}01$ pour tout entier $n \ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 1 },
    { title: r`Convergence de $1/n$`, prompt: r`La suite $u_n = \dfrac{1}{n}$ tend-elle vers $0$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Croissance de la racine carrée`, prompt: r`La fonction racine carrée est croissante sur $[0\,;\,+\infty[$. Pour tous réels $x$ et $y$ tels que $0 \le x \le y$, on a donc :`, type: "qcm", options: [r`$\sqrt{x} \ge \sqrt{y}$`, r`$\sqrt{x} \le y$`, r`$\sqrt{y} \le \sqrt{x}$`, r`$\sqrt{x} \le \sqrt{y}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Majorer $\sqrt{x}$ sur $[4\,;\,9]$`, prompt: r`Si $4 \le x \le 9$, alors $2 \le \sqrt{x} \le M$. Que vaut le majorant $M$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Écart de $u_n = 1 + \dfrac{1}{n}$ à sa limite`, prompt: r`Pour $u_n = 1 + \dfrac{1}{n}$ et $\ell = 1$, l'écart $\lvert u_n - 1 \rvert$ est égal à :`, type: "qcm", options: [r`$n$`, r`$\dfrac{1}{n}$`, r`$1$`, r`$1 - \dfrac{1}{n}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Seuil pour $1/n \le 0{,}02$`, prompt: r`Quel est le plus petit entier $N$ tel que $\dfrac{1}{n} \le 0{,}02$ pour tout entier $n \ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 2 },
    { title: r`Seuil pour $u_n = \dfrac{1}{n+1}$`, prompt: r`Pour $u_n = \dfrac{1}{n+1}$, la condition $\lvert u_n \rvert \le 0{,}01$ équivaut, pour $n \ge 1$, à :`, type: "qcm", options: [r`$n \ge 100$`, r`$n \ge 99$`, r`$n \ge 101$`, r`$n \ge 98$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Encadrement de $\sqrt{x}$ pour $x \in [1\,;\,4]$`, prompt: r`Si $1 \le x \le 4$, a-t-on $1 \le \sqrt{x} \le 2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 3 },
    { title: r`Valeur absolue et encadrements`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$.`, r`$\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $\ell-\varepsilon \le u_n \le \ell+\varepsilon$.`, r`Si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$.`, r`$\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $u_n \in ]\ell-\varepsilon\,;\,\ell+\varepsilon[$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Seuil pour $1/n \le 0{,}001$`, prompt: r`Quel est le plus petit entier $N$ tel que $\dfrac{1}{n} \le 0{,}001$ pour tout entier $n \ge N$ ?`, type: "qcm", options: [r`$10$`, r`$100$`, r`$1000$`, r`$10000$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Seuil pour $\dfrac{1}{n+1} \le 0{,}002$`, prompt: r`Quel est le plus petit entier $N$ tel que $\dfrac{1}{n+1} \le 0{,}002$ pour tout entier $n \ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 499 }, difficulty: 3 },
    { title: r`Seuil pour $\lvert u_n - 2 \rvert \le 0{,}05$`, prompt: r`Pour $u_n = 2 - \dfrac{1}{n}$, quel est le plus petit entier $N$ tel que $\lvert u_n - 2 \rvert \le 0{,}05$ pour tout entier $n \ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Racine carrée et encadrements`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$.`, r`Si $4 \le x \le 16$, alors $2 \le \sqrt{x} \le 4$.`, r`Pour tout réel $x \ge 0$, $\sqrt{x} \le x$.`, r`Si $0 \le x \le y$, alors $\sqrt{y} - \sqrt{x} \ge 0$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Vérifier un seuil`, prompt: r`Pour la suite $u_n = \dfrac{1}{n}$ et $\varepsilon = 0{,}1$, le choix $N = 10$ garantit-il $\lvert u_n \rvert \le \varepsilon$ pour tout $n \ge 10$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Écart de $\dfrac{2n+1}{n+1}$ à $2$`, prompt: r`Soit $u_n = \dfrac{2n+1}{n+1}$. Pour tout entier $n \ge 1$, l'écart $\lvert u_n - 2 \rvert$ est égal à :`, type: "qcm", options: [r`$\dfrac{1}{n+1}$`, r`$\dfrac{1}{n}$`, r`$1$`, r`$\dfrac{n+1}{2n+1}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Seuil pour $\dfrac{2n+1}{n+1}$`, prompt: r`Soit $u_n = \dfrac{2n+1}{n+1}$. Quel est le plus petit entier $N$ tel que $\lvert u_n - 2 \rvert \le 0{,}01$ pour tout entier $n \ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 99 }, difficulty: 5 },
    { title: r`Seuil pour $\sqrt{n+1} - \sqrt{n}$`, prompt: r`On a $\sqrt{n+1} - \sqrt{n} = \dfrac{1}{\sqrt{n+1}+\sqrt{n}} \le \dfrac{1}{2\sqrt{n}}$ pour $n \ge 1$. Quel est le plus petit entier $N$ tel que $\dfrac{1}{2\sqrt{n}} \le 0{,}01$ pour tout entier $n \ge N$ ?`, type: "numeric", answer: { type: "numeric", value: 2500 }, difficulty: 5 },
    { title: r`Convergence et seuils`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $\varepsilon > 0$, il existe un entier $N$ tel que $\dfrac{1}{n} \le \varepsilon$ pour tout $n \ge N$.`, r`La suite $u_n = \dfrac{1}{\sqrt{n}}$ tend vers $0$.`, r`Pour $u_n = \dfrac{1}{n+1}$, on a $\lvert u_n \rvert \le 10^{-2}$ pour tout $n \ge 99$.`, r`La suite $u_n = \dfrac{(-1)^n}{n}$ ne tend vers aucun réel.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Définition de la convergence`, prompt: r`Soit $(u_n)$ une suite et $\ell$ un réel. La définition de « $(u_n)$ tend vers $\ell$ » est :`, type: "qcm", options: [r`pour tout $\varepsilon > 0$, il existe un entier $N$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$ pour tout $n \ge N$`, r`il existe $\varepsilon > 0$ tel que, pour tout entier $N$, on ait $\lvert u_n - \ell \rvert \le \varepsilon$ pour $n \ge N$`, r`pour tout entier $N$, il existe $\varepsilon > 0$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$`, r`pour tout $\varepsilon > 0$, on a $\lvert u_n - \ell \rvert \le \varepsilon$ pour tout entier $n$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
  ],
  "2nde-reels-p9-s6": [
    { title: r`Égalité dans l'inégalité triangulaire`, prompt: r`Pour quels réels non nuls $x$ et $y$ a-t-on $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ?`, type: "qcm", options: [r`lorsque $x$ et $y$ sont de même signe`, r`lorsque $x$ et $y$ sont de signes contraires`, r`pour tous réels $x$ et $y$`, r`pour aucun réel $x$ et $y$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Calculer $\lvert x+y \rvert$`, prompt: r`Pour $x = 3$ et $y = -1$, calculer $\lvert x+y \rvert$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Égalité pour deux réels positifs`, prompt: r`Pour $x = 2$ et $y = 3$, a-t-on $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Égalité $(a+b)^2 = a^2+b^2$`, prompt: r`Pour quels réels $a$ et $b$ a-t-on $(a+b)^2 = a^2+b^2$ ?`, type: "qcm", options: [r`pour tous réels $a$ et $b$`, r`seulement lorsque $ab = 0$`, r`seulement lorsque $a = b$`, r`pour aucun réel $a$ et $b$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Terme manquant dans $(a+b)^2$`, prompt: r`Pour $a = 2$ et $b = 3$, calculer $(a+b)^2 - a^2 - b^2$.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 2 },
    { title: r`Comparer $\lvert x+y \rvert$ et $\lvert x \rvert+\lvert y \rvert$`, prompt: r`Pour $x = 1$ et $y = -3$, que valent respectivement $\lvert x+y \rvert$ et $\lvert x \rvert+\lvert y \rvert$ ?`, type: "qcm", options: [r`$4$ et $4$`, r`$2$ et $4$`, r`$4$ et $2$`, r`$2$ et $2$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`L'égalité triangulaire est-elle générale ?`, prompt: r`L'égalité $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ est-elle vraie pour tous réels $x$ et $y$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Écart dans $(x+1)^2$`, prompt: r`Pour $x = -2$, calculer $(x+1)^2 - x^2 - 1$.`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 2 },
    { title: r`Trouver un contre-exemple`, prompt: r`Quel couple $(x\,;\,y)$ fournit un contre-exemple à l'égalité $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ?`, type: "qcm", options: [r`$(2\,;\,3)$`, r`$(-2\,;\,-3)$`, r`$(2\,;\,-3)$`, r`$(0\,;\,5)$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalités qui ne sont pas toujours vraies`, prompt: r`Lesquelles de ces égalités sont fausses pour certains réels (avec $a,b \ge 0$ pour les racines) ?`, type: "multi", options: [r`$\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$`, r`$(a+b)^2 = a^2+b^2$`, r`$\lvert xy \rvert = \lvert x \rvert \lvert y \rvert$`, r`$\sqrt{a+b} = \sqrt{a}+\sqrt{b}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Calculer un écart`, prompt: r`Pour $x = 2$ et $y = -5$, calculer $\lvert x+y \rvert - (\lvert x \rvert + \lvert y \rvert)$.`, type: "qcm", options: [r`$0$`, r`$-4$`, r`$4$`, r`$-10$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Compter les contre-exemples`, prompt: r`Parmi les couples $(-2\,;\,1)$, $(3\,;\,-4)$, $(-5\,;\,-2)$, $(0\,;\,-7)$ et $(6\,;\,2)$, combien vérifient $\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 3 },
    { title: r`Écart dans $(x+2)^2$`, prompt: r`Pour $x = -3$, calculer $(x+2)^2 - (x^2+4)$.`, type: "numeric", answer: { type: "numeric", value: -12 }, difficulty: 4 },
    { title: r`Cas d'égalité et contre-exemples`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$ lorsque $x$ et $y$ sont non nuls de signes contraires.`, r`$(a+b)^2 = a^2+b^2$ si et seulement si $ab = 0$.`, r`$\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ si et seulement si $xy \ge 0$.`, r`$\sqrt{a+b} = \sqrt{a}+\sqrt{b}$ pour tous réels $a \ge 0$ et $b \ge 0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Contre-exemple avec $x = 1$ et $y = -1$`, prompt: r`Pour $x = 1$ et $y = -1$, a-t-on $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 4 },
    { title: r`Caractériser l'égalité triangulaire`, prompt: r`Soient $x$ et $y$ deux réels. L'égalité $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ a lieu si et seulement si :`, type: "qcm", options: [r`$xy > 0$`, r`$xy < 0$`, r`$x = y$`, r`$xy \ge 0$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Compter les couples dans $\{-2\,;\ldots\,;\,2\}^2$`, prompt: r`Combien de couples d'entiers $(x\,;\,y)$, avec $x \in \{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$ et $y \in \{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}$, vérifient $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 17 }, difficulty: 5 },
    { title: r`Un contre-exemple suffit-il ?`, prompt: r`Le couple $x = 1$, $y = -2$ montre-t-il que l'égalité $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ n'est pas vraie pour tous réels ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Vraies identités`, prompt: r`Lesquelles de ces égalités sont de vraies identités (pour tous réels, ou tous réels positifs pour les racines) ?`, type: "multi", options: [r`$\lvert xy \rvert = \lvert x \rvert \lvert y \rvert$`, r`$(a+b)^2 = a^2+2ab+b^2$`, r`$\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$`, r`$\sqrt{ab} = \sqrt{a}\sqrt{b}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Développer $(x+3)^2 - x^2$`, prompt: r`Pour tout réel $x$, développer et réduire $(x+3)^2 - x^2$. Donner l'expression obtenue (par exemple $4x+7$).`, type: "expression", answer: { type: "expression", expected: "6*x+9", variable: "x" }, difficulty: 6 },
  ],
  "2nde-reels-p10-s0": [
    { title: r`Reconnaître un entier naturel`, prompt: r`Parmi les nombres suivants, lequel appartient à l'ensemble $\mathbb{N}$ ?`, type: "qcm", options: [r`$-3$`, r`$\dfrac{3}{2}$`, r`$0$`, r`$-0{,}5$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Minimum de l'ensemble $\mathbb{N}$`, prompt: r`Quel est le plus petit élément de l'ensemble $\mathbb{N}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 1 },
    { title: r`Reconnaître un nombre décimal`, prompt: r`Le nombre $\dfrac{1}{3}$ est-il un nombre décimal ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Inclusion vraie entre ensembles de nombres`, prompt: r`Laquelle de ces inclusions est vraie ?`, type: "qcm", options: [r`$\mathbb{D} \subset \mathbb{Z}$`, r`$\mathbb{Z} \subset \mathbb{N}$`, r`$\mathbb{Q} \subset \mathbb{D}$`, r`$\mathbb{Z} \subset \mathbb{Q}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Exposant d'une puissance de $10$`, prompt: r`Donner l'entier $n$ tel que $0{,}75 = \dfrac{75}{10^n}$.`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 2 },
    { title: r`Nature de $\sqrt{2}$`, prompt: r`Le nombre $\sqrt{2}$ est :`, type: "qcm", options: [r`un nombre décimal`, r`un nombre rationnel`, r`un nombre réel non rationnel`, r`un nombre qui s'écrit comme quotient de deux entiers`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Exposant d'une écriture décimale`, prompt: r`Le nombre $0{,}125$ s'écrit $\dfrac{125}{10^n}$. Donner l'entier $n$.`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Racine carrée parfaite et rationnels`, prompt: r`Le nombre $\sqrt{9}$ appartient-il à l'ensemble $\mathbb{Q}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Appartenance aux ensembles de nombres`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$0 \in \mathbb{N}$`, r`$-3 \in \mathbb{N}$`, r`$\dfrac{3}{4} \in \mathbb{D}$`, r`$\sqrt{2} \in \mathbb{Q}$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Nature de $\dfrac{3}{7}$`, prompt: r`Le nombre $\dfrac{3}{7}$ est :`, type: "qcm", options: [r`un nombre décimal non entier`, r`un nombre entier relatif`, r`un nombre rationnel non décimal`, r`un nombre irrationnel dont l'écriture décimale est infinie`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Définition d'un nombre rationnel`, prompt: r`Un nombre rationnel est un nombre qui peut s'écrire sous la forme :`, type: "qcm", options: [r`$\dfrac{a}{10^n}$ avec $a$ entier et $n$ entier naturel`, r`$\dfrac{p}{q}$ avec $p$ et $q$ entiers naturels et $q \neq 0$`, r`$\dfrac{p}{q}$ avec $p$ entier relatif et $q$ entier naturel non nul`, r`$\sqrt{p}$ avec $p$ entier naturel`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Parité dans la preuve d'irrationalité`, prompt: r`Dans la démonstration par l'absurde de $\sqrt{2} \notin \mathbb{Q}$, on obtient $p^2 = 2q^2$ avec $p$ et $q$ entiers. Que peut-on en déduire pour $p$ ? Répondre par « pair » ou « impair ».`, type: "short", answer: { type: "short", accepted: ["pair"] }, difficulty: 3 },
    { title: r`Chaîne des inclusions`, prompt: r`Lesquelles de ces inclusions sont vraies ?`, type: "multi", options: [r`$\mathbb{N} \subset \mathbb{Z}$`, r`$\mathbb{Z} \subset \mathbb{D}$`, r`$\mathbb{D} \subset \mathbb{Q}$`, r`$\mathbb{Q} \subset \mathbb{D}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Numérateur d'une écriture décimale`, prompt: r`Écrire $0{,}375$ sous la forme $\dfrac{a}{10^n}$ avec $a$ entier non divisible par $10$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 375 }, difficulty: 4 },
    { title: r`Stricteté de l'inclusion $\mathbb{Z} \subset \mathbb{Q}$`, prompt: r`L'inclusion $\mathbb{Z} \subset \mathbb{Q}$ est stricte car :`, type: "qcm", options: [r`$\dfrac{1}{2} \in \mathbb{Q}$ et $\dfrac{1}{2} \notin \mathbb{Z}$`, r`$3 \in \mathbb{Z}$ et $3 \in \mathbb{Q}$`, r`$-2 \in \mathbb{Z}$ et $-2 \in \mathbb{Q}$`, r`$\sqrt{2} \in \mathbb{Q}$ et $\sqrt{2} \notin \mathbb{Z}$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Fin de la preuve d'irrationalité de $\sqrt{2}$`, prompt: r`Dans la démonstration par l'absurde de $\sqrt{2} \notin \mathbb{Q}$, on suppose $\sqrt{2} = \dfrac{p}{q}$ avec $p$ et $q$ entiers premiers entre eux. Après avoir montré que $p$ est pair, quelle conclusion obtient-on ?`, type: "qcm", options: [r`$p$ est pair et $q$ est impair.`, r`$p$ et $q$ sont tous les deux impairs.`, r`$p$ et $q$ sont tous les deux pairs, ce qui contredit qu'ils soient premiers entre eux.`, r`$p$ est impair et $q$ est pair, ce qui ne pose aucune contradiction.`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Reconnaître des fractions décimales`, prompt: r`Parmi les nombres $\dfrac{1}{2}$, $\dfrac{1}{4}$, $\dfrac{1}{5}$, $\dfrac{1}{8}$ et $\dfrac{1}{3}$, combien sont des nombres décimaux ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Vraies affirmations sur les ensembles de nombres`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Tout nombre entier relatif est un nombre décimal.`, r`Tout nombre décimal est un nombre rationnel.`, r`Tout nombre rationnel est un nombre décimal.`, r`$\sqrt{2}$ est un nombre réel.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 5 },
    { title: r`Définition d'un nombre décimal`, prompt: r`Un nombre décimal est un nombre qui peut s'écrire sous la forme :`, type: "qcm", options: [r`$\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$`, r`$\dfrac{p}{q}$ avec $p$ entier relatif et $q$ entier naturel non nul`, r`$\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{Z}^*$`, r`$\sqrt{a}$ avec $a \in \mathbb{N}$`], answer: { type: "qcm", correct: [0] }, difficulty: 6 },
    { title: r`Fraction irréductible d'un décimal`, prompt: r`On écrit $2{,}75 = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $\mathrm{PGCD}(p,q) = 1$. Que vaut $p+q$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
  ],
  "2nde-reels-p10-s1": [
    { title: r`Compatibilité de l'ordre avec l'addition`, prompt: r`Si $a \le b$ et $c$ est un réel quelconque, alors :`, type: "qcm", options: [r`$a+c \le b+c$`, r`$a+c \ge b+c$`, r`$a+c < b+c$`, r`$ac \le bc$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Majorer $x+5$ sachant $x \le 3$`, prompt: r`On sait que $x \le 3$. Quel est le plus petit réel $M$ tel que $x+5 \le M$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 1 },
    { title: r`Multiplier une inégalité par un positif`, prompt: r`Si $a \le b$ et $c > 0$, a-t-on $ac \le bc$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Multiplier une inégalité par un négatif`, prompt: r`Si $a \le b$ et $c < 0$, alors :`, type: "qcm", options: [r`$ac \le bc$`, r`$ac = bc$`, r`$a+c \ge b+c$`, r`$ac \ge bc$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Majorer l'inverse d'un réel`, prompt: r`Si $3 \le x \le 12$, alors $\dfrac{1}{x} \le \dfrac{1}{a}$ pour tout $x$ de cet intervalle. Que vaut l'entier $a$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Différence de deux expressions à comparer`, prompt: r`Pour comparer $A = 2x+1$ et $B = x+3$, on étudie le signe de $A-B$. Quelle est l'expression réduite de $A-B$ ?`, type: "qcm", options: [r`$x+4$`, r`$x-2$`, r`$-x-2$`, r`$3x+4$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majorer $x^2$ sur $[0\,;\,3]$`, prompt: r`Si $0 \le x \le 3$, quel est le plus petit réel $M$ tel que $x^2 \le M$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 2 },
    { title: r`Effet d'une multiplication par $-2$`, prompt: r`Le sens de l'inégalité $a \le b$ change-t-il lorsqu'on multiplie les deux membres par $-2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Implications vraies sur les inégalités`, prompt: r`Lesquelles de ces implications sont vraies pour tous réels ?`, type: "multi", options: [r`Si $a \le b$, alors $a+c \le b+c$.`, r`Si $a \le b$ et $c \le d$, alors $a+c \le b+d$.`, r`Si $a \le b$, alors $ac \le bc$ pour tout réel $c$.`, r`Si $a \le b$ et $c < 0$, alors $ac \le bc$.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 3 },
    { title: r`Ordre des inverses de nombres positifs`, prompt: r`Si $0 < a \le b$, alors :`, type: "qcm", options: [r`$\dfrac{1}{a} \le \dfrac{1}{b}$`, r`$\dfrac{1}{a} < 0$`, r`$\dfrac{1}{b} \le \dfrac{1}{a}$`, r`$a^2 \ge b^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparer des carrés par les valeurs absolues`, prompt: r`Pour tous réels $x$ et $y$, l'inégalité $x^2 \le y^2$ équivaut à :`, type: "qcm", options: [r`$x \le y$`, r`$\lvert x \rvert \ge \lvert y \rvert$`, r`$\lvert x \rvert \le \lvert y \rvert$`, r`$x^2 \ge y^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Compter les entiers vérifiant $x^2 \le 16$`, prompt: r`Combien d'entiers relatifs $x$ vérifient $x^2 \le 16$ ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 3 },
    { title: r`Signe de $A-B$ pour comparer deux expressions`, prompt: r`Pour comparer $A = x^2+4x$ et $B = 2x^2+3x-1$, on étudie le signe de $A-B$. Donner l'expression développée et réduite de $A-B$.`, type: "expression", answer: { type: "expression", expected: "-x^2+x+1", variable: "x" }, difficulty: 4 },
    { title: r`Vraies inégalités et carrés`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $0 \le x \le y$, alors $x^2 \le y^2$.`, r`Si $x^2 \le y^2$, alors $x \le y$.`, r`Pour tous réels $x$ et $y$, $x^2 \le y^2$ équivaut à $\lvert x \rvert \le \lvert y \rvert$.`, r`Si $a \le b$ et $c \le d$, alors $a+c \le b+d$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Comparer $\dfrac{2}{x}$ et $3$ pour $x > 0$`, prompt: r`Pour $x > 0$, on veut savoir quand $\dfrac{2}{x} \ge 3$. En étudiant le signe de $\dfrac{2}{x} - 3$, on obtient :`, type: "qcm", options: [r`$\dfrac{2}{x} \ge 3$ si et seulement si $x \ge \dfrac{2}{3}$`, r`$\dfrac{2}{x} \ge 3$ pour tout $x > 0$`, r`$\dfrac{2}{x} \ge 3$ si et seulement si $x \le \dfrac{2}{3}$`, r`$\dfrac{2}{x} \le 3$ pour tout $x > 0$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Majorer une somme de deux réels encadrés`, prompt: r`Sachant que $-2 \le a \le 3$ et $1 \le b \le 4$, quel est le plus petit réel $M$ tel que $a+b \le M$ pour tous ces réels ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Inégalité toujours vraie avec $x \le 2$ et $y \ge -3$`, prompt: r`Soient $x$ et $y$ deux réels tels que $x \le 2$ et $y \ge -3$. Laquelle de ces inégalités est toujours vraie ?`, type: "qcm", options: [r`$x+y \le -1$`, r`$xy \ge -6$`, r`$x^2 \le 4$`, r`$x-y \le 5$`], answer: { type: "qcm", correct: [3] }, difficulty: 5 },
    { title: r`Piège du carré sur un intervalle contenant des négatifs`, prompt: r`Si $-4 \le x \le 3$, a-t-on $x^2 \le 9$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Vraies affirmations sur les règles d'ordre`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Si $a \le b$ et $c < 0$, alors $ac \ge bc$.`, r`Si $0 < a \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{a}$.`, r`Si $x^2 \le 9$, alors $x \le 3$.`, r`Si $x \le 2$, alors $x^2 \le 4$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Maximum de $x^2$ sur $[-5\,;\,2]$`, prompt: r`Quel est le plus petit entier $M$ tel que $x^2 \le M$ pour tout réel $x \in [-5\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 6 },
  ],
  "2nde-reels-p10-s2": [
    { title: r`Traduire l'intervalle fermé $[2\,;\,5]$`, prompt: r`L'intervalle $[2\,;\,5]$ est l'ensemble des réels $x$ tels que :`, type: "qcm", options: [r`$2 < x < 5$`, r`$2 \le x \le 5$`, r`$2 \le x < 5$`, r`$2 < x \le 5$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Entiers dans $]1\,;\,4]$`, prompt: r`Combien y a-t-il d'entiers dans l'intervalle $]1\,;\,4]$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 1 },
    { title: r`Intervalle vide $]3\,;\,3[$`, prompt: r`L'intervalle $]3\,;\,3[$ est-il vide ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Traduire $[5\,;\,+\infty[$`, prompt: r`L'ensemble $[5\,;\,+\infty[$ est l'ensemble des réels $x$ tels que :`, type: "qcm", options: [r`$x > 5$`, r`$x \le 5$`, r`$x < 5$`, r`$x \ge 5$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Intervalle réduit à un point`, prompt: r`L'intervalle $[4\,;\,4]$ est-il réduit à un seul nombre ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Traduire $-1 < x \le 3$`, prompt: r`Quel intervalle représente l'ensemble des réels $x$ tels que $-1 < x \le 3$ ?`, type: "qcm", options: [r`$[-1\,;\,3]$`, r`$]-1\,;\,3[$`, r`$]-1\,;\,3]$`, r`$[-1\,;\,3[$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Entiers dans $]-3\,;\,2]$`, prompt: r`Combien y a-t-il d'entiers relatifs dans l'intervalle $]-3\,;\,2]$ ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Égalités remarquables d'intervalles`, prompt: r`Lesquelles de ces égalités sont vraies ?`, type: "multi", options: [r`$\mathbb{R} = ]-\infty\,;\,+\infty[$`, r`$[3\,;\,3] = \{3\}$`, r`$]3\,;\,3[ = \varnothing$`, r`$[2\,;\,5] = ]2\,;\,5[$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Appartenance à un intervalle ouvert à gauche`, prompt: r`Le réel $2$ appartient-il à l'intervalle $]2\,;\,7[$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Réunion de deux intervalles qui se chevauchent`, prompt: r`La réunion $[1\,;\,4] \cup [3\,;\,6]$ est égale à :`, type: "qcm", options: [r`$[1\,;\,6]$`, r`$[3\,;\,4]$`, r`$[1\,;\,4]$`, r`$[3\,;\,6]$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Intersection de deux intervalles fermés`, prompt: r`L'intersection $[0\,;\,5] \cap [2\,;\,7]$ est égale à :`, type: "qcm", options: [r`$[0\,;\,7]$`, r`$[0\,;\,2]$`, r`$[2\,;\,5]$`, r`$[5\,;\,7]$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Calculs d'intersections et de réunions`, prompt: r`Lesquelles de ces égalités sont vraies ?`, type: "multi", options: [r`$[1\,;\,3] \cap ]2\,;\,5] = ]2\,;\,3]$`, r`$[1\,;\,3] \cup ]2\,;\,5] = [1\,;\,5]$`, r`$]-\infty\,;\,2] \cap [2\,;\,+\infty[ = \{2\}$`, r`$]-\infty\,;\,2[ \cup ]2\,;\,+\infty[ = \mathbb{R}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Entiers dans $[-2\,;\,4[$`, prompt: r`Combien y a-t-il d'entiers dans l'intervalle $[-2\,;\,4[$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Borne incluse dans l'intersection`, prompt: r`Soient $I = ]1\,;\,5]$ et $J = [3\,;\,5[$. La borne $5$ appartient à $I$. Appartient-elle à l'intervalle $I \cap J$ ?`, type: "qcm", options: [r`oui, car $5 \in I$`, r`non, car $5 \notin J$`, r`oui, car $5 \le 5$`, r`non, car $5 \notin I$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Appartenance à une réunion`, prompt: r`Le réel $5$ appartient-il à l'ensemble $[1\,;\,5[ \cup [5\,;\,9]$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Intersection d'une demi-droite et d'un segment`, prompt: r`Soient $I = ]-\infty\,;\,2]$ et $J = [1\,;\,+\infty[$. L'intersection $I \cap J$ est :`, type: "qcm", options: [r`$]-\infty\,;\,+\infty[$`, r`$[1\,;\,2]$`, r`$[1\,;\,2[$`, r`$]1\,;\,2]$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Entiers dans une intersection d'intervalles`, prompt: r`Soient $I = ]-2\,;\,4]$ et $J = [1\,;\,6[$. Combien y a-t-il d'entiers relatifs dans $I \cap J$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Égalités d'intervalles avec demi-droites`, prompt: r`Lesquelles de ces égalités sont vraies ?`, type: "multi", options: [r`$[1\,;\,3] \cap ]-\infty\,;\,2[ = [1\,;\,2[$`, r`$[-1\,;\,4] \cup [2\,;\,5] = [-1\,;\,5]$`, r`$]0\,;\,+\infty[ \cap ]-\infty\,;\,0] = \varnothing$`, r`$[0\,;\,2] \cap [2\,;\,4] = \varnothing$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 5 },
    { title: r`Condition d'appartenance d'une borne à une intersection`, prompt: r`Pour deux intervalles $I$ et $J$ et une borne $a$, à quelle condition a-t-on $a \in I \cap J$ ?`, type: "qcm", options: [r`lorsque $a \in I$ ou $a \in J$`, r`lorsque $a \in I$ et $a \in J$`, r`lorsque $a$ est une borne de $I$ seulement`, r`lorsque $a \notin I$ et $a \notin J$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
    { title: r`Entiers dans une réunion d'intervalles`, prompt: r`Soient $I = [-5\,;\,2]$ et $J = [1\,;\,4]$. Combien y a-t-il d'entiers relatifs dans $I \cup J$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 6 },
  ],
  "2nde-reels-p10-s3": [
    { title: r`Valeur absolue d'un réel négatif`, prompt: r`Si $x < 0$, alors $\lvert x \rvert$ est égal à :`, type: "qcm", options: [r`$x$`, r`$-x$`, r`$x^2$`, r`$\dfrac{1}{x}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer une somme de valeurs absolues`, prompt: r`Calculer $\lvert -7 \rvert + \lvert 3 \rvert$.`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Signe de la valeur absolue`, prompt: r`La valeur absolue $\lvert x \rvert$ d'un réel $x$ est-elle toujours positive ou nulle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Distance entre deux réels`, prompt: r`La distance $d(2\,;\,7)$ sur la droite numérique est égale à :`, type: "qcm", options: [r`$-5$`, r`$5$`, r`$9$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $\lvert 3-8 \rvert$`, prompt: r`Calculer $\lvert 3-8 \rvert$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Valeur absolue d'un produit`, prompt: r`Pour tous réels $x$ et $y$, $\lvert x y \rvert$ est égal à :`, type: "qcm", options: [r`$\lvert x \rvert + \lvert y \rvert$`, r`$x y$`, r`$\lvert x-y \rvert$`, r`$\lvert x \rvert \lvert y \rvert$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Calculer $\sqrt{x^2}$ pour $x = -4$`, prompt: r`Pour $x = -4$, que vaut $\sqrt{x^2}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 2 },
    { title: r`$\sqrt{x^2}$ est-il égal à $x$ ?`, prompt: r`Pour $x = -3$, a-t-on $\sqrt{x^2} = x$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Propriétés de la valeur absolue`, prompt: r`Lesquelles de ces égalités sont vraies pour tous réels $x$ et $y$ (avec $y \neq 0$ pour le quotient) ?`, type: "multi", options: [r`$\lvert x y \rvert = \lvert x \rvert \lvert y \rvert$`, r`$\lvert x^2 \rvert = x^2$`, r`$\left\lvert \dfrac{x}{y} \right\rvert = \dfrac{\lvert x \rvert}{\lvert y \rvert}$`, r`$\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Traduire $\lvert x \rvert \le 3$`, prompt: r`L'inégalité $\lvert x \rvert \le 3$ équivaut à :`, type: "qcm", options: [r`$x \le 3$`, r`$-3 \le x \le 3$`, r`$x \ge -3$`, r`$x \le -3$ ou $x \ge 3$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Traduire $\lvert x \rvert \ge 2$`, prompt: r`L'inégalité $\lvert x \rvert \ge 2$ équivaut à :`, type: "qcm", options: [r`$-2 \le x \le 2$`, r`$x \ge 2$`, r`$x \le -2$ ou $x \ge 2$`, r`$x \le -2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Distance entre $-3$ et $4$`, prompt: r`Soient $a = -3$ et $b = 4$. Calculer la distance $d(a\,;\,b)$ sur la droite numérique.`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 3 },
    { title: r`Simplifier une valeur absolue`, prompt: r`Pour tout réel $x \le 3$, simplifier l'expression $\lvert x-3 \rvert$ et donner l'expression obtenue sans valeur absolue (par exemple $-x+5$).`, type: "expression", answer: { type: "expression", expected: "-x+3", variable: "x" }, difficulty: 4 },
    { title: r`Vraies propriétés de la valeur absolue`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout réel $x$, $\lvert x \rvert \ge 0$.`, r`Pour tout réel $x$, $\lvert x \rvert^2 = x^2$.`, r`Pour tout réel $x$, $\sqrt{x^2} = x$.`, r`Pour tous réels $x$ et $y$, $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Résoudre $\lvert x+1 \rvert \le 2$`, prompt: r`Pour quels réels $x$ a-t-on $\lvert x+1 \rvert \le 2$ ?`, type: "qcm", options: [r`$-3 \le x \le 1$`, r`$-1 \le x \le 2$`, r`$x \le -3$ ou $x \ge 1$`, r`$-2 \le x \le 2$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Compter les entiers solutions de $\lvert 2x-3 \rvert \le 5$`, prompt: r`Combien d'entiers relatifs $x$ vérifient $\lvert 2x-3 \rvert \le 5$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Égalité dans l'inégalité triangulaire`, prompt: r`Pour tous réels $x$ et $y$, l'égalité $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ a lieu si et seulement si :`, type: "qcm", options: [r`$xy \ge 0$`, r`$xy > 0$`, r`$x = y$`, r`$xy \le 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 5 },
    { title: r`Tester l'égalité triangulaire`, prompt: r`Pour $x = -2$ et $y = 5$, a-t-on $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 5 },
    { title: r`Vérifier des égalités avec valeurs absolues`, prompt: r`Lesquelles de ces égalités sont vraies ?`, type: "multi", options: [r`$\lvert -3+5 \rvert = \lvert -3 \rvert + \lvert 5 \rvert$`, r`$\lvert -3 \times 5 \rvert = \lvert -3 \rvert \times \lvert 5 \rvert$`, r`$d(2\,;\,5) = d(5\,;\,2)$`, r`$d(-1\,;\,4) = \lvert 4-(-1) \rvert$`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 6 },
    { title: r`Simplifier $\lvert x-2 \rvert + \lvert x+2 \rvert$ sur $[-2\,;\,2]$`, prompt: r`Pour tout réel $x \in [-2\,;\,2]$, l'expression $\lvert x-2 \rvert + \lvert x+2 \rvert$ est égale à :`, type: "qcm", options: [r`$2x$`, r`$-2x$`, r`$4$`, r`$2x^2$`], answer: { type: "qcm", correct: [2] }, difficulty: 6 },
  ],
  "2nde-reels-p10-s4": [
    { title: r`Résoudre $\lvert x-3 \rvert = 2$`, prompt: r`L'équation $\lvert x-3 \rvert = 2$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{-1\,;\,5\}$`, r`$\{1\,;\,5\}$`, r`$\{5\}$`, r`$\{-5\,;\,5\}$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Résoudre $\lvert x-4 \rvert = 0$`, prompt: r`Quelle est la solution de l'équation $\lvert x-4 \rvert = 0$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 1 },
    { title: r`Équation avec second membre négatif`, prompt: r`L'équation $\lvert x-2 \rvert = -3$ a-t-elle des solutions réelles ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Résoudre $\lvert x+1 \rvert = 3$`, prompt: r`L'équation $\lvert x+1 \rvert = 3$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{-2\,;\,4\}$`, r`$\{2\}$`, r`$\{-4\,;\,2\}$`, r`$\{-3\,;\,3\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Borne supérieure d'une inéquation`, prompt: r`L'ensemble des solutions de $\lvert x-1 \rvert \le 2$ est l'intervalle $[-1\,;\,3]$. Quelle est sa borne supérieure ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Résoudre $\lvert x-2 \rvert \le 3$`, prompt: r`L'inéquation $\lvert x-2 \rvert \le 3$ a pour ensemble de solutions :`, type: "qcm", options: [r`$[-5\,;\,1]$`, r`$[-1\,;\,5]$`, r`$]-1\,;\,5[$`, r`$]-\infty\,;\,-1] \cup [5\,;\,+\infty[$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Entiers solutions de $\lvert x-5 \rvert < 2$`, prompt: r`Combien y a-t-il d'entiers solutions de l'inéquation $\lvert x-5 \rvert < 2$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 2 },
    { title: r`Tester une borne exclue`, prompt: r`Le réel $2$ appartient-il à l'ensemble des solutions de $\lvert x \rvert < 2$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Équations à deux solutions distinctes`, prompt: r`Lesquelles de ces équations ont exactement deux solutions distinctes ?`, type: "multi", options: [r`$\lvert x-3 \rvert = 2$`, r`$\lvert x+1 \rvert = 0$`, r`$\lvert x-4 \rvert = 5$`, r`$\lvert x-2 \rvert = -1$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Résoudre $\lvert x-3 \rvert \ge 1$`, prompt: r`L'inéquation $\lvert x-3 \rvert \ge 1$ a pour ensemble de solutions :`, type: "qcm", options: [r`$]-\infty\,;\,2] \cup [4\,;\,+\infty[$`, r`$[2\,;\,4]$`, r`$]-\infty\,;\,2[ \cup ]4\,;\,+\infty[$`, r`$[2\,;\,4[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Résoudre $\lvert 2x-3 \rvert = 5$`, prompt: r`L'équation $\lvert 2x-3 \rvert = 5$ a pour ensemble de solutions :`, type: "qcm", options: [r`$\{1\,;\,-4\}$`, r`$\{4\}$`, r`$\{-1\,;\,4\}$`, r`$\{-2\,;\,8\}$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Somme des bornes de $\lvert x-2 \rvert \ge 4$`, prompt: r`L'ensemble des solutions de $\lvert x-2 \rvert \ge 4$ est $]-\infty\,;\,a] \cup [b\,;\,+\infty[$. Que vaut $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Cas limite $\lvert x-1 \rvert \le 0$`, prompt: r`L'ensemble des solutions de $\lvert x-1 \rvert \le 0$ est-il réduit à un seul nombre ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Reconnaître une inéquation et sa solution`, prompt: r`Lesquelles de ces inéquations ont pour ensemble de solutions $]-\infty\,;\,-1] \cup [3\,;\,+\infty[$ ?`, type: "multi", options: [r`$\lvert x-1 \rvert \ge 2$`, r`$\lvert 1-x \rvert \ge 2$`, r`$\lvert x-1 \rvert > 2$`, r`$\lvert x+1 \rvert \ge 2$`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Résoudre $\lvert x+2 \rvert < 4$`, prompt: r`L'inéquation $\lvert x+2 \rvert < 4$ a pour ensemble de solutions :`, type: "qcm", options: [r`$[-6\,;\,2]$`, r`$]-2\,;\,6[$`, r`$]-\infty\,;\,-6[ \cup ]2\,;\,+\infty[$`, r`$]-6\,;\,2[$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Équation avec deux valeurs absolues`, prompt: r`Résoudre l'équation $\lvert 2x-1 \rvert = \lvert x+4 \rvert$. Quelle est la plus grande solution ?`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 4 },
    { title: r`Inéquation $\lvert x-2 \rvert \le \lvert x+4 \rvert$`, prompt: r`L'inéquation $\lvert x-2 \rvert \le \lvert x+4 \rvert$ a pour ensemble de solutions :`, type: "qcm", options: [r`$]-\infty\,;\,-1]$`, r`$[2\,;\,+\infty[$`, r`$[-1\,;\,+\infty[$`, r`$]-\infty\,;\,-4]$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Nombre de solutions de $\lvert x-3 \rvert = 2x$`, prompt: r`L'équation $\lvert x-3 \rvert = 2x$ admet-elle exactement une solution réelle ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 5 },
    { title: r`Équations de solutions $\{-2\,;\,6\}$`, prompt: r`Lesquelles de ces équations ont pour ensemble de solutions $\{-2\,;\,6\}$ ?`, type: "multi", options: [r`$\lvert x-2 \rvert = 4$`, r`$\lvert x+2 \rvert = 8$`, r`$\lvert 2-x \rvert = 4$`, r`$\lvert x-2 \rvert = -4$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Résoudre $\lvert x-3 \rvert < x+1$`, prompt: r`L'ensemble des solutions de l'inéquation $\lvert x-3 \rvert < x+1$ est de la forme $]a\,;\,+\infty[$. Que vaut $a$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 6 },
  ],
  "2nde-reels-p10-s5": [
    { title: r`Signe d'une racine carrée`, prompt: r`Pour tout réel $a \ge 0$, le nombre $\sqrt a$ est :`, type: "qcm", options: [r`strictement positif`, r`positif ou nul`, r`négatif ou nul`, r`de signe quelconque`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Calculer $\sqrt{49}+\sqrt{16}$`, prompt: r`Calculer $\sqrt{49}+\sqrt{16}$.`, type: "numeric", answer: { type: "numeric", value: 11 }, difficulty: 1 },
    { title: r`Racine carrée d'un nombre négatif`, prompt: r`L'expression $\sqrt{-4}$ existe-t-elle dans $\mathbb{R}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 1 },
    { title: r`Calculer $(\sqrt{5})^2$`, prompt: r`Que vaut $(\sqrt{5})^2$ ?`, type: "qcm", options: [r`$25$`, r`$10$`, r`$5$`, r`$\sqrt{5}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Calculer $\sqrt{0}$`, prompt: r`Que vaut $\sqrt{0}$ ?`, type: "numeric", answer: { type: "numeric", value: 0 }, difficulty: 2 },
    { title: r`Produit de deux racines carrées`, prompt: r`Que vaut $\sqrt{12} \times \sqrt{3}$ ?`, type: "qcm", options: [r`$6$`, r`$36$`, r`$4\sqrt{3}$`, r`$3\sqrt{2}$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`Calculer $\sqrt{18}\times\sqrt{2}$`, prompt: r`Calculer $\sqrt{18}\times\sqrt{2}$.`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 2 },
    { title: r`Tester $\sqrt{2}+\sqrt{3}=\sqrt{5}$`, prompt: r`L'égalité $\sqrt{2}+\sqrt{3}=\sqrt{5}$ est-elle vraie ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 2 },
    { title: r`Racine carrée d'un quotient`, prompt: r`Que vaut $\sqrt{\dfrac{9}{16}}$ ?`, type: "qcm", options: [r`$\dfrac{9}{16}$`, r`$\dfrac{3}{4}$`, r`$\dfrac{3}{8}$`, r`$\dfrac{81}{256}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés vraies pour tout réel ou pour $a\ge 0$`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`$\sqrt{a^2}=a$ pour $a \ge 0$`, r`$\sqrt{a^2}=a$ pour tout réel $a$`, r`$\sqrt{ab}=\sqrt a\sqrt b$ pour $a \ge 0$ et $b \ge 0$`, r`$\sqrt{a^2}=\lvert a \rvert$ pour tout réel $a$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Calculer $\sqrt{(-7)^2}$`, prompt: r`Que vaut $\sqrt{(-7)^2}$ ?`, type: "qcm", options: [r`$-7$`, r`$7$`, r`$49$`, r`$\pm 7$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Calculer deux racines de carrés`, prompt: r`Calculer $\sqrt{(-5)^2}+\sqrt{3^2}$.`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 3 },
    { title: r`Simplifier $\sqrt{50}+\sqrt{18}$`, prompt: r`L'expression $\sqrt{50}+\sqrt{18}$ est égale à :`, type: "qcm", options: [r`$8\sqrt{4}$`, r`$16\sqrt{2}$`, r`$\sqrt{68}$`, r`$8\sqrt{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Inverse d'une racine carrée`, prompt: r`Pour $a>0$, a-t-on $\dfrac{1}{\sqrt a}=\dfrac{\sqrt a}{a}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Partie entière de $\sqrt{50}$`, prompt: r`Quelle est la partie entière de $\sqrt{50}$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 4 },
    { title: r`Somme de racines de carrés`, prompt: r`Calculer $\sqrt{(3-\sqrt{5})^2}+\sqrt{(2-\sqrt{5})^2}$.`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 4 },
    { title: r`Simplifier $\sqrt{(x-3)^2}$ pour $x \le 3$`, prompt: r`Pour tout réel $x \le 3$, simplifier $\sqrt{(x-3)^2}$ et donner l'expression obtenue sans racine ni valeur absolue (par exemple $x+2$).`, type: "expression", answer: { type: "expression", expected: "-x+3", variable: "x" }, difficulty: 5 },
    { title: r`Égalité $\sqrt{a+b}=\sqrt a+\sqrt b$`, prompt: r`Pour quels réels $a \ge 0$ et $b \ge 0$ a-t-on $\sqrt{a+b}=\sqrt a+\sqrt b$ ?`, type: "qcm", options: [r`toujours`, r`jamais`, r`lorsque $ab=0$`, r`lorsque $a=b$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Comparaison et produit de racines`, prompt: r`Lesquelles de ces affirmations sont vraies pour tous réels $a \ge 0$ et $b \ge 0$ ?`, type: "multi", options: [r`$\sqrt{ab}=\sqrt a\sqrt b$`, r`$\sqrt{a+b} \le \sqrt a+\sqrt b$`, r`$\sqrt{a^2+b^2}=a+b$`, r`si $a \le b$, alors $\sqrt a \le \sqrt b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Reconnaître $7+4\sqrt{3}$`, prompt: r`Soit $A=\sqrt{7+4\sqrt{3}}$. Sachant que $A=2+\sqrt b$ avec $b$ entier, que vaut $b$ ?`, type: "numeric", answer: { type: "numeric", value: 3 }, difficulty: 6 },
  ],
  "2nde-reels-p10-s6": [
    { title: r`Additionner deux encadrements`, prompt: r`Si $1 \le x \le 4$ et $2 \le y \le 5$, alors $x+y$ vérifie :`, type: "qcm", options: [r`$3 \le x+y \le 9$`, r`$2 \le x+y \le 20$`, r`$3 \le x+y \le 20$`, r`$4 \le x+y \le 9$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Plus petit majorant d'un encadrement`, prompt: r`Soit $x$ un réel tel que $3 \le x \le 7$. Quel est le plus petit majorant de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 1 },
    { title: r`Passage à l'inverse`, prompt: r`Si $0 < x \le 8$, a-t-on $\dfrac{1}{x} \ge \dfrac{1}{8}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Encadrer $x+y$ avec $0 \le x \le 2$ et $1 \le y \le 3$`, prompt: r`Si $0 \le x \le 2$ et $1 \le y \le 3$, alors $x+y$ vérifie :`, type: "qcm", options: [r`$2 \le x+y \le 5$`, r`$0 \le x+y \le 6$`, r`$1 \le x+y \le 5$`, r`$1 \le x+y \le 6$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Majorant d'un produit`, prompt: r`Si $2 \le x \le 5$ et $3 \le y \le 4$, quel est le plus petit majorant de $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Encadrer $xy$ pour des réels positifs`, prompt: r`Si $0 \le x \le 3$ et $0 \le y \le 4$, alors $xy$ vérifie :`, type: "qcm", options: [r`$0 \le xy \le 7$`, r`$0 \le xy \le 12$`, r`$3 \le xy \le 4$`, r`$0 < xy < 12$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Majorant de l'inverse`, prompt: r`Si $2 \le x \le 5$, quel est le plus petit majorant de $\dfrac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Règle de l'inverse`, prompt: r`Si $0 < a \le x \le b$, a-t-on $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Résoudre $x^2 \le 9$`, prompt: r`Pour quels réels $x$ a-t-on $x^2 \le 9$ ?`, type: "qcm", options: [r`$x \le 3$`, r`$x \le -3$ ou $x \ge 3$`, r`$0 \le x \le 3$`, r`$-3 \le x \le 3$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Reconnaître des encadrements corrects`, prompt: r`Lesquels de ces encadrements ou implications sont corrects ?`, type: "multi", options: [r`Si $1 \le x \le 2$ et $3 \le y \le 5$, alors $4 \le x+y \le 7$.`, r`Si $0 \le x \le 2$ et $0 \le y \le 3$, alors $0 \le xy \le 6$.`, r`Si $0 < x \le 4$, alors $\dfrac{1}{x} \ge \dfrac{1}{4}$.`, r`Si $\lvert x \rvert \le 2$, alors $-2 < x < 2$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Résoudre $(x-1)^2 \le 4$`, prompt: r`L'inéquation $(x-1)^2 \le 4$ a pour ensemble de solutions :`, type: "qcm", options: [r`$[-1\,;\,3]$`, r`$[1\,;\,5]$`, r`$[-3\,;\,1]$`, r`$]-\infty\,;\,-1] \cup [3\,;\,+\infty[$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Minorant avec des bornes négatives`, prompt: r`Si $1 \le x \le 4$ et $-2 \le y \le 3$, quel est le plus grand minorant de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 3 },
    { title: r`Majorer $\lvert x+2 \rvert$ quand $\lvert x-2 \rvert \le 3$`, prompt: r`Si $\lvert x-2 \rvert \le 3$, a-t-on $\lvert x+2 \rvert \le 7$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Majorer $\lvert x+1 \rvert$ quand $\lvert x-1 \rvert \le 0{,}1$`, prompt: r`Sachant que $\lvert x-1 \rvert \le 0{,}1$, quelle inégalité peut-on affirmer pour $\lvert x+1 \rvert$ ?`, type: "qcm", options: [r`$\lvert x+1 \rvert \le 0{,}1$`, r`$\lvert x+1 \rvert \le 1{,}1$`, r`$\lvert x+1 \rvert \le 2{,}1$`, r`$\lvert x+1 \rvert \le 1{,}2$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Majorant d'un produit positif`, prompt: r`Si $0 \le x \le 3$ et $0 \le y \le 2$, quel est le plus petit majorant de $xy$ ?`, type: "numeric", answer: { type: "numeric", value: 6 }, difficulty: 4 },
    { title: r`Majoration par $\lvert x+a \rvert$`, prompt: r`Soit $x$ tel que $\lvert x-3 \rvert \le 0{,}5$. Quelle valeur obtient-on pour majorer $\lvert x+3 \rvert$ par l'inégalité $\lvert x+a \rvert \le r+2\lvert a \rvert$ ?`, type: "numeric", answer: { type: "numeric", value: 6.5 }, difficulty: 4 },
    { title: r`Majorer $\lvert x+2 \rvert$ quand $\lvert x-2 \rvert \le 1$`, prompt: r`Pour tout réel $x$ tel que $\lvert x-2 \rvert \le 1$, on a $\lvert x+2 \rvert \le$ :`, type: "qcm", options: [r`$1$`, r`$5$`, r`$4$`, r`$6$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Entiers solutions de $x^2 \le 49$`, prompt: r`Combien y a-t-il d'entiers relatifs $x$ tels que $x^2 \le 49$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 5 },
    { title: r`Implications vraies avec des encadrements`, prompt: r`Lesquelles de ces implications ou équivalences sont vraies ?`, type: "multi", options: [r`$\lvert x \rvert \le 3 \Rightarrow x^2 \le 9$`, r`$x^2 \le 25 \iff -5 \le x \le 5$`, r`$0 < x \le 2 \Rightarrow \dfrac{1}{x} \ge \dfrac{1}{2}$`, r`$\lvert x-1 \rvert \le 2 \Rightarrow \lvert x+1 \rvert \le 2$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Majorant d'une somme de deux encadrements`, prompt: r`Soit $x$ tel que $\lvert x-5 \rvert \le 0{,}2$ et $y$ tel que $\lvert y-2 \rvert \le 0{,}3$. Quel est le plus petit majorant de $x+y$ ?`, type: "numeric", answer: { type: "numeric", value: 7.5 }, difficulty: 6 },
  ],
  "2nde-reels-p10-s7": [
    { title: r`Reconnaître $a^2+b^2-2ab$`, prompt: r`Pour tous réels $a$ et $b$, l'expression $a^2+b^2-2ab$ est égale à :`, type: "qcm", options: [r`$(a-b)^2$`, r`$(a+b)^2$`, r`$a^2+b^2$`, r`$2ab$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Minimum de $x+\dfrac{1}{x}$`, prompt: r`Pour $x>0$, quelle est la valeur minimale de $x+\dfrac{1}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 2 }, difficulty: 1 },
    { title: r`Vérifier $a^2+b^2 \ge 2ab$`, prompt: r`Pour tous réels $a$ et $b$, a-t-on $a^2+b^2 \ge 2ab$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Formule du maximum`, prompt: r`Pour tous réels $x$ et $y$, $\max(x\,;\,y)$ est égal à :`, type: "qcm", options: [r`$\dfrac{x+y-\lvert x-y \rvert}{2}$`, r`$\dfrac{x+y}{2}$`, r`$\lvert x-y \rvert$`, r`$\dfrac{x+y+\lvert x-y \rvert}{2}$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Appliquer la formule du maximum`, prompt: r`Pour $x=3$ et $y=5$, calculer $\dfrac{x+y+\lvert x-y \rvert}{2}$.`, type: "numeric", answer: { type: "numeric", value: 5 }, difficulty: 2 },
    { title: r`Égalité $x+\dfrac{1}{x}=2$`, prompt: r`Pour $x>0$, l'égalité $x+\dfrac{1}{x}=2$ a lieu si et seulement si :`, type: "qcm", options: [r`$x=2$`, r`$x=1$`, r`$x=-1$`, r`$x=\dfrac{1}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Écart entre moyenne arithmétique et moyenne géométrique`, prompt: r`Pour $a=9$ et $b=4$, calculer $\dfrac{a+b}{2}-\sqrt{ab}$.`, type: "numeric", answer: { type: "numeric", value: 0.5 }, difficulty: 2 },
    { title: r`Cas d'égalité de la moyenne géométrique`, prompt: r`Pour $a \ge 0$ et $b \ge 0$, l'égalité $\dfrac{a+b}{2}=\sqrt{ab}$ a-t-elle lieu lorsque $a=b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Formule du minimum`, prompt: r`Pour tous réels $x$ et $y$, $\min(x\,;\,y)$ est égal à :`, type: "qcm", options: [r`$\dfrac{x+y+\lvert x-y \rvert}{2}$`, r`$\dfrac{x+y}{2}$`, r`$\dfrac{x+y-\lvert x-y \rvert}{2}$`, r`$x+y-\lvert x-y \rvert$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Égalités vraies avec max et min`, prompt: r`Lesquelles de ces égalités sont vraies pour tous réels $x$ et $y$ ?`, type: "multi", options: [r`$a^2+b^2-2ab=(a-b)^2$`, r`$\max(x\,;\,y)+\min(x\,;\,y)=x+y$`, r`$\max(x\,;\,y)-\min(x\,;\,y)=\lvert x-y \rvert$`, r`$\max(x\,;\,y)=\dfrac{x+y-\lvert x-y \rvert}{2}$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Preuve de $x+\dfrac{1}{x} \ge 2$`, prompt: r`Pour $x>0$, quelle écriture permet de démontrer directement $x+\dfrac{1}{x} \ge 2$ ?`, type: "qcm", options: [r`$x+\dfrac{1}{x}-2=\dfrac{(x-1)^2}{x} \ge 0$`, r`$x+\dfrac{1}{x}-2=(x-1)^2 \ge 0$`, r`$x+\dfrac{1}{x}=2$ pour tout $x>0$`, r`$x+\dfrac{1}{x}-2=\dfrac{(x+1)^2}{x} \ge 0$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Résoudre $x+\dfrac{1}{x}=2$`, prompt: r`Pour $x>0$, quelle est la solution de l'équation $x+\dfrac{1}{x}=2$ ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Égalité dans $a^2+b^2 \ge 2ab$`, prompt: r`Pour tous réels $a$ et $b$, a-t-on $a^2+b^2 \ge 2ab$, avec égalité si et seulement si $a=b$ ? Répondre par oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Cas d'égalité de $\dfrac{a+b}{2} \ge \sqrt{ab}$`, prompt: r`Pour $a \ge 0$ et $b \ge 0$, l'égalité $\dfrac{a+b}{2}=\sqrt{ab}$ a lieu si et seulement si :`, type: "qcm", options: [r`$a=0$ ou $b=0$`, r`$a=b$`, r`$ab=0$`, r`$a+b=0$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Appliquer la formule du minimum`, prompt: r`Pour $x=4$ et $y=-1$, calculer $\dfrac{x+y-\lvert x-y \rvert}{2}$.`, type: "numeric", answer: { type: "numeric", value: -1 }, difficulty: 4 },
    { title: r`Minimum de $x+\dfrac{4}{x}$`, prompt: r`Soit $x>0$. Quelle est la valeur minimale de $x+\dfrac{4}{x}$ ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 4 },
    { title: r`Somme du maximum et du minimum`, prompt: r`Pour tous réels $x$ et $y$, $\max(x\,;\,y)+\min(x\,;\,y)$ est égal à :`, type: "qcm", options: [r`$\lvert x-y \rvert$`, r`$x+y$`, r`$x-y$`, r`$\dfrac{x+y}{2}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Minimiser $a+b$ pour $ab=16$`, prompt: r`Soit $a \ge 0$ et $b \ge 0$ tels que $ab=16$. Quelle est la plus petite valeur possible de $a+b$ ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 5 },
    { title: r`Inégalités classiques et leurs égalités`, prompt: r`Lesquelles de ces affirmations sont vraies ?`, type: "multi", options: [r`Pour tout $x>0$, $x+\dfrac{1}{x} \ge 2$, avec égalité pour $x=1$.`, r`Pour tous réels $a$ et $b$, $a^2+b^2 \ge 2ab$, avec égalité pour $a=b$.`, r`Pour tous réels $x$ et $y$, $\max(x\,;\,y)=\dfrac{x+y+\lvert x-y \rvert}{2}$.`, r`Pour $a \ge 0$ et $b \ge 0$, $\dfrac{a+b}{2} \ge \sqrt{ab}$, avec égalité lorsque $ab=0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Retrouver le maximum à partir de la somme et du produit`, prompt: r`Soit $x$ et $y$ deux réels tels que $x+y=10$ et $xy=21$. Que vaut $\max(x\,;\,y)$ ?`, type: "numeric", answer: { type: "numeric", value: 7 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "2nde-reels-p0-s0": [
    r`**Étape 1 — Rappeler ce qu'est un nombre irrationnel.**
Un nombre est rationnel lorsqu'il peut s'écrire sous la forme $\frac{p}{q}$ avec $p$ et $q$ des entiers et $q \neq 0$. Un nombre réel qui n'est pas rationnel est dit irrationnel.

**Étape 2 — Examiner les deux premiers nombres.**
$\sqrt{9} = 3 = \frac{3}{1}$ : c'est un entier, donc un rationnel, et non un irrationnel. Le nombre $\frac{22}{7}$ est déjà écrit comme quotient de deux entiers ($22$ et $7$ non nul) : c'est un rationnel, même s'il ressemble à $\pi$.

**Étape 3 — Examiner les deux derniers nombres.**
$\sqrt{5}$ est irrationnel : aucun quotient d'entiers ne peut avoir pour carré $5$ (la démonstration par l'absurde est la même que pour $\sqrt{2}$). Le nombre $\pi$ n'est pas rationnel non plus : c'est un irrationnel connu. Les nombres irrationnels sont donc $\sqrt{5}$ et $\pi$.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $\sqrt{5}$ » et la proposition D : « $\pi$ ».`,
    r`**Étape 1 — Situer les bornes de l'intervalle.**
On sait que $1^2 < 2 < 2^2$, donc $1 < \sqrt{2} < 2$ et, en multipliant par $-1$, $-2 < -\sqrt{2} < -1$. En particulier, $\sqrt{2} \approx 1{,}414$ et $-\sqrt{2} \approx -1{,}414$. L'intervalle $[-\sqrt{2}\,;\,3[$ contient les réels $x$ tels que $-\sqrt{2} \le x < 3$ : la borne $-\sqrt{2}$ est incluse, la borne $3$ est exclue.

**Étape 2 — Tester chaque proposition.**
- A : $-\frac{3}{2} = -1{,}5$. Or $-1{,}5 < -\sqrt{2} \approx -1{,}414$, donc $-\frac{3}{2}$ est à gauche de l'intervalle : il n'appartient pas à $[-\sqrt{2}\,;\,3[$.
- B : $-1$ vérifie bien $-\sqrt{2} \le -1 < 3$, donc $-1$ appartient à l'intervalle.
- C : $3$ n'appartient pas à l'intervalle car le crochet est ouvert du côté de $3$.
- D : comme $3 > 2$, on a $\sqrt{3} > \sqrt{2}$, donc $-\sqrt{3} < -\sqrt{2}$ : $-\sqrt{3}$ est à gauche de l'intervalle.

**Étape 3 — Conclure.**
Le seul nombre qui appartient à l'intervalle est $-1$.

> **Conclusion.** La bonne réponse est la proposition B : « $-1$ ».`,
    r`**Étape 1 — Traduire la phrase par une valeur absolue.**
La distance entre un réel $x$ et le nombre $2$ est $\lvert x - 2 \rvert$. Dire que cette distance est au plus égale à $0{,}1$ signifie que $\lvert x - 2 \rvert \le 0{,}1$.

**Étape 2 — Passer à un encadrement.**
Pour tout réel $x$ et tout réel $r \ge 0$, $\lvert x - 2 \rvert \le r$ équivaut à $-r \le x - 2 \le r$. Ici $r = 0{,}1$, donc :
$$-0{,}1 \le x - 2 \le 0{,}1 \iff 1{,}9 \le x \le 2{,}1.$$
L'ensemble cherché est donc l'intervalle fermé $[1{,}9\,;\,2{,}1]$.

**Étape 3 — Identifier la borne supérieure.**
Cet intervalle est bien de la forme $[2 - r\,;\,2 + r]$ avec $r = 0{,}1$. Sa borne supérieure (le plus grand réel qu'il contient) est $2 + 0{,}1 = 2{,}1$.

> **Conclusion.** La borne supérieure de l'intervalle est $\boxed{2.1}$ (soit $2{,}1$).`,
    r`**Étape 1 — Rappeler les règles sur les inégalités.**
Si $a \le b$, alors pour tout réel $c$ on a $a + c \le b + c$ et $a - c \le b - c$. En multipliant ou en divisant par un réel strictement positif, l'ordre est conservé ; en multipliant ou en divisant par un réel strictement négatif, l'ordre est renversé.

**Étape 2 — Vérifier les propositions vraies.**
- A : on ajoute $3$ aux deux membres de $a \le b$, d'où $a + 3 \le b + 3$. A est vraie.
- C : on retire $5$ aux deux membres de $a \le b$, d'où $a - 5 \le b - 5$. C est vraie.
- D : on divise les deux membres de $a \le b$ par $3 > 0$, d'où $\frac{a}{3} \le \frac{b}{3}$. D est vraie.

**Étape 3 — Éliminer la proposition fausse.**
B multiplie les deux membres par $-2 < 0$ : l'ordre doit être renversé, donc on a $-2a \ge -2b$ et non $-2a \le -2b$. Un contre-exemple suffit : avec $a = 0$ et $b = 1$, on a bien $a \le b$, mais $-2a = 0$ et $-2b = -2$, et $0 \le -2$ est faux. B est donc fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a + 3 \le b + 3$ », la proposition C : « $a - 5 \le b - 5$ » et la proposition D : « $\frac{a}{3} \le \frac{b}{3}$ ».`,
    r`**Étape 1 — Étudier le signe de $\sqrt{2} - 1$.**
On sait que $2 > 1$, donc $\sqrt{2} > \sqrt{1} = 1$. En retranchant $1$, on obtient $\sqrt{2} - 1 > 0$. La quantité à l'intérieur de la valeur absolue est donc positive.

**Étape 2 — Retirer la valeur absolue.**
Pour tout réel $u$, on a $\lvert u \rvert = u$ si $u \ge 0$, et $\lvert u \rvert = -u$ si $u \le 0$. Ici $u = \sqrt{2} - 1 > 0$, donc :
$$\lvert \sqrt{2} - 1 \rvert = \sqrt{2} - 1.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{2} \approx 1{,}414$, donc $\sqrt{2} - 1 \approx 0{,}414 > 0$ : le résultat obtenu est bien positif, ce qui est cohérent avec une valeur absolue.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{2} - 1}$.`,
    r`**Étape 1 — Rappeler la définition d'un nombre rationnel.**
Un nombre est rationnel s'il peut s'écrire sous la forme $\frac{p}{q}$ avec $p$ et $q$ des entiers et $q \neq 0$. Il faut donc examiner si chaque nombre proposé peut se mettre sous cette forme.

**Étape 2 — Reconnaître le nombre rationnel.**
La proposition B est $\sqrt{\frac{1}{4}}$. Comme $\frac{1}{4} = \left(\frac{1}{2}\right)^2$ et que $\frac{1}{2} > 0$, on a :
$$\sqrt{\frac{1}{4}} = \frac{1}{2},$$
qui est bien le quotient de deux entiers : c'est un nombre rationnel.

**Étape 3 — Montrer que les trois autres sont irrationnels.**
On sait que $\sqrt{2}$ n'est pas rationnel.
- A : $\frac{\sqrt{2}}{2}$. Si ce nombre valait $r \in \mathbb{Q}$, alors $\sqrt{2} = 2r$ serait rationnel, contradiction.
- C : $\sqrt{2} - 1$. Si ce nombre valait $r \in \mathbb{Q}$, alors $\sqrt{2} = r + 1$ serait rationnel, contradiction.
- D : $\frac{\pi}{2}$. Si ce nombre valait $r \in \mathbb{Q}$, alors $\pi = 2r$ serait rationnel, ce qui est faux.

Seule la proposition B est un nombre rationnel.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{\frac{1}{4}}$ ».`,
    r`**Étape 1 — Multiplier l'encadrement par $-2$.**
On sait que $-3 \le a \le 5$. On multiplie chaque membre par $-2 < 0$ : le sens des inégalités est renversé. Ainsi :
$$-2 \times (-3) \ge -2a \ge -2 \times 5,$$
c'est-à-dire $6 \ge -2a \ge -10$, que l'on relit dans le sens habituel : $-10 \le -2a \le 6$.

**Étape 2 — Vérifier que les bornes sont atteintes.**
La borne inférieure $-10$ est obtenue pour $a = 5$ : $-2 \times 5 = -10$. La borne supérieure $6$ est obtenue pour $a = -3$ : $-2 \times (-3) = 6$. Comme $a$ parcourt tout l'intervalle $[-3\,;\,5]$, l'ensemble des valeurs de $-2a$ est exactement l'intervalle $[-10\,;\,6]$.

**Étape 3 — Contrôler avec une valeur intérieure.**
Pour $a = 0$, on obtient $-2a = 0$, qui appartient bien à $[-10\,;\,6]$. La borne inférieure cherchée est donc $-10$.

> **Conclusion.** La borne inférieure de l'intervalle est $\boxed{-10}$.`,
    r`**Étape 1 — Interpréter la valeur absolue comme une distance.**
Pour tout réel $x$, $\lvert x + 3 \rvert = \lvert x - (-3) \rvert$ est la distance entre $x$ et $-3$. L'inégalité $\lvert x + 3 \rvert \le 2$ signifie donc que $x$ est à une distance au plus $2$ de $-3$.

**Étape 2 — Passer à un encadrement.**
On peut aussi écrire directement :
$$\lvert x + 3 \rvert \le 2 \iff -2 \le x + 3 \le 2 \iff -2 - 3 \le x \le 2 - 3 \iff -5 \le x \le -1.$$
L'ensemble des solutions est donc l'intervalle fermé $[-5\,;\,-1]$.

**Étape 3 — Éliminer les autres propositions.**
A, $[-1\,;\,5]$, contient $0$ ; or pour $x = 0$, $\lvert x + 3 \rvert = 3 > 2$, donc $0$ n'est pas solution. B, $[-5\,;\,5]$, contient aussi $0$ et est donc fausse. D, $[1\,;\,5]$, ne contient que des nombres positifs : pour $x \in [1\,;\,5]$, on a $\lvert x + 3 \rvert = x + 3 \ge 4 > 2$, donc aucune de ces valeurs n'est solution. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[-5\,;\,-1]$ ».`,
    r`**Étape 1 — Utiliser l'identité $\sqrt{u^2} = \lvert u \rvert$.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. En appliquant cette identité à $u = 2 - \sqrt{5}$, on obtient :
$$\sqrt{(2 - \sqrt{5})^2} = \lvert 2 - \sqrt{5} \rvert.$$

**Étape 2 — Déterminer le signe de $2 - \sqrt{5}$.**
On sait que $4 < 5$, donc $\sqrt{4} < \sqrt{5}$, c'est-à-dire $2 < \sqrt{5}$. Ainsi $2 - \sqrt{5} < 0$, et par conséquent :
$$\lvert 2 - \sqrt{5} \rvert = -(2 - \sqrt{5}) = \sqrt{5} - 2.$$

**Étape 3 — Vérifier le résultat.**
Numériquement, $\sqrt{5} \approx 2{,}236$, donc $\sqrt{5} - 2 \approx 0{,}236 > 0$, ce qui est normal pour une racine carrée. De plus, $(\sqrt{5} - 2)^2 = 5 - 4\sqrt{5} + 4 = 9 - 4\sqrt{5}$ et $(2 - \sqrt{5})^2 = 4 - 4\sqrt{5} + 5 = 9 - 4\sqrt{5}$ : les deux carrés coïncident.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{5} - 2}$.`,
    r`**Étape 1 — Déterminer le centre de l'intervalle.**
Le centre $a$ de l'intervalle $[-3\,;\,5]$ est le milieu de ses extrémités :
$$a = \frac{-3 + 5}{2} = \frac{2}{2} = 1.$$

**Étape 2 — Déterminer le rayon.**
Le rayon $r$ est la distance entre le centre et l'une des extrémités, par exemple la borne supérieure :
$$r = 5 - a = 5 - 1 = 4.$$
On retrouve aussi $r = \frac{5 - (-3)}{2} = \frac{8}{2} = 4$.

**Étape 3 — Vérifier l'égalité annoncée.**
Pour $a = 1$ et $r = 4$ :
$$\lvert x - 1 \rvert \le 4 \iff -4 \le x - 1 \le 4 \iff -3 \le x \le 5.$$
L'ensemble obtenu est bien l'intervalle $[-3\,;\,5]$. Le rayon cherché est donc $4$.

> **Conclusion.** La valeur du rayon est $\boxed{4}$.`,
    r`**Étape 1 — Élever au carré l'égalité supposée.**
On suppose par l'absurde que $\sqrt{2} = \frac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$, et $\frac{p}{q}$ irréductible. En élevant au carré :
$$2 = \frac{p^2}{q^2}, \qquad\text{donc}\qquad p^2 = 2q^2.$$

**Étape 2 — Montrer que $p$ est pair, puis que $q$ est pair.**
Comme $p^2 = 2q^2$, le nombre $p^2$ est pair. Or si $p$ était impair, $p = 2k + 1$ donnerait $p^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, impair : c'est absurde. Donc $p$ est pair et on peut écrire $p = 2k$ avec $k \in \mathbb{Z}$. En reportant :
$$(2k)^2 = 2q^2, \qquad\text{soit}\qquad 4k^2 = 2q^2, \qquad\text{d'où}\qquad q^2 = 2k^2.$$
Ainsi $q^2$ est pair, et le même raisonnement montre que $q$ est pair.

**Étape 3 — Aboutir à la contradiction.**
Les entiers $p$ et $q$ sont tous les deux pairs : ils ont donc le diviseur commun $2$. La fraction $\frac{p}{q}$ n'est pas irréductible, ce qui contredit l'hypothèse. L'hypothèse $\sqrt{2} \in \mathbb{Q}$ est donc fausse : $\sqrt{2}$ est irrationnel.

**Étape 4 — Éliminer les autres propositions.**
B est fausse : un carré pair impose que sa racine soit paire, pas impaire. C est fausse : $p^2$ et $2q^2$ sont précisément tous les deux pairs, ils ont la même parité. D est fausse : l'écriture $\frac{2k}{2k'}$ ne démontre rien et contredirait plutôt l'hypothèse. Seule A décrit l'argument correct.

> **Conclusion.** La bonne réponse est la proposition A : « On obtient $p^2 = 2q^2$, donc $p$ est pair ; en écrivant $p = 2k$, on obtient $q^2 = 2k^2$, donc $q$ est pair aussi, ce qui contredit le choix de la fraction irréductible $\frac{p}{q}$. »`,
    r`**Étape 1 — Faire apparaître un carré.**
On reconnaît le début d'une identité remarquable : $x^2 - 4x + 4 = (x - 2)^2$. On écrit donc :
$$x^2 - 4x + 5 = (x^2 - 4x + 4) + 1 = (x - 2)^2 + 1.$$

**Étape 2 — Encadrer $(x - 2)^2$ pour $x \in [1\,;\,3]$.**
Si $1 \le x \le 3$, alors en retranchant $2$ : $-1 \le x - 2 \le 1$. Un réel compris entre $-1$ et $1$ a son carré compris entre $0$ et $1$ :
$$0 \le (x - 2)^2 \le 1.$$

**Étape 3 — En déduire l'encadrement de l'expression.**
En ajoutant $1$ : $1 \le (x - 2)^2 + 1 \le 2$. La valeur $1$ est effectivement atteinte pour $x = 2$, qui appartient bien à $[1\,;\,3]$. La valeur minimale de l'expression est donc $1$.

> **Conclusion.** La valeur minimale de $x^2 - 4x + 5$ sur $[1\,;\,3]$ est $\boxed{1}$.`,
    r`**Étape 1 — Déterminer le signe de $x - 1$.**
Comme $x \in [-2\,;\,1]$, on a $x \le 1$, donc $x - 1 \le 0$. Par suite :
$$\lvert x - 1 \rvert = -(x - 1) = 1 - x.$$

**Étape 2 — Déterminer le signe de $x + 2$.**
Comme $x \in [-2\,;\,1]$, on a $x \ge -2$, donc $x + 2 \ge 0$. Par suite :
$$\lvert x + 2 \rvert = x + 2.$$

**Étape 3 — Additionner et vérifier.**
On obtient :
$$\lvert x - 1 \rvert + \lvert x + 2 \rvert = (1 - x) + (x + 2) = 3.$$
Les termes en $x$ s'annulent : la valeur est constante, égale à $3$. Vérifions aux bornes : pour $x = 1$, $\lvert 0 \rvert + \lvert 3 \rvert = 3$ ; pour $x = -2$, $\lvert -3 \rvert + \lvert 0 \rvert = 3$. Pour $x = 0$, $\lvert -1 \rvert + \lvert 2 \rvert = 3$.

> **Conclusion.** L'expression est constante et vaut $\boxed{3}$.`,
    r`**Étape 1 — Comparer $\frac{8}{9}$ aux deux autres fractions.**
Les réels sont tous positifs, on peut donc comparer directement les fractions.
- Face à $\frac{7}{8}$ : $\frac{8}{9} = \frac{64}{72}$ et $\frac{7}{8} = \frac{63}{72}$, donc $\frac{8}{9} > \frac{7}{8}$.
- Face à $\frac{5}{6}$ : $\frac{8}{9} = \frac{16}{18}$ et $\frac{5}{6} = \frac{15}{18}$, donc $\frac{8}{9} > \frac{5}{6}$.

**Étape 2 — Comparer $\frac{8}{9}$ à $\frac{\sqrt{3}}{2}$.**
Les deux nombres sont positifs : comparer leurs carrés revient à comparer les nombres eux-mêmes.
$$\left(\frac{8}{9}\right)^2 = \frac{64}{81} \qquad\text{et}\qquad \left(\frac{\sqrt{3}}{2}\right)^2 = \frac{3}{4} = \frac{243}{324}.$$
Or $\frac{64}{81} = \frac{256}{324} > \frac{243}{324}$, donc $\left(\frac{8}{9}\right)^2 > \left(\frac{\sqrt{3}}{2}\right)^2$, et par conséquent $\frac{8}{9} > \frac{\sqrt{3}}{2}$.

**Étape 3 — Conclure.**
Le réel $\frac{8}{9}$ est strictement plus grand que les trois autres propositions. On peut même vérifier l'ordre complet : $\frac{5}{6} < \frac{\sqrt{3}}{2} < \frac{7}{8} < \frac{8}{9}$ (par exemple $\frac{3}{4} = \frac{48}{64} < \frac{49}{64}$).

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{8}{9}$ ».`,
    r`**Étape 1 — Lire les bornes de l'intervalle.**
L'intervalle $]-3\,;\,\sqrt{10}]$ est l'ensemble des réels $x$ tels que $-3 < x \le \sqrt{10}$ : la borne $-3$ est exclue (crochet ouvert), la borne $\sqrt{10}$ est incluse (crochet fermé). De plus, $3^2 = 9 < 10 < 16 = 4^2$, donc $3 < \sqrt{10} < 4$, soit $\sqrt{10} \approx 3{,}16$.

**Étape 2 — Lister les entiers de l'intervalle.**
Les entiers $x$ vérifiant $-3 < x \le \sqrt{10}$ sont ceux strictement supérieurs à $-3$ et inférieurs ou égaux à environ $3{,}16$. Il s'agit de :
$$-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3.$$
L'entier $-3$ est exclu et $4$ est plus grand que $\sqrt{10}$.

**Étape 3 — Identifier le plus petit.**
Parmi ces entiers, le plus petit est $-2$. C'est bien le premier entier qui se trouve à droite de $-3$.

> **Conclusion.** Le plus petit entier de l'intervalle est $\boxed{-2}$.`,
    r`**Étape 1 — Reconnaître un carré remarquable.**
On cherche à écrire $5 + 2\sqrt{6}$ sous la forme $(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab}$. On veut donc $a + b = 5$ et $ab = 6$. Les nombres $3$ et $2$ conviennent : $3 + 2 = 5$ et $3 \times 2 = 6$. Vérifions :
$$(\sqrt{3} + \sqrt{2})^2 = (\sqrt{3})^2 + 2\sqrt{3}\sqrt{2} + (\sqrt{2})^2 = 3 + 2\sqrt{6} + 2 = 5 + 2\sqrt{6}.$$

**Étape 2 — Prendre la racine carrée.**
Les nombres $\sqrt{5 + 2\sqrt{6}}$ et $\sqrt{3} + \sqrt{2}$ sont tous les deux strictement positifs et ont le même carré. Deux réels positifs ayant le même carré sont égaux, donc :
$$\sqrt{5 + 2\sqrt{6}} = \sqrt{3} + \sqrt{2}.$$

**Étape 3 — Vérifier numériquement.**
$\sqrt{5 + 2\sqrt{6}} \approx \sqrt{5 + 4{,}899} = \sqrt{9{,}899} \approx 3{,}146$, et $\sqrt{3} + \sqrt{2} \approx 1{,}732 + 1{,}414 = 3{,}146$. Les deux valeurs coïncident.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{3} + \sqrt{2}}$.`,
    r`**Étape 1 — Étudier le signe de la différence.**
Pour comparer $\frac{x}{x+1}$ et $\frac{x+1}{x+2}$, on calcule leur différence :
$$\frac{x+1}{x+2} - \frac{x}{x+1} = \frac{(x+1)^2 - x(x+2)}{(x+1)(x+2)}.$$

**Étape 2 — Simplifier le numérateur.**
On développe :
$$(x+1)^2 - x(x+2) = (x^2 + 2x + 1) - (x^2 + 2x) = 1.$$
Ainsi :
$$\frac{x+1}{x+2} - \frac{x}{x+1} = \frac{1}{(x+1)(x+2)}.$$

**Étape 3 — Déterminer le signe pour $x > 0$.**
Si $x > 0$, alors $x + 1 > 1 > 0$ et $x + 2 > 2 > 0$, donc le produit $(x+1)(x+2)$ est strictement positif. La différence est donc strictement positive pour tout $x > 0$ :
$$\frac{x+1}{x+2} > \frac{x}{x+1}, \qquad\text{c'est-à-dire}\qquad \frac{x}{x+1} < \frac{x+1}{x+2}.$$

**Étape 4 — Éliminer les autres propositions et vérifier.**
A affirme l'inégalité inverse, elle est donc fausse ; C affirme une égalité, impossible puisque la différence vaut $\frac{1}{(x+1)(x+2)} \neq 0$ ; D est fausse puisque B est vraie pour tout $x > 0$. Testons $x = 1$ : $\frac{1}{2} < \frac{2}{3}$, ce qui confirme le résultat.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{x}{x+1} < \frac{x+1}{x+2}$ ».`,
    r`**Étape 1 — Simplifier les trois premiers nombres.**
- (1) $\sqrt{12} - 2\sqrt{3} = \sqrt{4 \times 3} - 2\sqrt{3} = 2\sqrt{3} - 2\sqrt{3} = 0$, qui est rationnel.
- (2) $(\sqrt{5} - 1)(\sqrt{5} + 1) = (\sqrt{5})^2 - 1^2 = 5 - 1 = 4$, qui est rationnel.
- (3) $\frac{\sqrt{18}}{\sqrt{2}} = \sqrt{\frac{18}{2}} = \sqrt{9} = 3$, qui est rationnel.

**Étape 2 — Montrer que les trois derniers sont irrationnels.**
On utilise le fait que $\sqrt{2}$ n'est pas rationnel.
- (4) $\sqrt{2} + \sqrt{8} = \sqrt{2} + 2\sqrt{2} = 3\sqrt{2}$. Si $3\sqrt{2} = r$ était rationnel, alors $\sqrt{2} = \frac{r}{3}$ serait rationnel, contradiction.
- (5) $\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}$. Si ce nombre valait $r \in \mathbb{Q}$, alors $\sqrt{2} = 2r$ serait rationnel, contradiction.
- (6) Comme $2 > \sqrt{2}$, on a $2 - \sqrt{2} > 0$, donc $\sqrt{(2 - \sqrt{2})^2} = 2 - \sqrt{2}$. Si $2 - \sqrt{2} = r$ était rationnel, alors $\sqrt{2} = 2 - r$ serait rationnel, contradiction.

**Étape 3 — Compter.**
Les nombres irrationnels sont donc les nombres (4), (5) et (6), soit $3$ nombres parmi les six.

> **Conclusion.** Le nombre de nombres irrationnels parmi les six est $\boxed{3}$.`,
    r`**Étape 1 — Transformer l'inégalité en encadrement de $n$.**
Les deux membres de $\sqrt{n} \le \sqrt{10} + \sqrt{2}$ sont positifs (pour $n \in \mathbb{N}$). La fonction carré étant croissante sur $\mathbb{R}_+$, l'inégalité équivaut à :
$$n \le \left(\sqrt{10} + \sqrt{2}\right)^2 = (\sqrt{10})^2 + 2\sqrt{10}\sqrt{2} + (\sqrt{2})^2 = 10 + 2\sqrt{20} + 2 = 12 + 4\sqrt{5}.$$

**Étape 2 — Encadrer $12 + 4\sqrt{5}$ entre deux entiers consécutifs.**
On écrit $4\sqrt{5} = \sqrt{16 \times 5} = \sqrt{80}$. Or $64 < 80 < 81$, donc $\sqrt{64} < \sqrt{80} < \sqrt{81}$, c'est-à-dire $8 < 4\sqrt{5} < 9$. En ajoutant $12$ :
$$20 < 12 + 4\sqrt{5} < 21.$$

**Étape 3 — Conclure et vérifier.**
Le plus grand entier $n$ tel que $n \le 12 + 4\sqrt{5}$ est donc $20$ (car $12 + 4\sqrt{5} \approx 20{,}944$). Vérifions : pour $n = 20$, $\sqrt{20} \approx 4{,}472 \le 3{,}162 + 1{,}414 \approx 4{,}576$ ; pour $n = 21$, $\sqrt{21} \approx 4{,}583 > 4{,}576$.

> **Conclusion.** Le plus grand entier naturel vérifiant l'inégalité est $\boxed{20}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On sait que $-1 \le a \le 2$. En multipliant par $2 > 0$ : $-2 \le 2a \le 4$. En ajoutant $1$ : $-1 \le 2a + 1 \le 5$. La proposition A est vraie.

**Étape 2 — Vérifier la proposition B.**
On a $0 \le b \le 3$, donc en multipliant par $-1$ : $-3 \le -b \le 0$. En ajoutant l'encadrement $-1 \le a \le 2$, on obtient :
$$-1 - 3 \le a - b \le 2 + 0, \qquad\text{soit}\qquad -4 \le a - b \le 2.$$
La borne inférieure réelle est $-4$, pas $-3$ : avec $a = -1$ et $b = 3$, on a $a - b = -4 < -3$. La proposition B est fausse.

**Étape 3 — Vérifier la proposition C.**
Pour tout réel $a$, $a^2 \ge 0$. D'autre part, pour $-1 \le a \le 2$, on a $|a| \le 2$, donc $a^2 \le 4$ (le maximum $4$ est atteint pour $a = 2$, le minimum $0$ pour $a = 0$). Ainsi $0 \le a^2 \le 4$ : la proposition C est vraie.

**Étape 4 — Vérifier la proposition D.**
Comme $b \in [0\,;\,3]$ et $a \in [-1\,;\,2]$, le produit $ab$ est minimal lorsque $a = -1$ et $b = 3$ : $ab = -3$. Il est maximal pour $a = 2$ et $b = 3$ : $ab = 6$. Donc $-3 \le ab \le 6$. Avec $a = -1$ et $b = 3$, on a $ab = -3 < -2$ : la proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-1 \le 2a + 1 \le 5$ » et la proposition C : « $0 \le a^2 \le 4$ ».`,
  ],
  "2nde-reels-p1-s0": [
    r`**Étape 1 — Appliquer la définition d'un nombre décimal.**
Un nombre est décimal s'il s'écrit $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Pour $\dfrac{7}{8}$, on calcule $7 \div 8 = 0{,}875$, et
$$0{,}875 = \frac{875}{1000} = \frac{875}{10^3}.$$
C'est donc un nombre décimal. De plus, $0{,}875$ n'est pas un entier : $\dfrac{7}{8}$ est bien décimal sans être entier.

**Étape 2 — Éliminer les autres propositions.**
$\dfrac{2}{3}$ donne $0{,}666\ldots$ : la division ne s'arrête jamais, ce n'est pas un décimal (on le démontre comme pour $\dfrac{1}{3}$). $-5$ est un entier, donc décimal, mais la question exclut les entiers. $\sqrt{2}$ est irrationnel, donc il n'est pas rationnel et à plus forte raison pas décimal.

**Étape 3 — Conclure.**
Le seul nombre décimal non entier de la liste est $\dfrac{7}{8}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{7}{8}$ ».`,
    r`**Étape 1 — Relier l'écriture décimale à une puissance de dix.**
Le nombre $0{,}125$ a trois chiffres après la virgule. On l'écrit donc avec le dénominateur $1000 = 10^3$ :
$$0{,}125 = \frac{125}{1000} = \frac{125}{10^3}.$$
On a bien la forme $\dfrac{a}{10^n}$ avec $a = 125 \in \mathbb{Z}$ et $n = 3 \in \mathbb{N}$.

**Étape 2 — Vérifier les autres propositions.**
A donne $\dfrac{125}{10^2} = \dfrac{125}{100} = 1{,}25$. C donne $\dfrac{125}{10^4} = \dfrac{125}{10\,000} = 0{,}0125$. D donne $\dfrac{125}{10^5} = 0{,}00125$. Aucune de ces trois écritures n'est égale à $0{,}125$ : le rang de la virgule ne correspond pas au bon nombre de zéros.

**Étape 3 — Conclure.**
La seule écriture correcte est $\dfrac{125}{10^3}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{125}{10^3}$ ».`,
    r`**Étape 1 — Se souvenir de l'emboîtement des ensembles.**
Les ensembles usuels sont emboîtés dans l'ordre $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$. L'ensemble $\mathbb{N}$ contient les entiers naturels $0, 1, 2, \ldots$ et l'ensemble $\mathbb{Z}$ contient tous les entiers, positifs, nuls ou négatifs : $\ldots, -2, -1, 0, 1, 2, \ldots$.

**Étape 2 — Identifier le symbole demandé.**
L'ensemble des entiers relatifs est noté $\mathbb{Z}$ (du mot allemand « Zahlen », nombres). On ne confondra pas avec $\mathbb{N}$, qui ne contient que les entiers positifs ou nuls, ni avec $\mathbb{Q}$, qui contient tous les quotients de deux entiers.

**Étape 3 — Vérifier avec un exemple.**
Le nombre $-7$ est un entier relatif : il appartient à $\mathbb{Z}$, mais pas à $\mathbb{N}$. Le nombre $\dfrac{1}{2}$ n'appartient pas à $\mathbb{Z}$.

> **Conclusion.** L'ensemble des entiers relatifs est $\mathbb{Z}$.`,
    r`**Étape 1 — Tester les petites valeurs de $n$.**
On cherche le plus petit entier naturel $n$ tel que $0{,}04 = \dfrac{a}{10^n}$ avec $a$ entier. Pour $n = 0$, on aurait $a = 0{,}04$, qui n'est pas entier. Pour $n = 1$, on aurait $a = 0{,}04 \times 10 = 0{,}4$, qui n'est pas entier non plus.

**Étape 2 — Trouver la première valeur qui convient.**
Pour $n = 2$, on a $0{,}04 \times 10^2 = 0{,}04 \times 100 = 4$, et $4$ est bien un entier. Ainsi
$$0{,}04 = \frac{4}{100} = \frac{4}{10^2}.$$
La plus petite valeur possible est donc $n = 2$.

**Étape 3 — Vérifier.**
On contrôle que $\dfrac{4}{100} = 0{,}04$ et que $n = 1$ ne permet pas d'obtenir un numérateur entier : $2$ est bien le plus petit exposant.

> **Conclusion.** Le plus petit entier naturel qui convient est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition d'un entier naturel.**
Un entier naturel est un entier positif ou nul : $0, 1, 2, 3, \ldots$ Les nombres négatifs et les nombres non entiers n'appartiennent pas à $\mathbb{N}$.

**Étape 2 — Examiner chaque proposition.**
A : $0$ est un entier naturel, il appartient à $\mathbb{N}$.
B : $-3$ est un entier, mais il est négatif : il appartient à $\mathbb{Z}$, pas à $\mathbb{N}$.
C : $\dfrac{12}{3} = 4$, et $4$ est un entier naturel : $\dfrac{12}{3}$ appartient à $\mathbb{N}$.
D : $2{,}5$ n'est pas un entier, il n'appartient donc pas à $\mathbb{N}$.

**Étape 3 — Conclure.**
Les seuls nombres de la liste qui sont des entiers naturels sont $0$ et $\dfrac{12}{3}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0$ » et la proposition C : « $\dfrac{12}{3}$ ».`,
    r`**Étape 1 — Rappeler la définition d'un nombre rationnel.**
Un nombre est rationnel s'il peut s'écrire sous la forme $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$ (un entier naturel non nul). Tout nombre décimal est rationnel, mais l'inverse est faux.

**Étape 2 — Examiner chaque proposition.**
A : $\dfrac{5}{3}$ est déjà de la forme $\dfrac{p}{q}$ avec $p = 5 \in \mathbb{Z}$ et $q = 3 \in \mathbb{N}^*$ : c'est un rationnel.
B : $\sqrt{2}$ est irrationnel : il n'est pas rationnel.
C : $-0{,}25 = -\dfrac{25}{100} = -\dfrac{1}{4}$, avec $p = -1 \in \mathbb{Z}$ et $q = 4 \in \mathbb{N}^*$ : c'est un rationnel.
D : $\pi$ est irrationnel : il n'est pas rationnel.

**Étape 3 — Conclure.**
Les nombres rationnels de la liste sont $\dfrac{5}{3}$ et $-0{,}25$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\dfrac{5}{3}$ » et la proposition C : « $-0{,}25$ ».`,
    r`**Étape 1 — Écarter les fractions qui donnent un décimal fini.**
Un nombre décimal s'écrit $\dfrac{a}{10^n}$. A : $\dfrac{3}{8} = 0{,}375 = \dfrac{375}{10^3}$, c'est un décimal. C : $\dfrac{7}{20} = 0{,}35 = \dfrac{35}{10^2}$, c'est un décimal. D : $-\dfrac{9}{4} = -2{,}25 = -\dfrac{225}{10^2}$, c'est un décimal.

**Étape 2 — Démontrer que $\dfrac{5}{6}$ n'est pas décimal.**
Supposons par l'absurde que $\dfrac{5}{6} = \dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. En multipliant par $6 \times 10^n$, on obtient
$$5 \times 10^n = 6a.$$
Le membre de droite est divisible par $3$, donc $3$ divise $5 \times 10^n$. Or $3$ ne divise ni $5$ ni $10^n = 2^n \times 5^n$ : c'est impossible.

**Étape 3 — Conclure.**
La seule fraction qui n'est pas décimale est $\dfrac{5}{6}$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{5}{6}$ ».`,
    r`**Étape 1 — Effectuer la division décimale.**
On calcule $9 \div 8$. On a $9 = 8 \times 1 + 1$, donc $\dfrac{9}{8} = 1 + \dfrac{1}{8}$. Or $\dfrac{1}{8} = \dfrac{125}{1000} = 0{,}125$, d'où
$$\frac{9}{8} = 1{,}125.$$
On peut aussi vérifier que $1{,}125 \times 8 = 9$.

**Étape 2 — Identifier la partie décimale et additionner ses chiffres.**
La partie décimale de $1{,}125$ est $125$ : ses chiffres sont $1$, $2$ et $5$. Leur somme vaut
$$1 + 2 + 5 = 8.$$

**Étape 3 — Vérifier.**
L'écriture $\dfrac{9}{8} = \dfrac{1125}{10^3}$ confirme que le nombre est décimal et que son écriture est bien $1{,}125$.

> **Conclusion.** La somme des chiffres de la partie décimale est $\boxed{8}$.`,
    r`**Étape 1 — Écrire le décimal avec une puissance de dix.**
Le nombre $0{,}36$ possède deux chiffres après la virgule, donc
$$0{,}36 = \frac{36}{100} = \frac{36}{10^2}.$$
C'est bien un nombre décimal, et il est rationnel puisqu'il s'écrit comme un quotient de deux entiers.

**Étape 2 — Simplifier la fraction.**
On divise le numérateur et le dénominateur par leur plus grand commun diviseur, $4$ :
$$\frac{36}{100} = \frac{36 \div 4}{100 \div 4} = \frac{9}{25}.$$
Comme $9 = 3^2$ et $25 = 5^2$ n'ont aucun facteur premier commun, la fraction $\dfrac{9}{25}$ est irréductible.

**Étape 3 — Vérifier.**
On a bien $9 \div 25 = 0{,}36$, car $25 \times 0{,}36 = 9$. La fraction irréductible cherchée est donc $9/25$.

> **Conclusion.** La fraction irréductible est $\boxed{9/25}$.`,
    r`**Étape 1 — Rappeler ce qu'est un nombre irrationnel.**
Un nombre réel est irrationnel lorsqu'il n'est pas rationnel, c'est-à-dire qu'il ne peut pas s'écrire $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$. Le cours donne $\sqrt{2}$ et $\pi$ comme exemples d'irrationnels.

**Étape 2 — Examiner chaque proposition.**
A : $\dfrac{22}{7}$ est un quotient de deux entiers, c'est donc un rationnel (et même un non-décimal). B : $\sqrt{9} = 3$, qui est un entier naturel, donc un rationnel. C : $\pi$ n'est pas rationnel : c'est un irrationnel. D : $-\dfrac{1}{3}$ est un quotient de deux entiers, c'est un rationnel.

**Étape 3 — Conclure.**
Attention, $\dfrac{22}{7}$ est seulement une approximation de $\pi$ : il ne lui est pas égal. Le seul irrationnel de la liste est $\pi$.

> **Conclusion.** La bonne réponse est la proposition C : « $\pi$ ».`,
    r`**Étape 1 — Retrouver l'équation de la démonstration par l'absurde.**
On suppose que $\dfrac{1}{3}$ est décimal : il s'écrit $\dfrac{1}{3} = \dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. En multipliant les deux membres par $3 \times 10^n$, on obtient :
$$10^n = 3a.$$

**Étape 2 — Utiliser la divisibilité.**
Le nombre $3$ divise évidemment $3a$. Comme $10^n = 3a$, $3$ devrait donc diviser $10^n$. Or $10^n = 2^n \times 5^n$ n'a que des facteurs premiers $2$ et $5$ : il n'est jamais divisible par $3$. C'est la contradiction annoncée par la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : l'équation $3a = 10^n$ donnerait $a = \dfrac{10^n}{3}$, qui n'est pas entier, mais rien n'oblige $a$ à être nul. B est fausse : la parité de $10^n$ n'empêche pas l'égalité $3a = 10^n$. C est fausse : $a = \dfrac{10^n}{3} > 0$, donc $3a$ est positif, pas négatif ; le problème vient de la divisibilité par $3$.

**Étape 4 — Conclure.**
On en déduit que $\dfrac{1}{3}$ n'est pas décimal, alors qu'il est rationnel : l'inclusion $\mathbb{D} \subset \mathbb{Q}$ est stricte.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que $3$ divise $3a$, donc devrait diviser $10^n = 2^n \times 5^n$, ce qui est impossible. ».`,
    r`**Étape 1 — Rappeler la définition d'un décimal.**
Un nombre décimal s'écrit $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. En particulier, pour $n = 0$, on obtient $\dfrac{a}{1} = a$ : tout entier relatif est décimal. La proposition A est donc vraie.

**Étape 2 — Examiner les propositions B, C et D.**
C : si $x = \dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$, alors $x = \dfrac{p}{q}$ avec $p = a \in \mathbb{Z}$ et $q = 10^n \in \mathbb{N}^*$. Tout décimal est donc rationnel : C est vraie.
B : $\dfrac{1}{3}$ est rationnel, mais le cours démontre qu'il n'est pas décimal (sinon $3a = 10^n$, impossible car $3$ ne divise pas $10^n$). B est fausse.
D : $\sqrt{2}$ est un réel irrationnel, il n'est pas rationnel. D est fausse.

**Étape 3 — Conclure.**
On retrouve l'emboîtement $\mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q}$ : les deux affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Tout entier relatif est un nombre décimal. » et la proposition C : « Tout nombre décimal est un nombre rationnel. ».`,
    r`**Étape 1 — Traduire la condition « $\dfrac{a}{100}$ est un entier ».**
Dire que $\dfrac{a}{100}$ est un entier signifie qu'il existe un entier relatif $k$ tel que $\dfrac{a}{100} = k$, c'est-à-dire
$$a = 100k, \qquad k \in \mathbb{Z}.$$
Les nombres $a$ cherchés sont donc les multiples de $100$.

**Étape 2 — Utiliser l'encadrement.**
La condition « $\dfrac{a}{100}$ est compris entre $-5$ et $5$ » devient $-5 \le k \le 5$. Les valeurs entières possibles de $k$ sont :
$$-5,\ -4,\ -3,\ -2,\ -1,\ 0,\ 1,\ 2,\ 3,\ 4,\ 5.$$

**Étape 3 — Compter et vérifier.**
Il y a $5 + 1 + 5 = 11$ valeurs de $k$, donc $11$ valeurs de $a$ (de $-500$ à $500$ de cent en cent). Par exemple $k = -5$ donne $a = -500$ et $\dfrac{-500}{100} = -5$, qui est bien un entier compris entre $-5$ et $5$.

> **Conclusion.** Il y a $\boxed{11}$ entiers relatifs $a$ qui conviennent.`,
    r`**Étape 1 — Situer $\dfrac{13}{7}$ par rapport à $\mathbb{N}$ et $\mathbb{Z}$.**
On a $13 = 7 \times 1 + 6$, donc $\dfrac{13}{7} = 1 + \dfrac{6}{7}$, qui n'est pas un entier. Le nombre n'appartient donc ni à $\mathbb{N}$ ni à $\mathbb{Z}$.

**Étape 2 — Montrer qu'il n'est pas décimal.**
Supposons par l'absurde que $\dfrac{13}{7} = \dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Alors $13 \times 10^n = 7a$, donc $7$ divise $13 \times 10^n$. Or $7$ est premier et ne divise ni $13$ ni $10^n = 2^n \times 5^n$ : c'est impossible. Donc $\dfrac{13}{7} \notin \mathbb{D}$.

**Étape 3 — Montrer qu'il est rationnel.**
$\dfrac{13}{7}$ est de la forme $\dfrac{p}{q}$ avec $p = 13 \in \mathbb{Z}$ et $q = 7 \in \mathbb{N}^*$ : c'est un rationnel. Le plus petit ensemble de la liste qui le contient est donc $\mathbb{Q}$.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathbb{Q}$ ».`,
    r`**Étape 1 — Identifier la nature de $\sqrt{2}$.**
Le cours indique que $\sqrt{2}$ est irrationnel, c'est-à-dire qu'il n'est pas rationnel. Un irrationnel n'appartient donc ni à $\mathbb{Q}$, ni à ses sous-ensembles $\mathbb{D}$, $\mathbb{Z}$ et $\mathbb{N}$, puisque ceux-ci sont tous contenus dans $\mathbb{Q}$.

**Étape 2 — Comparer avec $\mathbb{R}$.**
L'ensemble $\mathbb{R}$ est l'ensemble de tous les nombres réels. Il contient en particulier $\sqrt{2}$, puisque $\sqrt{2}$ est le réel positif dont le carré vaut $2$. Parmi les cinq ensembles proposés, $\mathbb{R}$ est donc le plus petit qui contienne $\sqrt{2}$.

**Étape 3 — Vérifier la cohérence avec l'emboîtement.**
On a $\mathbb{N} \subset \mathbb{Z} \subset \mathbb{D} \subset \mathbb{Q} \subset \mathbb{R}$ : tous les ensembles de la liste sont contenus dans $\mathbb{R}$, et $\sqrt{2}$ échappe à $\mathbb{Q}$. La réponse est bien l'ensemble des nombres réels.

> **Conclusion.** Le plus petit ensemble de la liste contenant $\sqrt{2}$ est $\mathbb{R}$, l'ensemble des nombres réels.`,
    r`**Étape 1 — Établir un critère pratique.**
Si une fraction irréductible $\dfrac{p}{q}$ est décimale, alors $\dfrac{p}{q} = \dfrac{a}{10^n}$, donc $p \times 10^n = qa$ : tout facteur premier de $q$ divise $p \times 10^n$. Comme $p$ et $q$ sont premiers entre eux, ce facteur premier divise $10^n = 2^n \times 5^n$. Ainsi, le dénominateur d'une fraction irréductible décimale n'a que des facteurs premiers $2$ et $5$. Réciproquement, si $q = 2^r \times 5^s$, on multiplie en haut et en bas pour obtenir une puissance de $10$.

**Étape 2 — Tester chaque fraction.**
A : $14 = 2 \times 7$ contient le facteur $7$, donc $\dfrac{3}{14}$ n'est pas décimal. B : $24 = 2^3 \times 3$ contient le facteur $3$, donc $\dfrac{5}{24}$ n'est pas décimal. C : $40 = 2^3 \times 5$ ne contient que $2$ et $5$ ; en multipliant par $25$, $\dfrac{7}{40} = \dfrac{175}{1000} = 0{,}175$, qui est décimal. D : $15 = 3 \times 5$ contient le facteur $3$, donc $\dfrac{11}{15}$ n'est pas décimal.

**Étape 3 — Conclure.**
La seule fraction décimale est $\dfrac{7}{40}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{7}{40}$ ».`,
    r`**Étape 1 — Traiter le cas où $3$ divise $n$.**
Si $n = 3k$ avec $k \in \mathbb{N}$, alors $\dfrac{n}{12} = \dfrac{3k}{12} = \dfrac{k}{4} = \dfrac{25k}{100}$. C'est un nombre décimal, puisqu'il s'écrit $\dfrac{25k}{10^2}$ avec $25k \in \mathbb{Z}$. Tous les multiples de $3$ compris entre $1$ et $60$ conviennent donc.

**Étape 2 — Montrer qu'aucun autre $n$ ne convient.**
Supposons que $3$ ne divise pas $n$ et que $\dfrac{n}{12}$ soit décimal : $\dfrac{n}{12} = \dfrac{a}{10^m}$. Alors $n \times 10^m = 12a = 3 \times 4a$, donc $3$ divise $n \times 10^m$. Or $3$ ne divise pas $10^m = 2^m \times 5^m$ ; comme $3$ est premier, il devrait diviser $n$, ce qui est exclu. Donc $\dfrac{n}{12}$ n'est pas décimal lorsque $3$ ne divise pas $n$.

**Étape 3 — Compter les multiples de $3$.**
Les entiers qui conviennent sont $3, 6, 9, \ldots, 60$, soit les nombres $3k$ pour $k$ allant de $1$ à $20$. Il y en a donc $20$. Vérification : pour $n = 4$, $\dfrac{4}{12} = \dfrac{1}{3}$ n'est pas décimal ; pour $n = 3$, $\dfrac{3}{12} = 0{,}25$ l'est.

> **Conclusion.** Il y a $\boxed{20}$ entiers $n$ qui conviennent.`,
    r`**Étape 1 — Stabiliser les dénominateurs.**
Soient deux nombres décimaux $x = \dfrac{a}{10^n}$ et $y = \dfrac{b}{10^m}$ avec $a, b \in \mathbb{Z}$ et $n, m \in \mathbb{N}$. En les mettant au même dénominateur $10^{n+m}$ :
$$x + y = \frac{a \times 10^m + b \times 10^n}{10^{n+m}}, \qquad x - y = \frac{a \times 10^m - b \times 10^n}{10^{n+m}}, \qquad xy = \frac{ab}{10^{n+m}}.$$
Dans les trois cas, le numérateur est un entier relatif et le dénominateur est une puissance de $10$ : la somme (A), la différence (D) et le produit (B) de deux décimaux sont donc toujours des décimaux.

**Étape 2 — Chercher un contre-exemple pour le quotient.**
La proposition C est fausse. Prenons $x = 1 = \dfrac{1}{10^0}$ et $y = 0{,}3 = \dfrac{3}{10}$, tous deux décimaux avec $y \neq 0$. Alors
$$\frac{x}{y} = \frac{1}{0{,}3} = \frac{10}{3}.$$
Or $\dfrac{10}{3}$ n'est pas décimal : s'il valait $\dfrac{a}{10^n}$, on aurait $10^{n+1} = 3a$, donc $3$ diviserait $10^{n+1}$, ce qui est impossible.

**Étape 3 — Conclure.**
Seules la somme, la différence et le produit sont toujours décimales.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La somme de deux nombres décimaux. », la proposition B : « Le produit de deux nombres décimaux. » et la proposition D : « La différence de deux nombres décimaux. ».`,
    r`**Étape 1 — Isoler la partie périodique.**
Le nombre $x = 0{,}121212\ldots$ a une écriture décimale périodique de période $12$. Multiplions par $100 = 10^2$ pour décaler d'une période :
$$100x = 12{,}121212\ldots = 12 + 0{,}121212\ldots = 12 + x.$$

**Étape 2 — Résoudre l'équation obtenue.**
On a donc $100x - x = 12$, soit $99x = 12$, d'où
$$x = \frac{12}{99} = \frac{4}{33}.$$
En effet, $12 = 3 \times 4$ et $99 = 3 \times 33$. Comme $4 = 2^2$ et $33 = 3 \times 11$ n'ont aucun facteur premier commun, la fraction $\dfrac{4}{33}$ est irréductible.

**Étape 3 — Conclure et vérifier.**
Le nombre $x$ s'écrit comme un quotient $\dfrac{p}{q}$ avec $p = 4 \in \mathbb{Z}$ et $q = 33 \in \mathbb{N}^*$ : c'est un nombre rationnel. On vérifie que $33 \times 0{,}121212\ldots = 4$ environ, et plus précisément que $4 \div 33 = 0{,}121212\ldots$ avec la période $12$. Un rationnel a bien un développement décimal périodique.

> **Conclusion.** La fraction irréductible cherchée est $\boxed{4/33}$.`,
    r`**Étape 1 — Additionner les deux fractions.**
On met les fractions au même dénominateur $14 = 2 \times 7$ :
$$A = \frac{1}{2} + \frac{1}{7} = \frac{1 \times 7}{2 \times 7} + \frac{1 \times 2}{7 \times 2} = \frac{7}{14} + \frac{2}{14} = \frac{9}{14}.$$

**Étape 2 — Vérifier l'irréductibilité.**
Les diviseurs premiers de $14$ sont $2$ et $7$. Or $9$ est impair donc n'est pas divisible par $2$, et $9 = 3^2$ n'est pas divisible par $7$. Le plus grand commun diviseur de $9$ et $14$ est donc $1$ : la fraction $\dfrac{9}{14}$ est irréductible. Ainsi $a = 9$ et $b = 14$.

**Étape 3 — Calculer $a + b$ et remarquer que $A$ n'est pas décimal.**
On obtient $a + b = 9 + 14 = 23$. Remarquons de plus que $\dfrac{9}{14}$ n'est pas décimal : sinon $9 \times 10^n = 14a'$, donc $7$ diviserait $9 \times 10^n = 9 \times 2^n \times 5^n$, ce qui est impossible car $7$ ne divise ni $9$ ni $10^n$. Le dénominateur $14$ contient bien le facteur premier $7$, donc $A$ n'est pas un nombre décimal.

> **Conclusion.** On a $a + b = \boxed{23}$.`,
  ],
  "2nde-reels-p1-s1": [
    r`**Étape 1 — Décoder le symbole $\notin$.**
Le symbole $\notin$ se lit « n'appartient pas à ». L'affirmation $\sqrt{2} \notin \mathbb{Q}$ signifie donc que $\sqrt{2}$ n'est pas un élément de l'ensemble $\mathbb{Q}$.

**Étape 2 — Identifier l'ensemble $\mathbb{Q}$.**
$\mathbb{Q}$ est l'ensemble des nombres rationnels, c'est-à-dire des nombres qui s'écrivent $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$. L'affirmation dit donc que $\sqrt{2}$ n'est pas un nombre rationnel : c'est exactement le théorème d'irrationalité de $\sqrt{2}$.

**Étape 3 — Éliminer les autres propositions.**
A est vraie mais incomplète : $\sqrt{2}$ n'est pas un entier, mais l'énoncé affirme davantage, à savoir qu'il n'est même pas rationnel. B est fausse : $\sqrt{2}$ est un nombre réel ($\sqrt{2} \approx 1{,}414$). D est fausse : $\sqrt{2}$ est le réel positif dont le carré vaut $2$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{2}$ n'est pas un nombre rationnel. ».`,
    r`**Étape 1 — Décrire la méthode.**
Pour prouver qu'une propriété $P$ est fausse, on commence par supposer qu'elle est vraie. On en déduit par un raisonnement rigoureux une conséquence qui contredit une donnée ou un résultat connu : on obtient à la fois un énoncé et son contraire. L'hypothèse de départ est donc fausse, et $P$ est fausse.

**Étape 2 — Nommer le raisonnement.**
Cette méthode s'appelle le raisonnement par l'absurde. C'est celui utilisé dans le cours pour montrer que $\sqrt{2}$ n'est pas rationnel : on suppose $\sqrt{2} = \dfrac{p}{q}$ avec $p$ et $q$ premiers entre eux, et on aboutit à « $p$ et $q$ sont tous deux pairs », ce qui contredit « $p$ et $q$ sont premiers entre eux ».

**Étape 3 — Vérifier.**
Ici, ce n'est pas un exemple numérique qui prouve la propriété, mais bien la contradiction logique obtenue à partir de l'hypothèse. Le nom attendu est donc « absurde ».

> **Conclusion.** Ce type de raisonnement est le raisonnement par l'absurde.`,
    r`**Étape 1 — Écrire un entier impair.**
Un entier impair $n$ s'écrit $n = 2k + 1$ avec $k \in \mathbb{Z}$. Élevons au carré :
$$n^2 = (2k+1)^2 = 4k^2 + 4k + 1.$$

**Étape 2 — Mettre en évidence un multiple de $4$.**
On factorise les deux premiers termes par $4$ :
$$n^2 = 4(k^2 + k) + 1.$$
Comme $k^2 + k$ est un entier, $n^2$ est de la forme $4K + 1$ avec $K = k^2 + k \in \mathbb{Z}$.

**Étape 3 — Conclure et vérifier.**
La division euclidienne de $n^2$ par $4$ donne donc le reste $1$, qui est bien compris entre $0$ et $3$. Par exemple : $3^2 = 9 = 4 \times 2 + 1$ et $5^2 = 25 = 4 \times 6 + 1$.

> **Conclusion.** Le reste de la division euclidienne par $4$ est $\boxed{1}$.`,
    r`**Étape 1 — Raisonner par contraposée.**
On veut montrer : « si $p^2$ est pair, alors $p$ est pair ». La contraposée de cette implication est : « si $p$ est impair, alors $p^2$ est impair ». Il suffit de démontrer cette contraposée.

**Étape 2 — Démontrer la contraposée.**
Si $p$ est impair, il s'écrit $p = 2k+1$ avec $k \in \mathbb{Z}$. Alors
$$p^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1,$$
qui est impair. La contraposée est vraie, donc l'implication de départ aussi : si $p^2$ est pair, alors $p$ est pair. La proposition A est correcte.

**Étape 3 — Éliminer les autres propositions.**
B est le contraire de ce qu'il faut conclure. C est trop fort : pour $p = 2$, on a $p^2 = 4$ qui est pair, mais $2$ n'est pas multiple de $4$. D est fausse : pour $p = 6$, $p^2 = 36$ est pair et $p \neq 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $p$ est pair. ».`,
    r`**Étape 1 — Confronter la première affirmation au cours.**
Le théorème du cours affirme que $\sqrt{2} \notin \mathbb{Q}$ : $\sqrt{2}$ est donc irrationnel, ce qui rend A vraie.

**Étape 2 — Examiner les autres affirmations.**
B est fausse : l'irrationalité de $\pi$ est admise au lycée, $\pi$ n'est pas rationnel. C est vraie : le cours rappelle qu'un nombre rationnel a un développement décimal périodique après un certain rang (par exemple $\dfrac{1}{3} = 0{,}333\ldots$ ou $\dfrac{1}{7} = 0{,}142857142857\ldots$). D est fausse : $\sqrt{2}$ est irrationnel, son développement décimal est illimité et non périodique.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{2}$ est irrationnel. » et la proposition C : « Tout nombre rationnel a un développement décimal périodique après un certain rang. ».`,
    r`**Étape 1 — Utiliser l'identité remarquable.**
Pour tous réels $a$ et $b$, $(a+b)^2 = a^2 + 2ab + b^2$. Avec $a = 2k$ et $b = 1$ :
$$(2k+1)^2 = (2k)^2 + 2 \times (2k) \times 1 + 1^2.$$

**Étape 2 — Calculer et réduire.**
$$(2k+1)^2 = 4k^2 + 4k + 1.$$
On retrouve l'expression utilisée dans la démonstration : $n^2 = 4(k^2+k)+1$, ce qui montre que le carré d'un entier impair est impair.

**Étape 3 — Vérifier sur une valeur.**
Pour $k = 2$, on a $n = 5$, $n^2 = 25$, et $4 \times 2^2 + 4 \times 2 + 1 = 16 + 8 + 1 = 25$. L'égalité est correcte.

> **Conclusion.** On obtient $n^2 = \boxed{4k^2+4k+1}$.`,
    r`**Étape 1 — Calculer le carré.**
On a $7^2 = 49$. Comme $7 = 2 \times 3 + 1$ est impair, le cours indique que $49$ s'écrit $4K+1$ avec $K$ entier.

**Étape 2 — Isoler $K$.**
On résout $4K + 1 = 49$ :
$$4K = 49 - 1 = 48, \qquad K = \frac{48}{4} = 12.$$

**Étape 3 — Vérifier.**
On contrôle que $4 \times 12 + 1 = 48 + 1 = 49 = 7^2$. La valeur trouvée est bien un entier naturel.

> **Conclusion.** On a $7^2 = 49 = 4 \times 12 + 1$, donc $K = \boxed{12}$.`,
    r`**Étape 1 — Rappeler la définition de la contraposée.**
La contraposée de l'implication « si $P$, alors $Q$ » est l'implication « si non $Q$, alors non $P$ ». Elle a exactement la même valeur de vérité que l'implication de départ.

**Étape 2 — Identifier $P$ et $Q$.**
Ici $P$ est « $n$ est impair » et $Q$ est « $n^2$ est impair ». Donc non $Q$ est « $n^2$ est pair » et non $P$ est « $n$ est pair ». La contraposée est : « si $n^2$ est pair, alors $n$ est pair ». C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A échange $P$ et $Q$ : c'est la réciproque, pas la contraposée. C est l'implication « si $n$ est pair, alors $n^2$ est pair » : elle est vraie, mais ce n'est pas la contraposée demandée. D est fausse et inverse mal les négations.

> **Conclusion.** La bonne réponse est la proposition B : « Si $n^2$ est pair, alors $n$ est pair. ».`,
    r`**Étape 1 — Rappeler le résultat du cours.**
Le cours indique que, plus généralement, $\sqrt{n}$ est irrationnel pour tout entier $n$ qui n'est pas un carré parfait. Les seuls entiers dont la racine carrée est rationnelle sont donc les carrés parfaits.

**Étape 2 — Examiner les entiers de $2$ à $9$.**
Les carrés parfaits de cet intervalle sont $4 = 2^2$ et $9 = 3^2$ : $\sqrt{4} = 2$ et $\sqrt{9} = 3$ sont rationnels. Les autres entiers sont $2, 3, 5, 6, 7, 8$ : aucun n'est un carré parfait, donc leurs racines carrées sont irrationnelles.

**Étape 3 — Compter.**
Il y a $6$ entiers qui donnent une racine irrationnelle : $2, 3, 5, 6, 7, 8$.

> **Conclusion.** Il y a $\boxed{6}$ entiers $n$ tels que $\sqrt{n}$ soit irrationnel.`,
    r`**Étape 1 — Étudier les racines de carrés parfaits.**
A : $\sqrt{4} = 2 = \dfrac{2}{1}$, qui est un entier naturel, donc un rationnel. D : $0{,}25 = \dfrac{1}{4}$, donc $\sqrt{0{,}25} = \dfrac{1}{2}$, qui est un rationnel (et même un décimal).

**Étape 2 — Montrer que les deux autres sont irrationnels.**
B : $5$ n'est pas un carré parfait, donc $\sqrt{5}$ est irrationnel d'après le cours. C : si $\dfrac{\sqrt{2}}{2}$ était rationnel, disons égal à $\dfrac{p}{q}$ avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$, alors $\sqrt{2} = 2 \times \dfrac{p}{q} = \dfrac{2p}{q}$ serait rationnel, ce qui contredit le théorème $\sqrt{2} \notin \mathbb{Q}$. Donc $\dfrac{\sqrt{2}}{2}$ est irrationnel.

**Étape 3 — Conclure.**
Les seuls rationnels de la liste sont $\sqrt{4}$ et $\sqrt{0{,}25}$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{4}$ » et la proposition D : « $\sqrt{0{,}25}$ ».`,
    r`**Étape 1 — Refaire la démonstration avec $\sqrt{4}$.**
Supposons $\sqrt{4} = \dfrac{p}{q}$ avec $p,q$ premiers entre eux. En élevant au carré : $p^2 = 4q^2 = (2q)^2$. Comme $p$ et $q$ sont positifs, on obtient $p = 2q$. Il n'y a aucune contradiction : par exemple $p = 2$ et $q = 1$ conviennent, et $\sqrt{4} = 2$.

**Étape 2 — Comparer avec le cas de $\sqrt{2}$.**
Pour $\sqrt{2}$, l'égalité $p^2 = 2q^2$ donne $p$ pair, $p = 2p'$, d'où $q^2 = 2p'^2$ : le facteur $2$ reste et force $q$ à être pair. Pour $\sqrt{4}$, le facteur $4 = 2^2$ est un carré : $p^2 = 4q^2$ donne directement $p = 2q$, sans imposer de condition de parité à $q$. La démonstration échoue parce que $4$ est un carré parfait. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : la parité s'applique très bien à $4$, qui est pair. B est fausse : $\sqrt{4} = 2$ existe. C est fausse : $p = 2$ et $q = 1$ sont premiers entre eux.

> **Conclusion.** La bonne réponse est la proposition D : « Parce que $4$ est un carré parfait : $\sqrt{4} = 2$ est rationnel, et l'égalité $p^2 = 4q^2$ donne $p = 2q$ sans forcer $q$ à être pair. ».`,
    r`**Étape 1 — Remplacer $p$ par $3k$ dans l'égalité.**
On sait que $p^2 = 3q^2$ et que $p = 3k$. En élevant $p = 3k$ au carré :
$$p^2 = (3k)^2 = 9k^2.$$
Donc $9k^2 = 3q^2$.

**Étape 2 — Simplifier par $3$.**
On divise les deux membres de $9k^2 = 3q^2$ par $3$ :
$$3k^2 = q^2, \qquad\text{soit}\qquad q^2 = 3k^2.$$
C'est la même forme que l'égalité de départ, avec $q$ à la place de $p$ et $k$ à la place de $q$. On en déduit que $3$ divise $q^2$, donc $q$, et $p$ et $q$ sont tous deux multiples de $3$ : c'est la contradiction cherchée.

**Étape 3 — Vérifier.**
Pour $k = 1$, la formule donne $q^2 = 3$, ce qui montre bien qu'aucun entier $q$ ne peut vérifier $q^2 = 3$. L'expression demandée est $3k^2$.

> **Conclusion.** On obtient $q^2 = \boxed{3k^2}$.`,
    r`**Étape 1 — Se rappeler la définition.**
Deux entiers relatifs $a$ et $b$ sont premiers entre eux lorsque leur plus grand commun diviseur vaut $1$ : ils n'ont aucun diviseur commun autre que $1$ et $-1$. Par exemple, $14$ et $15$ sont premiers entre eux, car $14 = 2 \times 7$ et $15 = 3 \times 5$ n'ont aucun facteur premier commun ; en revanche $12$ et $18$ ne le sont pas, car $6$ divise les deux.

**Étape 2 — Relier ce vocabulaire à la démonstration.**
Dans la démonstration de l'irrationalité de $\sqrt{2}$, on commence par écrire $\sqrt{2} = \dfrac{p}{q}$ avec $p$ et $q$ premiers entre eux, c'est-à-dire en choisissant la fraction irréductible. À la fin, on montre que $p$ et $q$ sont tous deux pairs : ils sont donc tous deux divisibles par $2$, ce qui contredit le fait qu'ils sont premiers entre eux.

**Étape 3 — Conclure.**
Le vocabulaire attendu est « premiers entre eux ».

> **Conclusion.** Deux entiers dont le PGCD vaut $1$ sont dits premiers entre eux.`,
    r`**Étape 1 — Identifier la période.**
L'écriture $0{,}272727\ldots$ se répète avec le bloc $27$, de longueur $2$. Les décimales de rang impair sont donc toutes égales à $2$ et celles de rang pair à $7$.

**Étape 2 — Utiliser la division euclidienne par la longueur de la période.**
On divise $25$ par $2$ : $25 = 2 \times 12 + 1$. Le reste vaut $1$. Après $12$ périodes complètes, soit $24$ décimales, la $25^\text{e}$ décimale est donc la $1^\text{re}$ de la période, c'est-à-dire $2$.

**Étape 3 — Vérifier.**
La dernière décimale de la $12^\text{e}$ période, de rang $24$, est $7$, et la suivante recommence la période par $2$. On peut aussi écrire les rangs : $1 \to 2$, $2 \to 7$, $3 \to 2$, $\ldots$, $25 \to 2$ puisque $25$ est impair.

> **Conclusion.** La $25^\text{e}$ décimale est $\boxed{2}$.`,
    r`**Étape 1 — Retrouver les grandes étapes du théorème.**
La démonstration procède par l'absurde. On suppose $\sqrt{2} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $p, q$ premiers entre eux, puis on élève au carré : $p^2 = 2q^2$. C'est l'étape A.

**Étape 2 — Reconnaître le rôle de la parité.**
On en déduit que $p^2$ est pair. Pour conclure que $p$ est pair, on utilise le fait que le carré d'un entier impair est impair : si $n = 2k+1$, alors $n^2 = 4k^2+4k+1$, qui est impair. Par contraposée, $p$ est pair. C'est l'étape B.

**Étape 3 — Identifier la contradiction finale.**
En écrivant $p = 2p'$, on obtient $4p'^2 = 2q^2$, soit $q^2 = 2p'^2$, donc $q$ est pair. Ainsi $p$ et $q$ sont tous deux pairs, ce qui contredit le fait qu'ils sont premiers entre eux : c'est l'étape C. L'étape D, elle, est fausse : une valeur approchée ne démontre jamais qu'un nombre est irrationnel.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Élever au carré l'égalité $\sqrt{2} = \dfrac{p}{q}$ pour obtenir $p^2 = 2q^2$. », la proposition B : « Utiliser le fait que le carré d'un entier impair est impair. » et la proposition C : « Conclure que $p$ et $q$ sont tous deux pairs, ce qui contredit le fait qu'ils sont premiers entre eux. ».`,
    r`**Étape 1 — Identifier la période de $\frac{1}{7}$.**
L'écriture $0{,}142857142857\ldots$ se répète avec le bloc $142857$, de longueur $6$. Les décimales de rangs $1$ à $6$ sont $1, 4, 2, 8, 5, 7$, puis le motif recommence.

**Étape 2 — Diviser le rang par la longueur de la période.**
On effectue la division euclidienne de $100$ par $6$ :
$$100 = 6 \times 16 + 4.$$
Après $16$ périodes complètes ($96$ décimales), la $100^\text{e}$ décimale est donc la $4^\text{e}$ décimale de la période.

**Étape 3 — Lire la décimale.**
La $4^\text{e}$ décimale du bloc $142857$ est $8$ (les rangs sont $1 \to 1$, $2 \to 4$, $3 \to 2$, $4 \to 8$, $5 \to 5$, $6 \to 7$).

> **Conclusion.** La $100^\text{e}$ décimale de $\frac{1}{7}$ est $\boxed{8}$.`,
    r`**Étape 1 — Écrire la décomposition de $p$.**
On sait que $3$ divise $p$, donc il existe un entier $k$ tel que $p = 3k$. En reportant dans $p^2 = 3q^2$ :
$$(3k)^2 = 3q^2, \qquad\text{soit}\qquad 9k^2 = 3q^2.$$

**Étape 2 — Simplifier et utiliser la divisibilité par $3$.**
En divisant par $3$ : $3k^2 = q^2$, c'est-à-dire $q^2 = 3k^2$. Donc $3$ divise $q^2$ ; comme $3$ est premier, $3$ divise $q$. Ainsi $p = 3k$ et $q = 3q'$ sont tous deux divisibles par $3$ : leur PGCD est au moins $3$, ce qui contredit l'hypothèse qu'ils sont premiers entre eux. C'est la proposition B.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : la simplification par $3$ donne $q^2 = 3k^2$, pas $9k^2$. C est fausse : on n'obtient pas $q^2 = 3p^2$, et la parité n'intervient pas dans cet argument. D est fausse : $\sqrt{3}$ n'est pas rationnel, la contradiction obtenue le prouve par l'absurde.

> **Conclusion.** La bonne réponse est la proposition B : « On écrit $p = 3k$ ; alors $9k^2 = 3q^2$, donc $q^2 = 3k^2$ ; ainsi $3$ divise $q^2$, donc $3$ divise $q$, et $p, q$ sont tous deux divisibles par $3$, ce qui contredit qu'ils sont premiers entre eux. ».`,
    r`**Étape 1 — Étudier les deux racines de fractions carrées.**
A : $\dfrac{9}{4} = \left(\dfrac{3}{2}\right)^2$, donc $\sqrt{\dfrac{9}{4}} = \dfrac{3}{2} = \dfrac{p}{q}$ avec $p = 3 \in \mathbb{Z}$ et $q = 2 \in \mathbb{N}^*$ : ce nombre est rationnel. C : $0{,}01 = \dfrac{1}{100} = \left(\dfrac{1}{10}\right)^2$, donc $\sqrt{0{,}01} = \dfrac{1}{10}$ (ou $0{,}1$), qui est rationnel.

**Étape 2 — Montrer que les deux autres sont irrationnels.**
B : $\sqrt{\dfrac{2}{9}} = \dfrac{\sqrt{2}}{3}$. Si ce nombre était rationnel, disons $\dfrac{p}{q}$, alors $\sqrt{2} = 3 \times \dfrac{p}{q} = \dfrac{3p}{q}$ serait rationnel, ce qui contredit le théorème $\sqrt{2} \notin \mathbb{Q}$. D : $\pi$ est irrationnel, comme le cours l'admet au lycée.

**Étape 3 — Conclure.**
Les irrationnels de la liste sont $\sqrt{\dfrac{2}{9}}$ et $\pi$.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\sqrt{\dfrac{2}{9}}$ » et la proposition D : « $\pi$ ».`,
    r`**Étape 1 — Caractériser les entiers dont la racine carrée est rationnelle.**
Le cours indique que $\sqrt{n}$ est irrationnel pour tout entier $n$ qui n'est pas un carré parfait. Inversement, si $n = m^2$ avec $m \in \mathbb{N}$, alors $\sqrt{n} = m$ est un entier, donc un rationnel. Ainsi $\sqrt{n}$ est rationnel si et seulement si $n$ est le carré d'un entier.

**Étape 2 — Lister les carrés parfaits inférieurs ou égaux à $100$.**
On calcule les carrés des entiers naturels :
$$1^2 = 1,\ 2^2 = 4,\ 3^2 = 9,\ 4^2 = 16,\ 5^2 = 25,\ 6^2 = 36,\ 7^2 = 49,\ 8^2 = 64,\ 9^2 = 81,\ 10^2 = 100.$$
Le carré suivant, $11^2 = 121$, dépasse $100$.

**Étape 3 — Compter.**
Il y a donc $10$ entiers $n$ compris entre $1$ et $100$ dont la racine carrée est rationnelle.

> **Conclusion.** Il y a $\boxed{10}$ entiers $n$ qui conviennent.`,
    r`**Étape 1 — Suivre la démonstration de l'élève.**
L'élève suppose $\sqrt{2} = \dfrac{p}{q}$ avec $p, q$ premiers entre eux. Il obtient $p^2 = 2q^2$, donc $p$ est pair et $p = 2p'$. Alors $4p'^2 = 2q^2$, soit $q^2 = 2p'^2$, donc $q$ est pair. Les calculs sont corrects : $p$ et $q$ sont bien tous deux pairs.

**Étape 2 — Identifier ce qui manque.**
Pour aboutir à une contradiction, il faut dire pourquoi « $p$ et $q$ sont tous deux pairs » est impossible. Or $p$ et $q$ sont premiers entre eux, donc leur PGCD vaut $1$ ; s'ils sont pairs, $2$ divise les deux, leur PGCD est au moins $2$, ce qui est contradictoire. L'hypothèse de départ est donc fausse et $\sqrt{2}$ n'est pas rationnel. La phrase manquante est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : sans invoquer la contradiction avec les hypothèses, la conclusion ne suit pas. B est fausse : la démonstration ne montre jamais que $p$ et $q$ sont égaux. C est fausse : rien dans le raisonnement n'implique que $\sqrt{2}$ soit un entier ; au contraire, on cherche à montrer qu'il n'est même pas rationnel.

> **Conclusion.** La bonne réponse est la proposition D : « Il faudrait ajouter que cela contredit l'hypothèse que $p$ et $q$ sont premiers entre eux, donc que l'hypothèse est fausse. ».
`,
  ],
  "2nde-reels-p2-s0": [
    r`**Étape 1 — Rappeler la définition d'ordre total.**
L'ordre de $\mathbb{R}$ est total : pour tous réels $x$ et $y$, on a toujours $x \le y$ ou $y \le x$ (les deux à la fois lorsque $x = y$).

**Étape 2 — Éliminer les autres propositions.**
- A exige $x \le y$ et $y \le x$, ce qui n'est vrai que si $x = y$.
- C exige $x \le y$ et $x \ge y$, donc $x = y$ également.
- D exclut le cas $x = y$ : si $x = y$, ni $x < y$ ni $x > y$ n'est vraie.

**Étape 3 — Conclure.**
La proposition B est la seule toujours vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $x \le y$ ou $y \le x$ ».`,
    r`**Étape 1 — Appliquer la règle d'addition.**
Si $a \le b$, alors pour tout réel $c$, $a + c \le b + c$. Ici $c = -3$, donc
$$a + (-3) \le b + (-3),$$
c'est-à-dire $a - 3 \le b - 3$.

**Étape 2 — Éliminer les autres propositions.**
B renverse l'ordre à tort ; C est fausse car l'inégalité peut être une égalité (si $a = b$) ; D ajoute $3$ au lieu de $-3$ et renverse l'ordre.

**Étape 3 — Conclure.**
L'inégalité obtenue est $a - 3 \le b - 3$.

> **Conclusion.** La bonne réponse est la proposition A : « $a - 3 \le b - 3$ ».`,
    r`**Étape 1 — Appliquer la règle de multiplication.**
Si $a \le b$ et $c \ge 0$, alors $ac \le bc$. Ici $c = 4 > 0$, donc l'ordre est conservé :
$$4a \le 4b.$$

**Étape 2 — Éliminer les autres propositions.**
A renverse l'ordre à tort ; B est fausse en général (elle n'est vraie que si $a = b$) ; C ajoute $4$ et non multiplie par $4$, et de plus elle renverse l'ordre.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 1$ et $b = 3$, on a $4a = 4 \le 12 = 4b$, ce qui confirme le résultat.

> **Conclusion.** La bonne réponse est la proposition D : « $4a \le 4b$ ».`,
    r`**Étape 1 — Relire les règles du cours.**
- Si $a \le b$ et $c \ge 0$, alors $ac \le bc$.
- Si $a \le b$ et $c < 0$, alors $ac \ge bc$ : multiplier par un nombre strictement négatif renverse l'ordre.
- Si $c = 0$, alors $ac = bc = 0$.

**Étape 2 — Examiner chaque proposition.**
A est vraie (règle du renversement pour $c < 0$). B est fausse : elle donne le sens contraire. C est vraie (l'ordre est conservé par un nombre positif ou nul). D est vraie : multiplier par $0$ donne l'égalité $0 = 0$.

**Étape 3 — Conclure.**
Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le b$ et $c < 0$, alors $ac \ge bc$ », la proposition C : « Si $a \le b$ et $c \ge 0$, alors $ac \le bc$ » et la proposition D : « Si $a \le b$ et $c = 0$, alors $ac = bc$ ».`,
    r`**Étape 1 — Interpréter l'ordre sur la droite réelle.**
La droite réelle est orientée vers la droite (dans le sens croissant des nombres). Dire que $x \le y$ signifie que le nombre $x$ est plus petit que $y$.

**Étape 2 — Traduire en position.**
Sur une droite graduée, les nombres plus petits sont placés à gauche des nombres plus grands. Ainsi $x \le y$ signifie que $x$ est situé à gauche de $y$ (ou au même endroit si $x = y$).

**Étape 3 — Conclure.**
Le mot attendu est « gauche ».

> **Conclusion.** La réponse est « gauche ».`,
    r`**Étape 1 — Additionner les deux inégalités de même sens.**
On sait que $-2 \le x \le 3$ et $1 \le y \le 4$. La règle du cours dit que si $a \le b$ et $c \le d$, alors $a + c \le b + d$.

**Étape 2 — Appliquer aux bornes.**
Pour la borne inférieure : $-2 + 1 = -1$, donc $-1 \le x + y$. Pour la borne supérieure : $3 + 4 = 7$, donc $x + y \le 7$. Ainsi
$$-1 \le x + y \le 7.$$

**Étape 3 — Éliminer les autres propositions.**
B est fausse car les bornes peuvent être atteintes (par exemple $x = -2$ et $y = 1$ donnent $x + y = -1$). C majore à tort par $1$ la borne inférieure. D additionne les bornes du mauvais côté ($3 + 4$ pour la borne inférieure ou $-2 + 4$).

> **Conclusion.** La bonne réponse est la proposition A : « $-1 \le x+y \le 7$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : ajouter $-5$ aux deux membres conserve l'ordre, donc $a - 5 \le b - 5$ : vraie.
- B : multiplier par $-2 < 0$ renverse l'ordre, donc on a $-2a \ge -2b$ et non $-2a \le -2b$ : fausse.
- C : diviser par $3 > 0$ revient à multiplier par $\frac{1}{3} > 0$, qui conserve l'ordre : $\frac{a}{3} \le \frac{b}{3}$ : vraie.
- D : multiplier par $-1 < 0$ renverse l'ordre, donc $-a \ge -b$ : fausse.

**Étape 2 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le b$, alors $a - 5 \le b - 5$ » et la proposition C : « Si $a \le b$, alors $\frac{a}{3} \le \frac{b}{3}$ ».`,
    r`**Étape 1 — Exprimer $B - A$.**
On a $A = 3a - 1$ et $B = 3b - 1$, donc
$$B - A = (3b - 1) - (3a - 1) = 3b - 1 - 3a + 1 = 3(b - a).$$

**Étape 2 — Remplacer $b - a$ par sa valeur.**
L'énoncé donne $b - a = 4$, donc
$$B - A = 3 \times 4 = 12.$$

**Étape 3 — Vérifier le signe.**
Comme $a \le b$, on a $b - a \ge 0$, donc $B - A = 3(b-a) \ge 0$, ce qui est cohérent avec $B - A = 12 > 0$ : on a bien $A \le B$.

> **Conclusion.** $B - A = \boxed{12}$.`,
    r`**Étape 1 — Analyser l'affirmation de Léa.**
Léa applique la règle de multiplication par $-3 < 0$ sans renverser l'ordre. Pour que son affirmation « $-3a \le -3b$ » soit fausse, il faut trouver $a \le b$ tel que $-3a > -3b$, c'est-à-dire $a < b$.

**Étape 2 — Tester chaque proposition.**
- A : $a = 2 > b = 1$, la condition $a \le b$ n'est pas vérifiée : ce n'est pas un contre-exemple.
- B : $a = -1 > b = -2$, même problème.
- C : $a = 1 \le b = 2$, et $-3a = -3 > -6 = -3b$ : l'inégalité de Léa est bien prise en défaut.
- D : $a = b = 1$, alors $-3a = -3b = -3$ : l'affirmation est vraie, ce n'est pas un contre-exemple.

**Étape 3 — Conclure.**
Le contre-exemple est $a = 1$, $b = 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $a = 1$, $b = 2$ ».`,
    r`**Étape 1 — Encadrer $a + b$.**
On a $2 \le a \le 5$ et $-3 \le b \le -1$. En additionnant les inégalités de même sens :
$$2 + (-3) \le a + b \le 5 + (-1),$$
soit $-1 \le a + b \le 4$.

**Étape 2 — Identifier le maximum.**
La borne supérieure est $4$. Elle est atteinte lorsque $a = 5$ et $b = -1$, valeurs autorisées par les encadrements.

**Étape 3 — Vérifier.**
Avec $a = 5$ et $b = -1$, on obtient $a + b = 4$. Aucune autre valeur ne peut dépasser $4$ puisque $a \le 5$ et $b \le -1$.

> **Conclusion.** La plus grande valeur possible de $a + b$ est $\boxed{4}$.`,
    r`**Étape 1 — Appliquer la règle avec $c < 0$.**
Si $a < b$ et $c < 0$, alors $ac > bc$ : l'inégalité est stricte et son sens est renversé.

**Étape 2 — Justifier par la différence.**
$$bc - ac = (b - a)c.$$
Or $b - a > 0$ et $c < 0$, donc le produit $(b-a)c$ est strictement négatif : $bc - ac < 0$, soit $ac > bc$.

**Étape 3 — Éliminer les autres propositions.**
A et B gardent le sens de l'inégalité, ce qui est faux puisque $c < 0$ ; D donnerait $ac = bc$, impossible car $a < b$ et $c \neq 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $ac > bc$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : si $a \le b$ et $c \le d$, alors $a + c \le b + d$ : c'est la règle d'addition des inégalités de même sens, vraie.
- B : si $a \le b$ et $c \le d$, on peut écrire $a - c \le b - d$ ? C'est faux en général : avec $a = 3$, $b = 5$, $c = 1$, $d = 4$, on a $3 - 1 = 2$ et $5 - 4 = 1$, donc $2 \le 1$ est faux.
- C : ajouter un même réel $c$ aux deux membres conserve l'ordre : vraie.
- D : multiplier par $c \ge 0$ conserve l'ordre : vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le b$ et $c \le d$, alors $a + c \le b + d$ », la proposition C : « Si $a \le b$, alors $a + c \le b + c$ pour tout réel $c$ » et la proposition D : « Si $a \le b$ et $c \ge 0$, alors $ac \le bc$ ».`,
    r`**Étape 1 — Analyser la condition.**
On part de $a \le b$ et on veut obtenir $ma + 5 \ge mb + 5$ pour tous réels $a \le b$. En retranchant $5$, cela équivaut à $ma \ge mb$.

**Étape 2 — Discuter selon le signe de $m$.**
- Si $m > 0$, multiplier $a \le b$ par $m$ donne $ma \le mb$, ce qui est le contraire de l'inégalité voulue.
- Si $m = 0$, alors $ma = mb = 0$, donc $ma \ge mb$ est vraie.
- Si $m < 0$, la multiplication renverse l'ordre : $ma \ge mb$, ce qui convient.

**Étape 3 — Conclure.**
Les entiers $m$ qui conviennent sont les entiers négatifs ou nuls. Le plus grand d'entre eux est $0$.

> **Conclusion.** Le plus grand entier $m$ possible est $\boxed{0}$.`,
    r`**Étape 1 — Calculer la différence.**
On veut comparer $ac$ et $bc$ lorsque $a \le b$ et $c \ge 0$. Étudions le signe de $bc - ac$.

**Étape 2 — Factoriser par $c$.**
$$bc - ac = b \times c - a \times c = (b - a)c.$$

**Étape 3 — Conclure sur le signe.**
Comme $a \le b$, on a $b - a \ge 0$, et comme $c \ge 0$, le produit $(b-a)c \ge 0$. Donc $bc - ac \ge 0$, c'est-à-dire $ac \le bc$. La factorisation obtenue est $(b-a)c$.

> **Conclusion.** La bonne réponse est la proposition A : « $(b-a)c$ ».`,
    r`**Étape 1 — Encadrer $2x$.**
On sait que $-4 \le x \le 1$. En multipliant par $2 > 0$, l'ordre est conservé :
$$-8 \le 2x \le 2.$$

**Étape 2 — Ajouter $3$.**
En ajoutant $3$ à chaque membre :
$$-8 + 3 \le 2x + 3 \le 2 + 3,$$
soit $-5 \le A \le 5$.

**Étape 3 — Identifier le minimum.**
La plus petite valeur possible de $A$ est $-5$, atteinte lorsque $x = -4$.

> **Conclusion.** La plus petite valeur possible de $A$ est $\boxed{-5}$.`,
    r`**Étape 1 — Utiliser la règle de multiplication.**
On sait que $a < b$. Pour obtenir $ac > bc$, il faut que la multiplication par $c$ renverse strictement l'ordre.

**Étape 2 — Discuter selon le signe de $c$.**
- Si $c > 0$, alors $ac < bc$ : ce n'est pas ce qu'on veut.
- Si $c = 0$, alors $ac = bc = 0$ : pas d'inégalité stricte.
- Si $c < 0$, alors $ac > bc$ : c'est exactement la condition voulue.

**Étape 3 — Vérifier la réciproque.**
Si $ac > bc$, alors $ac - bc = (a-b)c > 0$. Or $a - b < 0$, donc $c$ doit être strictement négatif. La condition $c < 0$ est bien nécessaire et suffisante.

> **Conclusion.** La bonne réponse est la proposition B : « $c < 0$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : l'ordre de $\mathbb{R}$ est total, donc pour tous réels $x, y$, on a $x \le y$ ou $y \le x$ : vraie.
- B : si $a \le b$ et $c < 0$, alors $ac \ge bc$. L'inégalité stricte $ac > bc$ n'est pas toujours vraie : si $a = b$, alors $ac = bc$. Donc B est fausse.
- C : ajouter $c$ aux deux membres donne $a + c \le b + c$. Si $a + c = b + c$, alors en retranchant $c$ on obtient $a = b$. Réciproquement, si $a = b$, alors $a + c = b + c$. L'équivalence est vraie.
- D : avec $a = 0$, $b = 1$, $c = 0$ et $d = 5$, on a bien $a \le b$ et $c \le d$, mais $a + d = 5 > 1 = b + c$. Donc D est fausse.

**Étape 2 — Conclure.**
Les affirmations vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $x, y$, $x \le y$ ou $y \le x$ » et la proposition C : « Si $a \le b$, alors $a + c = b + c$ si et seulement si $a = b$ ».`,
    r`**Étape 1 — Exprimer $B - A$.**
On a $A = -2x + 3y$ et $B = 3x - 2y$, donc
$$B - A = (3x - 2y) - (-2x + 3y) = 3x - 2y + 2x - 3y = 5x - 5y = -5(y - x).$$

**Étape 2 — Remplacer $y - x$ par sa valeur.**
L'énoncé donne $y - x = 5$, donc
$$B - A = -5 \times 5 = -25.$$

**Étape 3 — Vérifier le signe.**
Comme $x \le y$, on a $y - x \ge 0$, donc $B - A = -5(y-x) \le 0$, soit $B \le A$. La valeur $-25$ est bien négative.

> **Conclusion.** $B - A = \boxed{-25}$.`,
    r`**Étape 1 — Tester l'addition.**
Si $a \le b$ et $c \le d$, alors en additionnant les inégalités de même sens on obtient $a + c \le b + d$. La proposition B est donc toujours vraie.

**Étape 2 — Éliminer les autres propositions.**
- A : avec $a = 3$, $b = 5$, $c = 1$, $d = 4$, on a $a - c = 2$ et $b - d = 1$, donc $2 \le 1$ est faux.
- C : avec $a = -2$, $b = 1$, $c = -3$, $d = 0$, on a $ac = 6$ et $bd = 0$, donc $6 \le 0$ est faux.
- D : avec $a = 0$, $b = 1$, $c = 0$, $d = 1$, on a $a - d = -1$ et $b - c = 1$, donc $-1 \ge 1$ est faux.

**Étape 3 — Conclure.**
Seule l'inégalité $a + c \le b + d$ est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $a + c \le b + d$ ».`,
    r`**Étape 1 — Encadrer $-3x$.**
On sait que $-2 \le x \le 5$. En multipliant par $-3 < 0$, l'ordre est renversé :
$$-3 \times 5 \le -3x \le -3 \times (-2),$$
soit $-15 \le -3x \le 6$.

**Étape 2 — Ajouter $4$.**
En ajoutant $4$ à chaque membre :
$$-15 + 4 \le -3x + 4 \le 6 + 4,$$
soit $-11 \le A \le 10$.

**Étape 3 — Identifier le maximum.**
La plus grande valeur possible de $A$ est $10$, atteinte lorsque $x = -2$.

> **Conclusion.** La plus grande valeur possible de $A$ est $\boxed{10}$.`,
  ],
  "2nde-reels-p2-s1": [
    r`**Étape 1 — Utiliser la compatibilité avec l'addition.**
Retrancher $5$, c'est ajouter $-5$. Si $a \le b$, alors en ajoutant le même réel $-5$ aux deux membres, l'ordre est conservé :
$$a + (-5) \le b + (-5),$$
soit $a - 5 \le b - 5$.

**Étape 2 — Éliminer les autres propositions.**
B renverse l'ordre à tort ; C revient à comparer $5 - a$ et $5 - b$, or $5 - a \ge 5 - b$ ; D est fausse car l'inégalité peut être une égalité (si $a = b$).

**Étape 3 — Conclure.**
L'inégalité obtenue est $a - 5 \le b - 5$.

> **Conclusion.** La bonne réponse est la proposition A : « $a - 5 \le b - 5$ ».`,
    r`**Étape 1 — Multiplier par $-1$.**
L'opposé $-a$ s'obtient en multipliant $a$ par $-1$. Or $-1 < 0$ : multiplier une inégalité par un nombre strictement négatif renverse l'ordre.

**Étape 2 — Appliquer la règle.**
De $a \le b$, on tire donc $(-1)a \ge (-1)b$, c'est-à-dire $-a \ge -b$.

**Étape 3 — Éliminer les autres propositions.**
A et B gardent le sens de l'inégalité, ce qui est faux ; C n'est vraie que si $a = b$. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-a \ge -b$ ».`,
    r`**Étape 1 — Transformer l'expression.**
On a $5 - a = -a + 5$ et $5 - b = -b + 5$. Comparer $5 - a$ et $5 - b$ revient donc à comparer $-a$ et $-b$.

**Étape 2 — Utiliser l'opposition.**
De $a \le b$, on déduit en multipliant par $-1 < 0$ : $-a \ge -b$. En ajoutant $5$ aux deux membres, l'ordre est conservé :
$$5 - a \ge 5 - b.$$

**Étape 3 — Conclure.**
L'inégalité $5 - a \le 5 - b$ est donc fausse en général (elle n'est vraie que si $a = b$).

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : retrancher $3$, c'est ajouter $-3$, ce qui conserve l'ordre : $a - 3 \le b - 3$ : vraie.
- B : multiplier par $-1 < 0$ renverse l'ordre : $-a \ge -b$ : vraie.
- C : c'est le sens contraire de A : fausse.
- D : $3 - a = -a + 3$ et $3 - b = -b + 3$. Comme $-a \ge -b$, en ajoutant $3$ on obtient $3 - a \ge 3 - b$ : vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le b$, alors $a - 3 \le b - 3$ », la proposition B : « Si $a \le b$, alors $-a \ge -b$ » et la proposition D : « Si $a \le b$, alors $3 - a \ge 3 - b$ ».`,
    r`**Étape 1 — Exprimer $B - A$.**
On a $A = a - d$ et $B = b - c$, donc
$$B - A = (b - c) - (a - d) = b - c - a + d = (b - a) + (d - c).$$

**Étape 2 — Remplacer par les valeurs données.**
L'énoncé donne $b - a = 2$ et $d - c = 5$, donc
$$B - A = 2 + 5 = 7.$$

**Étape 3 — Interpréter.**
Comme $a \le b$ et $c \le d$, on a $b - a \ge 0$ et $d - c \ge 0$, donc $B - A \ge 0$, soit $A \le B$ : on retrouve bien $a - d \le b - c$.

> **Conclusion.** $B - A = \boxed{7}$.`,
    r`**Étape 1 — Écrire les inégalités dans le bon sens.**
On a $2 \le x \le 6$ et $-1 \le y \le 3$. Pour encadrer $x - y$, on ajoute $x$ et $-y$ : il faut donc encadrer $-y$ en renversant l'ordre.

**Étape 2 — Encadrer $-y$.**
De $-1 \le y \le 3$, on tire en multipliant par $-1 < 0$ :
$$-3 \le -y \le 1.$$

**Étape 3 — Additionner avec l'encadrement de $x$.**
$$2 + (-3) \le x + (-y) \le 6 + 1,$$
soit $-1 \le x - y \le 7$, ce qui s'écrit $2 - 3 \le x - y \le 6 - (-1)$.

> **Conclusion.** La bonne réponse est la proposition A : « $2 - 3 \le x - y \le 6 - (-1)$ ».`,
    r`**Étape 1 — Vérifier les deux inégalités numériques.**
- $3 - 4 = -1$ et $5 - 1 = 4$. Comme $-1 \le 4$, l'inégalité $3 - 4 \le 5 - 1$ est vraie.
- $3 - 1 = 2$ et $5 - 4 = 1$. Comme $2 > 1$, l'inégalité $3 - 1 \le 5 - 4$ est fausse.

**Étape 2 — Vérifier les deux règles générales.**
- Si $a \le b$ et $c \le d$, alors $c \le d$ donne $-d \le -c$ (opposition). En additionnant avec $a \le b$ : $a - d \le b - c$. La proposition C est vraie.
- La proposition D est fausse : le contre-exemple $a = 3$, $b = 5$, $c = 1$, $d = 4$ donne $a - c = 2 > 1 = b - d$. On ne soustrait pas des inégalités de même sens.

**Étape 3 — Conclure.**
Les propositions vraies sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $3 - 4 \le 5 - 1$ » et la proposition C : « Si $a \le b$ et $c \le d$, alors $a - d \le b - c$ ».`,
    r`**Étape 1 — Encadrer $-x$.**
On sait que $-3 \le x \le 4$. En multipliant par $-1 < 0$, l'ordre est renversé :
$$-4 \le -x \le 3.$$

**Étape 2 — Chercher le plus grand entier.**
Les entiers compris entre $-4$ et $3$ sont $-4\,;\,-3\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,3$. Le plus grand est $3$.

**Étape 3 — Vérifier.**
La valeur $3$ est atteinte lorsque $x = -3$, qui appartient bien à l'intervalle $[-3\,;\,4]$. L'entier $4$ ne peut pas être atteint car $-x \le 3$.

> **Conclusion.** Le plus grand entier appartenant à l'intervalle décrit par $-x$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les deux inégalités de départ.**
On a bien $5 \le 8$ et $2 \le 6$.

**Étape 2 — Analyser la soustraction membre à membre.**
L'élève calcule $5 - 2 = 3$ et $8 - 6 = 2$, et écrit $3 \le 2$, ce qui est faux. En effet, on ne soustrait pas des inégalités de même sens : de $a \le b$ et $c \le d$, on tire $a - d \le b - c$ (et non $a - c \le b - d$).

**Étape 3 — Écrire la bonne inégalité.**
Ici $5 - 6 = -1$ et $8 - 2 = 6$, donc la bonne inégalité est $5 - 6 \le 8 - 2$, soit $-1 \le 6$.

> **Conclusion.** La bonne réponse est la proposition A : « Il a soustrait des inégalités de même sens, ce qui est interdit ; la bonne inégalité est $5 - 6 \le 8 - 2$ ».`,
    r`**Étape 1 — Encadrer $-b$.**
On sait que $-1 \le b \le 3$. En multipliant par $-1 < 0$, l'ordre est renversé :
$$-3 \le -b \le 1.$$

**Étape 2 — Additionner avec l'encadrement de $a$.**
On a $-2 \le a \le 5$. En additionnant les inégalités de même sens :
$$-2 + (-3) \le a + (-b) \le 5 + 1,$$
soit $-5 \le a - b \le 6$.

**Étape 3 — Identifier le minimum.**
Le plus petit entier $m$ tel que $a - b \ge m$ pour tous ces $a$ et $b$ est la borne inférieure $-5$, atteinte pour $a = -2$ et $b = 3$.

> **Conclusion.** Le plus petit entier $m$ possible est $\boxed{-5}$.`,
    r`**Étape 1 — Décomposer $5 - a$.**
On écrit $5 - a = -a + 5$ et $5 - b = -b + 5$. Il suffit donc de comparer $-a$ et $-b$.

**Étape 2 — Appliquer l'opposition.**
De $a \le b$, on obtient en multipliant par $-1 < 0$ : $-a \ge -b$. En ajoutant $5$ aux deux membres, l'ordre est conservé :
$$5 - a \ge 5 - b.$$

**Étape 3 — Éliminer les autres propositions.**
A est le sens contraire ; B et D sont fausses car elles reviennent à écrire $a \ge b$ ou $-a \le -b$.

> **Conclusion.** La bonne réponse est la proposition C : « $5 - a \ge 5 - b$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : si $a \le b$ et $c \ge d$, alors $-c \le -d$ (opposition). En additionnant avec $a \le b$ : $a - c \le b - d$. C'est vraie.
- B : si $a \le b$ et $c \le d$, on ne peut pas soustraire membre à membre dans le même sens. Contre-exemple : $a = 3$, $b = 5$, $c = 1$, $d = 4$ donnent $a - c = 2 > 1 = b - d$. C'est fausse.
- C : multiplier par $-1 < 0$ renverse l'ordre : $-a \ge -b$. Vraie.
- D : retrancher un même réel $c$ conserve l'ordre : $a - c \le b - c$. Vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le b$ et $c \ge d$, alors $a - c \le b - d$ », la proposition C : « Si $a \le b$, alors $-a \ge -b$ » et la proposition D : « Si $a \le b$, alors $a - c \le b - c$ pour tout réel $c$ ».`,
    r`**Étape 1 — Encadrer $-3x$.**
On sait que $-1 \le x \le 3$. En multipliant par $-3 < 0$, l'ordre est renversé :
$$-3 \times 3 \le -3x \le -3 \times (-1),$$
soit $-9 \le -3x \le 3$.

**Étape 2 — Ajouter $2$.**
En ajoutant $2$ à chaque membre :
$$-9 + 2 \le 2 - 3x \le 3 + 2,$$
soit $-7 \le A \le 5$.

**Étape 3 — Identifier le maximum.**
La plus grande valeur possible de $A$ est $5$, atteinte lorsque $x = -1$.

> **Conclusion.** La plus grande valeur possible de $A$ est $\boxed{5}$.`,
    r`**Étape 1 — Encadrer $-b$.**
On sait que $2 \le b \le 5$. En multipliant par $-1 < 0$, l'ordre est renversé :
$$-5 \le -b \le -2.$$

**Étape 2 — Additionner avec l'encadrement de $a$.**
On a $-4 \le a \le 1$. En additionnant les inégalités de même sens :
$$-4 + (-5) \le a + (-b) \le 1 + (-2),$$
soit $-9 \le a - b \le -1$.

**Étape 3 — Éliminer les autres propositions.**
B oublie la borne $-4$ pour le minimum ; C et D additionnent ou soustraient les bornes du mauvais côté. Le bon encadrement est $-9 \le a - b \le -1$.

> **Conclusion.** La bonne réponse est la proposition A : « $-9 \le a - b \le -1$ ».`,
    r`**Étape 1 — Exprimer $B - A$.**
On a $A = a - d$ et $B = b - c$, donc
$$B - A = (b - c) - (a - d) = (b - a) + (d - c).$$

**Étape 2 — Remplacer par les valeurs connues.**
L'énoncé donne $B - A = 13$ et $b - a = 5$, donc
$$13 = 5 + (d - c).$$

**Étape 3 — Résoudre et vérifier.**
On en déduit $d - c = 13 - 5 = 8$. Comme $c \le d$, on a bien $d - c \ge 0$, ce qui est cohérent. En reportant dans l'expression de $B - A$ : $(b - a) + (d - c) = 5 + 8 = 13$, on retrouve bien la valeur annoncée.

> **Conclusion.** $d - c = \boxed{8}$.`,
    r`**Étape 1 — Développer $\Delta$.**
$$\Delta = (b - c) - (a - d) = b - c - a + d.$$

**Étape 2 — Regrouper les termes.**
On regroupe les termes en $b$ et $a$ d'une part, ceux en $d$ et $c$ d'autre part :
$$\Delta = (b - a) + (d - c).$$

**Étape 3 — Vérifier le signe.**
Comme $a \le b$ et $c \le d$, on a $b - a \ge 0$ et $d - c \ge 0$, donc $\Delta \ge 0$, ce qui redonne $a - d \le b - c$. Les autres propositions ont un signe ou une opération incorrects.

> **Conclusion.** La bonne réponse est la proposition A : « $(b-a) + (d-c)$ ».`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : si $a \le b$ et $c \le d$, alors $-d \le -c$, et en additionnant avec $a \le b$ on obtient $a - d \le b - c$ : vraie.
- B : $a \le b$ équivaut à $b - a \ge 0$ : vraie.
- C : on ne soustrait pas des inégalités de même sens. Contre-exemple : $a = 3$, $b = 5$, $c = 1$, $d = 4$ donnent $a - c = 2 > 1 = b - d$ : fausse.
- D : multiplier par $-1 < 0$ renverse l'ordre : $-a \ge -b$ : vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le b$ et $c \le d$, alors $a - d \le b - c$ », la proposition B : « Si $a \le b$, alors $b - a \ge 0$ » et la proposition D : « Si $a \le b$, alors $-a \ge -b$ ».`,
    r`**Étape 1 — Encadrer $-2x$.**
On sait que $-3 \le x \le 2$. En multipliant par $-2 < 0$, l'ordre est renversé :
$$-2 \times 2 \le -2x \le -2 \times (-3),$$
soit $-4 \le -2x \le 6$.

**Étape 2 — Ajouter $4$.**
En ajoutant $4$ à chaque membre :
$$-4 + 4 \le 4 - 2x \le 6 + 4,$$
soit $0 \le C \le 10$.

**Étape 3 — Identifier le minimum.**
La plus petite valeur possible de $C$ est $0$, atteinte lorsque $x = 2$.

> **Conclusion.** La plus petite valeur possible de $C$ est $\boxed{0}$.`,
    r`**Étape 1 — Comparer $-2a$ et $-2b$.**
De $a \le b$, on obtient en multipliant par $-2 < 0$ :
$$-2a \ge -2b.$$

**Étape 2 — Ajouter $3$.**
En ajoutant $3$ aux deux membres, l'ordre est conservé :
$$3 - 2a \ge 3 - 2b,$$
c'est-à-dire $A \ge B$.

**Étape 3 — Éliminer les autres propositions.**
A est le sens contraire ; B n'est vraie que si $a = b$ ; D est fausse car l'inégalité $A \ge B$ est toujours vraie, quelle que soit la position de $a$ et $b$ tant que $a \le b$.

> **Conclusion.** La bonne réponse est la proposition C : « $A \ge B$ ».`,
    r`**Étape 1 — Développer $E$.**
$$E = (a - d) - (b - c) = a - d - b + c = -(b - a) - (d - c).$$

**Étape 2 — Remplacer par les valeurs données.**
L'énoncé donne $b - a = 3$ et $d - c = 5$, donc
$$E = -3 - 5 = -8.$$

**Étape 3 — Vérifier le signe.**
Comme $a \le b$ et $c \le d$, on a $b - a \ge 0$ et $d - c \ge 0$, donc $E \le 0$. La valeur $-8$ est bien négative, ce qui est cohérent avec $a - d \le b - c$.

> **Conclusion.** $E = \boxed{-8}$.`,
  ],
  "2nde-reels-p2-s2": [
    r`**Étape 1 — Rappeler la propriété du cours.**
Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$ : la fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$. Prendre l'inverse renverse donc l'ordre.

**Étape 2 — Justifier par la différence.**
$$\frac{1}{a} - \frac{1}{b} = \frac{b - a}{ab}.$$
Or $b - a \ge 0$ et $ab > 0$ (car $a > 0$ et $b > 0$), donc $\frac{1}{a} - \frac{1}{b} \ge 0$, soit $\frac{1}{b} \le \frac{1}{a}$.

**Étape 3 — Éliminer les autres propositions.**
A garde le sens de l'inégalité, ce qui est faux ; C et D ne sont vraies que dans des cas particuliers.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{b} \le \frac{1}{a}$ ».`,
    r`**Étape 1 — Appliquer la décroissance de l'inverse.**
On a $0 < 2 \le x \le 5$. En prenant l'inverse, l'ordre est renversé :
$$\frac{1}{5} \le \frac{1}{x} \le \frac{1}{2}.$$

**Étape 2 — Vérifier sur un exemple.**
Pour $x = 4$, on a $\frac{1}{x} = 0{,}25$, et bien $0{,}2 \le 0{,}25 \le 0{,}5$.

**Étape 3 — Éliminer les autres propositions.**
B donne l'ordre dans le mauvais sens ; C confond $x$ et son inverse ; D est négatif alors que $\frac{1}{x} > 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{5} \le \frac{1}{x} \le \frac{1}{2}$ ».`,
    r`**Étape 1 — Remplacer $a$ et $b$.**
On a $a = 3$ et $b = 12$, donc
$$\frac{1}{a} - \frac{1}{b} = \frac{1}{3} - \frac{1}{12}.$$

**Étape 2 — Mettre au même dénominateur.**
Le dénominateur commun est $12$ :
$$\frac{1}{3} - \frac{1}{12} = \frac{4}{12} - \frac{1}{12} = \frac{3}{12} = \frac{1}{4} = 0{,}25.$$

**Étape 3 — Vérifier avec la formule.**
$\frac{b-a}{ab} = \frac{12-3}{3 \times 12} = \frac{9}{36} = \frac{1}{4}$. On retrouve bien $0{,}25$, qui est positif car $0 < a \le b$.

> **Conclusion.** $\frac{1}{a} - \frac{1}{b} = \boxed{0{,}25}$.`,
    r`**Étape 1 — Relire la propriété.**
Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$ : l'inverse est strictement décroissant sur $]0\,;\,+\infty[$.

**Étape 2 — Examiner chaque proposition.**
- A est exactement la propriété du cours : vraie.
- B est le sens contraire : fausse (sauf si $a = b$).
- C est la traduction de la propriété : quand $a$ augmente, $\frac{1}{a}$ diminue : vraie.
- D : si $a = b$, alors $\frac{1}{a} = \frac{1}{b}$ : vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$ », la proposition C : « La fonction inverse est décroissante sur $]0\,;\,+\infty[$ » et la proposition D : « Si $a = b > 0$, alors $\frac{1}{a} = \frac{1}{b}$ ».`,
    r`**Étape 1 — Comparer les dénominateurs.**
Les nombres $3$, $5$, $7$ et $2$ sont tous strictement positifs. Or $2 < 3 < 5 < 7$.

**Étape 2 — Passer aux inverses.**
La fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$ : plus le dénominateur est grand, plus la fraction est petite. Ainsi
$$\frac{1}{7} < \frac{1}{5} < \frac{1}{3} < \frac{1}{2}.$$

**Étape 3 — Conclure.**
Le plus petit des quatre nombres est $\frac{1}{7}$.

> **Conclusion.** La réponse est $1/7$.`,
    r`**Étape 1 — Traduire l'intervalle.**
$3 \le x < 8$ signifie que $x$ décrit $[3\,;\,8[$.

**Étape 2 — Inverser les bornes en renversant l'ordre.**
Comme $0 < 3 \le x < 8$, on a $\frac{1}{8} < \frac{1}{x} \le \frac{1}{3}$. La borne $3$ est incluse, donc $\frac{1}{3}$ est inclus (crochet fermé) ; la borne $8$ est exclue, donc $\frac{1}{8}$ est exclu (crochet ouvert).

**Étape 3 — Écrire l'ensemble.**
L'ensemble des inverses est donc $]\frac{1}{8}\,;\,\frac{1}{3}]$.

> **Conclusion.** La bonne réponse est la proposition A : « $]\frac{1}{8}\,;\,\frac{1}{3}]$ ».`,
    r`**Étape 1 — Comparer chaque membre à l'aide de l'inverse.**
- $\frac{1}{4} \ge \frac{1}{9}$ : comme $4 \le 9$ et que les nombres sont positifs, l'inverse renverse l'ordre : $\frac{1}{4} \ge \frac{1}{9}$ : vraie.
- $\frac{1}{0{,}5} \le \frac{1}{0{,}2}$ : $\frac{1}{0{,}5} = 2$ et $\frac{1}{0{,}2} = 5$, donc $2 \le 5$ : vraie.
- $\frac{1}{3} \le \frac{1}{6}$ : comme $3 \le 6$, on a $\frac{1}{3} \ge \frac{1}{6}$ : fausse.
- $\frac{1}{10} \le \frac{1}{7}$ : comme $7 \le 10$, on a $\frac{1}{7} \ge \frac{1}{10}$ : vraie.

**Étape 2 — Conclure.**
Les inégalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{1}{4} \ge \frac{1}{9}$ », la proposition B : « $\frac{1}{0{,}5} \le \frac{1}{0{,}2}$ » et la proposition D : « $\frac{1}{10} \le \frac{1}{7}$ ».`,
    r`**Étape 1 — Encadrer $\frac{1}{x}$.**
On sait que $0 < x \le 4$. En prenant l'inverse, l'ordre est renversé :
$$\frac{1}{x} \ge \frac{1}{4} = 0{,}25.$$
Il n'y a pas de borne supérieure : quand $x$ devient très petit, $\frac{1}{x}$ devient très grand.

**Étape 2 — Chercher le plus petit entier.**
Les entiers supérieurs ou égaux à $0{,}25$ sont $1\,;\,2\,;\,3\,;\,\ldots$. Le plus petit est $1$.

**Étape 3 — Vérifier.**
La valeur $1$ est atteinte pour $x = 1$, qui vérifie bien $0 < 1 \le 4$. L'entier $0$ ne convient pas car $\frac{1}{x} > 0$.

> **Conclusion.** Le plus petit entier appartenant à l'intervalle décrit par $\frac{1}{x}$ est $\boxed{1}$.`,
    r`**Étape 1 — Analyser l'affirmation.**
L'affirmation est vraie pour $0 < a \le b$, mais elle est fausse si $a$ et $b$ ne sont pas positifs. Il faut donc un contre-exemple avec $a \le b$, $a \neq 0$, $b \neq 0$, et $\frac{1}{b} > \frac{1}{a}$.

**Étape 2 — Tester chaque proposition.**
- A : $a = 2 \le b = 4$ et $\frac{1}{4} \le \frac{1}{2}$ : l'affirmation est vraie, pas de contradiction.
- B : $a = -2 \le b = 1$, mais $\frac{1}{b} = 1$ et $\frac{1}{a} = -0{,}5$, donc $\frac{1}{b} \le \frac{1}{a}$ devient $1 \le -0{,}5$, ce qui est faux : c'est un contre-exemple.
- C : $a = 1 \le b = 2$ et $\frac{1}{2} \le 1$ : vrai.
- D : $a = b = 3$ et $\frac{1}{3} \le \frac{1}{3}$ : vrai.

**Étape 3 — Conclure.**
Le contre-exemple est $a = -2$, $b = 1$ : la condition $0 < a$ est indispensable.

> **Conclusion.** La bonne réponse est la proposition B : « $a = -2$, $b = 1$ ».`,
    r`**Étape 1 — Utiliser la formule de la différence.**
Pour $0 < a \le b$ :
$$\frac{1}{a} - \frac{1}{b} = \frac{b - a}{ab}.$$

**Étape 2 — Remplacer par les valeurs données.**
On sait que $b - a = 6$ et $ab = 12$, donc
$$D = \frac{6}{12} = \frac{1}{2} = 0{,}5.$$

**Étape 3 — Vérifier le signe.**
Comme $b - a \ge 0$ et $ab > 0$, on a $D \ge 0$. La valeur $0{,}5$ est bien positive, ce qui est cohérent avec $\frac{1}{b} \le \frac{1}{a}$.

> **Conclusion.** $D = \boxed{0{,}5}$.`,
    r`**Étape 1 — Mettre au même dénominateur.**
On réduit la différence au dénominateur commun $ab$ :
$$\frac{1}{a} - \frac{1}{b} = \frac{b}{ab} - \frac{a}{ab} = \frac{b - a}{ab}.$$

**Étape 2 — Étudier le signe.**
Comme $0 < a \le b$, on a $b - a \ge 0$ et $ab > 0$. Le quotient est donc positif ou nul, ce qui donne $\frac{1}{a} \ge \frac{1}{b}$, soit $\frac{1}{b} \le \frac{1}{a}$.

**Étape 3 — Éliminer les autres propositions.**
B a le signe contraire au numérateur ; C utilise la somme $a + b$ au dénominateur au lieu du produit $ab$ ; D est l'inverse de la fraction cherchée. Seule la proposition A est correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{b-a}{ab}$ ».`,
    r`**Étape 1 — Examiner les deux premières propositions.**
- A : si $0 < a \le b$, alors $\frac{1}{a} - \frac{1}{b} = \frac{b-a}{ab} \ge 0$, donc $\frac{1}{b} \le \frac{1}{a}$ : vraie.
- B : si de plus $a < b$, alors $b - a > 0$ et $ab > 0$, donc $\frac{1}{a} - \frac{1}{b} > 0$, soit $\frac{1}{b} < \frac{1}{a}$ : vraie.

**Étape 2 — Examiner les deux dernières propositions.**
- C : c'est la formule de réduction au même dénominateur : $\frac{1}{a} - \frac{1}{b} = \frac{b-a}{ab}$ : vraie.
- D : c'est le sens contraire de A, faux dès que $a < b$ : on a $\frac{1}{a} \ge \frac{1}{b}$ et non l'inverse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$ », la proposition B : « Si $0 < a < b$, alors $\frac{1}{b} < \frac{1}{a}$ » et la proposition C : « Si $0 < a \le b$, alors $\frac{1}{a} - \frac{1}{b} = \frac{b-a}{ab}$ ».`,
    r`**Étape 1 — Encadrer $\frac{1}{x}$.**
On sait que $0 < x \le 5$. La fonction inverse est strictement décroissante sur $]0\,;\,+\infty[$, donc en prenant l'inverse l'ordre est renversé :
$$\frac{1}{x} \ge \frac{1}{5} = 0{,}2.$$

**Étape 2 — Ajouter $2$.**
En ajoutant $2$ aux deux membres, l'ordre est conservé :
$$A = \frac{1}{x} + 2 \ge 0{,}2 + 2 = 2{,}2.$$

**Étape 3 — Vérifier que le minimum est atteint.**
La valeur $2{,}2$ est obtenue pour $x = 5$, qui appartient bien à l'intervalle $]0\,;\,5]$. C'est donc le minimum de $A$.

> **Conclusion.** La plus petite valeur possible de $A$ est $\boxed{2{,}2}$.`,
    r`**Étape 1 — Inverser l'inégalité donnée.**
On sait que $0 < \frac{1}{a} \le \frac{1}{b}$. Les nombres $\frac{1}{a}$ et $\frac{1}{b}$ sont strictement positifs : on peut donc leur appliquer la décroissance de la fonction inverse.

**Étape 2 — Appliquer la décroissance de l'inverse.**
En prenant l'inverse des deux membres, l'ordre est renversé :
$$a \ge b.$$
On peut aussi multiplier l'inégalité $\frac{1}{a} \le \frac{1}{b}$ par $ab > 0$ : on obtient $b \le a$.

**Étape 3 — Éliminer les autres propositions.**
A est le sens contraire ; C n'est vraie que si $a = b$ ; D est impossible car $a$ et $b$ sont strictement positifs, donc $ab > 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $a \ge b$ ».`,
    r`**Étape 1 — Utiliser la formule de la différence des inverses.**
Pour $0 < a \le b$ :
$$\frac{1}{a} - \frac{1}{b} = \frac{b - a}{ab}.$$

**Étape 2 — Remplacer par les valeurs données.**
On sait que $b - a = 3$ et $\frac{1}{a} - \frac{1}{b} = \frac{1}{2}$, donc
$$\frac{3}{ab} = \frac{1}{2}.$$

**Étape 3 — Résoudre et vérifier.**
En multipliant en croix : $ab = 3 \times 2 = 6$. Le produit est bien positif, ce qui est cohérent avec $0 < a \le b$.

> **Conclusion.** Le produit vaut $ab = \boxed{6}$.`,
    r`**Étape 1 — Situer les quatre nombres.**
On a $0 < a < b < 1$. En particulier $a < 1$ et $b < 1$, donc $a$ et $b$ sont tous deux inférieurs à $1$.

**Étape 2 — Comparer les inverses.**
Comme $0 < a < b$, la fonction inverse renverse l'ordre :
$$\frac{1}{b} < \frac{1}{a}.$$
De plus, $a < 1$ entraîne $\frac{1}{a} > 1$, et $b < 1$ entraîne $\frac{1}{b} > 1$. Ainsi $\frac{1}{a}$ et $\frac{1}{b}$ sont supérieurs à $1$, tandis que $a$ et $b$ sont inférieurs à $1$.

**Étape 3 — Conclure.**
Le plus grand des quatre nombres est donc $\frac{1}{a}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{1}{a}$ ».`,
    r`**Étape 1 — Examiner les propositions sur l'inverse.**
- A : si $0 < a \le b$, alors $\frac{1}{a} - \frac{1}{b} = \frac{b-a}{ab} \ge 0$, donc $\frac{1}{b} \le \frac{1}{a}$ : vraie.
- B : c'est le sens contraire de A, faux dès que $a < b$ : fausse.

**Étape 2 — Examiner les propositions sur le quotient et la différence.**
- C : comme $0 < a \le b$, on a $a \le b$ et $b > 0$. En multipliant par $\frac{1}{b} > 0$ : $\frac{a}{b} \le 1$ : vraie.
- D : $\frac{1}{a} - \frac{1}{b} = \frac{b-a}{ab}$ avec $b - a \ge 0$ et $ab > 0$, donc cette différence est positive ou nulle : $\frac{1}{a} - \frac{1}{b} \ge 0$ : vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 < a \le b$, alors $\frac{1}{b} \le \frac{1}{a}$ », la proposition C : « Si $0 < a \le b$, alors $\frac{a}{b} \le 1$ » et la proposition D : « Si $0 < a \le b$, alors $\frac{1}{a} - \frac{1}{b} \ge 0$ ».`,
    r`**Étape 1 — Encadrer $\frac{1}{x}$.**
On sait que $0 < x \le 2$. En prenant l'inverse, l'ordre est renversé :
$$\frac{1}{x} \ge \frac{1}{2} = 0{,}5.$$

**Étape 2 — Construire $A$.**
En multipliant par $3 > 0$, l'ordre est conservé : $\frac{3}{x} \ge 3 \times 0{,}5 = 1{,}5$. Puis, en retranchant $1$ :
$$A = \frac{3}{x} - 1 \ge 1{,}5 - 1 = 0{,}5.$$

**Étape 3 — Vérifier que le minimum est atteint.**
Pour $x = 2$, on obtient $A = \frac{3}{2} - 1 = 1{,}5 - 1 = 0{,}5$. La valeur $2$ appartient à $]0\,;\,2]$, donc $0{,}5$ est bien le minimum de $A$.

> **Conclusion.** La plus petite valeur possible de $A$ est $\boxed{0{,}5}$.`,
    r`**Étape 1 — Inverser puis multiplier par $k$.**
On sait que $0 < a \le b$. La fonction inverse étant strictement décroissante sur $]0\,;\,+\infty[$, on obtient :
$$\frac{1}{b} \le \frac{1}{a}.$$

**Étape 2 — Multiplier par $k > 0$.**
Comme $k > 0$, multiplier les deux membres par $k$ conserve l'ordre :
$$\frac{k}{b} \le \frac{k}{a},$$
soit $\frac{k}{a} \ge \frac{k}{b}$.

**Étape 3 — Éliminer les autres propositions.**
A est le sens contraire de l'inégalité obtenue ; B est fausse car l'inégalité peut être une égalité lorsque $a = b$ ; D est fausse car l'inégalité $\frac{k}{a} \ge \frac{k}{b}$ est toujours vraie. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\frac{k}{a} \ge \frac{k}{b}$ ».`,
    r`**Étape 1 — Utiliser la formule de la différence.**
Pour $0 < a \le b$ :
$$\frac{1}{a} - \frac{1}{b} = \frac{b - a}{ab}.$$

**Étape 2 — Remplacer par les valeurs connues.**
On sait que $ab = 20$ et $\frac{1}{a} - \frac{1}{b} = \frac{1}{5}$, donc
$$\frac{b - a}{20} = \frac{1}{5}.$$

**Étape 3 — Résoudre et vérifier.**
En multipliant par $20$ : $b - a = \frac{20}{5} = 4$. Comme $a \le b$, on a bien $b - a \ge 0$, ce qui est cohérent avec le résultat obtenu.

> **Conclusion.** L'écart vaut $b - a = \boxed{4}$.`,
  ],
  "2nde-reels-p2-s3": [
    r`**Étape 1 — Rappeler la propriété du cours.**
Pour tous réels $x$ et $y$ :
$$x^2 \le y^2 \iff \sqrt{x^2} \le \sqrt{y^2} \iff |x| \le |y|,$$
car la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ et $\sqrt{x^2} = |x|$.

**Étape 2 — Éliminer les autres propositions.**
- B est fausse : avec $x = -2$ et $y = 1$, on a $x \le y$ mais $x^2 = 4 > 1 = y^2$.
- C est fausse : avec $x = 1$ et $y = 2$, on a $x^2 \le y^2$ mais $x \ge y$ est faux.
- D ne traduit qu'un cas particulier d'égalité.

**Étape 3 — Conclure.**
L'équivalence correcte est $x^2 \le y^2 \iff |x| \le |y|$.

> **Conclusion.** La bonne réponse est la proposition A : « $|x| \le |y|$ ».`,
    r`**Étape 1 — Justifier que $x^2 \ge 0$.**
Pour tout réel $x$, $x^2 = x \times x$ est le produit de deux nombres de même signe. Il est donc positif si $x \neq 0$ et nul si $x = 0$.

**Étape 2 — Éliminer les autres propositions.**
- A est fausse : pour $x = 0$, $x^2 = 0$ n'est pas strictement positif.
- B et D sont fausses : pour $x = 1$, $x^2 = 1 > 0$.

**Étape 3 — Conclure.**
Le carré d'un réel est toujours positif ou nul.

> **Conclusion.** La bonne réponse est la proposition C : « positif ou nul ».`,
    r`**Étape 1 — Utiliser la croissance du carré sur les positifs.**
Si $0 \le x \le y$, alors $x$ et $y$ sont positifs ou nuls. Sur $[0\,;\,+\infty[$, la fonction carré est croissante : l'ordre est donc conservé, $x^2 \le y^2$.

**Étape 2 — Vérifier et éliminer les autres propositions.**
Avec $x = 2$ et $y = 3$, on a $4 \le 9$, ce qui confirme B. A renverse l'ordre à tort ; C n'est vraie que si $x = y$ ; D est fausse puisque la comparaison est toujours possible.

**Étape 3 — Conclure.**
L'inégalité correcte est $x^2 \le y^2$.

> **Conclusion.** La bonne réponse est la proposition B : « $x^2 \le y^2$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
$x^2 = 0$ signifie $x \times x = 0$. Un produit de réels est nul si et seulement si l'un de ses facteurs est nul, donc $x = 0$.

**Étape 2 — Vérifier.**
On a bien $0^2 = 0 \times 0 = 0$. De plus, pour tout réel $x$, $x^2 \ge 0$, avec égalité si et seulement si $x = 0$ : la solution est unique.

**Étape 3 — Conclure.**
Le seul réel dont le carré est nul est $0$.

> **Conclusion.** La solution est $x = \boxed{0}$.`,
    r`**Étape 1 — Examiner les deux premières propositions.**
- A : $x^2 \ge 0$ pour tout réel $x$ : c'est la propriété fondamentale du carré, vraie.
- B : $x^2 = 0$ équivaut à $x \times x = 0$, donc à $x = 0$ : vraie.

**Étape 2 — Examiner les deux dernières propositions.**
- C : avec $x = 0$, on a $x^2 = 0$, qui n'est pas strictement positif : fausse.
- D : $(-3)^2 = (-3) \times (-3) = 9$ : vraie.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 \ge 0$ pour tout réel $x$ », la proposition B : « $x^2 = 0$ si et seulement si $x = 0$ » et la proposition D : « $(-3)^2 = 9$ ».`,
    r`**Étape 1 — Utiliser la décroissance du carré sur les négatifs.**
Si $x \le y \le 0$, alors $x$ et $y$ sont négatifs ou nuls. Sur $]-\infty\,;\,0]$, la fonction carré est décroissante : l'ordre est donc renversé, $x^2 \ge y^2$.

**Étape 2 — Vérifier sur un exemple.**
Avec $x = -3$ et $y = -1$, on a bien $-3 \le -1 \le 0$ et $x^2 = 9 \ge 1 = y^2$.

**Étape 3 — Éliminer les autres propositions.**
B et C gardent l'ordre à tort ; D est fausse car un carré est toujours positif ou nul, et il est strictement positif si $x \neq 0$.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2 \ge y^2$ ».`,
    r`**Étape 1 — Situer $x$ par rapport à zéro.**
On sait que $-3 \le x \le -1$. Ainsi $x$ est négatif et appartient à $[-3\,;\,-1]$, intervalle sur lequel la fonction carré est décroissante.

**Étape 2 — Renverser l'ordre en élevant au carré.**
De $-3 \le x \le -1$, on tire en élevant au carré :
$$(-1)^2 \le x^2 \le (-3)^2,$$
soit $1 \le x^2 \le 9$.

**Étape 3 — Vérifier les bornes.**
Les bornes sont atteintes : $x = -1$ donne $x^2 = 1$ et $x = -3$ donne $x^2 = 9$. L'encadrement est donc $1 \le x^2 \le 9$.

> **Conclusion.** La bonne réponse est la proposition A : « $1 \le x^2 \le 9$ ».`,
    r`**Étape 1 — Séparer selon le signe de $x$.**
On sait que $-2 \le x \le 3$. Si $-2 \le x \le 0$, alors $x$ est négatif et $0 \le x^2 \le (-2)^2 = 4$. Si $0 \le x \le 3$, alors $x$ est positif et $0 \le x^2 \le 3^2 = 9$.

**Étape 2 — Réunir les deux cas.**
Dans tous les cas, $0 \le x^2 \le 9$. La valeur $9$ est atteinte pour $x = 3$, qui appartient bien à l'intervalle $[-2\,;\,3]$.

**Étape 3 — Conclure.**
La plus grande valeur possible de $x^2$ est donc $9$.

> **Conclusion.** La plus grande valeur possible de $x^2$ est $\boxed{9}$.`,
    r`**Étape 1 — Calculer chaque membre.**
- A : $(-4)^2 = 16$ et $2^2 = 4$, donc $16 \ge 4$ : vraie.
- B : $(-1)^2 = 1$ et $2^2 = 4$, donc $1 \le 4$ : vraie.

**Étape 2 — Poursuivre les calculs.**
- C : $(-3)^2 = 9$ et $(-5)^2 = 25$, donc $9 \le 25$ : vraie.
- D : $0^2 = 0$ et $(-2)^2 = 4$, donc $0 \ge 4$ est faux : fausse.

**Étape 3 — Conclure.**
Les inégalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(-4)^2 \ge 2^2$ », la proposition B : « $(-1)^2 \le 2^2$ » et la proposition C : « $(-3)^2 \le (-5)^2$ ».`,
    r`**Étape 1 — Résoudre l'équation $x^2 = 16$.**
On sait que $4^2 = 16$ et $(-4)^2 = 16$. Les solutions de $x^2 = 16$ sont donc $x = 4$ et $x = -4$.

**Étape 2 — Tenir compte du signe demandé.**
L'énoncé impose $x$ négatif ou nul. La solution $x = 4$ est positive et doit être écartée ; seule $x = -4$ convient.

**Étape 3 — Vérifier.**
On a bien $(-4)^2 = 16$ et $-4 \le 0$. La réponse est donc $-4$.

> **Conclusion.** La réponse est $-4$.`,
    r`**Étape 1 — Déterminer le minimum.**
On sait que $-4 \le x \le 2$. L'intervalle contient $0$, donc $x^2$ peut valoir $0^2 = 0$. Comme un carré est toujours positif ou nul, le minimum est $0$.

**Étape 2 — Déterminer le maximum.**
Si $x$ est négatif, $-4 \le x \le 0$ donne $0 \le x^2 \le (-4)^2 = 16$. Si $x$ est positif, $0 \le x \le 2$ donne $0 \le x^2 \le 2^2 = 4$. Le plus grand des deux majorants est $16$, atteint pour $x = -4$.

**Étape 3 — Conclure.**
On obtient donc $0 \le x^2 \le 16$.

> **Conclusion.** La bonne réponse est la proposition C : « $0 \le x^2 \le 16$ ».`,
    r`**Étape 1 — Chercher le minimum de $x^2$.**
On sait que $-2 \le x \le 5$. Le nombre $0$ appartient à cet intervalle : pour $x = 0$, on a $x^2 = 0$.

**Étape 2 — Justifier que c'est le minimum.**
Pour tout réel $x$, $x^2 \ge 0$. La valeur $0$ est donc le plus petit nombre que $x^2$ puisse prendre, et elle est bien atteinte.

**Étape 3 — Éliminer les autres propositions.**
$4$, $5$ et $25$ sont des valeurs positives atteintes pour certaines valeurs de $x$, mais elles ne sont pas minimales puisque $0$ est atteint. La plus petite valeur possible est $0$.

> **Conclusion.** La bonne réponse est la proposition B : « $0$ ».`,
    r`**Étape 1 — Traduire l'inégalité avec la valeur absolue.**
Pour tout réel $x$, $x^2 = |x|^2$. Ainsi :
$$x^2 \le 9 \iff |x|^2 \le 3^2 \iff |x| \le 3.$$

**Étape 2 — Encadrer $x$.**
L'inégalité $|x| \le 3$ équivaut à $-3 \le x \le 3$. L'ensemble des solutions est donc l'intervalle $[-3\,;\,3]$.

**Étape 3 — Conclure.**
Le plus grand réel appartenant à cet intervalle est $3$, atteint lorsque $x = 3$.

> **Conclusion.** Le plus grand réel vérifiant $x^2 \le 9$ est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
- A : $x^2 \le y^2$ équivaut à $|x| \le |y|$ : c'est la propriété du cours, vraie.
- B : si $|x| \le |y|$, alors en élevant au carré (les deux membres sont positifs) on obtient $x^2 \le y^2$ : vraie.

**Étape 2 — Chercher des contre-exemples aux deux dernières.**
- C : avec $x = -2$ et $y = 1$, on a $x \le y$, mais $x^2 = 4 > 1 = y^2$ : fausse.
- D : avec $x = 1$ et $y = -2$, on a $x^2 = 1 \le 4 = y^2$, mais $x \le y$ est faux : fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $x^2 \le y^2$, alors $|x| \le |y|$ » et la proposition B : « Si $|x| \le |y|$, alors $x^2 \le y^2$ ».`,
    r`**Étape 1 — Tester les entiers voisins de la racine carrée de 50.**
On sait que $7^2 = 49$ et $8^2 = 64$. Donc $7^2 < 50$ et $8^2 \ge 50$.

**Étape 2 — Justifier que 8 est le plus petit.**
Sur les entiers naturels, la fonction carré est croissante : pour tout entier $n \le 7$, on a $n^2 \le 7^2 = 49 < 50$. Aucun entier inférieur ou égal à $7$ ne convient, tandis que $8$ convient.

**Étape 3 — Conclure.**
Le plus petit entier naturel $n$ tel que $n^2 \ge 50$ est donc $8$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{8}$.`,
    r`**Étape 1 — Étudier le carré sur la partie négative de l'intervalle.**
On sait que $-3 \le x \le 5$. Si $-3 \le x \le 0$, le carré est décroissant sur $[-3\,;\,0]$, donc $0 \le x^2 \le (-3)^2 = 9$.

**Étape 2 — Étudier le carré sur la partie positive.**
Si $0 \le x \le 5$, le carré est croissant sur $[0\,;\,5]$, donc $0 \le x^2 \le 5^2 = 25$.

**Étape 3 — Comparer les majorants.**
Le plus grand des deux majorants est $25$, atteint pour $x = 5$, qui appartient à l'intervalle. La plus grande valeur possible de $A = x^2$ est donc $25$.

> **Conclusion.** La bonne réponse est la proposition C : « $25$ ».`,
    r`**Étape 1 — Éliminer les propositions A et B.**
- A est fausse : avec $a = -2$ et $b = 1$, on a $a^2 = 4 > 1 = b^2$ et pourtant $a \le b$. L'équivalence $a^2 \le b^2 \iff a \le b$ est donc fausse.
- B est fausse : avec $a = 1$ et $b = -1$, on a $a^2 = b^2 = 1$ mais $a \neq b$.

**Étape 2 — Éliminer C et vérifier D.**
- C est fausse : avec $a = 0$, on a $a^2 = 0$, qui n'est pas strictement positif.
- D est vraie : pour tout réel $a$, $a^2 \ge 0$, et $a^2 = 0$ équivaut à $a = 0$.

**Étape 3 — Conclure.**
Seule la proposition D est toujours vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $a^2 \ge 0$, avec égalité si et seulement si $a = 0$ ».`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
- A : si $0 \le x \le y$, le carré est croissant sur $[0\,;\,+\infty[$, donc $x^2 \le y^2$ : vraie.
- B : si $x \le y \le 0$, le carré est décroissant sur $]-\infty\,;\,0]$, donc l'ordre est renversé : $x^2 \ge y^2$ : vraie.

**Étape 2 — Vérifier les deux dernières propositions.**
- C : pour tous réels $x$ et $y$, $x^2 \le y^2$ équivaut à $|x| \le |y|$ : vraie.
- D : avec $x = 1$ et $y = 2$, on a $x \le y$ mais $x^2 = 1 < 4 = y^2$, donc $x^2 \ge y^2$ est faux : fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 \le x \le y$, alors $x^2 \le y^2$ », la proposition B : « Si $x \le y \le 0$, alors $x^2 \ge y^2$ » et la proposition C : « Si $x^2 \le y^2$, alors $|x| \le |y|$ ».`,
    r`**Étape 1 — Traduire la condition sur le carré.**
Pour un entier relatif $x$, $x^2 \le 4$ équivaut à $|x| \le 2$, c'est-à-dire $-2 \le x \le 2$.

**Étape 2 — Tenir compte de l'encadrement initial.**
L'énoncé impose aussi $-2 \le x \le 3$. L'intersection des deux conditions est donc $-2 \le x \le 2$.

**Étape 3 — Lister les entiers.**
Les entiers relatifs compris entre $-2$ et $2$ sont $-2$, $-1$, $0$, $1$ et $2$, soit $5$ valeurs.

> **Conclusion.** Il y a $\boxed{5}$ valeurs de $x$ qui conviennent.`,
    r`**Étape 1 — Déterminer $a$.**
On sait que $a^2 = 16$, donc $a = 4$ ou $a = -4$. Comme $a \le 0$, la seule possibilité est $a = -4$.

**Étape 2 — Déterminer $b$.**
On sait que $b^2 = 9$, donc $b = 3$ ou $b = -3$. Comme $b \ge 0$, la seule possibilité est $b = 3$.

**Étape 3 — Calculer la somme.**
On obtient donc
$$a + b = -4 + 3 = -1.$$
La condition $a \le 0 \le b$ est bien respectée.

> **Conclusion.** $a + b = \boxed{-1}$.`,
  ],
  "2nde-reels-p2-s4": [
    r`**Étape 1 — Rappeler la méthode de comparaison.**
Pour comparer deux réels $A$ et $B$, on étudie le signe de leur différence $A - B$ : si $A - B \ge 0$, alors $A \ge B$ ; si $A - B \le 0$, alors $A \le B$.

**Étape 2 — Éliminer les autres propositions.**
La somme $A + B$, le produit $A \times B$ ou le quotient $\frac{B}{A}$ ne donnent pas le sens de la comparaison : par exemple $A = 2$ et $B = 5$ ont une somme positive, un produit positif, et pourtant $A < B$.

**Étape 3 — Conclure.**
La méthode générale consiste donc à étudier le signe de $A - B$.

> **Conclusion.** La bonne réponse est la proposition B : « $A - B$ ».`,
    r`**Étape 1 — Écrire l'équivalence.**
On sait que $A \le B$ équivaut à $B - A \ge 0$. En multipliant par $-1$, l'ordre est renversé : $B - A \ge 0$ équivaut à $A - B \le 0$.

**Étape 2 — Éliminer les autres propositions.**
- A est fausse : $A - B \ge 0$ correspond à $A \ge B$.
- B est fausse : $A - B > 0$ correspond à $A > B$.
- D est fausse : $A - B = 0$ correspond à $A = B$.

**Étape 3 — Conclure.**
L'inégalité $A \le B$ équivaut bien à $A - B \le 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $A - B \le 0$ ».`,
    r`**Étape 1 — Utiliser le signe de la différence.**
On sait que $A - B = 7$. Comme $7 > 0$, la différence $A - B$ est strictement positive.

**Étape 2 — Traduire en inégalité.**
Une différence strictement positive signifie que le premier nombre est strictement supérieur au second : $A - B > 0$ équivaut à $A > B$.

**Étape 3 — Éliminer les autres propositions.**
B et C sont fausses puisque la différence n'est ni négative ni nulle. D est fausse car le signe de la différence suffit à conclure, sans connaître $A$ et $B$ séparément.

> **Conclusion.** La bonne réponse est la proposition A : « $A > B$ ».`,
    r`**Étape 1 — Relier $B - A$ à $A - B$.**
Par définition, $B - A$ est l'opposé de $A - B$ :
$$B - A = -(A - B).$$

**Étape 2 — Remplacer par la valeur donnée.**
On sait que $A - B = -4$, donc
$$B - A = -(-4) = 4.$$

**Étape 3 — Vérifier le signe.**
Comme $A - B = -4 < 0$, on a $A < B$, ce qui est cohérent avec $B - A = 4 > 0$. Prenons par exemple $A = 1$ et $B = 5$ : on a bien $A - B = 1 - 5 = -4$ et $B - A = 5 - 1 = 4$.

> **Conclusion.** $B - A = \boxed{4}$.`,
    r`**Étape 1 — Traduire l'égalité par une différence.**
Par définition, $A - B = 0$ signifie que $A$ et $B$ ont la même valeur, c'est-à-dire $A = B$.

**Étape 2 — Justifier.**
En ajoutant $B$ aux deux membres de l'égalité $A - B = 0$, on obtient $A = B$. Réciproquement, si $A = B$, alors $A - B = 0$. Les deux réels sont donc égaux.

**Étape 3 — Conclure.**
Le mot attendu est « égaux ».

> **Conclusion.** La réponse est : égaux.`,
    r`**Étape 1 — Calculer $A - B$.**
On a $A = 3x + 1$ et $B = 3x - 2$, donc
$$A - B = (3x + 1) - (3x - 2) = 3x + 1 - 3x + 2 = 3.$$

**Étape 2 — Étudier le signe.**
La différence vaut $3$, qui est strictement positif, et cela quelle que soit la valeur de $x$. On a donc $A - B > 0$.

**Étape 3 — Conclure.**
Une différence strictement positive signifie $A > B$.

> **Conclusion.** La bonne réponse est la proposition C : « $A > B$ ».`,
    r`**Étape 1 — Calculer $A - B$.**
On a $A = -x + 3$ et $B = -x + 7$, donc
$$A - B = (-x + 3) - (-x + 7) = -x + 3 + x - 7 = -4.$$

**Étape 2 — Étudier le signe.**
La différence vaut $-4$, qui est strictement négatif, indépendamment de $x$. Ainsi $A - B < 0$.

**Étape 3 — Conclure.**
Une différence strictement négative signifie $A < B$. Avec $x = 0$ par exemple, $A = 3$ et $B = 7$, et l'on a bien $3 < 7$.

> **Conclusion.** La bonne réponse est la proposition B : « $A < B$ ».`,
    r`**Étape 1 — Écrire la différence.**
On a $A = 4x - 1$ et $B = 4x + 3$, donc
$$A - B = (4x - 1) - (4x + 3).$$

**Étape 2 — Développer et réduire.**
$$A - B = 4x - 1 - 4x - 3 = -4.$$

**Étape 3 — Interpréter.**
Comme $A - B = -4 < 0$, on a $A < B$ pour tout réel $x$. La différence est bien constante et vaut $-4$. Pour $x = 2$ par exemple, $A = 4 \times 2 - 1 = 7$ et $B = 4 \times 2 + 3 = 11$, et l'on retrouve $7 - 11 = -4$.

> **Conclusion.** $A - B = \boxed{-4}$.`,
    r`**Étape 1 — Vérifier les trois premières propositions.**
- A : $A \le B$ équivaut à $B - A \ge 0$, donc à $A - B \le 0$ : vraie.
- B : $A > B$ équivaut à $A - B > 0$ : vraie.
- C : $A = B$ équivaut à $A - B = 0$ : vraie.

**Étape 2 — Examiner la dernière proposition.**
D affirme que $A < B$ équivaut à $A - B \ge 0$. Or $A - B \ge 0$ correspond à $A \ge B$, pas à $A < B$. La proposition D est donc fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $A \le B$ équivaut à $A - B \le 0$ », la proposition B : « $A > B$ équivaut à $A - B > 0$ » et la proposition C : « $A = B$ équivaut à $A - B = 0$ ».`,
    r`**Étape 1 — Calculer la différence.**
On a $A = \frac{x}{3} + 1$ et $B = \frac{x}{3} + \frac{1}{2}$, donc
$$A - B = \left(\frac{x}{3} + 1\right) - \left(\frac{x}{3} + \frac{1}{2}\right) = 1 - \frac{1}{2}.$$

**Étape 2 — Réduire.**
Les termes en $x$ s'annulent :
$$A - B = \frac{1}{2} = 0{,}5.$$

**Étape 3 — Interpréter.**
Comme $A - B > 0$, on a $A > B$ pour tout réel $x$. La différence vaut bien $0{,}5$.

> **Conclusion.** $A - B = \boxed{0{,}5}$.`,
    r`**Étape 1 — Développer $A$.**
On a $A = (x + 1)^2 = x^2 + 2x + 1$ et $B = x^2 + 2x + 3$.

**Étape 2 — Calculer la différence.**
$$A - B = (x^2 + 2x + 1) - (x^2 + 2x + 3) = x^2 + 2x + 1 - x^2 - 2x - 3 = -2.$$

**Étape 3 — Étudier le signe.**
La différence vaut $-2 < 0$, indépendamment de $x$. On a donc $A < B$ pour tout réel $x$. Pour $x = 0$, $A = 1$ et $B = 3$ ; pour $x = 2$, $A = 9$ et $B = 11$ : on a bien $A < B$ dans les deux cas.

> **Conclusion.** La bonne réponse est la proposition D : « $A < B$ ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Les deux quotients ont le même dénominateur $3$ :
$$A - B = \frac{2x - 1}{3} - \frac{2x + 5}{3} = \frac{(2x - 1) - (2x + 5)}{3}.$$

**Étape 2 — Simplifier le numérateur.**
$$(2x - 1) - (2x + 5) = 2x - 1 - 2x - 5 = -6,$$
donc
$$A - B = \frac{-6}{3} = -2.$$

**Étape 3 — Conclure.**
Comme $A - B = -2 < 0$, on a $A < B$ pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition B : « $A < B$ ».`,
    r`**Étape 1 — Écrire $B - A$.**
On a $A = 5x - 2$ et $B = 5x + 7$, donc
$$B - A = (5x + 7) - (5x - 2).$$

**Étape 2 — Développer et réduire.**
$$B - A = 5x + 7 - 5x + 2 = 9.$$

**Étape 3 — Interpréter.**
Comme $B - A = 9 > 0$, on a $B > A$, c'est-à-dire $A < B$, pour tout réel $x$. La différence vaut bien $9$. Pour $x = 1$ par exemple, $A = 5 \times 1 - 2 = 3$ et $B = 5 \times 1 + 7 = 12$, donc $B - A = 12 - 3 = 9$ : on retrouve la valeur constante.

> **Conclusion.** $B - A = \boxed{9}$.`,
    r`**Étape 1 — Vérifier les deux premières comparaisons.**
- A : $\frac{2}{3} - \frac{3}{5} = \frac{10}{15} - \frac{9}{15} = \frac{1}{15} > 0$, donc $\frac{2}{3} > \frac{3}{5}$ : vraie.
- B : $\frac{5}{4} - \frac{6}{5} = \frac{25}{20} - \frac{24}{20} = \frac{1}{20} > 0$, donc $\frac{5}{4} > \frac{6}{5}$ et non $<$ : fausse.

**Étape 2 — Vérifier les deux dernières comparaisons.**
- C : $-\frac{2}{3} - \left(-\frac{3}{4}\right) = -\frac{8}{12} + \frac{9}{12} = \frac{1}{12} > 0$, donc $-\frac{2}{3} > -\frac{3}{4}$ et non $<$ : fausse.
- D : $\frac{7}{6} - \frac{8}{7} = \frac{49}{42} - \frac{48}{42} = \frac{1}{42} > 0$, donc $\frac{7}{6} > \frac{8}{7}$ : vraie.

**Étape 3 — Conclure.**
Les comparaisons vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{2}{3} > \frac{3}{5}$ car $\frac{2}{3} - \frac{3}{5} = \frac{1}{15} > 0$ » et la proposition D : « $\frac{7}{6} > \frac{8}{7}$ car $\frac{7}{6} - \frac{8}{7} = \frac{1}{42} > 0$ ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Les deux expressions ont le même dénominateur $4$ :
$$A - B = \frac{3x + 1}{4} - \frac{3x - 7}{4} = \frac{(3x + 1) - (3x - 7)}{4}.$$

**Étape 2 — Simplifier.**
$$(3x + 1) - (3x - 7) = 3x + 1 - 3x + 7 = 8,$$
donc
$$A - B = \frac{8}{4} = 2.$$

**Étape 3 — Conclure.**
Comme $A - B = 2 > 0$, on a $A > B$ pour tout réel $x$. Pour $x = 0$ par exemple, $A = \frac{1}{4}$ et $B = -\frac{7}{4}$, donc $A - B = \frac{1}{4} - \left(-\frac{7}{4}\right) = \frac{8}{4} = 2$.

> **Conclusion.** $A - B = \boxed{2}$.`,
    r`**Étape 1 — Calculer $A - B$.**
On a $x \ge 1$, donc $x > 0$ et $x + 1 > 0$. Réduisons au même dénominateur $x(x+1)$ :
$$A - B = \frac{1}{x+1} - \frac{1}{x} = \frac{x}{x(x+1)} - \frac{x+1}{x(x+1)}.$$

**Étape 2 — Simplifier et étudier le signe.**
$$A - B = \frac{x - (x+1)}{x(x+1)} = \frac{-1}{x(x+1)}.$$
Comme $x \ge 1$, le produit $x(x+1)$ est strictement positif, donc $A - B < 0$.

**Étape 3 — Conclure.**
Une différence strictement négative signifie $A < B$.

> **Conclusion.** La bonne réponse est la proposition C : « $A < B$ ».`,
    r`**Étape 1 — Développer $A$.**
On développe le produit :
$$A = (x - 1)(x + 2) = x^2 + 2x - x - 2 = x^2 + x - 2.$$

**Étape 2 — Calculer la différence.**
On a $B = x^2 + x - 2$, donc
$$A - B = (x^2 + x - 2) - (x^2 + x - 2) = 0.$$

**Étape 3 — Conclure.**
Une différence nulle signifie que les deux réels sont égaux : $A = B$ pour tout réel $x$. Vérifions avec $x = 3$ : $A = 2 \times 5 = 10$ et $B = 9 + 3 - 2 = 10$, donc $A = B$.

> **Conclusion.** La bonne réponse est la proposition B : « $A = B$ ».`,
    r`**Étape 1 — Examiner les trois premières propositions.**
- A : si $A - B < 0$, alors $B - A > 0$, donc $B > A$, c'est-à-dire $A < B$ : vraie.
- B : si $A - B > 0$, alors $A > B$ : vraie.
- C : si $A - B = 0$, alors $A = B$ : vraie.

**Étape 2 — Examiner la dernière proposition.**
D est fausse : tester quelques valeurs numériques ne prouve rien pour tous les réels. Deux expressions peuvent coïncider sur plusieurs valeurs et différer ailleurs ; seule l'étude algébrique du signe de $A - B$ permet de conclure.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $A - B < 0$, alors $A < B$ », la proposition B : « Si $A - B > 0$, alors $A > B$ » et la proposition C : « Si $A - B = 0$, alors $A = B$ ».`,
    r`**Étape 1 — Étudier le signe de la différence.**
On compare $(x+1)^2$ et $x^2 + 3$ en calculant :
$$(x+1)^2 - (x^2 + 3) = x^2 + 2x + 1 - x^2 - 3 = 2x - 2.$$

**Étape 2 — Résoudre l'inégalité.**
On veut $(x+1)^2 \le x^2 + 3$, ce qui équivaut à
$$2x - 2 \le 0,$$
soit $2x \le 2$, c'est-à-dire $x \le 1$.

**Étape 3 — Chercher le plus grand entier.**
Les entiers relatifs vérifiant $x \le 1$ sont tous les entiers inférieurs ou égaux à $1$. Le plus grand d'entre eux est $1$.

> **Conclusion.** Le plus grand entier cherché est $\boxed{1}$.`,
    r`**Étape 1 — Calculer $A - B$.**
On a $x \ge 1$, donc $x + 1 > 0$ et $x + 2 > 0$. En réduisant au même dénominateur :
$$A - B = \frac{3}{x+1} - \frac{3}{x+2} = \frac{3(x+2) - 3(x+1)}{(x+1)(x+2)}.$$

**Étape 2 — Simplifier le numérateur.**
$$3(x+2) - 3(x+1) = 3x + 6 - 3x - 3 = 3,$$
donc
$$A - B = \frac{3}{(x+1)(x+2)}.$$

**Étape 3 — Multiplier par le dénominateur.**
Ainsi
$$(x+1)(x+2)(A-B) = (x+1)(x+2) \times \frac{3}{(x+1)(x+2)} = 3.$$
Comme ce produit est strictement positif, on a aussi $A - B > 0$, donc $A > B$.

> **Conclusion.** $(x+1)(x+2)(A-B) = \boxed{3}$.`,
  ],
  "2nde-reels-p3-s0": [
    r`**Étape 1 — Rappeler la définition d'un intervalle semi-ouvert.**
Pour $a \le b$, l'intervalle $[a\,;\,b[$ est l'ensemble des réels $x$ tels que $a \le x < b$ : le crochet est tourné vers l'intérieur en $a$ (borne incluse) et vers l'extérieur en $b$ (borne exclue).

**Étape 2 — Appliquer avec $a = 2$ et $b = 5$.**
Ici $a = 2$ et $b = 5$, donc $x \in [2\,;\,5[$ signifie $2 \le x < 5$.

**Étape 3 — Éliminer les distracteurs.**
- A : $2 \le x \le 5$ décrit l'intervalle fermé $[2\,;\,5]$.
- C : $2 < x \le 5$ décrit l'intervalle $]2\,;\,5]$.
- D : $2 < x < 5$ décrit l'intervalle ouvert $]2\,;\,5[$.

> **Conclusion.** La bonne réponse est la proposition B : « $2 \le x < 5$ ».`,
    r`**Étape 1 — Lire la borne seule en jeu.**
L'intervalle $]3\,;\,+\infty[$ est l'ensemble des réels $x$ tels que $x > 3$.

**Étape 2 — Tester le réel $3$.**
On a $3 = 3$ et non $3 > 3$, donc la condition n'est pas vérifiée. Graphiquement, le crochet en $3$ est tourné vers l'extérieur : la borne $3$ est exclue de l'intervalle.

**Étape 3 — Conclure.**
Le réel $3$ n'appartient pas à $]3\,;\,+\infty[$ ; en revanche, $3$ appartient à $[3\,;\,+\infty[$.

> **Conclusion.** La réponse est « non » : le réel $3$ n'appartient pas à l'intervalle $]3\,;\,+\infty[$.`,
    r`**Étape 1 — Traduire la condition en inégalité.**
Les réels $x$ tels que $x \le -1$ forment la demi-droite des nombres inférieurs ou égaux à $-1$.

**Étape 2 — Choisir le crochet en $-1$.**
Comme l'inégalité est large ($\le$), la borne $-1$ est incluse : le crochet en $-1$ est tourné vers l'intérieur, donc l'intervalle se termine par $-1]$. Vers $-\infty$, le crochet est toujours tourné vers l'extérieur : $]-\infty$. On obtient donc $]-\infty\,;\,-1]$.

**Étape 3 — Éliminer les distracteurs.**
- A et B sont des demi-droites vers $+\infty$ : elles décrivent $x \ge -1$ ou $x > -1$.
- D correspond à $x < -1$ strictement (borne exclue).

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-1]$ ».`,
    r`**Étape 1 — Appliquer la définition de $[a\,;\,a]$.**
Pour tout réel $a$, l'intervalle $[a\,;\,a]$ est l'ensemble des réels $x$ tels que $a \le x \le a$. Ici $a = 4$ : les réels $x$ tels que $4 \le x \le 4$.

**Étape 2 — Résoudre la double inégalité.**
La seule valeur possible est $x = 4$. L'intervalle $[4\,;\,4]$ contient donc uniquement le réel $4$ : on note $[4\,;\,4] = \{4\}$.

**Étape 3 — Ne pas confondre avec un intervalle ouvert.**
Attention : $]4\,;\,4[$ serait vide, car il n'existe aucun réel $x$ vérifiant $4 < x < 4$. Mais ici l'intervalle est fermé et contient bien un élément.

> **Conclusion.** L'intervalle $[4\,;\,4]$ contient $\boxed{1}$ nombre réel, le nombre $4$.`,
    r`**Étape 1 — Lire l'intervalle.**
L'intervalle $[-2\,;\,+\infty[$ est l'ensemble des réels $x$ tels que $x \ge -2$. La borne $-2$ est incluse, car le crochet est tourné vers l'intérieur.

**Étape 2 — Comparer $-5$ à la borne $-2$.**
On a $-5 < -2$ : le réel $-5$ est strictement inférieur à la borne inférieure, donc il ne vérifie pas $x \ge -2$. Il appartient à $]-\infty\,;\,-2[$, mais pas à $[-2\,;\,+\infty[$.

**Étape 3 — Éliminer les distracteurs.**
- B : être un réel ne suffit pas, encore faut-il vérifier l'inégalité.
- C : écrire $-5 \le -2$ est vrai, mais la condition d'appartenance est $-5 \ge -2$, qui est fausse.
- D : l'intervalle ne contient que les réels supérieurs ou égaux à $-2$, donc aucun nombre strictement inférieur à $-2$.

> **Conclusion.** La bonne réponse est la proposition A : « Non, car $-5 < -2$. »`,
    r`**Étape 1 — Étudier les intervalles de bornes égales.**
Lorsque $a = b$, la double inégalité $a \le x \le a$ n'admet que la solution $x = a$, donc $[a\,;\,a] = \{a\}$. En revanche, toute inégalité stricte entre $a$ et lui-même est impossible : $]a\,;\,a[$, $[a\,;\,a[$ et $]a\,;\,a]$ sont vides.

**Étape 2 — Examiner chaque proposition.**
- A : $[a\,;\,a] = \{a\}$ et non $\varnothing$ : faux.
- B : $]a\,;\,a]$ demande $a < x \le a$, impossible, donc $]a\,;\,a] = \varnothing$ : faux.
- C : $]a\,;\,a[$ demande $a < x < a$, impossible, donc c'est $\varnothing$, pas $\{a\}$ : faux.
- D : $]a\,;\,a[ = \varnothing$ : vrai.

**Étape 3 — Conclure.**
Seule l'égalité D est vraie.

> **Conclusion.** La bonne réponse est la proposition D : « $]a\,;\,a[ = \varnothing$ ».`,
    r`**Étape 1 — Appliquer la convention $a > b$.**
Ici $a = 3$ et $b = 1$, donc $a > b$. Par convention, aucun réel $x$ ne peut vérifier $a \le x \le b$ : l'intervalle $[a\,;\,b] = [3\,;\,1]$ est vide.

**Étape 2 — Vérifier par les inégalités.**
La condition d'appartenance serait $3 \le x \le 1$. Il faudrait à la fois $x \ge 3$ et $x \le 1$, ce qui est impossible (aucun réel n'est à la fois supérieur à $3$ et inférieur à $1$).

**Étape 3 — Conclure.**
L'intervalle $[3\,;\,1]$ est l'ensemble vide $\varnothing$, qui ne contient aucun réel.

> **Conclusion.** L'intervalle $[3\,;\,1]$ contient $\boxed{0}$ nombre réel.`,
    r`**Étape 1 — Rappeler les cas limites.**
- Si $a = b$ : $[a\,;\,a] = \{a\}$, tandis que les trois autres intervalles de bornes $a$ et $a$ sont vides.
- Si $a > b$ : par convention, tout intervalle $[a\,;\,b]$, $]a\,;\,b[$, etc. est vide.

**Étape 2 — Tester chaque écriture.**
- A : $[0\,;\,0]$ a ses bornes égales et est fermé : $[0\,;\,0] = \{0\}$, non vide.
- B : $]0\,;\,b[$ avec $a = b = 0$ : il faudrait $0 < x < 0$, impossible, donc $]0\,;\,0[ = \varnothing$.
- C : $[2\,;\,-1]$ a $a = 2 > b = -1$ : par convention, $[2\,;\,-1] = \varnothing$.
- D : $]3\,;\,3]$ a ses bornes égales avec la borne gauche exclue : $]3\,;\,3] = \varnothing$.

**Étape 3 — Conclure.**
Les écritures qui désignent $\varnothing$ sont B, C et D.

> **Conclusion.** La bonne réponse est la proposition B : « $]0\,;\,0[$ », la proposition C : « $[2\,;\,-1]$ » et la proposition D : « $]3\,;\,3]$ ».`,
    r`**Étape 1 — Lire les bornes.**
L'intervalle $]-\infty\,;\,+\infty[$ est l'ensemble des réels $x$ tels que $x > -\infty$ et $x < +\infty$. Tout nombre réel vérifie ces deux conditions.

**Étape 2 — Reconnaître la notation de $\mathbb{R}$.**
On note $\mathbb{R} = ]-\infty\,;\,+\infty[$ : c'est l'ensemble de tous les nombres réels. Les crochets sont tournés vers l'extérieur, ce qui est normal puisque $-\infty$ et $+\infty$ ne sont pas des réels et ne peuvent jamais être inclus.

**Étape 3 — Conclure.**
L'ensemble désigné est donc $\mathbb{R}$, l'ensemble des nombres réels.

> **Conclusion.** La réponse est « $\mathbb{R}$ », c'est-à-dire l'ensemble des nombres réels : $]-\infty\,;\,+\infty[ = \mathbb{R}$.`,
    r`**Étape 1 — Lire l'intervalle.**
L'intervalle $]-2\,;\,+\infty[$ est l'ensemble des réels $x$ tels que $x > -2$. La borne $-2$ est exclue, car le crochet est tourné vers l'extérieur.

**Étape 2 — Tester chaque nombre.**
- $-2$ : on a $-2 = -2$ et non $-2 > -2$, donc $-2$ n'appartient pas à l'intervalle.
- $0$ : on a $-2 < 0$, donc $0$ appartient à l'intervalle.
- $5$ : on a $-2 < 5$, donc $5$ appartient à l'intervalle.
- $-1$ : on a $-2 < -1$, donc $-1$ appartient à l'intervalle.

**Étape 3 — Conclure.**
Le seul nombre qui n'appartient pas à $]-2\,;\,+\infty[$ est $-2$.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Méthode.**
Pour savoir si $-2$ appartient à un intervalle, on regarde s'il vérifie l'encadrement définissant cet intervalle, en tenant compte de l'orientation des crochets.

**Étape 2 — Examiner les quatre intervalles.**
- A : $]-\infty\,;\,-2]$ est l'ensemble des réels $x \le -2$. Comme $-2 \le -2$, on a $-2 \in ]-\infty\,;\,-2]$.
- B : $]-2\,;\,3]$ demande $-2 < x \le 3$ ; la borne $-2$ est exclue, donc $-2 \notin ]-2\,;\,3]$.
- C : $[-3\,;\,-1[$ demande $-3 \le x < -1$. Comme $-3 \le -2 < -1$, on a $-2 \in [-3\,;\,-1[$.
- D : $[-2\,;\,-2[$ a ses bornes égales avec la borne droite exclue : c'est $\varnothing$, donc $-2$ n'y est pas.

**Étape 3 — Conclure.**
Les intervalles qui contiennent $-2$ sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,-2]$ » et la proposition C : « $[-3\,;\,-1[$ ».`,
    r`**Étape 1 — Traduire chaque condition.**
Pour $I_a = ]-3\,;\,a]$, on a $x \in I_a$ si et seulement si $-3 < x \le a$.
- « $0 \in I_a$ » s'écrit $-3 < 0 \le a$, soit $a \ge 0$.
- « $1 \notin I_a$ » : comme $-3 < 1$, le réel $1$ n'est pas dans l'intervalle si et seulement si $a < 1$.

**Étape 2 — Combiner les deux conditions.**
Il faut à la fois $a \ge 0$ et $a < 1$, ce qui équivaut à $0 \le a < 1$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
- Pour $a = 0$ : $]-3\,;\,0]$ contient $0$ et pas $1$. Donc B ($0 < a \le 1$) est fausse.
- Pour $a = 0{,}5$ : $]-3\,;\,0{,}5]$ convient, donc C ($a = 0$) est fausse.
- Pour $a = 1$ : $]-3\,;\,1]$ contient $1$, donc D ($0 \le a \le 1$) est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $0 \le a < 1$ ».`,
    r`**Étape 1 — Traduire « réduit à un singleton ».**
L'intervalle $[a\,;\,2a-3]$ est réduit à un seul réel lorsque ses deux bornes sont égales, car $[a\,;\,a] = \{a\}$. On résout donc l'équation $a = 2a - 3$.

**Étape 2 — Résoudre l'équation.**
$a = 2a - 3$ équivaut à $3 = 2a - a$, c'est-à-dire $a = 3$.

**Étape 3 — Vérifier.**
Pour $a = 3$ : $[a\,;\,2a-3] = [3\,;\,6-3] = [3\,;\,3] = \{3\}$. L'intervalle est bien réduit au seul réel $3$. Si $a < 3$, alors $a < 2a - 3$ et l'intervalle contient une infinité de réels.

> **Conclusion.** L'intervalle est réduit à un singleton pour $\boxed{3}$.`,
    r`**Étape 1 — Appliquer la convention.**
Lorsque $a > b$, on convient que tout intervalle de bornes $a$ et $b$ est vide. En effet, il n'existe aucun réel $x$ vérifiant à la fois $x > a$ et $x \le b$ : cela imposerait $b \ge x > a > b$, ce qui est impossible.

**Étape 2 — Conclure.**
Ainsi, si $a > b$, alors $]a\,;\,b] = \varnothing$ : l'intervalle est vide.

**Étape 3 — Remarque.**
Cette convention vaut pour les quatre formes $[a\,;\,b]$, $]a\,;\,b[$, $[a\,;\,b[$ et $]a\,;\,b]$ dès que $a > b$.

> **Conclusion.** La réponse est « vide » : si $a > b$, alors $]a\,;\,b] = \varnothing$.`,
    r`**Étape 1 — Distinguer $\varnothing$ et $\{0\}$.**
$\varnothing$ est l'ensemble vide : il ne contient aucun élément. $\{0\}$ est le singleton qui contient un élément, le réel $0$. Ces deux ensembles sont donc différents : $\{0\} \neq \varnothing$.

**Étape 2 — Examiner chaque proposition.**
- A : $0 \in \varnothing$ est faux, car $\varnothing$ ne contient aucun élément.
- B : $\varnothing = \{0\}$ est faux : $\varnothing$ n'a aucun élément, $\{0\}$ en a un.
- C : $\{0\} \subset \varnothing$ est faux : cela signifierait que $0 \in \varnothing$.
- D : $0 \notin \varnothing$ est vrai et $\{0\} \neq \varnothing$ est vrai : la proposition est vraie.

**Étape 3 — Conclure.**
La seule affirmation vraie est D.

> **Conclusion.** La bonne réponse est la proposition D : « $0 \notin \varnothing$ et $\{0\} \neq \varnothing$ ».`,
    r`**Étape 1 — Condition pour qu'un intervalle soit non vide.**
L'intervalle $[a-1\,;\,2a+1]$ est non vide si et seulement si sa borne inférieure est inférieure ou égale à sa borne supérieure : $a - 1 \le 2a + 1$.

**Étape 2 — Résoudre l'inégalité.**
$$a - 1 \le 2a + 1 \iff a - 2a \le 1 + 1 \iff -a \le 2 \iff a \ge -2.$$
L'intervalle est donc non vide exactement pour $a \in [-2\,;\,+\infty[$.

**Étape 3 — Vérifier la valeur minimale.**
Pour $a = -2$ : $[a-1\,;\,2a+1] = [-3\,;\,-3] = \{-3\}$, non vide. Pour $a = -2{,}5 < -2$ : $[-3{,}5\,;\,-4] = \varnothing$ car $-3{,}5 > -4$. La plus petite valeur possible est bien $-2$.

> **Conclusion.** L'intervalle est non vide pour $a \ge -2$ ; la valeur minimale de $a$ est $\boxed{-2}$.`,
    r`**Étape 1 — Examiner chaque affirmation.**
- A : si $a = b$, $[a\,;\,a] = \{a\}$ ; c'est la définition même de l'intervalle fermé réduit à un point. Affirmation vraie.
- B : si $a > b$, la convention donne $]a\,;\,b[ = \varnothing$ : aucun réel ne peut vérifier $a < x < b$ avec $a > b$. Affirmation vraie.
- C : $0$ appartient par exemple à l'intervalle $[0\,;\,1]$ ou à $[-1\,;\,1]$. Affirmation fausse.
- D : $+\infty$ et $-\infty$ ne sont pas des réels ; un intervalle ne contient que des réels, donc ni l'un ni l'autre ne lui appartient. Affirmation vraie.

**Étape 2 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout réel $a$, $[a\,;\,a] = \{a\}$ », la proposition B : « Si $a > b$, alors $]a\,;\,b[ = \varnothing$ » et la proposition D : « Ni $+\infty$ ni $-\infty$ n'appartiennent à un intervalle de $\mathbb{R}$ ».`,
    r`**Étape 1 — Compter les réels contenus dans $[m\,;\,2m-1]$.**
Comparons les bornes $m$ et $2m - 1$ :
- si $m > 2m - 1$, c'est-à-dire $m < 1$ : les bornes sont inversées, l'intervalle est vide, il contient $0$ réel ;
- si $m = 2m - 1$, c'est-à-dire $m = 1$ : $[1\,;\,1] = \{1\}$, il contient exactement $1$ réel ;
- si $m < 2m - 1$, c'est-à-dire $m > 1$ : l'intervalle contient une infinité de réels.

**Étape 2 — Chercher les entiers $m$ qui conviennent.**
Seul le cas $m = 1$ donne exactement un réel. L'entier $m = 1$ est la seule solution : il y a donc un seul entier $m$ qui convient.

**Étape 3 — Vérifier.**
Pour $m = 1$ : $[1\,;\,2 \times 1 - 1] = [1\,;\,1] = \{1\}$. Pour $m = 0$ : $[0\,;\,-1] = \varnothing$. Pour $m = 2$ : $[2\,;\,3]$ contient une infinité de réels.

> **Conclusion.** Il y a $\boxed{1}$ entier $m$ qui convient : $m = 1$.`,
    r`**Étape 1 — Analyser l'intervalle $[a-1\,;\,a+1]$.**
C'est un intervalle fermé de longueur $(a+1) - (a-1) = 2$, centré en $a$.

**Étape 2 — Séparer deux cas.**
- Si $a$ est un entier relatif $k$ : $[a-1\,;\,a+1] = [k-1\,;\,k+1]$, qui contient les trois entiers $k-1$, $k$ et $k+1$ : cela fait trois entiers, pas deux.
- Si $a$ n'est pas un entier : $a$ est strictement compris entre deux entiers consécutifs $k$ et $k+1$. Alors $k-1 < a-1 < k$ et $k+1 < a+1 < k+2$. L'intervalle $[a-1\,;\,a+1]$ contient donc les deux entiers $k$ et $k+1$, et seulement eux.

**Étape 3 — Vérifier.**
Si $a = 1$ : $[0\,;\,2]$ contient $0$, $1$, $2$ (trois entiers). Si $a = 1{,}5$ : $[0{,}5\,;\,2{,}5]$ contient $1$ et $2$ (deux entiers).

**Étape 4 — Conclure.**
La condition est que $a$ ne soit pas un entier relatif.

> **Conclusion.** La bonne réponse est la proposition B : « $a$ n'est pas un entier relatif. »`,
    r`**Étape 1 — Condition pour que $[a^2\,;\,a]$ soit non vide.**
L'intervalle $[a^2\,;\,a]$ est non vide si et seulement si $a^2 \le a$, c'est-à-dire si sa borne inférieure $a^2$ est inférieure ou égale à sa borne supérieure $a$.

**Étape 2 — Résoudre $a^2 \le a$.**
$$a^2 \le a \iff a^2 - a \le 0 \iff a(a-1) \le 0.$$
Le produit $a(a-1)$ est négatif ou nul lorsque $a$ est compris entre les racines $0$ et $1$ : $0 \le a \le 1$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
- Pour $a = 0$ : $[0\,;\,0] = \{0\}$ ; pour $a = 1$ : $[1\,;\,1] = \{1\}$ ; pour $a = 0{,}5$ : $[0{,}25\,;\,0{,}5]$ : ces trois intervalles sont non vides.
- Pour $a = 2$ : $[4\,;\,2] = \varnothing$ ; pour $a = -1$ : $[1\,;\,-1] = \varnothing$. Donc A ($a \le 0$ ou $a \ge 1$) est fausse ; B ($0 < a < 1$) oublie $a = 0$ et $a = 1$ ; C ($a \le 1$) accepte $a = -1$.

> **Conclusion.** La bonne réponse est la proposition D : « $0 \le a \le 1$ ».`,
  ],
  "2nde-reels-p3-s1": [
    r`**Étape 1 — Rappeler la définition de l'intersection.**
$I \cap J$ est l'ensemble des réels $x$ qui appartiennent à la fois à $I$ et à $J$. Ici, $x \in [1\,;\,4] \cap [2\,;\,6]$ signifie donc $1 \le x \le 4$ et $2 \le x \le 6$.

**Étape 2 — Croiser les deux encadrements.**
$x \ge 1$ et $x \ge 2$ donnent $x \ge 2$ ; $x \le 4$ et $x \le 6$ donnent $x \le 4$. Ainsi $2 \le x \le 4$, ce qui est l'intervalle $[2\,;\,4]$. Les bornes $2$ et $4$ appartiennent aux deux intervalles, donc à l'intersection.

**Étape 3 — Éliminer les distracteurs.**
B est la réunion, pas l'intersection ; C exclut les bornes à tort ; D est faux car $3$ appartient aux deux intervalles.

> **Conclusion.** La bonne réponse est la proposition A : « $[2\,;\,4]$ ».`,
    r`**Étape 1 — Rappeler la définition de la réunion.**
$I \cup J$ est l'ensemble des réels $x$ qui appartiennent à $I$ ou à $J$. Ici, $x \in [1\,;\,4] \cup [2\,;\,6]$ signifie $1 \le x \le 4$ ou $2 \le x \le 6$.

**Étape 2 — Remarquer que les intervalles se recouvrent.**
$[1\,;\,4]$ et $[2\,;\,6]$ ont une partie commune $[2\,;\,4]$ non vide : leur réunion est donc « sans trou ». Tout réel entre $1$ et $6$ appartient à l'un au moins des deux intervalles. Les bornes sont incluses car $1 \in [1\,;\,4]$ et $6 \in [2\,;\,6]$. Donc $[1\,;\,4] \cup [2\,;\,6] = [1\,;\,6]$.

**Étape 3 — Éliminer les distracteurs.**
A est l'intersection ; B est fausse car les réels entre $2$ et $4$ sont déjà couverts ; D est faux car $5 \in [2\,;\,6]$.

> **Conclusion.** La bonne réponse est la proposition C : « $[1\,;\,6]$ ».`,
    r`**Étape 1 — Traduire chaque intervalle.**
$x \in [-3\,;\,1[$ signifie $-3 \le x < 1$. $x \in [1\,;\,4]$ signifie $1 \le x \le 4$.

**Étape 2 — Chercher un réel commun.**
Appartenir à l'intersection exigerait à la fois $x < 1$ et $x \ge 1$ : c'est impossible. La borne $1$ n'appartient pas à $[-3\,;\,1[$ (crochet tourné vers l'extérieur) et $-3$ n'appartient pas à $[1\,;\,4]$. Les deux intervalles n'ont aucun réel en commun.

**Étape 3 — Conclure.**
$[-3\,;\,1[ \cap [1\,;\,4] = \varnothing$ : l'intersection est vide.

> **Conclusion.** La réponse est « vide » : $[-3\,;\,1[ \cap [1\,;\,4] = \varnothing$.`,
    r`**Étape 1 — Traduire l'appartenance.**
$x \in [0\,;\,2] \cap [2\,;\,5]$ signifie $0 \le x \le 2$ et $2 \le x \le 5$.

**Étape 2 — Croiser les conditions.**
La première impose $x \le 2$ et la seconde $x \ge 2$. Les deux conditions réunies donnent $x = 2$. Le réel $2$ appartient bien aux deux intervalles (bornes incluses), donc $[0\,;\,2] \cap [2\,;\,5] = \{2\}$.

**Étape 3 — Conclure.**
L'intersection est le singleton $\{2\}$ : son unique réel est $2$.

> **Conclusion.** L'unique réel de l'intersection est $\boxed{2}$.`,
    r`**Étape 1 — Comparer les deux intervalles.**
$[2\,;\,4]$ et $[4\,;\,6]$ ont pour seule partie commune le réel $4$ : le plus grand réel de $[2\,;\,4]$ est $4$ et le plus petit de $[4\,;\,6]$ est $4$.

**Étape 2 — Réunir les deux ensembles.**
La réunion contient tous les réels de $2$ à $4$, puis tous les réels de $4$ à $6$ : il n'y a aucun « trou » entre les deux. Donc $[2\,;\,4] \cup [4\,;\,6] = [2\,;\,6]$. Les bornes $2$ et $6$ sont incluses car elles appartiennent respectivement à $[2\,;\,4]$ et à $[4\,;\,6]$.

**Étape 3 — Éliminer les distracteurs.**
A exclut $2$ et $6$ à tort ; C ne retient que le réel commun ; D est l'intersection, pas la réunion.

> **Conclusion.** La bonne réponse est la proposition B : « $[2\,;\,6]$ ».`,
    r`**Étape 1 — Analyser l'affirmation A.**
Pour $]-\infty\,;\,2] \cap [0\,;\,+\infty[$ : $x \le 2$ et $x \ge 0$, donc $0 \le x \le 2$. Les bornes $0$ et $2$ sont incluses dans les deux intervalles : le résultat est $[0\,;\,2]$. Affirmation vraie.

**Étape 2 — Analyser B et C.**
- B : tout réel $x$ vérifie soit $x < 1$, soit $x \ge 1$ ; la réunion de ces deux demi-droites est $\mathbb{R}$. Affirmation vraie.
- C : appartenir à $]-\infty\,;\,0] \cap ]0\,;\,+\infty[$ exigerait $x \le 0$ et $x > 0$ simultanément, c'est impossible. Affirmation vraie.

**Étape 3 — Analyser D.**
$]-\infty\,;\,2[ \cup ]2\,;\,+\infty[$ contient tous les réels sauf $2$ : le réel $2$ n'appartient à aucun des deux intervalles, car les crochets en $2$ sont tournés vers l'extérieur. Cette réunion n'est donc pas $\mathbb{R}$. Affirmation fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,2] \cap [0\,;\,+\infty[ = [0\,;\,2]$ », la proposition B : « $]-\infty\,;\,1[ \cup [1\,;\,+\infty[ = \mathbb{R}$ » et la proposition C : « $]-\infty\,;\,0] \cap ]0\,;\,+\infty[ = \varnothing$ ».`,
    r`**Étape 1 — Principe pour une intersection.**
$x \in I \cap J$ signifie $x \in I$ et $x \in J$. Pour chaque paire d'intervalles, on écrit les encadrements et on regarde s'ils sont compatibles, en tenant compte des crochets.

**Étape 2 — Examiner les quatre intersections.**
- A : $[1\,;\,3] \cap [4\,;\,6]$ exige $x \le 3$ et $x \ge 4$, impossible : intersection vide.
- B : $]-2\,;\,1] \cap [1\,;\,5[$ contient $x = 1$ (car $-2 < 1 \le 1$ et $1 \le 1 < 5$) : intersection réduite à $\{1\}$, non vide.
- C : $[0\,;\,1[ \cap [1\,;\,2]$ exige $x < 1$ et $x \ge 1$, impossible : intersection vide.
- D : $]-\infty\,;\,0] \cap [0\,;\,+\infty[$ contient $x = 0$, borne commune incluse dans les deux : intersection $\{0\}$, non vide.

**Étape 3 — Conclure.**
Les intersections vides sont A et C.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,3] \cap [4\,;\,6]$ » et la proposition C : « $[0\,;\,1[ \cap [1\,;\,2]$ ».`,
    r`**Étape 1 — Traduire la réunion.**
$x \in ]-\infty\,;\,3[ \cup ]1\,;\,+\infty[$ signifie $x < 3$ ou $x > 1$.

**Étape 2 — Montrer que tout réel convient.**
Soit $x$ un réel. Si $x < 3$, alors $x$ appartient au premier intervalle. Sinon $x \ge 3$, et comme $3 > 1$, on a $x > 1$ : $x$ appartient au second intervalle. Dans tous les cas, $x$ appartient à la réunion. Réciproquement, tout élément de la réunion est un réel. Donc $]-\infty\,;\,3[ \cup ]1\,;\,+\infty[ = \mathbb{R}$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
Les intervalles se chevauchent sur $]1\,;\,3[$, non vide : la réunion n'a pas de trou. B ne contient que le chevauchement ; C est fausse car $2$ appartient à la réunion ; D oublie tous les réels.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{R}$ ».`,
    r`**Étape 1 — Relire la définition.**
Par définition, $I \cap J = \{x \in \mathbb{R} \mid x \in I \text{ et } x \in J\}$ : l'intersection rassemble les réels présents dans les deux intervalles à la fois.

**Étape 2 — Identifier le mot de liaison.**
La phrase « $x$ appartient à $I$ ...... $x$ appartient à $J$ » doit exprimer la simultanéité : le mot de liaison est « et ». Pour la réunion, on emploierait « ou » : $x \in I \cup J$ signifie $x \in I$ ou $x \in J$.

**Étape 3 — Vérifier sur un exemple.**
$[0\,;\,2] \cap [1\,;\,3] = [1\,;\,2]$ : le réel $1{,}5$ est dans $[0\,;\,2]$ et dans $[1\,;\,3]$. Le réel $0{,}5$ n'est que dans le premier, donc pas dans l'intersection.

> **Conclusion.** La réponse est « et » : $x \in I \cap J$ signifie $x \in I$ et $x \in J$.`,
    r`**Étape 1 — Examiner l'ensemble $[0\,;\,2] \cup [3\,;\,5]$.**
Il contient tous les réels de $0$ à $2$, puis tous les réels de $3$ à $5$. Entre les deux, le réel $2{,}5$ vérifie $2 < 2{,}5 < 3$ : il n'est ni dans $[0\,;\,2]$, ni dans $[3\,;\,5]$.

**Étape 2 — Utiliser la caractérisation d'un intervalle.**
Un intervalle ne présente pas de trou : s'il contient deux réels $x$ et $y$, il contient tout réel compris entre eux. Ici l'ensemble contient $2$ et $3$, mais pas $2{,}5$ qui est entre $2$ et $3$ : ce n'est donc pas un intervalle.

**Étape 3 — Éliminer les distracteurs.**
A est faux car $2{,}5 \in [0\,;\,5]$ n'est pas dans l'ensemble ; B est faux car l'ensemble contient $1$ ; C est faux car $]2\,;\,3[$ n'est pas inclus dans l'ensemble.

> **Conclusion.** La bonne réponse est la proposition D : « $[0\,;\,2] \cup [3\,;\,5]$ n'est pas un intervalle, car le réel $2{,}5$ n'appartient ni à l'un ni à l'autre ».`,
    r`**Étape 1 — Déterminer $I \cap J$.**
$I = [-4\,;\,2[$ donne $-4 \le x < 2$ ; $J = ]-1\,;\,6]$ donne $-1 < x \le 6$. Ensemble : $-1 < x < 2$. La borne $-1$ est exclue (crochet ouvert dans $J$) et la borne $2$ est exclue (crochet ouvert dans $I$) : $I \cap J = ]-1\,;\,2[$.

**Étape 2 — Déterminer $I \cup J$.**
Les intervalles se recouvrent sur $]-1\,;\,2[$. La borne $-4$ appartient à $I$, donc à la réunion ; la borne $6$ appartient à $J$, donc à la réunion. Tous les réels entre $-4$ et $6$ sont couverts : $I \cup J = [-4\,;\,6]$.

**Étape 3 — Conclure.**
A et B sont vraies ; C est fausse (la borne $-1$ est exclue) ; D est fausse (les bornes $-4$ et $6$ sont incluses).

> **Conclusion.** La bonne réponse est la proposition A : « $I \cap J = ]-1\,;\,2[$ » et la proposition B : « $I \cup J = [-4\,;\,6]$ ».`,
    r`**Étape 1 — Calculer l'intersection.**
$x \in ]-2\,;\,3] \cap [3\,;\,+\infty[$ signifie $-2 < x \le 3$ et $x \ge 3$. Les deux conditions donnent $x = 3$. La borne $3$ est incluse dans les deux intervalles, donc l'intersection est le singleton $\{3\}$.

**Étape 2 — Compter les entiers.**
L'ensemble $\{3\}$ contient un seul nombre entier : le nombre $3$.

**Étape 3 — Vérifier.**
On a bien $-2 < 3 \le 3$ et $3 \ge 3$ : le réel $3$ est dans les deux intervalles. Tout autre réel échoue : par exemple $2$ n'est pas dans $[3\,;\,+\infty[$.

> **Conclusion.** L'intersection contient $\boxed{1}$ nombre entier.`,
    r`**Étape 1 — Simplifier l'intersection.**
Pour $]0\,;\,4] \cap [2\,;\,+\infty[$ : on a $0 < x \le 4$ et $x \ge 2$, donc $2 \le x \le 4$. L'intersection est $[2\,;\,4]$.

**Étape 2 — Lister les entiers de $[2\,;\,4]$.**
Les nombres entiers compris entre $2$ et $4$ sont $2$, $3$ et $4$.

**Étape 3 — Vérifier les bornes.**
$2$ est inclus car le crochet de $[2\,;\,+\infty[$ est fermé et $2 > 0$ ; $4$ est inclus car le crochet de $]0\,;\,4]$ est fermé. Il y a donc bien trois entiers.

> **Conclusion.** L'intersection $[2\,;\,4]$ contient $\boxed{3}$ nombres entiers.`,
    r`**Étape 1 — Étudier l'appartenance de $4$ à chaque intervalle.**
- $I = [1\,;\,4[$ : la borne $4$ est exclue (crochet tourné vers l'extérieur), donc $4 \notin I$ ; en effet $4 < 4$ est faux.
- $J = [4\,;\,7]$ : la borne $4$ est incluse (crochet fermé), donc $4 \in J$.

**Étape 2 — Appliquer la règle de la réunion.**
Pour la réunion, un réel est inclus dès qu'il appartient à l'un au moins des deux intervalles. Ici $4$ appartient à $J$, donc $4 \in I \cup J$.

**Étape 3 — Conclure.**
D'ailleurs $I \cup J = [1\,;\,7]$, et $4$ appartient bien à cette réunion.

> **Conclusion.** La réponse est « oui » : $4 \in [1\,;\,4[ \cup [4\,;\,7]$.`,
    r`**Étape 1 — Traduire les intervalles.**
$I = ]-1\,;\,2[$ signifie $-1 < x < 2$. $J = [2\,;\,5]$ signifie $2 \le x \le 5$.

**Étape 2 — Croiser les conditions.**
Appartenir à $I \cap J$ exigerait $x < 2$ et $x \ge 2$ : c'est impossible. La borne $2$ est exclue de $I$ (crochet tourné vers l'extérieur) : elle n'appartient donc pas à l'intersection, même si elle appartient à $J$. Ainsi $I \cap J = \varnothing$.

**Étape 3 — Éliminer les distracteurs.**
A et B supposent que $2$ est dans l'intersection, ce qui est faux car $2 \notin I$ ; D est faux car $3$ appartient à $J$ mais pas à $I$.

> **Conclusion.** La bonne réponse est la proposition C : « $\varnothing$ ».`,
    r`**Étape 1 — Traduire l'intersection.**
$x \in [1\,;\,3] \cap [a\,;\,+\infty[$ signifie $1 \le x \le 3$ et $x \ge a$. Donc $I \cap J_a = [\max(1\,;\,a)\,;\,3]$ lorsque $\max(1\,;\,a) \le 3$, et l'intersection est vide sinon.

**Étape 2 — Tester chaque valeur proposée.**
- $a = 1$ : $I \cap J_a = [1\,;\,3]$, ce n'est pas un singleton.
- $a = 2$ : $I \cap J_a = [2\,;\,3]$, ce n'est pas un singleton.
- $a = 3$ : $I \cap J_a = [3\,;\,3] = \{3\}$ : l'intersection est réduite au singleton $\{3\}$.
- $a = 4$ : $I \cap J_a = [4\,;\,3] = \varnothing$.

**Étape 3 — Conclure.**
La valeur attendue est $a = 3$.

> **Conclusion.** La bonne réponse est la proposition C : « $a = 3$ ».`,
    r`**Étape 1 — Analyser A et D (définitions).**
- D : par définition, $I \cup J$ est l'ensemble des réels $x$ tels que $x \in I$ ou $x \in J$. Affirmation vraie.
- A : pour l'intersection, une borne est dans $I \cap J$ si et seulement si elle est dans $I$ et dans $J$ : c'est la règle de l'accord des deux intervalles. Affirmation vraie.

**Étape 2 — Analyser B (règle de la réunion).**
Pour la réunion, une borne est incluse dès qu'elle est incluse dans l'un au moins des deux intervalles : c'est le « ou ». Affirmation vraie.

**Étape 3 — Analyser C (contre-exemple).**
$[0\,;\,2] \cup [3\,;\,5]$ n'est pas un intervalle : il contient $2$ et $3$ mais pas $2{,}5$. La réunion de deux intervalles n'est donc pas toujours un intervalle. Affirmation fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Une borne appartient à $I \cap J$ si et seulement si elle appartient à $I$ et à $J$ », la proposition B : « Pour la réunion $I \cup J$, une borne est incluse dès qu'elle est incluse dans l'un au moins des deux intervalles » et la proposition D : « $x \in I \cup J$ signifie que $x \in I$ ou $x \in J$ ».`,
    r`**Étape 1 — Traduire l'intersection.**
$I = ]-\infty\,;\,2a]$ signifie $x \le 2a$, et $J = [a+1\,;\,+\infty[$ signifie $x \ge a+1$. Donc $I \cap J = [a+1\,;\,2a]$ si $a+1 \le 2a$, et $\varnothing$ sinon.

**Étape 2 — Condition « réduite à un singleton ».**
L'intervalle $[a+1\,;\,2a]$ est réduit à un seul réel lorsque ses bornes sont égales : $a + 1 = 2a$, d'où $a = 1$.

**Étape 3 — Vérifier.**
Pour $a = 1$ : $I = ]-\infty\,;\,2]$ et $J = [2\,;\,+\infty[$, donc $I \cap J = \{2\}$. Pour $a = 0$ : $I \cap J = ]-\infty\,;\,0] \cap [1\,;\,+\infty[ = \varnothing$. Pour $a = 2$ : $I \cap J = [3\,;\,4]$.

> **Conclusion.** L'intersection est réduite à un singleton pour $a = \boxed{1}$.`,
    r`**Étape 1 — Traduire la condition.**
$[a\,;\,a+2] \cap [0\,;\,3] = [a\,;\,a+2]$ signifie que tout réel de $[a\,;\,a+2]$ appartient à $[0\,;\,3]$ : l'intervalle $[a\,;\,a+2]$ est inclus dans $[0\,;\,3]$.

**Étape 2 — Traduire l'inclusion par des inégalités.**
Cela équivaut à $0 \le a$ et $a + 2 \le 3$, c'est-à-dire $a \ge 0$ et $a \le 1$, soit $0 \le a \le 1$.

**Étape 3 — Vérifier et éliminer les distracteurs.**
- $a = 0$ : $[0\,;\,2] \subset [0\,;\,3]$ ; $a = 1$ : $[1\,;\,3] \subset [0\,;\,3]$ ; $a = 0{,}5$ : $[0{,}5\,;\,2{,}5] \subset [0\,;\,3]$ : ces valeurs conviennent.
- $a = 2$ : $[2\,;\,4] \cap [0\,;\,3] = [2\,;\,3] \neq [2\,;\,4]$, donc B ($a \ge 0$) est faux.
- $a = -1$ : $[-1\,;\,1] \cap [0\,;\,3] = [0\,;\,1] \neq [-1\,;\,1]$, donc C ($a \le 1$) est faux.
- $a = 0$ et $a = 1$ conviennent, donc D ($0 < a < 1$) est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $0 \le a \le 1$ ».`,
    r`**Étape 1 — Calculer d'abord $J \cap K$.**
$J = [2\,;\,6]$ et $K = [5\,;\,7]$ : $x \in J \cap K$ signifie $2 \le x \le 6$ et $5 \le x \le 7$, donc $5 \le x \le 6$. Ainsi $J \cap K = [5\,;\,6]$.

**Étape 2 — Réunir avec $I$.**
$I \cup (J \cap K) = [0\,;\,4] \cup [5\,;\,6]$. Les deux intervalles ne se touchent pas : le réel $4{,}5$ vérifie $4 < 4{,}5 < 5$ et n'appartient à aucun des deux. La réunion n'est donc pas un intervalle et ne peut pas s'écrire $[0\,;\,6]$.

**Étape 3 — Éliminer les distracteurs.**
A et C sont des intervalles qui contiendraient $4{,}5$ à tort ; D garde $K$ en entier (jusqu'à $7$) au lieu de $J \cap K$.

> **Conclusion.** La bonne réponse est la proposition B : « $[0\,;\,4] \cup [5\,;\,6]$ ».`,
  ],
  "2nde-reels-p3-s2": [
    r`**Étape 1 — Énoncer la caractérisation.**
Un ensemble $I$ de réels est un intervalle si et seulement si, dès qu'il contient deux réels $x$ et $y$, il contient tout réel compris entre eux : c'est la propriété « sans trou ».

**Étape 2 — Chercher un trou dans $[0\,;\,1] \cup [2\,;\,3]$.**
Cet ensemble contient $1$ (borne de $[0\,;\,1]$) et $2$ (borne de $[2\,;\,3]$). Or le réel $1{,}5$ vérifie $1 < 1{,}5 < 2$ et n'appartient ni à $[0\,;\,1]$ ni à $[2\,;\,3]$. Il manque donc un réel entre deux éléments de l'ensemble : la propriété « sans trou » n'est pas vérifiée.

**Étape 3 — Éliminer les distracteurs.**
B est faux : l'ensemble contient $0{,}5$. C est faux : $0$ appartient à $[0\,;\,1]$. D est vrai mais ne prouve rien : $\mathbb{R}$ est un intervalle et contient une infinité de réels.

> **Conclusion.** La bonne réponse est la proposition A : « Parce qu'il contient $1$ et $2$ mais pas $1{,}5$, qui est compris entre eux. »`,
    r`**Étape 1 — Résoudre l'inéquation.**
$$2x - 1 \le 3 \iff 2x \le 3 + 1 \iff 2x \le 4 \iff x \le 2,$$
car on divise par $2 > 0$ sans changer le sens de l'inégalité.

**Étape 2 — Écrire l'ensemble des solutions.**
Les réels $x$ tels que $x \le 2$ forment la demi-droite $]-\infty\,;\,2]$ : le crochet en $2$ est fermé car l'inégalité est large.

**Étape 3 — Identifier $a$ et vérifier.**
On a donc $S = ]-\infty\,;\,a]$ avec $a = 2$. Vérification : $x = 2$ donne $2 \times 2 - 1 = 3 \le 3$, tandis que $x = 2{,}5$ donne $4 > 3$.

> **Conclusion.** L'ensemble solution est $]-\infty\,;\,2]$, donc $a = \boxed{2}$.`,
    r`**Étape 1 — Utiliser la caractérisation.**
L'ensemble $\{0\,;\,1\,;\,2\}$ contient $0$ et $2$. S'il était un intervalle, il devrait contenir tout réel compris entre $0$ et $2$.

**Étape 2 — Exhiber un trou.**
Le réel $1{,}5$ vérifie $0 < 1{,}5 < 2$ mais $1{,}5 \notin \{0\,;\,1\,;\,2\}$. La propriété « sans trou » n'est pas vérifiée : cet ensemble fini n'est pas un intervalle.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : $\{0\,;\,1\,;\,2\}$ n'est pas un intervalle de $\mathbb{R}$.`,
    r`**Étape 1 — Relire la caractérisation.**
La propriété énoncée dit qu'entre deux réels de l'ensemble, aucun réel ne doit manquer : autrement dit, l'ensemble ne doit pas avoir de « trou ».

**Étape 2 — Compléter la phrase.**
Le groupe de deux mots attendu est « sans trou » : c'est la propriété « sans trou » qui distingue un intervalle d'une réunion quelconque comme $[0\,;\,1] \cup [2\,;\,3]$.

**Étape 3 — Vérifier sur un exemple.**
Dans $[0\,;\,1] \cup [2\,;\,3]$, les réels $1$ et $2$ sont dans l'ensemble mais $1{,}5$ manque : il y a un trou. Dans $[0\,;\,3]$, il n'y a aucun trou : c'est un intervalle.

> **Conclusion.** La réponse est « sans trou » : c'est la propriété « sans trou ».`,
    r`**Étape 1 — Tester la propriété « sans trou » sur chaque ensemble.**
- A : $\{0\,;\,1\}$ contient $0$ et $1$ mais pas $0{,}5$, qui est entre eux : ce n'est pas un intervalle.
- B : $]0\,;\,1[ \cup ]1\,;\,2[$ contient $0{,}5$ et $1{,}5$ mais pas $1$, qui est entre eux : ce n'est pas un intervalle.
- C : $]-\infty\,;\,0] \cup [1\,;\,+\infty[$ contient $0$ et $1$ mais pas $0{,}5$ : ce n'est pas un intervalle.
- D : $[-1\,;\,1]$ est l'ensemble des réels $x$ tels que $-1 \le x \le 1$ : c'est un intervalle.

**Étape 2 — Conclure.**
Seul l'ensemble D est un intervalle.

> **Conclusion.** La bonne réponse est la proposition D : « $[-1\,;\,1]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$$3x + 2 > 0 \iff 3x > -2 \iff x > -\dfrac{2}{3},$$
car on divise par $3 > 0$ sans changer le sens de l'inégalité.

**Étape 2 — Écrire l'ensemble solution.**
Les réels strictement supérieurs à $-\dfrac{2}{3}$ forment la demi-droite $\left]-\dfrac{2}{3}\,;\,+\infty\right[$ : le crochet en $-\dfrac{2}{3}$ est ouvert car l'inégalité est stricte.

**Étape 3 — Éliminer les distracteurs.**
A inclut $-\dfrac{2}{3}$ à tort (inégalité stricte) ; B et D décrivent les réels inférieurs à $-\dfrac{2}{3}$. Vérification : $x = 0$ donne $2 > 0$, et $0$ appartient bien à $\left]-\dfrac{2}{3}\,;\,+\infty\right[$.

> **Conclusion.** La bonne réponse est la proposition C : « $\left]-\dfrac{2}{3}\,;\,+\infty\right[$ ».`,
    r`**Étape 1 — Traduire la double inégalité.**
$1 \le x < 4$ signifie : $x$ est supérieur ou égal à $1$ (borne $1$ incluse) et strictement inférieur à $4$ (borne $4$ exclue).

**Étape 2 — Choisir les crochets.**
Le crochet en $1$ est fermé (inégalité large) et le crochet en $4$ est ouvert (inégalité stricte) : l'intervalle est $[1\,;\,4[$.

**Étape 3 — Éliminer les distracteurs.**
A exclut $1$ à tort ; C inclut $4$ à tort ; D est faux aux deux bornes.

> **Conclusion.** La bonne réponse est la proposition B : « $[1\,;\,4[$ ».`,
    r`**Étape 1 — Analyser A.**
$[2\,;\,+\infty[$ est l'ensemble des réels $x \ge 2$ : c'est un intervalle non borné, donc un intervalle. Affirmation vraie.

**Étape 2 — Analyser B et D : chercher un trou.**
- B : $]-1\,;\,1[ \cup ]1\,;\,3]$ contient $0$ et $2$ mais pas $1$ (exclu des deux intervalles) : ce n'est pas un intervalle. Affirmation fausse.
- D : $]-\infty\,;\,0[ \cup ]0\,;\,+\infty[$ contient $-1$ et $1$ mais pas $0$ : ce n'est pas un intervalle. Affirmation fausse.

**Étape 3 — Analyser C.**
$\{0\} = [0\,;\,0]$ : c'est un intervalle réduit à un point, car entre $0$ et $0$ il n'y a aucun autre réel à ajouter. Affirmation vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $[2\,;\,+\infty[$ » et la proposition C : « $\{0\}$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$$x^2 \le 9 \iff x^2 - 9 \le 0 \iff (x-3)(x+3) \le 0.$$
Le produit est négatif ou nul entre les racines $-3$ et $3$ : l'ensemble des solutions est $[-3\,;\,3]$.

**Étape 2 — Lister les entiers de $[-3\,;\,3]$.**
On trouve $-3$, $-2$, $-1$, $0$, $1$, $2$ et $3$.

**Étape 3 — Compter et vérifier.**
Il y a $7$ entiers. Vérification aux bornes : $(-3)^2 = 9 \le 9$ et $3^2 = 9 \le 9$ conviennent ; $(-4)^2 = 16 > 9$ ne convient pas.

> **Conclusion.** Il y a $\boxed{7}$ nombres entiers solutions.`,
    r`**Étape 1 — Examiner $S = [0\,;\,1] \cup [1\,;\,2]$.**
$S$ contient tous les réels de $0$ à $1$, puis tous les réels de $1$ à $2$. Le réel $1$ est commun aux deux intervalles : il n'y a aucun trou entre les deux.

**Étape 2 — Reconnaître l'intervalle.**
Ainsi $S$ est l'ensemble de tous les réels $x$ tels que $0 \le x \le 2$, c'est-à-dire $S = [0\,;\,2]$. C'est bien un intervalle.

**Étape 3 — Conclure.**
La réponse est oui.

> **Conclusion.** La réponse est « oui » : $[0\,;\,1] \cup [1\,;\,2] = [0\,;\,2]$ est un intervalle.`,
    r`**Étape 1 — Étudier le signe du produit.**
$(x-1)(x+3)$ s'annule en $x = 1$ et $x = -3$. Un tableau de signes donne : le produit est négatif ou nul sur $[-3\,;\,1]$ et positif ou nul à l'extérieur.

**Étape 2 — Conclure pour $\le 0$.**
Les solutions sont les réels $x$ tels que $-3 \le x \le 1$, soit l'intervalle fermé $[-3\,;\,1]$ (bornes incluses car le produit y est nul).

**Étape 3 — Éliminer les distracteurs.**
B correspond à $(x-1)(x+3) \ge 0$ ; C est l'intervalle entre les racines de $(x+1)(x-3)$ ; D exclut les bornes à tort.

> **Conclusion.** La bonne réponse est la proposition A : « $[-3\,;\,1]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$$x^2 \ge 9 \iff x^2 - 9 \ge 0 \iff (x-3)(x+3) \ge 0.$$
Le produit est positif ou nul à l'extérieur des racines $-3$ et $3$.

**Étape 2 — Écrire l'ensemble solution.**
L'ensemble des solutions est la réunion $]-\infty\,;\,-3] \cup [3\,;\,+\infty[$ : les bornes sont incluses car $(-3)^2 = 3^2 = 9$.

**Étape 3 — Éliminer les distracteurs.**
A oublie les réels négatifs ; B est l'ensemble solution de $x^2 \le 9$ ; D exclut les bornes à tort.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,-3] \cup [3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre $(x-2)(x+1) < 0$.**
Le produit s'annule en $x = 2$ et $x = -1$. Il est strictement négatif entre les racines : l'ensemble des solutions est $]-1\,;\,2[$ (bornes exclues car l'inégalité est stricte).

**Étape 2 — Chercher les entiers de $]-1\,;\,2[$.**
Les entiers strictement compris entre $-1$ et $2$ sont $0$ et $1$.

**Étape 3 — Vérifier.**
Pour $x = 0$ : $(0-2)(0+1) = -2 < 0$. Pour $x = 1$ : $(1-2)(1+1) = -2 < 0$. Pour $x = -1$ et $x = 2$, le produit est nul donc exclu ; pour $x = 3$ : $1 \times 4 = 4 > 0$.

> **Conclusion.** Il y a $\boxed{2}$ nombres entiers solutions : $0$ et $1$.`,
    r`**Étape 1 — Analyser A.**
C'est la caractérisation du cours : un ensemble de réels est un intervalle si et seulement s'il n'a pas de trou, c'est-à-dire s'il contient tout réel compris entre deux de ses éléments. Affirmation vraie.

**Étape 2 — Analyser B et C.**
- B : $[0\,;\,1] \cup ]1\,;\,2]$ contient tous les réels de $0$ à $2$ : le réel $1$ est dans $[0\,;\,1]$ et les réels un peu plus grands que $1$ sont dans $]1\,;\,2]$. Donc $[0\,;\,1] \cup ]1\,;\,2] = [0\,;\,2]$, qui est un intervalle. Affirmation vraie.
- C : $\mathbb{Z}$ contient $0$ et $1$ mais pas $0{,}5$ : il y a un trou. Ce n'est pas un intervalle. Affirmation fausse.

**Étape 3 — Analyser D.**
Si $I$ est un intervalle contenant $0$ et $2$, la propriété « sans trou » appliquée à $0$ et $2$ impose que tout réel compris entre $0$ et $2$, en particulier $1$, appartienne à $I$. Affirmation vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Un ensemble $I$ de réels est un intervalle si et seulement si, dès qu'il contient deux réels $x$ et $y$, il contient tout réel compris entre eux », la proposition B : « L'ensemble $[0\,;\,1] \cup ]1\,;\,2]$ est un intervalle de $\mathbb{R}$ » et la proposition D : « Un intervalle de $\mathbb{R}$ qui contient $0$ et $2$ contient nécessairement le réel $1$ ».`,
    r`**Étape 1 — Déterminer le domaine et le signe.**
Le quotient $\dfrac{x-2}{x+1}$ est défini pour $x \neq -1$ et s'annule en $x = 2$. Un tableau de signes donne : positif sur $]-\infty\,;\,-1[$, négatif sur $]-1\,;\,2[$, positif sur $]2\,;\,+\infty[$.

**Étape 2 — Traiter les bornes.**
- $x = -1$ est une valeur interdite : le quotient n'existe pas, donc $-1$ n'est jamais solution.
- $x = 2$ annule le numérateur : le quotient vaut $0$, or $0 \ge 0$ est vrai, donc $2$ est solution.

**Étape 3 — Écrire l'ensemble solution et éliminer.**
L'ensemble des solutions est $]-\infty\,;\,-1[ \cup [2\,;\,+\infty[$.
A oublie la première partie ; B est l'intervalle où le quotient est négatif ; C inclut $-1$ à tort et exclut $2$.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-1[ \cup [2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Se ramener à une comparaison avec $0$.**
$$x^2 \le 2x \iff x^2 - 2x \le 0 \iff x(x-2) \le 0.$$

**Étape 2 — Résoudre à l'aide d'un tableau de signes.**
Le produit s'annule en $x = 0$ et $x = 2$ ; il est négatif ou nul entre les racines. L'ensemble $S$ est donc $[0\,;\,2]$.

**Étape 3 — Éliminer les distracteurs.**
A est un intervalle qui n'a rien à voir avec l'inéquation ; B correspond à $x(x-2) \ge 0$ ; D exclut les bornes $0$ et $2$ à tort, car $0^2 = 2 \times 0$ et $2^2 = 2 \times 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $[0\,;\,2]$ ».`,
    r`**Étape 1 — Isoler le carré.**
$(x-1)^2 \le 4$ signifie que le réel $t = x-1$ vérifie $t^2 \le 4$. Or $t^2 \le 4 \iff -2 \le t \le 2$.

**Étape 2 — Résoudre en $x$.**
Avec $t = x-1$ : $-2 \le x-1 \le 2$, donc en ajoutant $1$ partout : $-1 \le x \le 3$. L'ensemble des solutions est $[-1\,;\,3]$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = -1$ : $(-2)^2 = 4 \le 4$ ; pour $x = 3$ : $2^2 = 4 \le 4$ ; pour $x = 0$ : $(-1)^2 = 1 \le 4$. A correspond à $(x-1)^2 \ge 4$ ; C est faux (erreur de signe en isolant $x$) ; D oublie les réels inférieurs à $1$.

> **Conclusion.** La bonne réponse est la proposition B : « $[-1\,;\,3]$ ».`,
    r`**Étape 1 — Simplifier $S$.**
$S = [0\,;\,2] \cup ]2\,;\,+\infty[$ contient tous les réels de $0$ à $2$, le réel $2$ (par le premier intervalle), puis tous les réels strictement supérieurs à $2$. Donc $S$ contient exactement tous les réels $x \ge 0$ : $S = [0\,;\,+\infty[$.

**Étape 2 — Vérifier chaque affirmation.**
- A : $S = [0\,;\,+\infty[$ est vraie.
- B : $[0\,;\,+\infty[$ est une demi-droite, donc un intervalle : affirmation vraie.
- C : $S \neq ]0\,;\,+\infty[$ car $0 \in S$ (il appartient à $[0\,;\,2]$) : affirmation fausse.
- D : $[0\,;\,2] \cup [2\,;\,+\infty[ = [0\,;\,+\infty[ = S$ : affirmation vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $S = [0\,;\,+\infty[$ », la proposition B : « $S$ est un intervalle de $\mathbb{R}$. » et la proposition D : « $S = [0\,;\,2] \cup [2\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre $x^2 \le n$.**
- Si $n < 0$ : aucun réel n'a un carré négatif ou nul, l'ensemble solution est vide.
- Si $n \ge 0$ : $x^2 \le n \iff -\sqrt{n} \le x \le \sqrt{n}$, donc l'ensemble solution est $[-\sqrt{n}\,;\,\sqrt{n}]$.

**Étape 2 — Compter les entiers solutions.**
L'intervalle $[-\sqrt{n}\,;\,\sqrt{n}]$ est symétrique par rapport à $0$ : s'il contient $k$ entiers strictement positifs, il contient les $k$ entiers négatifs opposés et $0$, soit $2k + 1$ entiers. Pour obtenir exactement $5 = 2 \times 2 + 1$ entiers, il faut que les solutions entières soient $-2$, $-1$, $0$, $1$, $2$ : donc $2 \le \sqrt{n} < 3$, c'est-à-dire $4 \le n < 9$.

**Étape 3 — Lister les entiers $n$ et vérifier.**
Les entiers $n$ tels que $4 \le n < 9$ sont $4$, $5$, $6$, $7$ et $8$ : il y en a $5$. Vérification : $n = 4$ donne $[-2\,;\,2]$ (5 entiers) ; $n = 8$ donne $[-\sqrt{8}\,;\,\sqrt{8}]$, soit environ $[-2{,}83\,;\,2{,}83]$ (5 entiers, de $-2$ à $2$) ; $n = 3$ donne 3 entiers seulement ; $n = 9$ en donne 7.

> **Conclusion.** Il y a $\boxed{5}$ nombres entiers $n$ qui conviennent.`,
    r`**Étape 1 — Faire le tableau de signes.**
Le produit $(x+1)(x-2)(x-4)$ s'annule en $-1$, $2$ et $4$. Son signe : négatif sur $]-\infty\,;\,-1[$, positif sur $]-1\,;\,2[$, négatif sur $]2\,;\,4[$, positif sur $]4\,;\,+\infty[$.

**Étape 2 — Conclure pour $\le 0$.**
Le produit est négatif ou nul sur $]-\infty\,;\,-1] \cup [2\,;\,4]$ (bornes incluses car le produit y est nul).

**Étape 3 — Vérifier et éliminer.**
Pour $x = 0$ : $1 \times (-2) \times (-4) = 8 > 0$, donc $0$ n'est pas solution : A est faux (il contient $0$). Pour $x = 4$ : le produit est nul, donc $4$ est solution : C est faux. Pour $x = -1$ : le produit est nul, donc $-1$ est solution : D est faux.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-1] \cup [2\,;\,4]$ ».`,
  ],
  "2nde-reels-p4-s0": [
    r`**Étape 1 — Déterminer le signe de $1 - \sqrt{2}$.**
On sait que $1 < \sqrt{2}$ (car $1^2 = 1 < 2$). Donc $1 - \sqrt{2} < 0$.

**Étape 2 — Appliquer la définition de la valeur absolue.**
Pour tout réel $u < 0$, $|u| = -u$. En prenant $u = 1 - \sqrt{2}$ :
$$|1 - \sqrt{2}| = -(1 - \sqrt{2}) = \sqrt{2} - 1.$$

**Étape 3 — Vérifier et éliminer les distracteurs.**
Le résultat $\sqrt{2} - 1 \approx 0{,}414$ est bien positif, comme toute valeur absolue. A est négatif, donc faux ; C est positif mais ne correspond pas au calcul ; D est faux car $1 - \sqrt{2} \neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{2} - 1$ ».`,
    r`**Étape 1 — Appliquer la définition de la valeur absolue.**
Pour tout réel $u$, $|u|$ est égal à $u$ si $u \ge 0$ et à $-u$ si $u < 0$. Ainsi :
$$|-3| = -(-3) = 3 \qquad\text{et}\qquad |7| = 7,$$
car $-3 < 0$ et $7 \ge 0$.

**Étape 2 — Multiplier les deux résultats.**
$$|-3| \times |7| = 3 \times 7 = 21.$$

**Étape 3 — Vérification par la propriété du produit.**
La propriété $|xy| = |x|\,|y|$ donne aussi $|-3| \times |7| = |(-3) \times 7| = |-21| = 21$, ce qui confirme le résultat. Le signe négatif du produit initial disparaît bien dans la valeur absolue.

> **Conclusion.** $|-3| \times |7| = \boxed{21}$.`,
    r`**Étape 1 — Appliquer la définition pour un réel négatif.**
La valeur absolue est définie par $|x| = x$ si $x \ge 0$ et $|x| = -x$ si $x < 0$.

**Étape 2 — Utiliser l'hypothèse $x < 0$.**
Comme $x$ est strictement négatif, on est dans le second cas : $|x| = -x$. Attention, $-x$ est ici un nombre positif puisque $x < 0$.

**Étape 3 — Vérifier sur un exemple.**
Si $x = -5$, alors $|x| = 5$ et $-x = 5$. L'expression $-x$ donne bien la valeur absolue de $x$.

> **Conclusion.** Pour $x < 0$, on a $|x| = \boxed{-x}$.`,
    r`**Étape 1 — Utiliser la propriété du cours.**
Pour tout réel $x$, on a la propriété fondamentale $\sqrt{x^2} = |x|$. En effet, $\sqrt{x^2}$ est par définition le nombre positif ou nul dont le carré vaut $x^2$, et $|x|$ possède cette propriété puisque $|x|^2 = x^2$.

**Étape 2 — Éliminer les autres propositions.**
- A donne $x$, qui est négatif lorsque $x < 0$, alors que $\sqrt{x^2} \ge 0$ : faux si $x < 0$.
- B donne $x^2$, qui n'est pas égal à $\sqrt{x^2}$ en général : pour $x = 2$, $\sqrt{4} = 2$ alors que $x^2 = 4$.
- D donne $-x$, qui est négatif lorsque $x > 0$ : faux si $x > 0$.

**Étape 3 — Vérifier sur deux exemples.**
Pour $x = 3$ : $\sqrt{3^2} = \sqrt{9} = 3 = |3|$. Pour $x = -4$ : $\sqrt{(-4)^2} = \sqrt{16} = 4 = |-4|$.

> **Conclusion.** La bonne réponse est la proposition C : « $|x|$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $r = 3 \ge 0$, l'équivalence du cours donne
$$|x| \le 3 \iff -3 \le x \le 3.$$

**Étape 2 — Lister les entiers relatifs.**
Les entiers compris entre $-3$ et $3$ sont $-3$, $-2$, $-1$, $0$, $1$, $2$ et $3$.

**Étape 3 — Compter et vérifier.**
Il y en a $7$. On contrôle avec la formule : de $-3$ à $3$, il y a $3 - (-3) + 1 = 7$ entiers. Tous donnent bien une valeur absolue inférieure ou égale à $3$.

> **Conclusion.** Il y a $\boxed{7}$ entiers relatifs $x$ tels que $|x| \le 3$.`,
    r`**Étape 1 — Étudier le signe de $x - 4$.**
On suppose $x < 2$. En retranchant $4$ aux deux membres, on obtient $x - 4 < 2 - 4 = -2 < 0$. L'expression $x - 4$ est donc strictement négative.

**Étape 2 — Appliquer la définition.**
Pour $u < 0$, $|u| = -u$. Avec $u = x - 4$ :
$$|x - 4| = -(x - 4) = 4 - x.$$

**Étape 3 — Vérifier sur un exemple.**
Prenons $x = 1 < 2$ : $|1 - 4| = |-3| = 3$ et $4 - x = 4 - 1 = 3$. Le résultat est correct. Le distracteur B correspond au cas $x \ge 4$, et C et D ne correspondent à aucun des deux cas de la définition.

> **Conclusion.** La bonne réponse est la proposition A : « $4 - x$ ».`,
    r`**Étape 1 — Traduire l'inégalité $|x| \ge 3$.**
Pour $r = 3 \ge 0$, on a
$$|x| \ge 3 \iff x \le -3 \text{ ou } x \ge 3.$$

**Étape 2 — Croiser avec l'encadrement $-5 \le x \le 5$.**
Les entiers de $[-5\,;\,5]$ vérifiant $x \le -3$ sont $-5$, $-4$ et $-3$. Ceux vérifiant $x \ge 3$ sont $3$, $4$ et $5$.

**Étape 3 — Réunir et compter.**
L'ensemble solution dans $[-5\,;\,5]$ est
$$\{-5\,;\,-4\,;\,-3\,;\,3\,;\,4\,;\,5\},$$
qui contient $6$ entiers. On peut aussi exclure les entiers tels que $|x| < 3$, c'est-à-dire $-2$, $-1$, $0$, $1$, $2$ : il en reste $11 - 5 = 6$.

> **Conclusion.** Il y a $\boxed{6}$ entiers relatifs qui conviennent.`,
    r`**Étape 1 — Étudier le signe de $2x - 1$.**
On suppose $x \ge \frac{1}{2}$. En multipliant par $2 > 0$, on obtient $2x \ge 1$, donc $2x - 1 \ge 0$.

**Étape 2 — Appliquer la définition.**
Pour un réel positif ou nul, la valeur absolue est égale au réel lui-même :
$$|2x - 1| = 2x - 1.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 1 \ge \frac{1}{2}$ : $|2 \times 1 - 1| = |1| = 1$ et $2 \times 1 - 1 = 1$. Pour $x = \frac{1}{2}$ : les deux membres valent $0$. Le résultat est cohérent.

> **Conclusion.** Pour $x \ge \frac{1}{2}$, on a $|2x - 1| = \boxed{2x - 1}$.`,
    r`**Étape 1 — Calculer la valeur absolue du quotient.**
On a $\dfrac{-15}{3} = -5$, donc
$$\left|\dfrac{-15}{3}\right| = |-5| = 5.$$
On peut aussi appliquer la propriété $\left|\dfrac{x}{y}\right| = \dfrac{|x|}{|y|}$ pour $y \neq 0$ : $\dfrac{|-15|}{|3|} = \dfrac{15}{3} = 5$.

**Étape 2 — Calculer la seconde valeur absolue.**
$|-2| = 2$.

**Étape 3 — Multiplier et vérifier.**
$$5 \times 2 = 10.$$
En utilisant $|xy| = |x|\,|y|$ dans l'autre sens, le résultat est aussi $\left|(-5) \times (-2)\right| = |10| = 10$.

> **Conclusion.** $\left|\dfrac{-15}{3}\right| \times |-2| = \boxed{10}$.`,
    r`**Étape 1 — Rappeler l'équivalence du cours.**
Pour $r \ge 0$, on a
$$|x| \ge r \iff x \le -r \text{ ou } x \ge r.$$
Ici $r = 5 \ge 0$.

**Étape 2 — Appliquer avec $r = 5$.**
On obtient donc $|x| \ge 5 \iff x \le -5$ ou $x \ge 5$.

**Étape 3 — Éliminer les autres propositions.**
A est incomplet (il manque $x \le -5$). B correspond à $|x| \le 5$, pas à $|x| \ge 5$. C est incomplet (il manque $x \ge 5$). D donne les deux morceaux réunis par « ou ».

> **Conclusion.** La bonne réponse est la proposition D : « $x \le -5$ ou $x \ge 5$ ».`,
    r`**Étape 1 — Traduire l'inégalité avec la propriété fondamentale.**
Pour $r = 7 \ge 0$,
$$|3x - 2| \le 7 \iff -7 \le 3x - 2 \le 7.$$

**Étape 2 — Isoler $x$.**
On ajoute $2$ à chaque membre : $-5 \le 3x \le 9$. On divise ensuite par $3 > 0$, ce qui conserve le sens des inégalités :
$$-\frac{5}{3} \le x \le 3.$$

**Étape 3 — Lister les entiers solutions.**
On a $-\frac{5}{3} \approx -1{,}67$. Les entiers compris entre $-1{,}67$ et $3$ sont $-1$, $0$, $1$, $2$ et $3$, soit $5$ entiers. On vérifie par exemple $x = -1$ : $|3(-1) - 2| = |-5| = 5 \le 7$ ; $x = 3$ : $|9 - 2| = 7 \le 7$ ; $x = -2$ : $|-8| = 8 > 7$.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs solutions.`,
    r`**Étape 1 — Vérifier la propriété du produit.**
Pour tous réels $x$ et $y$, les deux membres $|xy|$ et $|x|\,|y|$ sont positifs ou nuls et ont le même carré :
$$(|xy|)^2 = (xy)^2 = x^2y^2 = |x|^2|y|^2 = (|x|\,|y|)^2.$$
Deux réels positifs de même carré sont égaux, donc $|xy| = |x|\,|y|$. La proposition A est vraie.

**Étape 2 — Réfuter les autres propositions par des contre-exemples.**
- B est fausse : avec $x = 1$ et $y = -1$, $|x + y| = 0$ tandis que $|x| + |y| = 2$.
- C est fausse : avec $x = 1$ et $y = 3$, $|x - y| = 2$ tandis que $|x| - |y| = -2$.
- D est fausse : avec $x = 2$, $|-x| = 2$ tandis que $-|x| = -2$.

**Étape 3 — Conclure.**
Seule l'égalité A est vraie pour tous réels $x$ et $y$.

> **Conclusion.** La bonne réponse est la proposition A : « $|xy| = |x|\,|y|$ ».`,
    r`**Étape 1 — Étudier le signe de $x - 3$.**
On suppose $x \le 3$. Alors $x - 3 \le 0$.

**Étape 2 — Supprimer la valeur absolue.**
Comme $x - 3 \le 0$, on a $|x - 3| = -(x - 3) = 3 - x$. L'expression devient
$$|x - 3| + x = (3 - x) + x = 3.$$

**Étape 3 — Vérifier sur des exemples.**
Pour $x = 0 \le 3$ : $|0 - 3| + 0 = 3$. Pour $x = -2 \le 3$ : $|-5| + (-2) = 5 - 2 = 3$. Pour $x = 3$ : $|0| + 3 = 3$. La somme vaut toujours $3$.

> **Conclusion.** Pour $x \le 3$, l'expression simplifiée est $\boxed{3}$.`,
    r`**Étape 1 — Traduire l'inégalité $|x - 1| \ge 2$.**
Pour $r = 2 \ge 0$,
$$|x - 1| \ge 2 \iff x - 1 \le -2 \text{ ou } x - 1 \ge 2,$$
c'est-à-dire $x \le -1$ ou $x \ge 3$.

**Étape 2 — Croiser avec l'encadrement $-4 \le x \le 6$.**
Les entiers de $[-4\,;\,6]$ tels que $x \le -1$ sont $-4$, $-3$, $-2$ et $-1$. Ceux tels que $x \ge 3$ sont $3$, $4$, $5$ et $6$.

**Étape 3 — Réunir et compter.**
L'ensemble solution dans $[-4\,;\,6]$ est
$$\{-4\,;\,-3\,;\,-2\,;\,-1\,;\,3\,;\,4\,;\,5\,;\,6\},$$
qui comporte $4 + 4 = 8$ entiers. On vérifie que $x = 1$ ne convient pas : $|1 - 1| = 0 < 2$.

> **Conclusion.** Il y a $\boxed{8}$ entiers relatifs qui conviennent.`,
    r`**Étape 1 — Appliquer l'équivalence $|u| \le r$.**
Pour $r = 4 \ge 0$ et $u = x - 2$,
$$|x - 2| \le 4 \iff -4 \le x - 2 \le 4.$$

**Étape 2 — Isoler $x$.**
On ajoute $2$ à chaque membre :
$$-4 + 2 \le x \le 4 + 2, \qquad\text{d'où}\qquad -2 \le x \le 6.$$

**Étape 3 — Conclure et éliminer les distracteurs.**
L'ensemble des solutions est donc l'intervalle fermé $[-2\,;\,6]$. Le distracteur A correspond à une erreur de signe en isolant $x$ ; B oublie la borne négative ; C correspond à l'inéquation $|x - 2| \ge 4$.

> **Conclusion.** La bonne réponse est la proposition D : « $[-2\,;\,6]$ ».`,
    r`**Étape 1 — Étudier l'équation $|x + 2| = m$.**
La valeur absolue $|x + 2|$ est toujours supérieure ou égale à $0$.

**Étape 2 — Discuter selon le signe de $m$.**
- Si $m < 0$, l'équation n'a aucune solution.
- Si $m = 0$, l'équation devient $|x + 2| = 0$, ce qui équivaut à $x + 2 = 0$, donc $x = -2$ : il y a exactement une solution.
- Si $m > 0$, on a $x + 2 = m$ ou $x + 2 = -m$, d'où $x = m - 2$ ou $x = -m - 2$. Ces deux nombres sont distincts car $m \neq -m$ pour $m > 0$ : il y a deux solutions.

**Étape 3 — Conclure.**
L'hypothèse « exactement une solution » impose donc $m = 0$, et la solution est alors $x = -2$.

> **Conclusion.** L'unique solution est $\boxed{-2}$.`,
    r`**Étape 1 — Supprimer les valeurs absolues.**
On a $1 < \sqrt{2}$, donc $1 - \sqrt{2} < 0$ et $|1 - \sqrt{2}| = \sqrt{2} - 1$. En revanche $1 + \sqrt{2} > 0$, donc $|1 + \sqrt{2}| = 1 + \sqrt{2}$.

**Étape 2 — Utiliser la propriété du produit.**
D'après $|x|\,|y| = |xy|$,
$$|1 - \sqrt{2}| \times |1 + \sqrt{2}| = (\sqrt{2} - 1)(\sqrt{2} + 1).$$

**Étape 3 — Développer avec une identité remarquable.**
$$(\sqrt{2} - 1)(\sqrt{2} + 1) = (\sqrt{2})^2 - 1^2 = 2 - 1 = 1.$$
On pouvait aussi écrire directement $|(1 - \sqrt{2})(1 + \sqrt{2})| = |1 - 2| = |-1| = 1$.

> **Conclusion.** $|1 - \sqrt{2}| \times |1 + \sqrt{2}| = \boxed{1}$.`,
    r`**Étape 1 — Étudier le signe de chaque expression.**
On suppose $x \le 1$.
- D'une part, $x \le 1 < 2$, donc $x - 2 < 0$ et $|x - 2| = 2 - x$.
- D'autre part, $x \le 1$, donc $x - 1 \le 0$ et $|x - 1| = 1 - x$.

**Étape 2 — Additionner les deux expressions.**
$$|x - 2| + |x - 1| = (2 - x) + (1 - x) = 3 - 2x.$$

**Étape 3 — Vérifier sur des exemples.**
Pour $x = 1$ : $|1 - 2| + |1 - 1| = 1 + 0 = 1$ et $3 - 2 \times 1 = 1$. Pour $x = 0$ : $|-2| + |-1| = 3$ et $3 - 2 \times 0 = 3$. Pour $x = -1$ : $|-3| + |-2| = 5$ et $3 - 2 \times (-1) = 5$.

> **Conclusion.** Pour $x \le 1$, l'expression simplifiée est $\boxed{3 - 2x}$.`,
    r`**Étape 1 — Vérifier les trois premières affirmations.**
- A est vraie : par définition $|x| \ge 0$, et $|x| = 0$ équivaut à $x = 0$.
- B est vraie : c'est la propriété $|xy| = |x|\,|y|$ démontrée par comparaison des carrés.
- C est vraie : pour tout réel $x$, $\sqrt{x^2} = |x|$.

**Étape 2 — Réfuter la quatrième affirmation.**
La valeur absolue d'un réel est toujours positive ou nulle : il n'existe aucun réel $x$ tel que $|x| < 0$. La proposition D est donc fausse.

**Étape 3 — Conclure.**
Les trois affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x| \ge 0$ et $|x| = 0 \iff x = 0$ », la proposition B : « $|xy| = |x|\,|y|$ » et la proposition C : « $\sqrt{x^2} = |x|$ ».`,
    r`**Étape 1 — Étudier le signe des expressions selon la position de $x$.**
On a $f(x) = |x - 1| + |x + 1|$.
- Si $x \ge 1$ : $x - 1 \ge 0$ et $x + 1 \ge 0$, donc $f(x) = (x - 1) + (x + 1) = 2x$.
- Si $-1 \le x \le 1$ : $x - 1 \le 0$ et $x + 1 \ge 0$, donc $f(x) = (1 - x) + (x + 1) = 2$.
- Si $x \le -1$ : $x - 1 \le 0$ et $x + 1 \le 0$, donc $f(x) = (1 - x) + (-x - 1) = -2x$.

**Étape 2 — Résoudre $f(x) = 4$ dans chaque cas.**
- Pour $x \ge 1$ : $2x = 4$ donne $x = 2$, qui vérifie $x \ge 1$.
- Pour $-1 \le x \le 1$ : $f(x) = 2 \neq 4$, aucune solution.
- Pour $x \le -1$ : $-2x = 4$ donne $x = -2$, qui vérifie $x \le -1$.

**Étape 3 — Vérifier dans l'intervalle $[-3\,;\,3]$.**
Les solutions réelles sont $x = -2$ et $x = 2$, qui appartiennent bien à $[-3\,;\,3]$. On contrôle : $f(-2) = |-3| + |-1| = 4$ et $f(2) = |1| + |3| = 4$. Les entiers $-3$ et $3$ donnent $f(-3) = f(3) = 6$, et les entiers $-1$, $0$, $1$ donnent $f = 2$.

> **Conclusion.** Il y a $\boxed{2}$ entiers $x$ de $[-3\,;\,3]$ tels que $f(x) = 4$, à savoir $-2$ et $2$.`,
  ],
  "2nde-reels-p4-s1": [
    r`**Étape 1 — Énoncer l'inégalité triangulaire.**
Pour tous réels $x$ et $y$, on a
$$|x+y| \le |x|+|y|.$$
C'est la propriété fondamentale de la valeur absolue : la valeur absolue d'une somme est majorée par la somme des valeurs absolues.

**Étape 2 — Éliminer les autres propositions.**
- A affirme l'inégalité inverse, fausse en général : pour $x = 1$ et $y = 1$, $|x+y| = 2$ et $|x|+|y| = 2$, mais pour $x = 1$, $y = -4$, $|x+y| = 3 < 5$.
- B n'est vraie que si $x$ et $y$ sont de même signe ou l'un nul ; pour $x = 2$ et $y = -3$, $|x+y| = 1 \neq 5$.
- D est fausse : avec $x = y = 1$, $|x+y| = 2$ tandis que $\lvert |x|-|y| \rvert = 0$.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = -3$ et $y = 5$ : $|x+y| = |2| = 2$ et $|x|+|y| = 3 + 5 = 8$, et l'on a bien $2 \le 8$.

> **Conclusion.** La bonne réponse est la proposition C : « $|x+y| \le |x|+|y|$ ».`,
    r`**Étape 1 — Calculer chaque valeur absolue.**
Pour $x = -2$, on a $|x| = |-2| = 2$. Pour $y = 7 > 0$, on a $|y| = |7| = 7$.

**Étape 2 — Additionner.**
$$|x| + |y| = 2 + 7 = 9.$$

**Étape 3 — Vérification et comparaison.**
On peut comparer avec $|x+y|$ : $x+y = -2 + 7 = 5$, donc $|x+y| = 5$. On a bien $|x+y| = 5 \le 9 = |x|+|y|$, ce qui illustre l'inégalité triangulaire. L'écart $9 - 5 = 4$ vient du fait que $x$ et $y$ sont de signes contraires.

> **Conclusion.** Pour $x = -2$ et $y = 7$, on obtient $|x|+|y| = \boxed{9}$.`,
    r`**Étape 1 — Rappeler le critère d'égalité.**
Le cours indique que l'égalité $|x+y| = |x|+|y|$ a lieu si et seulement si $xy \ge 0$, c'est-à-dire si $x$ et $y$ ont le même signe ou si l'un des deux est nul.

**Étape 2 — Vérifier sur des exemples.**
- Si $x = 2$ et $y = 5$, alors $xy = 10 \ge 0$ : $|x+y| = 7 = 2+5$.
- Si $x = -3$ et $y = -4$, alors $xy = 12 \ge 0$ : $|x+y| = 7 = 3+4$.
- Si $x = 3$ et $y = -5$, alors $xy = -15 < 0$ : $|x+y| = 2 < 8 = |x|+|y|$.

**Étape 3 — Conclure.**
L'égalité correspond donc au cas où les deux réels sont de même signe (ou l'un nul), c'est-à-dire $xy \ge 0$.

> **Conclusion.** La réponse est « même signe ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
Pour tous réels $x$ et $y$, $|x+y| \le |x|+|y|$. Cela exclut la proposition B, qui affirme l'inégalité inverse.

**Étape 2 — Utiliser le cas d'égalité.**
L'égalité $|x+y| = |x|+|y|$ a lieu si et seulement si $xy \ge 0$. Ici $x$ et $y$ sont non nuls et de signes contraires, donc $xy < 0$ : l'égalité est impossible. Comme on a toujours $|x+y| \le |x|+|y|$ sans pouvoir avoir l'égalité, l'inégalité est stricte :
$$|x+y| < |x|+|y|.$$

**Étape 3 — Vérifier sur un exemple.**
Avec $x = 2$ et $y = -3$ : $|x+y| = |-1| = 1$ et $|x|+|y| = 2 + 3 = 5$, donc $1 < 5$. On ne peut donc pas « ne rien affirmer » : le cas est certain.

> **Conclusion.** La bonne réponse est la proposition D : « $|x+y| < |x|+|y|$ ».`,
    r`**Étape 1 — Calculer $|x| + |y|$.**
On a $x = -4$ et $y = 7$, donc $|x| = 4$, $|y| = 7$ et
$$|x| + |y| = 4 + 7 = 11.$$

**Étape 2 — Calculer $|x+y|$.**
On a $x + y = -4 + 7 = 3$, donc $|x+y| = 3$.

**Étape 3 — Soustraire et vérifier.**
$$|x|+|y| - |x+y| = 11 - 3 = 8.$$
Le résultat est positif ou nul, ce qui est cohérent avec l'inégalité triangulaire $|x+y| \le |x|+|y|$. L'écart est non nul car $x$ et $y$ sont de signes contraires ($xy = -28 < 0$).

> **Conclusion.** $|x|+|y| - |x+y| = \boxed{8}$.`,
    r`**Étape 1 — Calculer $|x|$ et $|y|$.**
Pour $x = 3$, $|x| = 3$. Pour $y = -8$, $|y| = 8$.

**Étape 2 — Calculer la différence des valeurs absolues.**
$$|x| - |y| = 3 - 8 = -5, \qquad\text{donc}\qquad \lvert |x|-|y| \rvert = |-5| = 5.$$

**Étape 3 — Comparer avec $|x-y|$ pour vérifier.**
On a $x - y = 3 - (-8) = 11$, donc $|x-y| = 11$. L'inégalité du cours $\lvert |x|-|y| \rvert \le |x-y|$ s'écrit ici $5 \le 11$ : elle est bien vérifiée.

> **Conclusion.** Pour $x = 3$ et $y = -8$, on a $\lvert |x|-|y| \rvert = \boxed{5}$.`,
    r`**Étape 1 — Calculer $x + y$.**
On a $x = -4$ et $y = -6$, donc $x + y = -10$ et $|x+y| = 10$.

**Étape 2 — Calculer $|x| + |y|$.**
On a $|x| = 4$ et $|y| = 6$, donc $|x| + |y| = 4 + 6 = 10$.

**Étape 3 — Comparer et interpréter.**
Les deux membres valent $10$, donc l'égalité $|x+y| = |x|+|y|$ est vraie. C'est cohérent avec le critère du cours : $x$ et $y$ sont tous deux négatifs, donc $xy = (-4) \times (-6) = 24 \ge 0$.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Utiliser l'inégalité triangulaire.**
Pour tous réels $x$ et $y$,
$$|x+y| \le |x|+|y|.$$

**Étape 2 — Utiliser les bornes données.**
On sait $|x| \le 3$ et $|y| \le 2$. En additionnant ces deux inégalités (de même sens) :
$$|x|+|y| \le 3 + 2 = 5.$$
Ainsi $|x+y| \le 5$ : la valeur $|x+y|$ ne peut pas dépasser $5$.

**Étape 3 — Montrer que la borne est atteinte.**
Prenons $x = 3$ et $y = 2$. Ils vérifient $|x| = 3 \le 3$ et $|y| = 2 \le 2$, et
$$|x+y| = |3+2| = 5.$$
La valeur $5$ est donc bien la plus grande possible.

> **Conclusion.** La plus grande valeur possible de $|x+y|$ est $\boxed{5}$.`,
    r`**Étape 1 — Étudier les valeurs possibles de $x$ et $y$.**
On a $|x| = 4$, donc $x = 4$ ou $x = -4$. De même $|y| = 7$, donc $y = 7$ ou $y = -7$.

**Étape 2 — Calculer $|x+y|$ dans chaque cas.**
- Si $x$ et $y$ ont le même signe : $x = 4$, $y = 7$ donne $|11| = 11$ ; $x = -4$, $y = -7$ donne $|-11| = 11$.
- Si $x$ et $y$ ont des signes contraires : $x = 4$, $y = -7$ donne $|-3| = 3$ ; $x = -4$, $y = 7$ donne $|3| = 3$.

**Étape 3 — Conclure.**
Les seules valeurs possibles de $|x+y|$ sont donc $3$ et $11$. Parmi les propositions, seule la valeur $3$ (proposition B) est possible ; $1$, $5$ et $8$ ne le sont pas.

> **Conclusion.** La bonne réponse est la proposition B : « $3$ ».`,
    r`**Étape 1 — Rappeler l'inégalité du cours.**
Pour tous réels $x$ et $y$,
$$\lvert |x|-|y| \rvert \le |x-y|.$$
Ici $|x| = 7$ et $|y| = 3$, donc $\lvert |x|-|y| \rvert = |7-3| = 4$.

**Étape 2 — En déduire une minoration.**
L'inégalité précédente donne directement $|x-y| \ge 4$ : la valeur de $|x-y|$ ne peut pas être inférieure à $4$.

**Étape 3 — Montrer que $4$ est atteint.**
Prenons $x = 7$ et $y = 3$ : on a bien $|x| = 7$ et $|y| = 3$, et
$$|x-y| = |7-3| = 4.$$
La valeur $4$ est donc bien la plus petite possible.

> **Conclusion.** La plus petite valeur possible de $|x-y|$ est $\boxed{4}$.`,
    r`**Étape 1 — Se ramener à la démonstration du cours.**
Pour démontrer $|x+y| \le |x|+|y|$, on compare les carrés :
$$|x+y|^2 = (x+y)^2 = x^2 + 2xy + y^2.$$
On veut majorer ce nombre par $x^2 + 2|x||y| + y^2 = (|x|+|y|)^2$.

**Étape 2 — Justifier l'inégalité utilisée.**
Pour tout réel $xy$, on a $xy \le |xy|$ : si $xy \ge 0$, il y a égalité ; si $xy < 0$, alors $xy < 0 \le |xy|$. De plus, la propriété du produit donne $|xy| = |x|\,|y|$. Ainsi
$$xy \le |xy| = |x|\,|y|,$$
et en multipliant par $2$ puis en ajoutant $x^2+y^2$, on obtient $(x+y)^2 \le (|x|+|y|)^2$.

**Étape 3 — Éliminer les autres propositions.**
B est l'inverse et est fausse pour $x = 1$, $y = -1$ : $xy = -1 < 1 = |xy|$. C est fausse pour $x = 1$, $y = -1$ également. D est absurde pour $xy = 1$ : $1 \le -1$ est faux.

> **Conclusion.** La bonne réponse est la proposition A : « $xy \le |xy| = |x|\,|y|$ ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire.**
On écrit $2x - y = 2x + (-y)$. Alors
$$|2x-y| \le |2x| + |-y| = 2|x| + |y|,$$
car $|2x| = |2|\,|x| = 2|x|$ et $|-y| = |y|$.

**Étape 2 — Utiliser les bornes.**
Comme $|x| \le 5$ et $|y| \le 3$,
$$|2x-y| \le 2 \times 5 + 3 = 13.$$
Toute valeur de $|2x-y|$ est donc inférieure ou égale à $13$.

**Étape 3 — Montrer que $13$ est atteint.**
Prenons $x = 5$ et $y = -3$ : ces réels vérifient $|x| = 5 \le 5$ et $|y| = 3 \le 3$, et
$$|2x-y| = |2 \times 5 - (-3)| = |10 + 3| = 13.$$
La borne $13$ est donc bien atteinte.

> **Conclusion.** La plus grande valeur possible de $|2x-y|$ est $\boxed{13}$.`,
    r`**Étape 1 — Exprimer $x$ et $y$ avec $x+y$ et $x-y$.**
Posons $s = x+y$ et $d = x-y$. En additionnant et en retranchant les deux égalités, on obtient
$$x = \frac{s+d}{2}, \qquad y = \frac{s-d}{2}.$$
Ici $|s| = 5$ et $|d| = 1$.

**Étape 2 — Déterminer les valeurs possibles de $x$ et $y$.**
Les signes de $s$ et $d$ peuvent être choisis indépendamment. Par exemple, si $s = 5$ et $d = 1$, alors $x = 3$ et $y = 2$. Si $s = 5$ et $d = -1$, alors $x = 2$ et $y = 3$. Si $s = -5$ et $d = 1$, alors $x = -2$ et $y = -3$. Enfin, si $s = -5$ et $d = -1$, alors $x = -3$ et $y = -2$.

**Étape 3 — Calculer $|x|+|y|$ dans chaque cas.**
On obtient respectivement $|3|+|2| = 5$, $|2|+|3| = 5$, $|-2|+|-3| = 5$ et $|-3|+|-2| = 5$. Dans tous les cas, la somme vaut $5$. Le résultat est donc unique.

> **Conclusion.** On a $|x|+|y| = \boxed{5}$.`,
    r`**Étape 1 — Vérifier l'inégalité triangulaire.**
La proposition A est l'inégalité triangulaire $|x+y| \le |x|+|y|$, valable pour tous réels $x$ et $y$ : elle est vraie.

**Étape 2 — Vérifier les deux inégalités suivantes.**
- B : en appliquant l'inégalité triangulaire à $x$ et $-y$, on obtient $|x+(-y)| \le |x| + |-y| = |x| + |y|$, donc $|x-y| \le |x|+|y|$. Vraie.
- C : c'est l'inégalité du cours $\lvert |x|-|y| \rvert \le |x-y|$. On peut la retrouver en écrivant $|x| = |(x-y)+y| \le |x-y| + |y|$, d'où $|x|-|y| \le |x-y|$, puis en échangeant $x$ et $y$ : $|y|-|x| \le |x-y|$. Donc $\lvert |x|-|y| \rvert \le |x-y|$. Vraie.

**Étape 3 — Réfuter D par un exemple.**
Prenons $x = 0$ et $y = 5$. Alors $|x+y| = 5$ et $|x|+|y| = 0+5 = 5$ : l'égalité est vraie, pourtant $xy = 0$ n'est pas strictement positif. Le cas d'égalité est $xy \ge 0$, pas $xy > 0$. La proposition D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x+y| \le |x|+|y|$ », la proposition B : « $|x-y| \le |x|+|y|$ » et la proposition C : « $\lvert |x|-|y| \rvert \le |x-y|$ ».`,
    r`**Étape 1 — Calculer $|x|+|y|$ et $x+y$.**
Pour $x = 2$ et $y = -5$ : $|x| = 2$, $|y| = 5$, donc $|x|+|y| = 7$. D'autre part $x+y = 2-5 = -3$.

**Étape 2 — Élever au carré et soustraire.**
$$(|x|+|y|)^2 = 7^2 = 49, \qquad (x+y)^2 = (-3)^2 = 9.$$
Ainsi
$$(|x|+|y|)^2 - (x+y)^2 = 49 - 9 = 40.$$

**Étape 3 — Vérification par le calcul littéral.**
On sait que $(|x|+|y|)^2 - (x+y)^2 = 2(|x||y| - xy)$. Ici $|x||y| = 10$ et $xy = -10$, d'où $2(10 - (-10)) = 40$. On retrouve le même résultat ; la quantité est positive, ce qui est cohérent avec $|x+y| \le |x|+|y|$.

> **Conclusion.** $(|x|+|y|)^2 - (x+y)^2 = \boxed{40}$.`,
    r`**Étape 1 — Faire apparaître $x-2$ dans $x+1$.**
On écrit $x+1 = (x-2) + 3$. L'inégalité triangulaire donne alors
$$|x+1| = |(x-2)+3| \le |x-2| + |3| = |x-2| + 3.$$

**Étape 2 — Utiliser la contrainte $|x-2| \le 3$.**
On obtient
$$|x+1| \le 3 + 3 = 6.$$
Ainsi $|x+1|$ ne peut pas dépasser $6$.

**Étape 3 — Vérifier que $6$ est atteint.**
La contrainte $|x-2| \le 3$ équivaut à $-3 \le x-2 \le 3$, soit $-1 \le x \le 5$. Pour $x = 5$, on a $|5-2| = 3 \le 3$ et $|5+1| = 6$. La valeur $6$ est donc bien la plus grande possible. (Remarque : $x = -1$ donne aussi $|x-2| = 3$ mais $|x+1| = 0$.)

> **Conclusion.** La plus grande valeur possible de $|x+1|$ est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler le critère du cours.**
Pour tous réels $x$ et $y$,
$$|x+y| = |x|+|y| \iff xy \ge 0.$$
L'affirmation A est donc vraie.

**Étape 2 — Établir le critère pour $|x-y|$.**
On a $|x-y| = |x|+|y|$ si et seulement si les carrés sont égaux :
$$(x-y)^2 = (|x|+|y|)^2 \iff x^2 - 2xy + y^2 = x^2 + 2|x||y| + y^2 \iff -xy = |xy| \iff xy \le 0.$$
L'affirmation B est donc vraie.

**Étape 3 — Strict et réfutation de D.**
Comme on a toujours $|x+y| \le |x|+|y|$, l'inégalité est stricte exactement lorsqu'il n'y a pas égalité, c'est-à-dire lorsque $xy < 0$. L'affirmation C est vraie. Enfin D est fausse : elle annonce l'égalité pour $|x-y|$ lorsque $xy \ge 0$, alors que le bon critère est $xy \le 0$ (par exemple $x = 1$, $y = 1$ : $|x-y| = 0 \neq 2 = |x|+|y|$).

> **Conclusion.** Les affirmations vraies sont la proposition A : « $|x+y| = |x|+|y| \iff xy \ge 0$ », la proposition B : « $|x-y| = |x|+|y| \iff xy \le 0$ » et la proposition C : « $|x+y| < |x|+|y| \iff xy < 0$ ».`,
    r`**Étape 1 — Traduire la première égalité.**
D'après le cours, $|x+y| = |x|+|y|$ équivaut à $xy \ge 0$.

**Étape 2 — Traduire la seconde égalité.**
De même, $|x-y| = |x|+|y|$ équivaut à $xy \le 0$ (en comparant les carrés, comme pour le critère de $|x+y|$).

**Étape 3 — Exiger les deux conditions.**
Les deux égalités ont lieu simultanément si et seulement si $xy \ge 0$ et $xy \le 0$, c'est-à-dire $xy = 0$. Vérifions la réciproque : si $x = 0$, alors $|x+y| = |y| = 0 + |y|$ et $|x-y| = |-y| = |y| = 0 + |y|$ ; le cas $y = 0$ est analogue.

**Étape 4 — Éliminer les autres propositions.**
A ne traduit que la première égalité ; B ne traduit que la seconde. D est suffisante mais pas nécessaire : avec $x = 0$ et $y = 5$, on a $xy = 0$ et les deux égalités sans avoir $x = y = 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $xy = 0$ ».`,
    r`**Étape 1 — Encadrer $x$.**
L'inégalité $|x-1| \le 2$ équivaut à $-2 \le x-1 \le 2$, donc, en ajoutant $1$ :
$$-1 \le x \le 3.$$
Sur cet intervalle, la plus grande valeur de $|x|$ est $3$, atteinte en $x = 3$ (en $x = -1$, $|x| = 1$).

**Étape 2 — Encadrer $y$.**
L'inégalité $|y+3| \le 1$ équivaut à $-1 \le y+3 \le 1$, donc, en retranchant $3$ :
$$-4 \le y \le -2.$$
Sur cet intervalle, $y$ est négatif, donc $|y| = -y$, et la plus grande valeur de $|y|$ est $4$, atteinte en $y = -4$.

**Étape 3 — Additionner et vérifier l'atteinte.**
Pour tous réels $x$ et $y$ vérifiant les contraintes, $|x| \le 3$ et $|y| \le 4$, donc $|x|+|y| \le 7$. La valeur $7$ est atteinte avec $x = 3$ et $y = -4$ : on a bien $|3-1| = 2 \le 2$, $|-4+3| = 1 \le 1$ et $|3| + |-4| = 3 + 4 = 7$.

> **Conclusion.** La plus grande valeur possible de $|x|+|y|$ est $\boxed{7}$.`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire par différence.**
On écrit $y = x - (x-y)$. Alors
$$|y| = |x - (x-y)| \le |x| + |x-y|.$$
C'est l'inégalité triangulaire appliquée à $x$ et à $-(x-y)$. Avec $|x| = 4$ et $|x-y| = 9$, on obtient
$$|y| \le 4 + 9 = 13.$$

**Étape 2 — Vérifier que $13$ est atteint.**
Prenons $x = 4$ et $y = 13$. Alors $|x| = 4$, $x - y = 4 - 13 = -9$, donc $|x-y| = 9$, et $|y| = 13$. Les deux contraintes sont bien respectées : la valeur $13$ est possible.

**Étape 3 — Éliminer les autres propositions.**
A correspond à $9 - 4 = 5$ : la valeur $5$ est possible (par exemple $x = 4$, $y = -5$ donne $|x-y| = 9$ et $|y| = 5$), mais ce n'est pas le maximum. B oublie la contribution de $|x|$. C dépasse la borne $13$ démontrée à l'étape 1 : la valeur $14$ est impossible. La plus grande valeur possible est donc $13$.

> **Conclusion.** La bonne réponse est la proposition D : « $13$ ».`,
  ],
  "2nde-reels-p4-s2": [
    r`**Étape 1 — Appliquer la définition de la distance.**
Pour tous réels $a$ et $b$, $d(a\,;\,b) = |b - a|$. Ici $a = -3$ et $b = 5$, donc
$$d(-3\,;\,5) = |5 - (-3)| = |5 + 3| = |8| = 8.$$

**Étape 2 — Éliminer les autres propositions.**
A donne $-8$, qui est négatif : une distance est toujours positive ou nulle. B donne $2 = |5 - 3|$, ce qui revient à oublier le signe de $-3$ dans la différence. D ne correspond à aucun calcul de distance.

**Étape 3 — Vérifier par la symétrie.**
On peut aussi calculer $d(5\,;\,-3) = |-3 - 5| = |-8| = 8$, ce qui redonne le même résultat.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Écrire la définition.**
La distance entre $a = 4$ et $b = -7$ est
$$d(4\,;\,-7) = |b - a| = |-7 - 4|.$$

**Étape 2 — Calculer.**
$$|-7 - 4| = |-11| = 11.$$
Ainsi $d(4\,;\,-7) = 11$.

**Étape 3 — Vérification par la symétrie et par l'ordre.**
On peut aussi écrire $d(4\,;\,-7) = |4 - (-7)| = |11| = 11$. Sur la droite réelle, de $-7$ à $4$ il y a $4 - (-7) = 11$ unités, ce qui confirme le résultat.

> **Conclusion.** $d(4\,;\,-7) = \boxed{11}$.`,
    r`**Étape 1 — Écrire les deux distances.**
Pour tous réels $a$ et $b$ :
$$d(a\,;\,b) = |b - a|, \qquad d(b\,;\,a) = |a - b|.$$

**Étape 2 — Utiliser la propriété $|-u| = |u|$.**
On a $a - b = -(b - a)$, donc, en posant $u = b - a$,
$$d(b\,;\,a) = |a - b| = |-(b - a)| = |b - a| = d(a\,;\,b).$$
La distance est donc symétrique.

**Étape 3 — Vérifier sur un exemple.**
Pour $a = 2$ et $b = -5$ : $d(2\,;\,-5) = |-5 - 2| = 7$ et $d(-5\,;\,2) = |2 - (-5)| = 7$. Les deux valeurs sont bien égales.

> **Conclusion.** La réponse est « vrai ».`,
    r`**Étape 1 — Traduire la condition.**
Par définition, $d(a\,;\,b) = |b - a|$. La condition $d(a\,;\,b) = 0$ s'écrit donc $|b - a| = 0$.

**Étape 2 — Utiliser la propriété de nullité de la valeur absolue.**
Un réel a une valeur absolue nulle si et seulement s'il est nul. Ainsi
$$|b - a| = 0 \iff b - a = 0 \iff a = b.$$

**Étape 3 — Éliminer les autres propositions.**
A est fausse : avec $a = 1$ et $b = -1$, on a $a = -b$ mais $d(a\,;\,b) = 2 \neq 0$. B est trop restrictive : $d(2\,;\,2) = 0$ sans que $a$ et $b$ soient nuls. C est l'inverse de la condition cherchée. D est la bonne condition.

> **Conclusion.** La bonne réponse est la proposition D : « $a = b$ ».`,
    r`**Étape 1 — Traduire la condition de distance.**
Un réel $x$ est à distance $5$ de $2$ si et seulement si
$$d(x\,;\,2) = 5 \iff |x - 2| = 5.$$

**Étape 2 — Résoudre l'équation.**
On a $x - 2 = 5$ ou $x - 2 = -5$, donc $x = 7$ ou $x = -3$.

**Étape 3 — Vérifier chaque valeur.**
- Pour $x = -3$ : $d(-3\,;\,2) = |2 - (-3)| = |5| = 5$.
- Pour $x = 7$ : $d(7\,;\,2) = |2 - 7| = |-5| = 5$.
- Pour $x = -7$ : $d(-7\,;\,2) = |2 + 7| = 9 \neq 5$.
- Pour $x = 12$ : $d(12\,;\,2) = |2 - 12| = 10 \neq 5$.

Les seuls réels convenables parmi les propositions sont donc $-3$ et $7$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-3$ » et la proposition B : « $7$ ».`,
    r`**Étape 1 — Appliquer la définition.**
Pour $a = -\frac{5}{3}$ et $b = \frac{1}{3}$,
$$d\left(-\frac{5}{3}\,;\,\frac{1}{3}\right) = \left|b - a\right| = \left|\frac{1}{3} - \left(-\frac{5}{3}\right)\right|.$$

**Étape 2 — Calculer.**
$$\frac{1}{3} - \left(-\frac{5}{3}\right) = \frac{1}{3} + \frac{5}{3} = \frac{6}{3} = 2,$$
donc la distance vaut $|2| = 2$.

**Étape 3 — Vérifier par la symétrie.**
En sens inverse : $\left|-\frac{5}{3} - \frac{1}{3}\right| = \left|-\frac{6}{3}\right| = |-2| = 2$. On obtient bien le même résultat, positif.

> **Conclusion.** $d\left(-\dfrac{5}{3}\,;\,\dfrac{1}{3}\right) = \boxed{2}$.`,
    r`**Étape 1 — Traduire la condition.**
Par définition de la distance,
$$d(x\,;\,2) \le 3 \iff |x - 2| \le 3.$$

**Étape 2 — Appliquer l'équivalence du cours.**
Pour $r = 3 \ge 0$, $|x - 2| \le 3$ équivaut à
$$-3 \le x - 2 \le 3.$$
En ajoutant $2$ à chaque membre, on obtient $-1 \le x \le 5$.

**Étape 3 — Conclure et éliminer les distracteurs.**
L'ensemble cherché est l'intervalle fermé $[-1\,;\,5]$. Le distracteur B inverse les bornes, C confond le rayon avec une borne, et D correspond à l'inéquation $d(x\,;\,2) \ge 3$.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,5]$ ».`,
    r`**Étape 1 — Traduire la condition.**
On a $d(x\,;\,4) \le 1 \iff |x - 4| \le 1$.

**Étape 2 — Résoudre l'inéquation.**
$$|x - 4| \le 1 \iff -1 \le x - 4 \le 1 \iff 3 \le x \le 5.$$
Les réels solutions sont donc tous les réels de l'intervalle $[3\,;\,5]$.

**Étape 3 — Compter les entiers.**
Les entiers relatifs appartenant à $[3\,;\,5]$ sont $3$, $4$ et $5$, soit $3$ entiers. On vérifie : $d(3\,;\,4) = 1$, $d(4\,;\,4) = 0$, $d(5\,;\,4) = 1$, tandis que $d(2\,;\,4) = 2 > 1$ et $d(6\,;\,4) = 2 > 1$.

> **Conclusion.** Il y a $\boxed{3}$ entiers relatifs $x$ tels que $d(x\,;\,4) \le 1$.`,
    r`**Étape 1 — Écrire la distance en valeur absolue.**
$x$ est à distance au plus $4$ de $-1$ signifie $d(x\,;\,-1) \le 4$. Or
$$d(x\,;\,-1) = |-1 - x| = |x + 1|.$$

**Étape 2 — Écrire l'inéquation.**
La condition devient donc $|x + 1| \le 4$. L'intervalle correspondant est $[-1 - 4\,;\,-1 + 4] = [-5\,;\,3]$.

**Étape 3 — Éliminer les autres propositions.**
A place le centre en $-4$ avec un rayon $1$, ce qui n'a pas le bon sens. C correspond à un centre égal à $1$ et non à $-1$. D utilise « au moins » au lieu de « au plus ». Seule B traduit correctement la phrase.

> **Conclusion.** La bonne réponse est la proposition B : « $|x+1| \le 4$ ».`,
    r`**Étape 1 — Appliquer l'inégalité triangulaire pour la distance.**
Pour tous réels $a$, $b$ et $c$, le cours donne
$$d(a\,;\,c) \le d(a\,;\,b) + d(b\,;\,c).$$
Avec les données, $d(a\,;\,c) \le 6 + 5 = 11$.

**Étape 2 — Montrer que $11$ est atteignable.**
Prenons $a = 0$, $b = 6$ et $c = 11$. Alors $d(a\,;\,b) = |6 - 0| = 6$, $d(b\,;\,c) = |11 - 6| = 5$ et
$$d(a\,;\,c) = |11 - 0| = 11.$$
La borne $11$ est donc bien atteinte.

**Étape 3 — Conclure.**
La plus grande valeur possible de $d(a\,;\,c)$ est donc $11$, obtenue lorsque $b$ est situé entre $a$ et $c$ sur la droite réelle.

> **Conclusion.** La plus grande valeur possible de $d(a\,;\,c)$ est $\boxed{11}$.`,
    r`**Étape 1 — Traduire l'équation.**
L'équation $d(x\,;\,-1) = 6$ s'écrit
$$|x - (-1)| = 6 \iff |x + 1| = 6.$$

**Étape 2 — Résoudre.**
On a $x + 1 = 6$ ou $x + 1 = -6$, donc
$$x = 5 \quad\text{ou}\quad x = -7.$$

**Étape 3 — Vérifier et choisir la plus petite solution.**
Pour $x = 5$ : $d(5\,;\,-1) = |-1 - 5| = |-6| = 6$. Pour $x = -7$ : $d(-7\,;\,-1) = |-1 + 7| = |6| = 6$. Les deux valeurs conviennent ; la plus petite est $-7$.

> **Conclusion.** La plus petite solution est $\boxed{-7}$.`,
    r`**Étape 1 — Traduire l'inégalité.**
On a
$$d(x\,;\,1) \ge 3 \iff |x - 1| \ge 3.$$

**Étape 2 — Appliquer l'équivalence du cours.**
Pour $r = 3 \ge 0$, $|x - 1| \ge 3$ équivaut à
$$x - 1 \le -3 \quad\text{ou}\quad x - 1 \ge 3,$$
c'est-à-dire $x \le -2$ ou $x \ge 4$.

**Étape 3 — Écrire l'ensemble solution.**
L'ensemble des réels solutions est donc
$$]-\infty\,;\,-2] \cup [4\,;\,+\infty[.$$
On vérifie que $x = 0$ n'est pas solution ($d(0\,;\,1) = 1 < 3$) et que $x = 4$ l'est ($d(4\,;\,1) = 3$). Les distracteurs A et D oublient une partie des solutions, C correspond à l'inégalité $d(x\,;\,1) \le 3$.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-2] \cup [4\,;\,+\infty[$ ».`,
    r`**Étape 1 — Traduire l'inégalité stricte.**
On a
$$d(x\,;\,-1) < 4 \iff |x + 1| < 4.$$

**Étape 2 — Résoudre.**
$$|x + 1| < 4 \iff -4 < x + 1 < 4 \iff -5 < x < 3.$$
L'ensemble des solutions est donc l'intervalle ouvert $]-5\,;\,3[$.

**Étape 3 — Compter les entiers.**
Les entiers strictement compris entre $-5$ et $3$ sont $-4$, $-3$, $-2$, $-1$, $0$, $1$ et $2$, soit $7$ entiers. Les bornes $-5$ et $3$ ne conviennent pas car les inégalités sont strictes : $d(-5\,;\,-1) = 4$ et $d(3\,;\,-1) = 4$.

> **Conclusion.** La bonne réponse est la proposition C : « $7$ ».`,
    r`**Étape 1 — Traduire la première condition.**
$d(x\,;\,4) \le 2$ équivaut à $|x - 4| \le 2$, soit $-2 \le x - 4 \le 2$, donc
$$2 \le x \le 6.$$

**Étape 2 — Traduire la seconde condition.**
$d(x\,;\,8) \le 2$ équivaut à $|x - 8| \le 2$, soit $-2 \le x - 8 \le 2$, donc
$$6 \le x \le 10.$$

**Étape 3 — Prendre l'intersection.**
Les réels vérifiant les deux conditions sont ceux de $[2\,;\,6] \cap [6\,;\,10] = \{6\}$. Il y a donc un unique réel solution : $x = 6$. On vérifie : $d(6\,;\,4) = 2 \le 2$ et $d(6\,;\,8) = 2 \le 2$.

> **Conclusion.** L'unique réel solution est $\boxed{6}$.`,
    r`**Étape 1 — Calculer les trois distances.**
- $d(a\,;\,b) = d(1\,;\,5) = |5 - 1| = 4$.
- $d(b\,;\,c) = d(5\,;\,-2) = |-2 - 5| = |-7| = 7$.
- $d(a\,;\,c) = d(1\,;\,-2) = |-2 - 1| = |-3| = 3$.

Les propositions A, B et C sont donc vraies.

**Étape 2 — Tester la dernière égalité.**
On a $d(a\,;\,b) + d(b\,;\,c) = 4 + 7 = 11$, tandis que $d(a\,;\,c) = 3$. L'égalité $3 = 11$ est fausse : la proposition D est fausse. On a seulement l'inégalité triangulaire $d(a\,;\,c) = 3 \le 11$.

**Étape 3 — Conclure.**
Les égalités vraies sont celles des propositions A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $d(a\,;\,b) = 4$ », la proposition B : « $d(b\,;\,c) = 7$ » et la proposition C : « $d(a\,;\,c) = 3$ ».`,
    r`**Étape 1 — Traduire la première condition en intervalle.**
$d(x\,;\,2) \le 5 \iff |x - 2| \le 5 \iff -5 \le x - 2 \le 5$, donc
$$-3 \le x \le 7.$$
Le premier ensemble est $I_1 = [-3\,;\,7]$.

**Étape 2 — Traduire la seconde condition en intervalle.**
$d(x\,;\,6) \le 3 \iff |x - 6| \le 3 \iff -3 \le x - 6 \le 3$, donc
$$3 \le x \le 9.$$
Le second ensemble est $I_2 = [3\,;\,9]$.

**Étape 3 — Intersecter et calculer la longueur.**
L'ensemble des réels vérifiant les deux conditions est
$$I_1 \cap I_2 = [-3\,;\,7] \cap [3\,;\,9] = [3\,;\,7].$$
Sa longueur est $7 - 3 = 4$.

> **Conclusion.** La longueur de cet ensemble est $\boxed{4}$.`,
    r`**Étape 1 — Rappeler la bonne inégalité.**
Pour tous réels $a$, $b$ et $c$, l'inégalité triangulaire pour la distance s'écrit
$$d(a\,;\,c) \le d(a\,;\,b) + d(b\,;\,c).$$
L'égalité n'est donc pas vraie en général : l'affirmation de l'élève est fausse.

**Étape 2 — Donner un contre-exemple.**
Prenons $a = 0$, $b = 1$ et $c = -3$. Alors
$$d(a\,;\,c) = |-3 - 0| = 3, \qquad d(a\,;\,b) + d(b\,;\,c) = |1 - 0| + |-3 - 1| = 1 + 4 = 5.$$
On a $3 \neq 5$ : l'égalité est bien fausse en général.

**Étape 3 — Éliminer les autres propositions.**
A est faux car la symétrie ne donne pas cette égalité. C renverse le sens de l'inégalité. D est faux : l'égalité peut avoir lieu sans que $a = b = c$, par exemple pour $a = 0$, $b = 1$, $c = 3$ (on a alors $d(a\,;\,c) = 3 = 1 + 2$).

> **Conclusion.** La bonne réponse est la proposition B : « C'est faux en général : on a seulement $d(a\,;\,c) \le d(a\,;\,b) + d(b\,;\,c)$. ».`,
    r`**Étape 1 — Raisonner par l'absurde.**
Supposons qu'il existe un réel $x$ tel que $d(x\,;\,a) \le 2$ et $d(x\,;\,b) \le 2$. D'après l'inégalité triangulaire appliquée aux points $a$, $x$ et $b$ :
$$d(a\,;\,b) \le d(a\,;\,x) + d(x\,;\,b).$$

**Étape 2 — Utiliser la symétrie et les hypothèses.**
On a $d(a\,;\,x) = d(x\,;\,a) \le 2$ et $d(x\,;\,b) \le 2$, donc
$$d(a\,;\,b) \le 2 + 2 = 4.$$
Or on sait que $d(a\,;\,b) = 10$. On obtient $10 \le 4$, ce qui est absurde.

**Étape 3 — Conclure.**
Aucun réel $x$ ne vérifie les deux conditions à la fois : l'ensemble des solutions est vide. Il y a donc $0$ réel solution.

> **Conclusion.** Il y a $\boxed{0}$ réel $x$ vérifiant les deux inégalités.`,
    r`**Étape 1 — Traduire l'équation avec des valeurs absolues.**
L'équation $d(x\,;\,1) = 2\,d(x\,;\,4)$ s'écrit
$$|x - 1| = 2|x - 4|.$$

**Étape 2 — Élever au carré et résoudre.**
Les deux membres sont positifs ou nuls. Comme $|u|^2 = u^2$, l'équation équivaut à
$$(x - 1)^2 = 4(x - 4)^2.$$
En développant :
$$x^2 - 2x + 1 = 4(x^2 - 8x + 16) = 4x^2 - 32x + 64.$$
On regroupe tout dans le membre de droite :
$$0 = 3x^2 - 30x + 63 = 3(x^2 - 10x + 21).$$
Or $x^2 - 10x + 21 = (x - 3)(x - 7)$, donc les solutions sont $x = 3$ et $x = 7$.

**Étape 3 — Vérifier et choisir la plus petite.**
- Pour $x = 3$ : $d(3\,;\,1) = |1 - 3| = 2$ et $2\,d(3\,;\,4) = 2 \times |4 - 3| = 2$. Égalité vérifiée.
- Pour $x = 7$ : $d(7\,;\,1) = |1 - 7| = 6$ et $2\,d(7\,;\,4) = 2 \times |4 - 7| = 6$. Égalité vérifiée.

La plus petite solution est donc $3$.

> **Conclusion.** La plus petite solution de l'équation est $\boxed{3}$.`,
    r`**Étape 1 — Étudier $f(x)$ selon la position de $x$.**
On a $f(x) = d(x\,;\,3) + d(x\,;\,8) = |x - 3| + |x - 8|$.
- Si $x \le 3$ : $f(x) = (3 - x) + (8 - x) = 11 - 2x \ge 11 - 6 = 5$.
- Si $3 \le x \le 8$ : $f(x) = (x - 3) + (8 - x) = 5$.
- Si $x \ge 8$ : $f(x) = (x - 3) + (x - 8) = 2x - 11 \ge 16 - 11 = 5$.

**Étape 2 — Identifier la valeur minimale et les réels qui l'atteignent.**
La fonction $f$ atteint donc sa valeur minimale $5$ exactement pour les réels $x$ de l'intervalle $[3\,;\,8]$. C'est cohérent avec l'inégalité triangulaire : $d(x\,;\,3) + d(x\,;\,8) \ge d(3\,;\,8) = 5$.

**Étape 3 — Compter les entiers.**
Les entiers de $[3\,;\,8]$ sont $3$, $4$, $5$, $6$, $7$ et $8$, soit $6$ entiers. Pour $x = 2$, $f(2) = 1 + 6 = 7 > 5$ ; pour $x = 9$, $f(9) = 6 + 1 = 7 > 5$.

> **Conclusion.** La fonction $f$ atteint sa valeur minimale pour $\boxed{6}$ entiers $x$.`,
  ],
  "2nde-reels-p5-s0": [
    r`**Étape 1 — Reconnaître la forme $|x - a| = r$.**
L'équation $|x - 3| = 2$ est de la forme $|x - a| = r$ avec $a = 3$ et $r = 2$. Comme $r > 0$, elle admet deux solutions : $x = a - r$ ou $x = a + r$.

**Étape 2 — Calculer les solutions.**
On obtient $x = 3 - 2 = 1$ ou $x = 3 + 2 = 5$. L'ensemble des solutions est donc $S = \{1\,;\,5\}$.

**Étape 3 — Éliminer les autres propositions.**
A et D comportent $-1$, qui ne convient pas : $|-1 - 3| = 4 \neq 2$. B comporte $-5$ : $|-5 - 3| = 8 \neq 2$. Seule la proposition C donne les deux solutions correctes (on vérifie $|1 - 3| = 2$ et $|5 - 3| = 2$).

> **Conclusion.** La bonne réponse est la proposition C : « $\{1\,;\,5\}$ ».`,
    r`**Étape 1 — Appliquer la règle du cours.**
L'équation $|x - 4| = 7$ a pour centre $a = 4$ et pour rayon $r = 7 > 0$. Ses solutions sont $x = 4 - 7$ et $x = 4 + 7$.

**Étape 2 — Calculer.**
On obtient $x = -3$ ou $x = 11$. L'ensemble des solutions est $S = \{-3\,;\,11\}$.

**Étape 3 — Vérifier et choisir la plus grande.**
$|-3 - 4| = |-7| = 7$ et $|11 - 4| = |7| = 7$. La plus grande des deux solutions est $11$.

> **Conclusion.** La réponse est $\boxed{11}$.`,
    r`**Étape 1 — Se rappeler le signe d'une valeur absolue.**
Pour tout réel $X$, la valeur absolue $|X|$ est positive ou nulle : $|X| \ge 0$. Elle ne peut donc jamais être égale à un nombre strictement négatif.

**Étape 2 — Appliquer à l'équation.**
Ici $|x - 2| = -3$. Le membre de gauche est une valeur absolue, donc positif ou nul, tandis que le membre de droite vaut $-3 < 0$. L'égalité est impossible pour tout réel $x$.

**Étape 3 — Conclure.**
L'ensemble des solutions est vide : l'équation n'admet aucune solution réelle.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Reconnaître le centre.**
On écrit $x + 5 = x - (-5)$, donc $|x + 5| = |x - (-5)|$ : le centre est $a = -5$, et non $5$.

**Étape 2 — Résoudre le cas $r = 0$.**
Ici $r = 0$. Or $|x - a| = 0$ équivaut à $x - a = 0$, donc à $x = a$. On obtient $x = -5$. L'ensemble des solutions est $S = \{-5\}$.

**Étape 3 — Éliminer les autres propositions.**
A est faux puisque $-5$ est solution : $|-5 + 5| = 0$. C et D proposent $5$, mais $|5 + 5| = 10 \neq 0$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-5\}$ ».`,
    r`**Étape 1 — Identifier le cas du cours.**
L'équation $|x - 1| = 6$ est de la forme $|x - a| = r$ avec $a = 1$ et $r = 6 > 0$. D'après le cours, elle admet exactement deux solutions distinctes : $a - r$ et $a + r$.

**Étape 2 — Calculer les deux solutions.**
$x = 1 - 6 = -5$ ou $x = 1 + 6 = 7$. L'ensemble des solutions est $S = \{-5\,;\,7\}$.

**Étape 3 — Vérifier.**
$|-5 - 1| = |-6| = 6$ et $|7 - 1| = |6| = 6$. Les deux solutions sont distinctes, il y en a donc $2$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Identifier le centre.**
On a $|x + 2| = |x - (-2)|$ : le centre est $a = -2$. Le rayon est $r = 5 > 0$.

**Étape 2 — Calculer les solutions.**
Les solutions sont $x = a - r = -2 - 5 = -7$ et $x = a + r = -2 + 5 = 3$. Donc $S = \{-7\,;\,3\}$.

**Étape 3 — Éliminer les autres propositions.**
A propose $-3$ et $7$ : $|-3 + 2| = 1 \neq 5$. B propose $-7$ et $-3$ : $-3$ ne convient pas. C propose $3$ et $7$ : $|7 + 2| = 9 \neq 5$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\{-7\,;\,3\}$ ».`,
    r`**Étape 1 — Se ramener à $|x - a|$.**
Pour tout réel $x$, $|5 - x| = |-(x - 5)| = |x - 5|$. L'équation s'écrit donc $|x - 5| = 3$, avec pour centre $a = 5$ et pour rayon $r = 3$.

**Étape 2 — Calculer les solutions.**
Les solutions sont $x = 5 - 3 = 2$ et $x = 5 + 3 = 8$. On vérifie : $|5 - 2| = 3$ et $|5 - 8| = 3$.

**Étape 3 — Calculer la somme.**
$2 + 8 = 10$. On remarque que la somme des deux solutions vaut toujours $2a = 10$.

> **Conclusion.** La réponse est $\boxed{10}$.`,
    r`**Étape 1 — Traduire la valeur absolue en deux égalités.**
$|2x - 1| = 5$ équivaut à $2x - 1 = 5$ ou $2x - 1 = -5$, car $|X| = 5 \iff X = 5$ ou $X = -5$.

**Étape 2 — Résoudre chaque équation.**
Premier cas : $2x - 1 = 5$, donc $2x = 6$ et $x = 3$. Second cas : $2x - 1 = -5$, donc $2x = -4$ et $x = -2$. L'ensemble des solutions est $S = \{-2\,;\,3\}$.

**Étape 3 — Éliminer les autres propositions.**
A, C et D contiennent $-3$ ou $2$ : pour $x = -3$, $|2(-3) - 1| = 7 \neq 5$ ; pour $x = 2$, $|2(2) - 1| = 3 \neq 5$. Seule la proposition B donne les deux solutions correctes.

> **Conclusion.** La bonne réponse est la proposition B : « $\{-2\,;\,3\}$ ».`,
    r`**Étape 1 — Utiliser le signe de la valeur absolue.**
Pour tout réel $X$, on a $|X| \ge 0$. Une valeur absolue ne peut donc pas être strictement négative.

**Étape 2 — Appliquer au cas $r < 0$.**
L'équation $|x - a| = r$ demande qu'une quantité positive ou nulle soit égale à un nombre strictement négatif. C'est impossible, quel que soit le réel $x$. L'ensemble des solutions est donc l'ensemble vide.

**Étape 3 — Conclure.**
Le mot attendu pour désigner cet ensemble est « vide ».

> **Conclusion.** La réponse est « vide ».`,
    r`**Étape 1 — Écrire les deux cas.**
$\left|\frac{x}{2} - 1\right| = 3$ équivaut à $\frac{x}{2} - 1 = 3$ ou $\frac{x}{2} - 1 = -3$.

**Étape 2 — Résoudre chaque cas.**
Si $\frac{x}{2} - 1 = 3$, alors $\frac{x}{2} = 4$, donc $x = 8$. Si $\frac{x}{2} - 1 = -3$, alors $\frac{x}{2} = -2$, donc $x = -4$. Les solutions sont $-4$ et $8$.

**Étape 3 — Vérifier et choisir la plus petite.**
Pour $x = -4$ : $\frac{-4}{2} - 1 = -2 - 1 = -3$, de valeur absolue $3$. Pour $x = 8$ : $\frac{8}{2} - 1 = 4 - 1 = 3$, de valeur absolue $3$. La plus petite solution est $-4$.

> **Conclusion.** La réponse est $\boxed{-4}$.`,
    r`**Étape 1 — Discuter suivant le signe de $r$.**
L'équation $|x - 3| = r$ est du type $|x - a| = r$ avec $a = 3$.
- Si $r > 0$, elle admet deux solutions distinctes $3 - r$ et $3 + r$.
- Si $r = 0$, elle équivaut à $|x - 3| = 0$, donc à $x = 3$ : une unique solution.
- Si $r < 0$, elle n'admet aucune solution.

**Étape 2 — Répondre à la question.**
L'équation admet une unique solution exactement lorsque $r = 0$. C'est la proposition D.

**Étape 3 — Éliminer les autres propositions.**
Pour $r = 1$ et $r = 3$, on est dans le cas $r > 0$ : deux solutions. Pour $r = -2$, aucune solution. Seule la valeur $r = 0$ convient.

> **Conclusion.** La bonne réponse est la proposition D : « $r = 0$ ».`,
    r`**Étape 1 — Tester la proposition A.**
$|x - 2| = 4 \iff x - 2 = 4$ ou $x - 2 = -4 \iff x = 6$ ou $x = -2$. L'ensemble des solutions est bien $\{-2\,;\,6\}$. A est vraie.

**Étape 2 — Tester B et C.**
B : $|x + 2| = 4 \iff x + 2 = 4$ ou $x + 2 = -4 \iff x = 2$ ou $x = -6$. Ce n'est pas le bon ensemble. C : $|x - 2| = 8 \iff x = 10$ ou $x = -6$, ce n'est pas le bon ensemble non plus.

**Étape 3 — Tester D.**
$|2x - 4| = 8 \iff 2x - 4 = 8$ ou $2x - 4 = -8 \iff 2x = 12$ ou $2x = -4 \iff x = 6$ ou $x = -2$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x - 2| = 4$ » et la proposition D : « $|2x - 4| = 8$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$\left|\frac{x}{3} + 2\right| = 4$ équivaut à $\frac{x}{3} + 2 = 4$ ou $\frac{x}{3} + 2 = -4$.

**Étape 2 — Résoudre chaque cas.**
Premier cas : $\frac{x}{3} = 2$, donc $x = 6$. Second cas : $\frac{x}{3} = -6$, donc $x = -18$. Les solutions sont $6$ et $-18$.

**Étape 3 — Calculer le produit et vérifier.**
$6 \times (-18) = -108$. On vérifie : $\frac{6}{3} + 2 = 2 + 2 = 4$ et $\frac{-18}{3} + 2 = -6 + 2 = -4$, donc les deux valeurs conviennent.

> **Conclusion.** La réponse est $\boxed{-108}$.`,
    r`**Étape 1 — Traduire la distance en valeur absolue.**
Le point $M$ d'abscisse $x$ et le point $A$ d'abscisse $-4$ sont à distance $AM = |x - (-4)| = |x + 4|$. On résout donc $|x + 4| = 3$.

**Étape 2 — Résoudre l'équation.**
Le centre est $-4$ et le rayon vaut $3$. Les solutions sont $x = -4 - 3 = -7$ et $x = -4 + 3 = -1$.

**Étape 3 — Éliminer les autres propositions.**
$M(-7)$ vérifie $AM = |-7 - (-4)| = 3$ et $M(-1)$ vérifie $AM = |-1 - (-4)| = 3$. Les abscisses sont donc $-7$ et $-1$, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $-7$ et $-1$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$|2 - 5x| = 7$ équivaut à $2 - 5x = 7$ ou $2 - 5x = -7$.

**Étape 2 — Résoudre chaque équation.**
Premier cas : $2 - 5x = 7$, donc $-5x = 5$ et $x = -1$. Second cas : $2 - 5x = -7$, donc $-5x = -9$ et $x = \frac{9}{5} = 1{,}8$.

**Étape 3 — Vérifier et choisir la plus grande.**
Pour $x = -1$ : $|2 - 5(-1)| = |2 + 5| = 7$. Pour $x = 1{,}8$ : $|2 - 5 \times 1{,}8| = |2 - 9| = 7$. La plus grande solution est $1{,}8$.

> **Conclusion.** La réponse est $\boxed{1{,}8}$.`,
    r`**Étape 1 — Exprimer les deux solutions.**
Comme $m > 0$, l'équation $|x - 2| = m$ admet deux solutions : $x_1 = 2 - m$ et $x_2 = 2 + m$. On a bien $x_1 < x_2$.

**Étape 2 — Écrire l'écart.**
L'écart entre les deux solutions est $x_2 - x_1 = (2 + m) - (2 - m) = 2m$. L'énoncé impose que cet écart vaut $10$.

**Étape 3 — Résoudre et vérifier.**
$2m = 10$ donne $m = 5$. Les solutions sont alors $2 - 5 = -3$ et $2 + 5 = 7$, dont l'écart est $7 - (-3) = 10$. La valeur $m = 5$ convient.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Discuter suivant le signe de $r$.**
L'équation $|x + 1| = r$ s'écrit $|x - (-1)| = r$, avec pour centre $a = -1$.
- Si $r < 0$ : aucune solution.
- Si $r = 0$ : une seule solution, $x = -1$.
- Si $r > 0$ : deux solutions distinctes, $x = -1 - r$ et $x = -1 + r$.

**Étape 2 — Conclure.**
L'équation admet exactement deux solutions distinctes si et seulement si $r > 0$. C'est la proposition C. Les propositions A et B oublient le cas $r > 0$ ou imposent $r = 0$, et D inclut $r = 0$ qui ne donne qu'une seule solution.

**Étape 3 — Vérifier sur un exemple.**
Pour $r = 2 > 0$, les solutions sont $-3$ et $1$, bien distinctes : $|{-3} + 1| = 2$ et $|1 + 1| = 2$.

> **Conclusion.** La bonne réponse est la proposition C : « $r > 0$ ».`,
    r`**Étape 1 — Tester A et B.**
A : une valeur absolue est toujours positive ou nulle, elle ne peut pas valoir $-1$ : l'équation n'a aucune solution. A est vraie. B : $|x + 3| = 0 \iff x + 3 = 0 \iff x = -3$, et non $3$. B est fausse.

**Étape 2 — Tester C.**
$|2x - 6| = 4 \iff 2x - 6 = 4$ ou $2x - 6 = -4 \iff 2x = 10$ ou $2x = 2 \iff x = 5$ ou $x = 1$. C est vraie.

**Étape 3 — Tester D.**
$|3 - x| = 2 \iff 3 - x = 2$ ou $3 - x = -2 \iff x = 1$ ou $x = 5$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'équation $|x - 4| = -1$ n'a aucune solution », la proposition C : « L'équation $|2x - 6| = 4$ a pour solutions $x = 1$ et $x = 5$ » et la proposition D : « L'équation $|3 - x| = 2$ a pour solutions $x = 1$ et $x = 5$ ».`,
    r`**Étape 1 — Interpréter en termes de distance.**
$|x - 2|$ est la distance de $x$ à $2$, et $|x + 4| = |x - (-4)|$ est la distance de $x$ à $-4$. L'égalité $|x - 2| = |x + 4|$ signifie donc que $x$ est à égale distance de $2$ et de $-4$.

**Étape 2 — Trouver ce point.**
Sur la droite graduée, l'unique point à égale distance de deux points est le milieu du segment qui les joint. Son abscisse est $\frac{2 + (-4)}{2} = \frac{-2}{2} = -1$.

**Étape 3 — Vérifier algébriquement.**
$|-1 - 2| = |-3| = 3$ et $|-1 + 4| = |3| = 3$. L'égalité est bien vérifiée pour $x = -1$.

> **Conclusion.** La réponse est $\boxed{-1}$.`,
    r`**Étape 1 — Exprimer la somme des solutions.**
Comme $r > 0$, l'équation $|x - 5| = r$ admet deux solutions : $x_1 = 5 - r$ et $x_2 = 5 + r$.

**Étape 2 — Calculer la somme.**
La somme vaut $x_1 + x_2 = (5 - r) + (5 + r) = 10$. Les termes $-r$ et $+r$ s'annulent : la somme vaut $10$ pour tout réel $r > 0$, indépendamment de $r$.

**Étape 3 — Éliminer les autres propositions.**
A est exclu car $r > 0$ ; de plus $r = 0$ ne donne pas deux solutions. B est faux puisque le calcul montre que tout $r > 0$ convient. C est faux : la somme vaut $10$ même pour $r = 1$ ou $r = 3$, pas seulement pour $r = 10$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « tout réel $r > 0$ ».`,
  ],
  "2nde-reels-p5-s1": [
    r`**Étape 1 — Appliquer la règle du cours.**
Pour $r \ge 0$, $|x - a| \le r$ équivaut à $a - r \le x \le a + r$. Ici $a = 2$ et $r = 3 \ge 0$.

**Étape 2 — Encadrer $x$.**
On obtient $2 - 3 \le x \le 2 + 3$, c'est-à-dire $-1 \le x \le 5$. L'ensemble des solutions est donc l'intervalle fermé $S = [-1\,;\,5]$.

**Étape 3 — Éliminer les autres propositions.**
A et D ne sont pas centrés en $2$ : par exemple $x = 0$ vérifie $|0 - 2| = 2 \le 3$ mais n'appartient pas à $[-5\,;\,1]$ ni à $[-3\,;\,3]$. C exclut les bornes alors que l'inégalité est large : $x = 5$ donne $|5 - 2| = 3 \le 3$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[-1\,;\,5]$ ».`,
    r`**Étape 1 — Traduire l'inéquation.**
$|x - 4| \le 2$ signifie que la distance de $x$ à $4$ est inférieure ou égale à $2$. Donc $4 - 2 \le x \le 4 + 2$.

**Étape 2 — Écrire l'intervalle solution.**
On obtient $2 \le x \le 6$, soit $S = [2\,;\,6]$.

**Étape 3 — Lire la borne supérieure.**
La borne supérieure de l'intervalle $[2\,;\,6]$ est $6$. On vérifie que $x = 6$ est solution : $|6 - 4| = 2 \le 2$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Utiliser le signe de la valeur absolue.**
Pour tout réel $X$, on a $|X| \ge 0$. Une valeur absolue ne peut donc jamais être inférieure ou égale à un nombre strictement négatif.

**Étape 2 — Appliquer à l'inéquation.**
Ici $|x - 3| \le -2$. Le membre de gauche est positif ou nul, le membre de droite vaut $-2 < 0$. L'inégalité n'est jamais vérifiée, quel que soit $x$.

**Étape 3 — Conclure.**
L'ensemble des solutions est vide : l'inéquation n'admet aucune solution réelle.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Écrire la valeur absolue comme une distance.**
$|x| = |x - 0|$ est la distance de $x$ à $0$. L'inéquation $|x| \le 5$ signifie donc que la distance de $x$ à $0$ est au plus $5$.

**Étape 2 — Encadrer $x$.**
Cela équivaut à $-5 \le x \le 5$, c'est-à-dire $x \in [-5\,;\,5]$.

**Étape 3 — Éliminer les autres propositions.**
A et D ne gardent qu'une moitié de l'intervalle. B exclut les bornes $-5$ et $5$, or $|-5| = |5| = 5 \le 5$ : l'inégalité étant large, les bornes sont incluses. Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[-5\,;\,5]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|x - 1| \le 4$ équivaut à $1 - 4 \le x \le 1 + 4$, soit $-3 \le x \le 5$. L'ensemble des solutions est $[-3\,;\,5]$.

**Étape 2 — Lister les entiers relatifs solutions.**
Les entiers compris entre $-3$ et $5$ sont $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$, $4$ et $5$.

**Étape 3 — Compter et vérifier.**
Il y en a $9$. On peut aussi calculer $5 - (-3) + 1 = 9$. Vérification aux bornes : $|-3 - 1| = 4$ et $|5 - 1| = 4$, les bornes conviennent bien.

> **Conclusion.** La réponse est $\boxed{9}$.`,
    r`**Étape 1 — Repérer le centre.**
On a $|x + 2| = |x - (-2)|$, donc le centre est $a = -2$ et non $2$. Le rayon est $r = 3 > 0$.

**Étape 2 — Encadrer $x$.**
L'inéquation stricte $|x + 2| < 3$ équivaut à $-3 < x + 2 < 3$. En retranchant $2$ à chaque membre : $-5 < x < 1$. L'ensemble des solutions est l'intervalle ouvert $S = ]-5\,;\,1[$.

**Étape 3 — Éliminer les autres propositions.**
A et C sont centrées en $1$ ou $3$. B est fermé : elle contient $-5$ et $1$, or $|1 + 2| = 3$ n'est pas strictement inférieur à $3$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]-5\,;\,1[$ ».`,
    r`**Étape 1 — Encadrer l'expression $2x - 1$.**
$|2x - 1| \le 5$ équivaut à $-5 \le 2x - 1 \le 5$.

**Étape 2 — Isoler $x$.**
On ajoute $1$ à chaque membre : $-4 \le 2x \le 6$. Puis on divise par $2 > 0$, sans changer le sens des inégalités : $-2 \le x \le 3$. Donc $S = [-2\,;\,3]$.

**Étape 3 — Éliminer les autres propositions.**
A, C et D donnent de mauvaises bornes. On vérifie : pour $x = -2$, $|2(-2) - 1| = |-5| = 5 \le 5$ ; pour $x = 3$, $|2(3) - 1| = 5 \le 5$. Les bornes sont incluses, donc B est correcte et C (intervalle ouvert à droite) est fausse.

> **Conclusion.** La bonne réponse est la proposition B : « $[-2\,;\,3]$ ».`,
    r`**Étape 1 — Se ramener à $|x - a|$.**
Pour tout réel $x$, $|3 - x| = |-(x - 3)| = |x - 3|$. L'inéquation $|3 - x| \le 1$ s'écrit donc $|x - 3| \le 1$ : le centre est $a = 3$ et le rayon vaut $r = 1 \ge 0$.

**Étape 2 — Encadrer $x$.**
La règle du cours donne $3 - 1 \le x \le 3 + 1$, soit $2 \le x \le 4$. L'ensemble des solutions est l'intervalle fermé $S = [2\,;\,4]$.

**Étape 3 — Lire la borne inférieure et vérifier.**
La borne inférieure de $[2\,;\,4]$ est $2$. On vérifie aux bornes : $|3 - 2| = |1| = 1 \le 1$ et $|3 - 4| = |-1| = 1 \le 1$. Pour $x = 1$, on aurait $|3 - 1| = 2 > 1$, donc $1$ n'est pas solution.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le signe de la valeur absolue.**
Pour tout réel $X$, $|X| \ge 0$. Une valeur absolue ne peut donc pas être strictement négative.

**Étape 2 — Appliquer à l'inéquation.**
Ici $|x - 5| < 0$ demanderait qu'une quantité positive ou nulle soit strictement négative, ce qui est impossible pour tout réel $x$.

**Étape 3 — Conclure.**
L'ensemble des solutions est vide : l'inéquation n'admet aucune solution.

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Comparer avec le signe de la valeur absolue.**
Pour tout réel $x$, on a $|x + 1| \ge 0$. L'inéquation $|x + 1| \le 0$ impose donc à la fois $|x + 1| \ge 0$ et $|x + 1| \le 0$, ce qui signifie $|x + 1| = 0$.

**Étape 2 — Résoudre l'égalité.**
$|x + 1| = 0 \iff x + 1 = 0 \iff x = -1$. L'ensemble des solutions est donc $S = \{-1\}$.

**Étape 3 — Compter.**
Il y a exactement une solution réelle.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Analyser le second membre nul.**
Pour tout réel $x$, $|x - 2| \ge 0$. L'inéquation $|x - 2| \le 0$ n'est donc vérifiée que si $|x - 2| = 0$.

**Étape 2 — Résoudre.**
$|x - 2| = 0 \iff x - 2 = 0 \iff x = 2$. L'ensemble des solutions est le singleton $\{2\}$. La règle du cours pour $r \ge 0$ donne $[2 - 0\,;\,2 + 0] = [2\,;\,2] = \{2\}$.

**Étape 3 — Éliminer les autres propositions.**
A est vide à tort puisque $2$ est solution. B et D contiennent des réels différents de $2$, pour lesquels $|x - 2| > 0$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\{2\}$ ».`,
    r`**Étape 1 — Tester la proposition A.**
$|x + 1| \le 2 \iff -2 \le x + 1 \le 2 \iff -3 \le x \le 1$. L'ensemble des solutions est bien $[-3\,;\,1]$. A est vraie.

**Étape 2 — Tester B et C.**
B : $|x - 1| \le 2 \iff -1 \le x \le 3$, ce n'est pas le bon intervalle. C : $|x + 1| < 2 \iff -3 < x < 1$, c'est l'intervalle ouvert, qui exclut $-3$ et $1$. C est fausse.

**Étape 3 — Tester D.**
$|2x + 2| \le 4 \iff -4 \le 2x + 2 \le 4 \iff -6 \le 2x \le 2 \iff -3 \le x \le 1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x + 1| \le 2$ » et la proposition D : « $|2x + 2| \le 4$ ».`,
    r`**Étape 1 — Encadrer l'expression $\frac{x}{2} - 1$.**
$\left|\frac{x}{2} - 1\right| \le 3$ équivaut à $-3 \le \frac{x}{2} - 1 \le 3$.

**Étape 2 — Isoler $x$.**
On ajoute $1$ : $-2 \le \frac{x}{2} \le 4$. On multiplie par $2 > 0$ : $-4 \le x \le 8$. L'ensemble des solutions est $[-4\,;\,8]$.

**Étape 3 — Compter les entiers.**
Les entiers de $-4$ à $8$ sont au nombre de $8 - (-4) + 1 = 13$. On vérifie aux bornes : $\left|\frac{-4}{2} - 1\right| = |-2 - 1| = 3$ et $\left|\frac{8}{2} - 1\right| = |4 - 1| = 3$.

> **Conclusion.** La réponse est $\boxed{13}$.`,
    r`**Étape 1 — Utiliser la règle $|x - a| \le r$.**
L'inéquation $|T - 20| \le 1{,}5$ est de la forme $|T - a| \le r$ avec $a = 20$ et $r = 1{,}5 \ge 0$. Elle équivaut à $20 - 1{,}5 \le T \le 20 + 1{,}5$.

**Étape 2 — Calculer les bornes.**
$20 - 1{,}5 = 18{,}5$ et $20 + 1{,}5 = 21{,}5$. L'intervalle des températures acceptées est donc $[18{,}5\,;\,21{,}5]$.

**Étape 3 — Éliminer les autres propositions.**
B et C ne gardent qu'une moitié de l'intervalle. D correspond à un rayon de $3$ et non de $1{,}5$ : $|17 - 20| = 3 > 1{,}5$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[18{,}5\,;\,21{,}5]$ ».`,
    r`**Étape 1 — Encadrer $4 - 2x$.**
$|4 - 2x| \le 6$ équivaut à $-6 \le 4 - 2x \le 6$.

**Étape 2 — Isoler $x$ avec prudence.**
On retranche $4$ : $-10 \le -2x \le 2$. On divise par $-2 < 0$, ce qui inverse le sens des inégalités : $5 \ge x \ge -1$, soit $-1 \le x \le 5$. L'ensemble des solutions est $[-1\,;\,5]$.

**Étape 3 — Lire la borne supérieure.**
La borne supérieure est $5$. On vérifie : $|4 - 2 \times 5| = |4 - 10| = 6 \le 6$ et $|4 - 2(-1)| = |6| = 6 \le 6$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Relier l'intervalle au centre et au rayon.**
Pour $r \ge 0$, l'ensemble des solutions de $|x - a| \le r$ est $[a - r\,;\,a + r]$. On sait qu'il vaut $[-2\,;\,8]$. Donc $a - r = -2$ et $a + r = 8$.

**Étape 2 — Résoudre le système.**
En additionnant les deux égalités : $2a = 6$, donc $a = 3$. En remplaçant dans $a + r = 8$ : $3 + r = 8$, donc $r = 5$. On vérifie : $a - r = 3 - 5 = -2$ et $a + r = 3 + 5 = 8$.

**Étape 3 — Calculer le produit.**
$a \times r = 3 \times 5 = 15$.

> **Conclusion.** La réponse est $\boxed{15}$.`,
    r`**Étape 1 — Discuter suivant le signe de $m$.**
On étudie $|x - 4| \le m$.
- Si $m < 0$ : une valeur absolue, toujours positive ou nulle, ne peut pas être inférieure ou égale à un nombre strictement négatif. Aucune solution.
- Si $m = 0$ : $|x - 4| \le 0 \iff |x - 4| = 0 \iff x = 4$. Il y a une solution, $S = \{4\}$.
- Si $m > 0$ : $S = [4 - m\,;\,4 + m]$, un intervalle non vide.

**Étape 2 — Conclure.**
L'inéquation admet au moins une solution exactement lorsque $m \ge 0$. La proposition B est correcte. A oublie le cas $m = 0$ où $x = 4$ convient. C et D sont faux car pour $m = 0$, $x = 4$ est solution.

> **Conclusion.** La bonne réponse est la proposition B : « $m \ge 0$ ».`,
    r`**Étape 1 — Vérifier A.**
$|x - 1| \le 3 \iff 1 - 3 \le x \le 1 + 3 \iff -2 \le x \le 4$. L'ensemble des solutions est bien $[-2\,;\,4]$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : pour tout réel $x$, $|x + 2| \ge 0$, donc $|x + 2| < 0$ n'est jamais vérifié : l'ensemble des solutions est vide. B est vraie. C : si $r = 0$, $|x - a| \le 0 \iff x = a$, donc $S = \{a\}$ et non $\varnothing$. C est fausse.

**Étape 3 — Vérifier D.**
D : pour tout réel $x$, $|x - 5| \ge 0 > -1$, donc $|x - 5| \le -1$ n'a aucune solution : $S = \varnothing$ et non $[-6\,;\,4]$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inéquation $|x - 1| \le 3$ a pour ensemble de solutions $[-2\,;\,4]$ » et la proposition B : « L'inéquation $|x + 2| < 0$ n'a aucune solution ».`,
    r`**Étape 1 — Encadrer $n$.**
L'inéquation $|n - 5| \le 2{,}5$ équivaut à $5 - 2{,}5 \le n \le 5 + 2{,}5$, soit $2{,}5 \le n \le 7{,}5$.

**Étape 2 — Lister les entiers solutions.**
Les entiers relatifs compris entre $2{,}5$ et $7{,}5$ sont $3$, $4$, $5$, $6$ et $7$. Les valeurs $2$ et $8$ sont exclues car $|2 - 5| = |-3| = 3 > 2{,}5$ et $|8 - 5| = 3 > 2{,}5$.

**Étape 3 — Compter.**
Il y a $5$ entiers solutions.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Traduire la condition sur les solutions.**
L'ensemble des solutions de $|x - 2| \le r$ (avec $r \ge 0$, sinon il est vide) est l'intervalle $[2 - r\,;\,2 + r]$. Il contient $0$ et $5$ si et seulement si $0$ et $5$ vérifient tous deux l'inéquation.

**Étape 2 — Écrire les deux conditions.**
Pour $0$ : $|0 - 2| = 2 \le r$. Pour $5$ : $|5 - 2| = 3 \le r$. Les deux conditions doivent être vérifiées simultanément, donc $r \ge 2$ et $r \ge 3$, ce qui équivaut à $r \ge 3$.

**Étape 3 — Prendre la plus petite valeur.**
La plus petite valeur de $r$ est donc $r = 3$. Vérification : l'intervalle solution est alors $[2 - 3\,;\,2 + 3] = [-1\,;\,5]$, qui contient bien $0$ et $5$.

> **Conclusion.** La réponse est $\boxed{3}$.`,
  ],
  "2nde-reels-p5-s2": [
    r`**Étape 1 — Appliquer la règle du cours.**
Pour $r > 0$, $|x - a| \ge r$ équivaut à $x - a \ge r$ ou $x - a \le -r$. Ici $a = 3$ et $r = 2$.

**Étape 2 — Résoudre les deux inéquations.**
$x - 3 \ge 2$ donne $x \ge 5$. Et $x - 3 \le -2$ donne $x \le 1$. L'ensemble des solutions est donc $]-\infty\,;\,1] \cup [5\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle compris entre les deux bornes, où la distance à $3$ est inférieure à $2$ : c'est l'ensemble des solutions de l'inéquation inverse. B inverse les bornes. D exclut $1$ et $5$ alors que $|1 - 3| = |5 - 3| = 2 \ge 2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,1] \cup [5\,;\,+\infty[$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$|x - 2| \ge 5$ équivaut à $x - 2 \ge 5$ ou $x - 2 \le -5$.

**Étape 2 — Résoudre.**
$x - 2 \ge 5$ donne $x \ge 7$. Et $x - 2 \le -5$ donne $x \le -3$. L'ensemble des solutions est donc $S = ]-\infty\,;\,-3] \cup [7\,;\,+\infty[$.

**Étape 3 — Lire la borne demandée.**
L'intervalle de gauche est $]-\infty\,;\,-3]$ ; sa borne supérieure est $-3$. On vérifie : $|-3 - 2| = |-5| = 5 \ge 5$, tandis que $|-2 - 2| = 4 < 5$.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Utiliser le signe de la valeur absolue.**
Pour tout réel $x$, on a $|x - 1| \ge 0$. L'inéquation $|x - 1| \ge 0$ est donc vérifiée par tout réel $x$.

**Étape 2 — Relier au cas $r = 0$ du cours.**
L'énoncé général du cours précise que si $r = 0$, l'inéquation $|x - a| \ge r$ est vraie pour tout réel. Ici $a = 1$ et $r = 0$, donc l'ensemble des solutions est $\mathbb{R}$.

**Étape 3 — Conclure.**
L'inéquation est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Repérer le centre.**
On écrit $|x + 3| = |x - (-3)|$ : le centre est $a = -3$. Le rayon est $r = 4 > 0$.

**Étape 2 — Résoudre.**
$|x + 3| \ge 4$ équivaut à $x + 3 \ge 4$ ou $x + 3 \le -4$. Donc $x \ge 1$ ou $x \le -7$. L'ensemble des solutions est $]-\infty\,;\,-7] \cup [1\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A et B sont centrées en $-1$ ou $7$. C est ouvert aux bornes, or $|-7 + 3| = 4 \ge 4$ et $|1 + 3| = 4 \ge 4$ : les bornes sont incluses. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]-\infty\,;\,-7] \cup [1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|x| \ge 3 \iff x \ge 3$ ou $x \le -3$. L'ensemble des solutions est $]-\infty\,;\,-3] \cup [3\,;\,+\infty[$.

**Étape 2 — Restreindre à $[-5\,;\,5]$.**
Dans l'intervalle $[-5\,;\,5]$, les solutions entières sont $-5$, $-4$, $-3$, $3$, $4$ et $5$.

**Étape 3 — Compter et vérifier.**
Il y en a $6$. On peut aussi compter les entiers non solutions : $-2$, $-1$, $0$, $1$, $2$, soit $5$ entiers sur les $11$ que contient $[-5\,;\,5]$ ; et $11 - 5 = 6$.

> **Conclusion.** La réponse est $\boxed{6}$.`,
    r`**Étape 1 — Identifier le centre et appliquer la règle.**
$|x + 1| = |x - (-1)|$, donc le centre est $a = -1$ et $r = 2 > 0$. L'inéquation stricte $|x + 1| > 2$ équivaut à $x + 1 > 2$ ou $x + 1 < -2$.

**Étape 2 — Résoudre.**
$x + 1 > 2$ donne $x > 1$. Et $x + 1 < -2$ donne $x < -3$. L'ensemble des solutions est $]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle central. C est fermé : il contient $-3$ et $1$, or $|-3 + 1| = |-2| = 2$ n'est pas strictement supérieur à $2$. D est centrée en $-1$ et $3$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $]-\infty\,;\,-3[ \cup ]1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Appliquer la règle $|X| \ge r$.**
$|2x - 1| \ge 5$ équivaut à $2x - 1 \ge 5$ ou $2x - 1 \le -5$.

**Étape 2 — Résoudre chaque inéquation.**
$2x - 1 \ge 5$ donne $2x \ge 6$, donc $x \ge 3$. Et $2x - 1 \le -5$ donne $2x \le -4$, donc $x \le -2$. L'ensemble des solutions est $]-\infty\,;\,-2] \cup [3\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
B est l'intervalle central. C inverse les bornes. D est ouvert : il exclut $-2$ et $3$, or $|2(-2) - 1| = 5 \ge 5$ et $|2(3) - 1| = 5 \ge 5$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,-2] \cup [3\,;\,+\infty[$ ».`,
    r`**Étape 1 — Se ramener à $|x - a|$.**
$|3 - x| = |x - 3|$, donc l'inéquation $|3 - x| \ge 1$ s'écrit $|x - 3| \ge 1$ : centre $3$, rayon $1$.

**Étape 2 — Résoudre.**
$|x - 3| \ge 1 \iff x - 3 \ge 1$ ou $x - 3 \le -1 \iff x \ge 4$ ou $x \le 2$. L'ensemble des solutions est $]-\infty\,;\,2] \cup [4\,;\,+\infty[$.

**Étape 3 — Choisir la plus grande solution inférieure à $3$.**
Les solutions strictement inférieures à $3$ sont les réels $x \le 2$. Le plus grand d'entre eux est $2$. On vérifie : $|3 - 2| = 1 \ge 1$, alors que pour $x = 2{,}5$, $|3 - 2{,}5| = 0{,}5 < 1$.

> **Conclusion.** La réponse est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser le signe de la valeur absolue.**
Pour tout réel $x$, $|x - 5| \ge 0$. Or $0 > -2$, donc $|x - 5| \ge 0 > -2$ : l'inégalité $|x - 5| \ge -2$ est vraie pour tout réel $x$.

**Étape 2 — Relier au cours.**
Si $r < 0$, l'inéquation $|x - a| \ge r$ est vraie pour tout réel $x$, car une quantité positive ou nulle est toujours supérieure à un nombre négatif. Ici $r = -2 < 0$, donc $S = \mathbb{R}$.

**Étape 3 — Conclure.**
L'inéquation est vraie pour tout réel $x$.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Écrire les deux cas.**
$|x + 2| > 3$ équivaut à $x + 2 > 3$ ou $x + 2 < -3$.

**Étape 2 — Résoudre.**
$x + 2 > 3$ donne $x > 1$. Et $x + 2 < -3$ donne $x < -5$. L'ensemble des solutions est $]-\infty\,;\,-5[ \cup ]1\,;\,+\infty[$.

**Étape 3 — Lire la borne demandée.**
L'intervalle de droite est $]1\,;\,+\infty[$ ; sa borne inférieure est $1$. On vérifie que $x = 1$ n'est pas solution : $|1 + 2| = 3$ n'est pas strictement supérieur à $3$.

> **Conclusion.** La réponse est $\boxed{1}$.`,
    r`**Étape 1 — Étudier le signe de $|x - 3|$.**
Pour tout réel $x$, $|x - 3| \ge 0$. L'inéquation $|x - 3| > 0$ est donc vérifiée par tous les réels sauf ceux pour lesquels $|x - 3| = 0$.

**Étape 2 — Trouver la valeur exclue.**
$|x - 3| = 0 \iff x - 3 = 0 \iff x = 3$. Ainsi, tous les réels autres que $3$ vérifient $|x - 3| > 0$. L'ensemble des solutions est $\mathbb{R} \setminus \{3\}$.

**Étape 3 — Éliminer les autres propositions.**
A inclut à tort $x = 3$, pour lequel $|3 - 3| = 0$ n'est pas strictement positif. C et D excluent au contraire des réels qui conviennent : pour $x = 0$, $|0 - 3| = 3 > 0$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\mathbb{R} \setminus \{3\}$ ».`,
    r`**Étape 1 — Tester la proposition A.**
$|x - 2| \ge 3 \iff x - 2 \ge 3$ ou $x - 2 \le -3 \iff x \ge 5$ ou $x \le -1$. L'ensemble des solutions est bien $]-\infty\,;\,-1] \cup [5\,;\,+\infty[$. A est vraie.

**Étape 2 — Tester B et C.**
B est stricte : elle donne $x > 5$ ou $x < -1$, donc l'ensemble ouvert $]-\infty\,;\,-1[ \cup ]5\,;\,+\infty[$ : les bornes $-1$ et $5$ manquent. B est fausse. C : $|x + 2| \ge 3 \iff x + 2 \ge 3$ ou $x + 2 \le -3 \iff x \ge 1$ ou $x \le -5$, ce n'est pas le bon ensemble. C est fausse.

**Étape 3 — Tester D.**
$|2x - 4| \ge 6 \iff 2x - 4 \ge 6$ ou $2x - 4 \le -6 \iff 2x \ge 10$ ou $2x \le -2 \iff x \ge 5$ ou $x \le -1$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $|x - 2| \ge 3$ » et la proposition D : « $|2x - 4| \ge 6$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$\left|\frac{x}{2} - 1\right| \ge 2$ équivaut à $\frac{x}{2} - 1 \ge 2$ ou $\frac{x}{2} - 1 \le -2$.
- $\frac{x}{2} - 1 \ge 2$ donne $\frac{x}{2} \ge 3$, donc $x \ge 6$.
- $\frac{x}{2} - 1 \le -2$ donne $\frac{x}{2} \le -1$, donc $x \le -2$.

L'ensemble des solutions est $]-\infty\,;\,-2] \cup [6\,;\,+\infty[$.

**Étape 2 — Restreindre à $[-6\,;\,10]$.**
Les solutions dans cet intervalle forment $[-6\,;\,-2] \cup [6\,;\,10]$.

**Étape 3 — Compter les entiers.**
Dans $[-6\,;\,-2]$ : $-6$, $-5$, $-4$, $-3$, $-2$, soit $5$ entiers. Dans $[6\,;\,10]$ : $6$, $7$, $8$, $9$, $10$, soit $5$ entiers. Au total, $5 + 5 = 10$ entiers solutions.

> **Conclusion.** La réponse est $\boxed{10}$.`,
    r`**Étape 1 — Identifier le centre et le rayon.**
L'inéquation $|T - 50| \ge 4$ est de la forme $|T - 50| \ge r$ avec $a = 50$ et $r = 4 > 0$.

**Étape 2 — Résoudre.**
Elle équivaut à $T - 50 \ge 4$ ou $T - 50 \le -4$, soit $T \ge 54$ ou $T \le 46$. L'ensemble des températures qui déclenchent l'alerte est $]-\infty\,;\,46] \cup [54\,;\,+\infty[$.

**Étape 3 — Éliminer les autres propositions.**
A est l'intervalle où l'alerte ne se déclenche pas. B est ouvert : il exclut $46$ et $54$, or $|46 - 50| = |-4| = 4 \ge 4$ et $|54 - 50| = 4 \ge 4$. D comporte une borne $50$ incorrecte. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $]-\infty\,;\,46] \cup [54\,;\,+\infty[$ ».`,
    r`**Étape 1 — Écrire les deux cas.**
$|4 - 2x| \ge 6$ équivaut à $4 - 2x \ge 6$ ou $4 - 2x \le -6$.

**Étape 2 — Résoudre en divisant par un nombre négatif.**
Premier cas : $4 - 2x \ge 6$, donc $-2x \ge 2$, puis $x \le -1$ (on divise par $-2 < 0$, le sens change). Second cas : $4 - 2x \le -6$, donc $-2x \le -10$, puis $x \ge 5$. L'ensemble des solutions est $]-\infty\,;\,-1] \cup [5\,;\,+\infty[$.

**Étape 3 — Chercher la plus petite solution positive.**
Les solutions positives sont les réels $x \ge 5$. La plus petite d'entre elles est $5$. On vérifie : $|4 - 2 \times 5| = |4 - 10| = 6 \ge 6$.

> **Conclusion.** La réponse est $\boxed{5}$.`,
    r`**Étape 1 — Relier la réunion d'intervalles au centre et au rayon.**
Pour $r > 0$, l'ensemble des solutions de $|x - a| \ge r$ est $]-\infty\,;\,a - r] \cup [a + r\,;\,+\infty[$. On sait qu'il vaut $]-\infty\,;\,-2] \cup [8\,;\,+\infty[$. Donc $a - r = -2$ et $a + r = 8$.

**Étape 2 — Résoudre le système.**
En additionnant : $2a = 6$, donc $a = 3$. En remplaçant dans $a + r = 8$ : $3 + r = 8$, donc $r = 5$. On vérifie : $a - r = 3 - 5 = -2$ et $a + r = 3 + 5 = 8$, avec $r = 5 > 0$.

**Étape 3 — Calculer le produit.**
$a \times r = 3 \times 5 = 15$.

> **Conclusion.** La réponse est $\boxed{15}$.`,
    r`**Étape 1 — Analyser la condition « vraie pour tout réel ».**
L'inéquation $|x - 5| \ge r$ doit être vérifiée par tout réel $x$. Or la valeur absolue $|x - 5|$ est toujours positive ou nulle.

**Étape 2 — Discuter suivant le signe de $r$.**
Si $r \le 0$, alors pour tout réel $x$, $|x - 5| \ge 0 \ge r$ : l'inéquation est vraie pour tout réel $x$. Si $r > 0$, prenons $x = 5$ : on a $|5 - 5| = 0$, qui n'est pas supérieur ou égal à $r > 0$. L'inéquation n'est donc pas vraie pour tout réel $x$.

**Étape 3 — Conclure.**
Les valeurs qui conviennent sont exactement les réels $r \le 0$. C'est la proposition C. B oublie les réels strictement négatifs ; A et D incluent à tort des valeurs $r > 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $r \le 0$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $|x - 2| > 3 \iff x - 2 > 3$ ou $x - 2 < -3 \iff x > 5$ ou $x < -1$. L'ensemble est $]-\infty\,;\,-1[ \cup ]5\,;\,+\infty[$ : A est vraie. B : $|x + 4| \ge 1 \iff x + 4 \ge 1$ ou $x + 4 \le -1 \iff x \ge -3$ ou $x \le -5$. L'ensemble est $]-\infty\,;\,-5] \cup [-3\,;\,+\infty[$ : B est vraie.

**Étape 2 — Vérifier C.**
Pour tout réel $x$, $|x - 1| \ge 0 > -2$. Donc $|x - 1| > -2$ est vraie pour tout réel $x$ et l'ensemble des solutions est $\mathbb{R}$, pas $\varnothing$. C est fausse.

**Étape 3 — Vérifier D.**
$|x - 3| \ge 4 \iff x - 3 \ge 4$ ou $x - 3 \le -4 \iff x \ge 7$ ou $x \le -1$. L'ensemble est $]-\infty\,;\,-1] \cup [7\,;\,+\infty[$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'inéquation $|x - 2| > 3$ a pour ensemble de solutions $]-\infty\,;\,-1[ \cup ]5\,;\,+\infty[$ », la proposition B : « L'inéquation $|x + 4| \ge 1$ a pour ensemble de solutions $]-\infty\,;\,-5] \cup [-3\,;\,+\infty[$ » et la proposition D : « L'inéquation $|x - 3| \ge 4$ a pour ensemble de solutions $]-\infty\,;\,-1] \cup [7\,;\,+\infty[$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$|n - 2| \ge 5 \iff n - 2 \ge 5$ ou $n - 2 \le -5 \iff n \ge 7$ ou $n \le -3$. L'ensemble des solutions est $]-\infty\,;\,-3] \cup [7\,;\,+\infty[$.

**Étape 2 — Restreindre à $[-10\,;\,10]$.**
Les entiers solutions sont ceux de $[-10\,;\,-3]$ et ceux de $[7\,;\,10]$.

**Étape 3 — Compter.**
Dans $[-10\,;\,-3]$ : de $-10$ à $-3$, il y a $-3 - (-10) + 1 = 8$ entiers. Dans $[7\,;\,10]$ : $7$, $8$, $9$, $10$, soit $4$ entiers. Total : $8 + 4 = 12$. On peut vérifier par le complément : les $9$ entiers de $[-2\,;\,6]$ ne conviennent pas, et $21 - 9 = 12$ sur les $21$ entiers de $[-10\,;\,10]$.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Résoudre l'inéquation stricte.**
$|n + 1| > 4 \iff n + 1 > 4$ ou $n + 1 < -4 \iff n > 3$ ou $n < -5$. Pour des entiers, cela signifie $n \ge 4$ ou $n \le -6$.

**Étape 2 — Croiser avec l'intervalle $-6 \le n \le 8$.**
Les entiers qui vérifient $n \ge 4$ et $-6 \le n \le 8$ sont $4$, $5$, $6$, $7$ et $8$, soit $5$ entiers. Ceux qui vérifient $n \le -6$ et $-6 \le n \le 8$ se réduisent à $n = -6$, soit $1$ entier.

**Étape 3 — Vérifier les bornes et compter.**
$n = 4$ : $|4 + 1| = 5 > 4$, convient. $n = 3$ : $|3 + 1| = 4$, ne convient pas (inégalité stricte). $n = -6$ : $|-6 + 1| = 5 > 4$, convient. $n = -5$ : $|-5 + 1| = 4$, ne convient pas. Il y a donc $5 + 1 = 6$ entiers solutions.

> **Conclusion.** La réponse est $\boxed{6}$.`,
  ],
  "2nde-reels-p6-s0": [
    r`**Étape 1 — Rappeler la définition.**
Pour tout réel $a \ge 0$, la racine carrée de $a$ est l'unique réel $x$ tel que $x \ge 0$ et $x^2 = a$. L'existence et l'unicité de ce réel sont admises dans le cours.

**Étape 2 — Examiner chaque proposition.**
A est fausse : pour $a > 0$, il existe deux réels dont le carré vaut $a$, à savoir $\sqrt{a}$ et $-\sqrt{a}$ ; il n'y a pas unicité sans imposer le signe. B est la définition exacte : $x \ge 0$ et $x^2 = a$. C est fausse : l'unique réel négatif ou nul dont le carré vaut $a > 0$ n'existe pas (le seul cas où $x \le 0$ convient est $a = 0$). D est fausse : la racine carrée est définie par le carré, pas par le cube.

**Étape 3 — Conclure.**
La racine carrée est donc l'unique réel positif ou nul dont le carré vaut $a$.

> **Conclusion.** La bonne réponse est la proposition B : « l'unique réel $x \ge 0$ tel que $x^2 = a$ ».`,
    r`**Étape 1 — Identifier la propriété à utiliser.**
Pour tout réel $a \ge 0$, on a $(\sqrt{a})^2 = a$. C'est la première propriété du cours : élever au carré la racine carrée d'un nombre positif ou nul redonne ce nombre.

**Étape 2 — Appliquer la propriété.**
Ici $a = 13 \ge 0$, donc :
$$(\sqrt{13})^2 = 13.$$

**Étape 3 — Vérifier par un ordre de grandeur.**
Comme $3^2 = 9 < 13 < 16 = 4^2$, on a $3 < \sqrt{13} < 4$. En élevant au carré, le résultat doit être compris entre $9$ et $16$ : c'est bien le cas de $13$. On peut aussi noter que $\sqrt{13} \approx 3{,}606$ et que $3{,}606^2 \approx 13$.

> **Conclusion.** Le résultat est $\boxed{13}$.`,
    r`**Étape 1 — Utiliser la propriété $\sqrt{a^2} = \lvert a \rvert$.**
Pour tout réel $a$, on a $\sqrt{a^2} = \lvert a \rvert$, et non $\sqrt{a^2} = a$. En effet, une racine carrée est toujours positive ou nulle.

**Étape 2 — Appliquer avec $a = -7$.**
Ici $a = -7$, donc :
$$\sqrt{(-7)^2} = \sqrt{49} = \lvert -7 \rvert = 7.$$
On peut aussi calculer directement $(-7)^2 = 49$, puis $\sqrt{49} = 7$.

**Étape 3 — Éviter le piège.**
Répondre $-7$ serait faux : une racine carrée ne peut jamais être strictement négative. C'est précisément pour cela que l'on écrit $\lvert a \rvert$ et non $a$ dans la propriété.

> **Conclusion.** Le résultat est $\boxed{7}$.`,
    r`**Étape 1 — Rappeler la condition d'existence.**
La racine carrée d'un réel $a$ existe dans $\mathbb{R}$ si et seulement si $a \ge 0$. En effet, le carré d'un réel est toujours positif ou nul : l'équation $x^2 = a$ n'a aucune solution réelle lorsque $a < 0$.

**Étape 2 — Examiner les quatre propositions.**
A est fausse : pour $a = -4$, $\sqrt{-4}$ n'existe pas dans $\mathbb{R}$. B est fausse : elle exclut $a = 0$, alors que $\sqrt{0} = 0$ existe. C est exacte : tout réel $a \ge 0$ possède une racine carrée. D est fausse : pour $a = -4 \le 0$, l'expression $\sqrt{-4}$ n'existe pas.

**Étape 3 — Conclure.**
Le domaine de définition de la fonction racine carrée est donc $[0\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition C : « Pour les réels $a \ge 0$ ».`,
    r`**Étape 1 — Faire apparaître un carré parfait.**
On cherche le plus grand carré parfait qui divise $12$. Comme $12 = 4 \times 3$ et que $4 = 2^2$, on a :
$$\sqrt{12} = \sqrt{4 \times 3}.$$

**Étape 2 — Utiliser la propriété $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$.**
Les nombres $4$ et $3$ sont positifs, donc :
$$\sqrt{12} = \sqrt{4} \times \sqrt{3} = 2\sqrt{3}.$$
L'entier $b = 3$ est le plus petit possible, car $3$ n'a pas de diviseur carré parfait autre que $1$.

**Étape 3 — Vérifier.**
$(2\sqrt{3})^2 = 2^2 \times (\sqrt{3})^2 = 4 \times 3 = 12$ et $2\sqrt{3} > 0$ : on retrouve bien $\sqrt{12}$. Numériquement, $2\sqrt{3} \approx 3{,}464$ et $\sqrt{12} \approx 3{,}464$.

> **Conclusion.** L'expression simplifiée est $\boxed{2\sqrt{3}}$.`,
    r`**Étape 1 — Appliquer $\sqrt{u^2} = \lvert u \rvert$.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. En prenant $u = a - 3$, on obtient :
$$\sqrt{(a-3)^2} = \lvert a - 3 \rvert.$$

**Étape 2 — Pourquoi les autres expressions sont fausses.**
- A, $a - 3$, est faux lorsque $a < 3$ : pour $a = 0$, $\sqrt{(-3)^2} = 3$ alors que $a - 3 = -3$.
- C, $3 - a$, est faux lorsque $a > 3$ : pour $a = 5$, $\sqrt{2^2} = 2$ alors que $3 - a = -2$.
- B, $(a-3)^2$, est faux car c'est le carré de la quantité et non sa racine : pour $a = 5$, $(a-3)^2 = 4$ alors que $\sqrt{(5-3)^2} = \sqrt{4} = 2$.
Seule D, $\lvert a - 3 \rvert$, est correcte : elle vaut $a - 3$ si $a \ge 3$ et $3 - a$ si $a \le 3$.

**Étape 3 — Conclure.**
La valeur absolue est indispensable dès que le signe de $a - 3$ n'est pas connu.

> **Conclusion.** La bonne réponse est la proposition D : « $\lvert a - 3 \rvert$ ».`,
    r`**Étape 1 — Simplifier $\sqrt{20}$.**
On écrit $20 = 4 \times 5$, donc :
$$\sqrt{20} = \sqrt{4} \times \sqrt{5} = 2\sqrt{5}.$$

**Étape 2 — Regrouper les termes.**
On remplace dans l'expression :
$$\sqrt{20} - \sqrt{5} = 2\sqrt{5} - \sqrt{5} = (2 - 1)\sqrt{5} = \sqrt{5}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{20} \approx 4{,}472$ et $\sqrt{5} \approx 2{,}236$, donc $\sqrt{20} - \sqrt{5} \approx 2{,}236 \approx \sqrt{5}$. De plus $(\sqrt{5})^2 = 5$ et $\sqrt{5} \ge 0$.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{5}}$.`,
    r`**Étape 1 — Calculer chacun des deux termes.**
D'une part, par la propriété $\sqrt{u^2} = \lvert u \rvert$ :
$$\sqrt{(-5)^2} = \sqrt{25} = \lvert -5 \rvert = 5.$$
D'autre part, par la propriété $(\sqrt{a})^2 = a$ pour $a \ge 0$ :
$$(\sqrt{5})^2 = 5.$$

**Étape 2 — Additionner.**
On obtient :
$$\sqrt{(-5)^2} + (\sqrt{5})^2 = 5 + 5 = 10.$$

**Étape 3 — Vérifier.**
$(-5)^2 = 25$ et $\sqrt{25} = 5$ ; $\sqrt{5} \approx 2{,}236$, dont le carré vaut bien $5$. La somme $5 + 5 = 10$ est cohérente. Attention au piège classique : ne pas écrire $\sqrt{(-5)^2} = -5$.

> **Conclusion.** Le résultat est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier les propositions une par une.**
- A : pour $a \ge 0$ et $b > 0$ (donc $b \ge 0$), la propriété $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ est vraie. A est vraie.
- B : pour $a \ge 0$ et $b > 0$, on a $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ : c'est la propriété du quotient. B est vraie.
- C : $\sqrt{a^2 b} = \sqrt{a^2}\,\sqrt{b} = \lvert a \rvert \sqrt{b}$. Or $a \ge 0$, donc $\lvert a \rvert = a$, et $\sqrt{a^2 b} = a\sqrt{b}$. C est vraie.

**Étape 2 — Éliminer la proposition fausse.**
D affirme $\sqrt{a+b} = \sqrt{a} + \sqrt{b}$. C'est faux en général : pour $a = b = 1$, on obtient $\sqrt{2} \approx 1{,}414$ à gauche et $2$ à droite. La racine carrée n'est pas « additive » : on peut simplifier des produits et des quotients, pas des sommes.

**Étape 3 — Conclure.**
Les égalités vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ », la proposition B : « $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ » et la proposition C : « $\sqrt{a^2 b} = a\sqrt{b}$ ».`,
    r`**Étape 1 — Relier le côté du carré à son aire.**
Si $c$ est la longueur du côté du carré, son aire vaut $c^2$. Ici $c^2 = \frac{49}{25}$. Comme $c \ge 0$, on a :
$$c = \sqrt{\frac{49}{25}}.$$

**Étape 2 — Utiliser la propriété du quotient.**
Les nombres $49$ et $25$ sont strictement positifs, donc :
$$c = \frac{\sqrt{49}}{\sqrt{25}} = \frac{7}{5}.$$

**Étape 3 — Donner la valeur décimale et vérifier.**
On a $\frac{7}{5} = 1{,}4$ cm. Vérification : $1{,}4^2 = 1{,}96 = \frac{196}{100} = \frac{49}{25}$. Le côté mesure bien $1{,}4$ cm.

> **Conclusion.** Le côté du carré mesure $\boxed{1.4}$ cm.`,
    r`**Étape 1 — Appliquer le théorème de Pythagore.**
Le triangle $ABC$ est rectangle en $A$, donc son hypoténuse est le côté $[BC]$. Le théorème de Pythagore donne :
$$BC^2 = AB^2 + AC^2.$$

**Étape 2 — Calculer $BC^2$.**
On sait que $AB = 2\sqrt{3}$ et $AC = 2$. Ainsi :
$$AB^2 = (2\sqrt{3})^2 = 2^2 \times (\sqrt{3})^2 = 4 \times 3 = 12, \qquad AC^2 = 2^2 = 4.$$
D'où $BC^2 = 12 + 4 = 16$.

**Étape 3 — Calculer $BC$.**
Comme $BC$ est une longueur, $BC \ge 0$, et $BC = \sqrt{16} = 4$ cm. Vérification : $4^2 = 16 = 12 + 4$.

> **Conclusion.** L'hypoténuse mesure $\boxed{4}$ cm.`,
    r`**Étape 1 — Rappeler la propriété de croissance.**
Pour $a \ge 0$ et $b \ge 0$, on a $a \le b \iff \sqrt{a} \le \sqrt{b}$ : la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$. C'est exactement la proposition A.

**Étape 2 — Éliminer les autres propositions.**
- B inverse le sens de l'inégalité. Contre-exemple : $a = 1$ et $b = 4$ vérifient $a \le b$, mais $\sqrt{a} = 1$ et $\sqrt{b} = 2$, donc $\sqrt{a} \ge \sqrt{b}$ est faux.
- C affirme $\sqrt{a} + \sqrt{b} = \sqrt{a+b}$. Pour $a = b = 1$, on obtient $2$ à gauche et $\sqrt{2} \approx 1{,}414$ à droite : c'est faux.
- D affirme $\sqrt{a^2+b^2} = a+b$. Pour $a = b = 1$, on obtient $\sqrt{2} \approx 1{,}414$ à gauche et $2$ à droite : c'est faux (d'ailleurs $(a+b)^2 = a^2+2ab+b^2 \neq a^2+b^2$ lorsque $ab > 0$).

**Étape 3 — Conclure.**
La seule affirmation vraie est A.

> **Conclusion.** La bonne réponse est la proposition A : « $a \le b \iff \sqrt{a} \le \sqrt{b}$ ».`,
    r`**Étape 1 — Simplifier $\sqrt{x^2}$.**
Pour tout réel $x$, $\sqrt{x^2} = \lvert x \rvert$. L'équation $\sqrt{x^2} = x$ devient donc :
$$\lvert x \rvert = x.$$

**Étape 2 — Résoudre $\lvert x \rvert = x$.**
Par définition de la valeur absolue, $\lvert x \rvert = x$ si et seulement si $x \ge 0$. En effet, si $x < 0$, alors $\lvert x \rvert = -x > 0 > x$, donc l'égalité est impossible.

**Étape 3 — Compter les entiers de $[-3\,;\,3]$ qui conviennent.**
Les entiers $x$ tels que $-3 \le x \le 3$ et $x \ge 0$ sont $0$, $1$, $2$ et $3$, soit $4$ entiers. Les entiers $-3$, $-2$ et $-1$ ne conviennent pas : par exemple pour $x = -1$, $\sqrt{(-1)^2} = 1 \neq -1$.

> **Conclusion.** Il y a $\boxed{4}$ entiers qui conviennent.`,
    r`**Étape 1 — Énoncer la règle pour $\sqrt{a^2}$.**
Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$. En particulier, cela donne $a$ lorsque $a \ge 0$, et $-a$ lorsque $a \le 0$. Comme $\lvert a \rvert \ge 0$, l'égalité $\sqrt{a^2} = a$ n'est pas vraie pour tous les réels.

**Étape 2 — Vérifier chaque affirmation.**
- A est fausse : pour $a = -2$, $\sqrt{(-2)^2} = \sqrt{4} = 2$ alors que $a = -2$.
- B est vraie : c'est la propriété du cours, valable pour tout réel $a$.
- C est vraie : si $a \le 0$, alors $\lvert a \rvert = -a$, donc $\sqrt{a^2} = -a$.
- D est vraie : si $a \ge 0$, alors $\lvert a \rvert = a$, donc $\sqrt{a^2} = a$.

**Étape 3 — Conclure.**
Les affirmations vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$. », la proposition C : « Pour tout réel $a \le 0$, $\sqrt{a^2} = -a$. » et la proposition D : « Pour tout réel $a \ge 0$, $\sqrt{a^2} = a$. »`,
    r`**Étape 1 — Extraire les carrés parfaits de chaque racine.**
On décompose chaque nombre sous la racine en faisant apparaître un carré parfait :
- $\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25}\,\sqrt{2} = 5\sqrt{2}$ ;
- $\sqrt{18} = \sqrt{9 \times 2} = \sqrt{9}\,\sqrt{2} = 3\sqrt{2}$ ;
- $\sqrt{8} = \sqrt{4 \times 2} = \sqrt{4}\,\sqrt{2} = 2\sqrt{2}$.

**Étape 2 — Regrouper les termes semblables.**
Les trois racines sont des multiples de $\sqrt{2}$ ; on peut donc factoriser par $\sqrt{2}$ :
$$\sqrt{50} + \sqrt{18} - \sqrt{8} = 5\sqrt{2} + 3\sqrt{2} - 2\sqrt{2} = (5 + 3 - 2)\sqrt{2} = 6\sqrt{2}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{50} \approx 7{,}071$, $\sqrt{18} \approx 4{,}243$ et $\sqrt{8} \approx 2{,}828$, donc la somme vaut environ $7{,}071 + 4{,}243 - 2{,}828 = 8{,}486$. Or $6\sqrt{2} \approx 6 \times 1{,}414 = 8{,}486$. Le résultat est cohérent.

> **Conclusion.** L'expression simplifiée est $\boxed{6\sqrt{2}}$.`,
    r`**Étape 1 — Simplifier le membre de gauche.**
Pour tout réel $x$, $\sqrt{(x-2)^2} = \lvert x - 2 \rvert$. L'équation devient donc :
$$\lvert x - 2 \rvert = 2 - x.$$

**Étape 2 — Discuter selon la position de $x$ par rapport à $2$.**
Le membre de gauche est une valeur absolue, donc toujours positif ou nul. Il faut donc déjà que $2 - x \ge 0$, c'est-à-dire $x \le 2$.
- Si $x \le 2$, alors $x - 2 \le 0$, donc $\lvert x - 2 \rvert = -(x - 2) = 2 - x$ : l'égalité est vraie pour tout $x \le 2$.
- Si $x > 2$, alors $\lvert x - 2 \rvert = x - 2 > 0$ tandis que $2 - x < 0$ : l'égalité est impossible.

**Étape 3 — Compter les entiers de $[-5\,;\,5]$ vérifiant $x \le 2$.**
Ce sont $-5$, $-4$, $-3$, $-2$, $-1$, $0$, $1$ et $2$, soit $8$ entiers. Les entiers $3$, $4$ et $5$ ne conviennent pas : pour $x = 3$, $\lvert 3 - 2 \rvert = 1$ alors que $2 - 3 = -1$.

> **Conclusion.** Il y a $\boxed{8}$ entiers qui conviennent.`,
    r`**Étape 1 — Étudier le membre de gauche.**
Pour tous réels $a$ et $b$, on a $a^2 b^2 = (ab)^2 \ge 0$. Donc, par la propriété $\sqrt{u^2} = \lvert u \rvert$ appliquée à $u = ab$ :
$$\sqrt{a^2 b^2} = \sqrt{(ab)^2} = \lvert ab \rvert.$$
Cette égalité est vraie pour tous réels $a$ et $b$ : c'est la proposition C.

**Étape 2 — Éliminer les autres propositions par des contre-exemples.**
- A est fausse : pour $a = b = 1$, $\sqrt{a^2+b^2} = \sqrt{2} \approx 1{,}414$ alors que $a + b = 2$.
- B est fausse lorsque $ab < 0$ : pour $a = 1$ et $b = -1$, $\sqrt{a^2 b^2} = \sqrt{1} = 1$ alors que $ab = -1$. Il faut écrire $\lvert ab \rvert$ et non $ab$.
- D est fausse pour des réels négatifs : avec $a = b = -1$, $\sqrt{a}$ et $\sqrt{b}$ n'existent pas dans $\mathbb{R}$, tandis que $\sqrt{ab} = \sqrt{1} = 1$. La propriété $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ exige $a \ge 0$ et $b \ge 0$.

**Étape 3 — Conclure.**
La seule égalité valable pour tous réels $a$ et $b$ est $\sqrt{a^2 b^2} = \lvert ab \rvert$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{a^2 b^2} = \lvert ab \rvert$ ».`,
    r`**Étape 1 — Appliquer le théorème de Pythagore.**
Dans le rectangle, la diagonale $d$ est l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit sont la longueur $\sqrt{5} + 1$ et la largeur $\sqrt{5} - 1$. Donc :
$$d^2 = (\sqrt{5} + 1)^2 + (\sqrt{5} - 1)^2.$$

**Étape 2 — Développer chaque carré.**
On utilise $(x+y)^2 = x^2 + 2xy + y^2$ et $(x-y)^2 = x^2 - 2xy + y^2$ :
$$(\sqrt{5} + 1)^2 = 5 + 2\sqrt{5} + 1 = 6 + 2\sqrt{5},$$
$$(\sqrt{5} - 1)^2 = 5 - 2\sqrt{5} + 1 = 6 - 2\sqrt{5}.$$
En additionnant, les termes $2\sqrt{5}$ et $-2\sqrt{5}$ s'annulent :
$$d^2 = (6 + 2\sqrt{5}) + (6 - 2\sqrt{5}) = 12.$$

**Étape 3 — Calculer la diagonale.**
La longueur $d$ est positive, donc $d = \sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$. Vérification : $(2\sqrt{3})^2 = 4 \times 3 = 12$.

> **Conclusion.** La diagonale du rectangle mesure $\boxed{2\sqrt{3}}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Pour $0 \le a \le b$, la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : on a donc $\sqrt{a} \le \sqrt{b}$. A est vraie.

**Étape 2 — Vérifier la proposition B.**
Comme $a \ge 0$ et $a \le b$, en multipliant $a \le b$ par $a$ on obtient $a^2 \le ab$. Comme $b \ge 0$ et $a \le b$, en multipliant $a \le b$ par $b$ on obtient $ab \le b^2$. Par transitivité, $a^2 \le b^2$. B est vraie.

**Étape 3 — Éliminer les propositions C et D.**
C affirme l'inverse de A : elle est fausse dès que $a < b$ (par exemple $a = 1$, $b = 4$ : $\sqrt{1} = 1 < 2 = \sqrt{4}$). D est fausse : en développant, $(\sqrt{a} + \sqrt{b})^2 = a + 2\sqrt{ab} + b$, qui n'est pas égal à $a + b$ lorsque $ab > 0$ (pour $a = b = 1$, on obtient $4$ au lieu de $2$).

**Étape 4 — Conclure.**
Les affirmations vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{a} \le \sqrt{b}$ » et la proposition B : « $a^2 \le b^2$ ».`,
    r`**Étape 1 — Simplifier le membre de gauche.**
Pour tout réel $x$, $\sqrt{(x-3)^2} = \lvert x - 3 \rvert$. L'équation s'écrit donc :
$$\lvert x - 3 \rvert = 5.$$

**Étape 2 — Résoudre l'équation avec une valeur absolue.**
Sur la droite réelle, les réels situés à distance $5$ de $3$ sont $3 + 5$ et $3 - 5$. On peut aussi écrire :
$$x - 3 = 5 \quad\text{ou}\quad x - 3 = -5,$$
d'où :
$$x = 8 \quad\text{ou}\quad x = -2.$$
L'ensemble des solutions est donc $\{-2\,;\,8\}$.

**Étape 3 — Vérifier les deux solutions.**
Pour $x = 8$ : $x - 3 = 5$, donc $\sqrt{5^2} = \sqrt{25} = 5$. Pour $x = -2$ : $x - 3 = -5$, donc $\sqrt{(-5)^2} = \sqrt{25} = 5$. Les deux solutions conviennent ; la plus grande est $8$.

> **Conclusion.** La plus grande solution de l'équation est $\boxed{8}$.`,
  ],
  "2nde-reels-p6-s1": [
    r`**Étape 1 — Calculer $\sqrt{a+b}$.**
Pour $a = b = 1$, on a $a + b = 1 + 1 = 2$, donc :
$$\sqrt{a+b} = \sqrt{2}.$$

**Étape 2 — Calculer $\sqrt{a} + \sqrt{b}$.**
Toujours pour $a = b = 1$ :
$$\sqrt{a} + \sqrt{b} = \sqrt{1} + \sqrt{1} = 1 + 1 = 2.$$

**Étape 3 — Comparer et éliminer les autres propositions.**
On a $\sqrt{2} \approx 1{,}414 \neq 2$. Donc $\sqrt{a+b} = \sqrt{2}$ et $\sqrt{a} + \sqrt{b} = 2$ : c'est la proposition B. A inverse les deux valeurs, C attribue $2$ aux deux expressions et D attribue $\sqrt{2}$ aux deux expressions. Cet exemple montre que $\sqrt{a+b} \neq \sqrt{a} + \sqrt{b}$ en général.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{a+b} = \sqrt{2}$ et $\sqrt{a} + \sqrt{b} = 2$ ».`,
    r`**Étape 1 — Effectuer l'addition sous la racine.**
On a $9 + 16 = 25$. Ainsi :
$$\sqrt{9 + 16} = \sqrt{25}.$$

**Étape 2 — Calculer la racine carrée.**
Comme $5 \ge 0$ et $5^2 = 25$, on a $\sqrt{25} = 5$.

**Étape 3 — Éviter le piège.**
Il ne faut pas « distribuer » la racine sur l'addition : $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$, et $7 \neq 5$. L'égalité $\sqrt{a+b} = \sqrt{a} + \sqrt{b}$ est fausse en général ; ici l'erreur donnerait $7$ au lieu de $5$.

> **Conclusion.** Le résultat est $\boxed{5}$.`,
    r`**Étape 1 — Calculer chaque racine séparément.**
On sait que $\sqrt{9} = 3$ (car $3^2 = 9$ et $3 \ge 0$) et $\sqrt{16} = 4$ (car $4^2 = 16$ et $4 \ge 0$). Donc :
$$\sqrt{9} + \sqrt{16} = 3 + 4 = 7.$$

**Étape 2 — Comparer avec $\sqrt{9+16}$.**
D'autre part, $\sqrt{9 + 16} = \sqrt{25} = 5$. Les deux résultats sont différents : $5 \neq 7$. On ne peut donc pas regrouper deux racines carrées en additionnant les nombres situés dessous.

**Étape 3 — Conclure.**
Le calcul demandé est bien celui de la somme des racines, qui vaut $7$.

> **Conclusion.** Le résultat est $\boxed{7}$.`,
    r`**Étape 1 — Traduire la condition d'existence.**
La racine carrée $\sqrt{u}$ n'existe dans $\mathbb{R}$ que si $u \ge 0$. Ici $u = a - b$, donc l'expression $\sqrt{a-b}$ est définie si et seulement si :
$$a - b \ge 0, \qquad\text{c'est-à-dire}\qquad a \ge b.$$

**Étape 2 — Éliminer les autres propositions.**
A affirme $a \le b$ : c'est la condition opposée, elle donne $a - b \le 0$ (par exemple $a = 0$, $b = 1$ donne $\sqrt{-1}$, qui n'existe pas). B affirme $b \ge 0$ : cela ne suffit pas, car avec $a = 0$ et $b = 1$ on a bien $b \ge 0$ mais $a - b = -1 < 0$. C affirme $a \ge 0$ : cela ne suffit pas non plus, car avec $a = 0$ et $b = 1$ on a $a \ge 0$ mais $\sqrt{-1}$ n'existe pas. Seule D donne la bonne condition.

**Étape 3 — Conclure.**
La condition est $a \ge b$, sans exiger que $a$ ou $b$ soit positif séparément (par exemple $a = -1$ et $b = -3$ conviennent : $a - b = 2 \ge 0$).

> **Conclusion.** La bonne réponse est la proposition D : « Lorsque $a \ge b$ ».`,
    r`**Étape 1 — Tester chaque expression.**
Une expression $\sqrt{u}$ a un sens dans $\mathbb{R}$ si et seulement si $u \ge 0$.
- A : $\sqrt{-4}$ n'a pas de sens, car $-4 < 0$.
- B : $\sqrt{(-3)^2} = \sqrt{9} = 3$ a un sens (c'est $\lvert -3 \rvert$).
- C : $\sqrt{2-5} = \sqrt{-3}$ n'a pas de sens, car $2 - 5 = -3 < 0$.
- D : $\sqrt{0} = 0$ a un sens, car $0 \ge 0$.

**Étape 2 — Conclure.**
Les expressions qui n'ont pas de sens dans $\mathbb{R}$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{-4}$ » et la proposition C : « $\sqrt{2-5}$ ».`,
    r`**Étape 1 — Calculer séparément les deux membres.**
D'une part, $16 - 9 = 7$, donc le membre de gauche vaut $\sqrt{7}$. D'autre part, $\sqrt{16} = 4$ et $\sqrt{9} = 3$, donc le membre de droite vaut $4 - 3 = 1$.

**Étape 2 — Comparer les deux valeurs.**
On a $\sqrt{7} \neq 1$ : en effet, $1^2 = 1$ alors que $7 > 1$, donc $\sqrt{7} > 1$ (numériquement $\sqrt{7} \approx 2{,}646$). L'égalité écrite par l'élève est donc fausse.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : la racine carrée ne se distribue ni sur une somme, ni sur une différence. B est fausse : $16 - 9 = 7 > 0$, donc $\sqrt{16-9}$ existe bien. C donne exactement le bon raisonnement. D est fausse : $\sqrt{7}$ n'est pas égal à $1$, puisque $1^2 = 1 \neq 7$.

> **Conclusion.** La bonne réponse est la proposition C : « C'est faux, car $\sqrt{16-9} = \sqrt{7}$ et $\sqrt{16} - \sqrt{9} = 1$, or $\sqrt{7} \neq 1$. ».`,
    r`**Étape 1 — Calculer le produit sous la racine.**
Ici $a = -1$ et $b = -1$, donc :
$$ab = (-1) \times (-1) = 1.$$

**Étape 2 — Calculer la racine carrée.**
Comme $1 \ge 0$, on peut prendre la racine carrée :
$$\sqrt{ab} = \sqrt{1} = 1.$$

**Étape 3 — Éviter la fausse simplification.**
Il serait tentant d'écrire $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$, mais $\sqrt{a} = \sqrt{-1}$ et $\sqrt{b} = \sqrt{-1}$ n'existent pas dans $\mathbb{R}$. La règle $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ exige $a \ge 0$ et $b \ge 0$ ; avec deux nombres négatifs, le produit $ab$ est positif et sa racine existe, mais les racines de $a$ et $b$ séparément n'existent pas.

> **Conclusion.** Le résultat est $\boxed{1}$.`,
    r`**Étape 1 — Rappeler la propriété du produit.**
Pour $a \ge 0$ et $b \ge 0$, on a $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$. Les deux membres de cette égalité sont alors définis, car $a$, $b$ et $ab$ sont positifs ou nuls.

**Étape 2 — Éliminer les conditions trop larges.**
- B impose $a \le 0$ et $b \le 0$ : en prenant $a = b = -1$, $\sqrt{a}$ et $\sqrt{b}$ n'existent pas dans $\mathbb{R}$, alors que $\sqrt{ab} = \sqrt{1} = 1$ existe. La formule n'a donc pas de sens.
- C se contente de « même signe » : deux nombres négatifs ont le même signe et donnent le même problème.
- D impose seulement $ab \ge 0$ : c'est encore vrai pour $a = b = -1$, et $\sqrt{a}\,\sqrt{b}$ n'existe pas davantage.

**Étape 3 — Vérifier A.**
Si $a \ge 0$ et $b \ge 0$, les racines carrées $\sqrt{a}$ et $\sqrt{b}$ existent, ainsi que $\sqrt{ab}$. La propriété du cours s'applique : $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$. La bonne condition est donc A.

> **Conclusion.** La bonne réponse est la proposition A : « $a \ge 0$ et $b \ge 0$ ».`,
    r`**Étape 1 — Choisir la propriété adaptée.**
Les deux nombres $2$ et $18$ sont positifs. On peut donc utiliser la propriété $\sqrt{a}\,\sqrt{b} = \sqrt{ab}$ :
$$\sqrt{2} \times \sqrt{18} = \sqrt{2 \times 18}.$$

**Étape 2 — Calculer le produit sous la racine.**
On a $2 \times 18 = 36$, donc :
$$\sqrt{2} \times \sqrt{18} = \sqrt{36} = 6.$$

**Étape 3 — Vérifier.**
On peut aussi simplifier d'abord $\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt{2}$, d'où $\sqrt{2} \times 3\sqrt{2} = 3 \times (\sqrt{2})^2 = 3 \times 2 = 6$. Numériquement, $\sqrt{2} \approx 1{,}414$ et $\sqrt{18} \approx 4{,}243$, dont le produit vaut environ $6{,}000$.

> **Conclusion.** Le résultat est $\boxed{6}$.`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On utilise $(x + y)^2 = x^2 + 2xy + y^2$ avec $x = \sqrt{3}$ et $y = \sqrt{2}$ :
$$(\sqrt{3} + \sqrt{2})^2 = (\sqrt{3})^2 + 2\sqrt{3}\,\sqrt{2} + (\sqrt{2})^2.$$

**Étape 2 — Calculer chaque terme.**
On a $(\sqrt{3})^2 = 3$, $(\sqrt{2})^2 = 2$, et $2\sqrt{3}\,\sqrt{2} = 2\sqrt{6}$ par la propriété du produit. Donc :
$$(\sqrt{3} + \sqrt{2})^2 = 3 + 2\sqrt{6} + 2 = 5 + 2\sqrt{6}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{3} + \sqrt{2} \approx 1{,}732 + 1{,}414 = 3{,}146$, dont le carré vaut environ $9{,}899$. Or $5 + 2\sqrt{6} \approx 5 + 2 \times 2{,}449 = 9{,}898$. Les deux valeurs coïncident. Attention au piège : le double produit $2\sqrt{6}$ ne disparaît pas.

> **Conclusion.** L'expression développée est $\boxed{5 + 2\sqrt{6}}$.`,
    r`**Étape 1 — Vérifier les propositions C et D.**
- C : pour $a \ge 0$ et $b \ge 0$, la propriété $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ est vraie. C est vraie.
- D : pour $a \ge 0$ et $b > 0$ (donc $b \ge 0$), la propriété du quotient $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ est vraie. D est vraie.

**Étape 2 — Éliminer A par un contre-exemple.**
A affirme $\sqrt{a+b} = \sqrt{a} + \sqrt{b}$ pour tous $a \ge 0$ et $b \ge 0$. Avec $a = b = 1$, on obtient $\sqrt{2} \approx 1{,}414$ à gauche et $1 + 1 = 2$ à droite. C'est faux : la racine carrée ne se distribue pas sur une somme.

**Étape 3 — Éliminer B par un contre-exemple.**
B affirme $\sqrt{a-b} = \sqrt{a} - \sqrt{b}$ pour tous $a \ge b \ge 0$. Avec $a = 9$ et $b = 4$, on obtient $\sqrt{5} \approx 2{,}236$ à gauche et $3 - 2 = 1$ à droite. C'est faux : la racine carrée ne se distribue pas non plus sur une différence.

**Étape 4 — Conclure.**
Seules les propositions C et D sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition C : « $\sqrt{ab} = \sqrt{a}\,\sqrt{b}$ pour tous $a \ge 0$ et $b \ge 0$ » et la proposition D : « $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ pour tous $a \ge 0$ et $b > 0$ ».`,
    r`**Étape 1 — Comprendre ce qu'est un contre-exemple.**
Pour montrer que l'égalité $\sqrt{a-b} = \sqrt{a} - \sqrt{b}$ est fausse, il faut trouver des réels $a \ge b \ge 0$ pour lesquels les deux membres sont définis mais donnent des valeurs différentes.

**Étape 2 — Tester chaque couple.**
- A, $(4\,;\,0)$ : $\sqrt{4-0} = \sqrt{4} = 2$ et $\sqrt{4} - \sqrt{0} = 2 - 0 = 2$. L'égalité est vraie, ce n'est pas un contre-exemple.
- B, $(0\,;\,0)$ : $\sqrt{0} = 0$ et $0 - 0 = 0$. L'égalité est vraie.
- C, $(4\,;\,4)$ : $\sqrt{0} = 0$ et $\sqrt{4} - \sqrt{4} = 0$. L'égalité est vraie.
- D, $(9\,;\,4)$ : $\sqrt{9-4} = \sqrt{5} \approx 2{,}236$, tandis que $\sqrt{9} - \sqrt{4} = 3 - 2 = 1$. Les deux valeurs sont différentes : l'égalité est fausse.

**Étape 3 — Conclure.**
Le seul couple qui réfute l'égalité est $(9\,;\,4)$.

> **Conclusion.** La bonne réponse est la proposition D : « $(a\,;\,b) = (9\,;\,4)$ ».`,
    r`**Étape 1 — Calculer le premier terme.**
On a $25 - 9 = 16$, donc :
$$\sqrt{25 - 9} = \sqrt{16} = 4.$$

**Étape 2 — Calculer le second terme.**
On sait que $\sqrt{25} = 5$ et $\sqrt{9} = 3$, donc :
$$\sqrt{25} - \sqrt{9} = 5 - 3 = 2.$$

**Étape 3 — Faire la différence et conclure.**
$$4 - 2 = 2.$$
L'écart entre $\sqrt{25-9}$ et $\sqrt{25} - \sqrt{9}$ vaut donc $2$ : les deux quantités ne sont pas égales ($4 \neq 2$), ce qui confirme que la racine carrée ne se distribue pas sur une différence.

> **Conclusion.** La différence vaut $\boxed{2}$.`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On utilise $(x - y)^2 = x^2 - 2xy + y^2$ avec $x = \sqrt{7}$ et $y = \sqrt{2}$ :
$$(\sqrt{7} - \sqrt{2})^2 = (\sqrt{7})^2 - 2\sqrt{7}\,\sqrt{2} + (\sqrt{2})^2.$$

**Étape 2 — Calculer chaque terme.**
On a $(\sqrt{7})^2 = 7$, $(\sqrt{2})^2 = 2$, et $2\sqrt{7}\,\sqrt{2} = 2\sqrt{14}$ par la propriété du produit. Donc :
$$(\sqrt{7} - \sqrt{2})^2 = 7 - 2\sqrt{14} + 2 = 9 - 2\sqrt{14}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{7} - \sqrt{2} \approx 2{,}646 - 1{,}414 = 1{,}232$, dont le carré vaut environ $1{,}518$. Or $9 - 2\sqrt{14} \approx 9 - 2 \times 3{,}742 = 1{,}516$. Les deux valeurs coïncident. Le terme en $x$ est bien précédé d'un signe moins dans cette identité.

> **Conclusion.** L'expression développée est $\boxed{9 - 2\sqrt{14}}$.`,
    r`**Étape 1 — Écrire la condition d'existence.**
L'expression $\sqrt{2x + 5}$ est définie dans $\mathbb{R}$ si et seulement si le nombre sous la racine est positif ou nul :
$$2x + 5 \ge 0.$$

**Étape 2 — Résoudre l'inéquation.**
En retranchant $5$ aux deux membres : $2x \ge -5$. En divisant par $2 > 0$, le sens de l'inégalité est conservé :
$$x \ge -\frac{5}{2} = -2{,}5.$$

**Étape 3 — Trouver le plus petit entier qui convient.**
Les entiers supérieurs ou égaux à $-2{,}5$ sont $-2$, $-1$, $0$, $1$, etc. Le plus petit est $-2$. Vérifions : pour $x = -2$, $2x + 5 = 1 \ge 0$, donc $\sqrt{1} = 1$ existe ; pour $x = -3$, $2x + 5 = -1 < 0$, donc $\sqrt{-1}$ n'existe pas.

> **Conclusion.** Le plus petit entier qui convient est $\boxed{-2}$.`,
    r`**Étape 1 — Écrire les deux conditions d'existence.**
Une somme de deux racines carrées est définie si et seulement si chaque racine l'est. Il faut donc :
$$n - 1 \ge 0 \qquad\text{et}\qquad 10 - n \ge 0,$$
c'est-à-dire $n \ge 1$ et $n \le 10$.

**Étape 2 — Croiser avec l'encadrement donné.**
L'expression est définie exactement pour les entiers $n$ tels que $1 \le n \le 10$. La condition $1 \le n \le 100$ n'apporte aucune restriction supplémentaire, puisque tous les entiers de $[1\,;\,10]$ y sont déjà.

**Étape 3 — Compter et vérifier.**
Les entiers $1, 2, 3, 4, 5, 6, 7, 8, 9, 10$ conviennent, soit $10$ entiers. Aux bornes : pour $n = 1$, $\sqrt{0} + \sqrt{9} = 3$ ; pour $n = 10$, $\sqrt{9} + \sqrt{0} = 3$. Pour $n = 11$, $\sqrt{10 - 11} = \sqrt{-1}$ n'existe pas.

> **Conclusion.** Il y a $\boxed{10}$ entiers qui conviennent.`,
    r`**Étape 1 — Étudier la proposition C.**
Comme $a < 0$, on a $-a > 0$ ; comme $b < 0$, on a $-b > 0$. Les racines $\sqrt{-a}$ et $\sqrt{-b}$ existent donc. Par la propriété du produit appliquée aux nombres positifs $-a$ et $-b$ :
$$\sqrt{-a}\,\sqrt{-b} = \sqrt{(-a)(-b)} = \sqrt{ab}.$$
La proposition C est définie et égale à $\sqrt{ab}$.

**Étape 2 — Éliminer les propositions A et B.**
Puisque $a < 0$ et $b < 0$, les expressions $\sqrt{a}$ et $\sqrt{b}$ n'existent pas dans $\mathbb{R}$. Les propositions A et B, qui les utilisent, ne sont donc pas définies.

**Étape 3 — Éliminer la proposition D.**
La quantité $D = -\sqrt{(-a)(-b)} = -\sqrt{ab}$ est bien définie, mais elle est strictement négative (car $ab > 0$, donc $\sqrt{ab} > 0$). Or $\sqrt{ab}$ est positif : $D \neq \sqrt{ab}$. La seule expression correcte est donc C.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{-a}\,\sqrt{-b}$ ».`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On utilise $(x + y)^2 = x^2 + 2xy + y^2$ avec $x = \sqrt{6}$ et $y = \sqrt{2}$ :
$$(\sqrt{6} + \sqrt{2})^2 = (\sqrt{6})^2 + 2\sqrt{6}\,\sqrt{2} + (\sqrt{2})^2.$$

**Étape 2 — Calculer et simplifier chaque terme.**
On a $(\sqrt{6})^2 = 6$, $(\sqrt{2})^2 = 2$, et $2\sqrt{6}\,\sqrt{2} = 2\sqrt{12}$. Or $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$, donc $2\sqrt{12} = 4\sqrt{3}$. Ainsi :
$$(\sqrt{6} + \sqrt{2})^2 = 6 + 4\sqrt{3} + 2 = 8 + 4\sqrt{3}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{6} + \sqrt{2} \approx 2{,}449 + 1{,}414 = 3{,}863$, dont le carré vaut environ $14{,}928$. Or $8 + 4\sqrt{3} \approx 8 + 4 \times 1{,}732 = 14{,}928$. Le résultat est cohérent.

> **Conclusion.** L'expression développée est $\boxed{8 + 4\sqrt{3}}$.`,
    r`**Étape 1 — Vérifier la proposition B.**
Pour tous réels $a \ge 0$ et $b \ge 0$, on développe :
$$(\sqrt{a} + \sqrt{b})^2 = (\sqrt{a})^2 + 2\sqrt{a}\,\sqrt{b} + (\sqrt{b})^2 = a + b + 2\sqrt{ab}.$$
La proposition B est vraie.

**Étape 2 — Vérifier la proposition C.**
Soient $a \ge 0$ et $b > 0$. Alors $a + b > a$. La fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$, donc $\sqrt{a+b} > \sqrt{a}$. La proposition C est vraie.

**Étape 3 — Vérifier la proposition D.**
Pour $a \ge 0$ et $b \ge 0$, les deux membres $\sqrt{a+b}$ et $\sqrt{a} + \sqrt{b}$ sont positifs ou nuls. Ils sont égaux si et seulement si leurs carrés sont égaux :
$$\sqrt{a+b} = \sqrt{a} + \sqrt{b} \iff a + b = a + b + 2\sqrt{ab} \iff 2\sqrt{ab} = 0 \iff ab = 0.$$
La proposition D est vraie.

**Étape 4 — Éliminer la proposition A.**
A affirme $(\sqrt{a} + \sqrt{b})^2 = a + b$, ce qui oublie le double produit $2\sqrt{ab}$. Avec $a = b = 1$, on obtient $(\sqrt{1} + \sqrt{1})^2 = 4$ alors que $a + b = 2$. A est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Pour tous réels $a \ge 0$ et $b \ge 0$, $(\sqrt{a} + \sqrt{b})^2 = a + b + 2\sqrt{ab}$. », la proposition C : « Pour tous réels $a \ge 0$ et $b > 0$, $\sqrt{a+b} > \sqrt{a}$. » et la proposition D : « Pour tous réels $a \ge 0$ et $b \ge 0$, $\sqrt{a+b} = \sqrt{a} + \sqrt{b}$ équivaut à $ab = 0$. »`,
    r`**Étape 1 — Déterminer les conditions nécessaires.**
Le membre de gauche $\sqrt{x}$ n'est défini que pour $x \ge 0$. De plus, une racine carrée est positive ou nulle, donc le membre de droite doit vérifier $x - 2 \ge 0$, c'est-à-dire $x \ge 2$. Toute solution doit donc être un réel $x \ge 2$.

**Étape 2 — Élever au carré et résoudre.**
Sous la condition $x \ge 2$, les deux membres sont positifs ou nuls ; l'équation équivaut donc à :
$$x = (x - 2)^2 = x^2 - 4x + 4.$$
En passant tout dans le membre de gauche :
$$x^2 - 5x + 4 = 0.$$
On reconnaît une factorisation : $(x - 1)(x - 4) = 0$, d'où $x = 1$ ou $x = 4$.

**Étape 3 — Vérifier les solutions candidates.**
La valeur $x = 1$ ne vérifie pas la condition $x \ge 2$ : en effet $\sqrt{1} = 1$ alors que $1 - 2 = -1$, donc $x = 1$ est une solution parasite introduite par l'élévation au carré. Pour $x = 4$ : $\sqrt{4} = 2$ et $4 - 2 = 2$, l'égalité est vraie. La seule solution est donc $4$.

> **Conclusion.** La solution de l'équation est $\boxed{4}$.`,
  ],
  "2nde-reels-p6-s2": [
    r`**Étape 1 — Faire apparaître des carrés parfaits.**
On décompose chaque nombre sous la racine en isolant le plus grand carré parfait :
$$\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25}\,\sqrt{2} = 5\sqrt{2},$$
$$\sqrt{18} = \sqrt{9 \times 2} = \sqrt{9}\,\sqrt{2} = 3\sqrt{2}.$$

**Étape 2 — Regrouper les termes semblables.**
Les deux racines sont des multiples de $\sqrt{2}$ :
$$\sqrt{50} + \sqrt{18} = 5\sqrt{2} + 3\sqrt{2} = (5 + 3)\sqrt{2} = 8\sqrt{2}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{50} \approx 7{,}071$ et $\sqrt{18} \approx 4{,}243$, donc la somme vaut environ $11{,}314$. Or $8\sqrt{2} \approx 8 \times 1{,}414 = 11{,}314$. Le résultat est cohérent.

> **Conclusion.** L'expression simplifiée est $\boxed{8\sqrt{2}}$.`,
    r`**Étape 1 — Multiplier par $\sqrt{2}$ en haut et en bas.**
Pour faire disparaître la racine du dénominateur, on multiplie le numérateur et le dénominateur par $\sqrt{2}$ (qui est non nul) :
$$\frac{1}{\sqrt{2}} = \frac{1 \times \sqrt{2}}{\sqrt{2} \times \sqrt{2}} = \frac{\sqrt{2}}{(\sqrt{2})^2}.$$

**Étape 2 — Simplifier le dénominateur.**
On sait que $(\sqrt{2})^2 = 2$, donc :
$$\frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}.$$
En comparant avec l'écriture $\frac{\sqrt{2}}{a}$, on lit $a = 2$.

**Étape 3 — Vérifier.**
En élevant au carré : $\left(\frac{\sqrt{2}}{2}\right)^2 = \frac{2}{4} = \frac{1}{2} = \left(\frac{1}{\sqrt{2}}\right)^2$, et les deux nombres sont positifs, donc ils sont égaux. Numériquement, $1/\sqrt{2} \approx 0{,}707$ et $\sqrt{2}/2 \approx 0{,}707$.

> **Conclusion.** Le dénominateur vaut $a = \boxed{2}$.`,
    r`**Étape 1 — Utiliser la propriété $\sqrt{u^2} = \lvert u \rvert$.**
Pour tout réel $u$, on a $\sqrt{u^2} = \lvert u \rvert$. Avec $u = 3 - \sqrt{5}$ :
$$\sqrt{(3 - \sqrt{5})^2} = \lvert 3 - \sqrt{5} \rvert.$$

**Étape 2 — Déterminer le signe de $3 - \sqrt{5}$.**
On compare $3$ et $\sqrt{5}$ en comparant leurs carrés : $3^2 = 9$ et $(\sqrt{5})^2 = 5$. Comme $9 > 5$, on a $3 > \sqrt{5}$, donc $3 - \sqrt{5} > 0$. Par conséquent :
$$\lvert 3 - \sqrt{5} \rvert = 3 - \sqrt{5}.$$

**Étape 3 — Éliminer les autres propositions.**
B, $\sqrt{5} - 3$, est négatif (environ $-0{,}764$) alors qu'une racine carrée est positive ou nulle. C, $3 + \sqrt{5}$, a pour carré $14 + 6\sqrt{5}$, différent de $(3 - \sqrt{5})^2 = 14 - 6\sqrt{5}$. D, $9 - \sqrt{5} \approx 6{,}764$, alors que $3 - \sqrt{5} \approx 0{,}764$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3 - \sqrt{5}$ ».`,
    r`**Étape 1 — Utiliser la propriété $\sqrt{u^2} = \lvert u \rvert$.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. Avec $u = 1 - \sqrt{2}$ :
$$\sqrt{(1 - \sqrt{2})^2} = \lvert 1 - \sqrt{2} \rvert.$$

**Étape 2 — Déterminer le signe de $1 - \sqrt{2}$.**
On compare les carrés : $1^2 = 1$ et $(\sqrt{2})^2 = 2$. Comme $1 < 2$, on a $1 < \sqrt{2}$, donc $1 - \sqrt{2} < 0$. Ainsi :
$$\lvert 1 - \sqrt{2} \rvert = -(1 - \sqrt{2}) = \sqrt{2} - 1.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{2} - 1 \approx 0{,}414 > 0$, ce qui est normal pour une racine carrée. De plus, $(1 - \sqrt{2})^2 = 1 - 2\sqrt{2} + 2 = 3 - 2\sqrt{2}$ et $(\sqrt{2} - 1)^2 = 2 - 2\sqrt{2} + 1 = 3 - 2\sqrt{2}$ : les deux carrés coïncident.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{2} - 1}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
- A : $\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25}\,\sqrt{2} = 5\sqrt{2}$. A est vraie.
- B : $\sqrt{18} = \sqrt{9 \times 2} = \sqrt{9}\,\sqrt{2} = 3\sqrt{2}$. B est vraie.

**Étape 2 — Vérifier la proposition D.**
$\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36}\,\sqrt{2} = 6\sqrt{2}$. D est vraie.

**Étape 3 — Éliminer la proposition C.**
$\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$, et non $4\sqrt{3}$. En effet, $(4\sqrt{3})^2 = 16 \times 3 = 48 \neq 12$. C est fausse.

**Étape 4 — Conclure.**
Les égalités vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{50} = 5\sqrt{2}$ », la proposition B : « $\sqrt{18} = 3\sqrt{2}$ » et la proposition D : « $\sqrt{72} = 6\sqrt{2}$ ».`,
    r`**Étape 1 — Développer le premier carré.**
On utilise $(x + y)^2 = x^2 + 2xy + y^2$ avec $x = \sqrt{3}$ et $y = \sqrt{2}$ :
$$(\sqrt{3} + \sqrt{2})^2 = 3 + 2\sqrt{3}\,\sqrt{2} + 2 = 5 + 2\sqrt{6}.$$

**Étape 2 — Développer le second carré.**
De même, avec $(x - y)^2 = x^2 - 2xy + y^2$ :
$$(\sqrt{3} - \sqrt{2})^2 = 3 - 2\sqrt{3}\,\sqrt{2} + 2 = 5 - 2\sqrt{6}.$$

**Étape 3 — Additionner.**
Les termes en $\sqrt{6}$ s'annulent :
$$(5 + 2\sqrt{6}) + (5 - 2\sqrt{6}) = 10.$$
On pouvait aussi utiliser l'identité $(x+y)^2 + (x-y)^2 = 2x^2 + 2y^2$, qui donne directement $2 \times 3 + 2 \times 2 = 10$.

> **Conclusion.** Le résultat est $\boxed{10}$.`,
    r`**Étape 1 — Extraire les carrés parfaits.**
On écrit $20 = 4 \times 5$ et $45 = 9 \times 5$ :
$$\sqrt{20} = \sqrt{4}\,\sqrt{5} = 2\sqrt{5}, \qquad \sqrt{45} = \sqrt{9}\,\sqrt{5} = 3\sqrt{5}.$$

**Étape 2 — Regrouper les termes semblables.**
$$\sqrt{20} + \sqrt{45} = 2\sqrt{5} + 3\sqrt{5} = (2 + 3)\sqrt{5} = 5\sqrt{5}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{20} \approx 4{,}472$ et $\sqrt{45} \approx 6{,}708$, donc la somme vaut environ $11{,}180$. Or $5\sqrt{5} \approx 5 \times 2{,}236 = 11{,}180$. Le résultat est cohérent.

> **Conclusion.** L'expression simplifiée est $\boxed{5\sqrt{5}}$.`,
    r`**Étape 1 — Multiplier par l'expression conjuguée.**
Le conjugué de $\sqrt{5} + 2$ est $\sqrt{5} - 2$. On multiplie le numérateur et le dénominateur par cette expression :
$$\frac{1}{\sqrt{5} + 2} = \frac{\sqrt{5} - 2}{(\sqrt{5} + 2)(\sqrt{5} - 2)}.$$

**Étape 2 — Calculer le dénominateur.**
On utilise $(x + y)(x - y) = x^2 - y^2$ :
$$(\sqrt{5} + 2)(\sqrt{5} - 2) = (\sqrt{5})^2 - 2^2 = 5 - 4 = 1.$$
Ainsi :
$$\frac{1}{\sqrt{5} + 2} = \frac{\sqrt{5} - 2}{1} = \sqrt{5} - 2.$$

**Étape 3 — Éliminer les autres propositions.**
A, $\sqrt{5} + 2 \approx 4{,}236$, ne donne pas $1/4{,}236 \approx 0{,}236$. B, $\frac{\sqrt{5} - 2}{9} \approx 0{,}026$, est neuf fois trop petit. C, $2 - \sqrt{5} \approx -0{,}236$, est négatif. D, $\sqrt{5} - 2 \approx 0{,}236$, convient : $(\sqrt{5} - 2)(\sqrt{5} + 2) = 1$.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{5} - 2$ ».`,
    r`**Étape 1 — Utiliser $\sqrt{u^2} = \lvert u \rvert$ pour chaque expression.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. Il faut donc déterminer le signe de chaque quantité avant de retirer la valeur absolue.

**Étape 2 — Tester les quatre égalités.**
- A : $2 = \sqrt{4} > \sqrt{3}$, donc $2 - \sqrt{3} > 0$ et $\sqrt{(2 - \sqrt{3})^2} = 2 - \sqrt{3}$. Or $\sqrt{3} - 2 < 0$ : A est fausse.
- B : $\sqrt{7} < \sqrt{9} = 3$, donc $\sqrt{7} - 3 < 0$ et $\sqrt{(\sqrt{7} - 3)^2} = 3 - \sqrt{7}$. B est vraie.
- C : $5 = \sqrt{25} > \sqrt{2}$, donc $5 - \sqrt{2} > 0$ et $\sqrt{(5 - \sqrt{2})^2} = 5 - \sqrt{2}$. C est vraie.
- D : $1 = \sqrt{1} < \sqrt{5}$, donc $1 - \sqrt{5} < 0$ et $\sqrt{(1 - \sqrt{5})^2} = \sqrt{5} - 1$. D est vraie.

**Étape 3 — Conclure.**
Les égalités vraies sont B, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition B : « $\sqrt{(\sqrt{7} - 3)^2} = 3 - \sqrt{7}$ », la proposition C : « $\sqrt{(5 - \sqrt{2})^2} = 5 - \sqrt{2}$ » et la proposition D : « $\sqrt{(1 - \sqrt{5})^2} = \sqrt{5} - 1$ ».`,
    r`**Étape 1 — Extraire les carrés parfaits.**
On décompose chaque nombre en isolant un carré parfait :
$$\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt{3}, \qquad \sqrt{27} = \sqrt{9 \times 3} = 3\sqrt{3}, \qquad \sqrt{48} = \sqrt{16 \times 3} = 4\sqrt{3}.$$

**Étape 2 — Regrouper les termes semblables.**
$$\sqrt{75} - \sqrt{27} + \sqrt{48} = 5\sqrt{3} - 3\sqrt{3} + 4\sqrt{3} = (5 - 3 + 4)\sqrt{3} = 6\sqrt{3}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{75} \approx 8{,}660$, $\sqrt{27} \approx 5{,}196$ et $\sqrt{48} \approx 6{,}928$, donc le résultat vaut environ $8{,}660 - 5{,}196 + 6{,}928 = 10{,}392$. Or $6\sqrt{3} \approx 6 \times 1{,}732 = 10{,}392$. Le résultat est cohérent.

> **Conclusion.** L'expression simplifiée est $\boxed{6\sqrt{3}}$.`,
    r`**Étape 1 — Simplifier le premier terme.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. Comme $3 = \sqrt{9} > \sqrt{5}$, on a $3 - \sqrt{5} > 0$, donc :
$$\sqrt{(3 - \sqrt{5})^2} = \lvert 3 - \sqrt{5} \rvert = 3 - \sqrt{5}.$$

**Étape 2 — Simplifier le second terme.**
Comme $1 = \sqrt{1} < \sqrt{2}$, on a $1 - \sqrt{2} < 0$, donc :
$$\sqrt{(1 - \sqrt{2})^2} = \lvert 1 - \sqrt{2} \rvert = -(1 - \sqrt{2}) = \sqrt{2} - 1.$$

**Étape 3 — Additionner et vérifier.**
$$(3 - \sqrt{5}) + (\sqrt{2} - 1) = 2 + \sqrt{2} - \sqrt{5}.$$
Numériquement : $3 - \sqrt{5} \approx 0{,}764$, $\sqrt{2} - 1 \approx 0{,}414$, la somme vaut environ $1{,}178$. Or $2 + \sqrt{2} - \sqrt{5} \approx 2 + 1{,}414 - 2{,}236 = 1{,}178$. Les autres propositions sont fausses : A $\approx 2{,}822$, B $\approx 0{,}350$, D $\approx 5{,}650$.

> **Conclusion.** La bonne réponse est la proposition C : « $2 + \sqrt{2} - \sqrt{5}$ ».`,
    r`**Étape 1 — Développer les deux carrés.**
On utilise les identités remarquables :
$$(\sqrt{5} + \sqrt{2})^2 = 5 + 2\sqrt{5}\,\sqrt{2} + 2 = 7 + 2\sqrt{10},$$
$$(\sqrt{5} - \sqrt{2})^2 = 5 - 2\sqrt{5}\,\sqrt{2} + 2 = 7 - 2\sqrt{10}.$$

**Étape 2 — Faire la différence.**
En retranchant :
$$(7 + 2\sqrt{10}) - (7 - 2\sqrt{10}) = 2\sqrt{10} + 2\sqrt{10} = 4\sqrt{10}.$$
On pouvait aussi utiliser l'identité $(x+y)^2 - (x-y)^2 = 4xy$ avec $x = \sqrt{5}$ et $y = \sqrt{2}$ : on obtient directement $4\sqrt{10}$.

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{5} + \sqrt{2} \approx 3{,}650$ et $\sqrt{5} - \sqrt{2} \approx 0{,}822$. Leurs carrés valent environ $13{,}324$ et $0{,}676$, dont la différence est $12{,}648$. Or $4\sqrt{10} \approx 4 \times 3{,}162 = 12{,}648$.

> **Conclusion.** L'expression réduite est $\boxed{4\sqrt{10}}$.`,
    r`**Étape 1 — Rationaliser la première fraction.**
On multiplie le numérateur et le dénominateur par le conjugué $\sqrt{5} + 1$ :
$$\frac{\sqrt{5} + 1}{\sqrt{5} - 1} = \frac{(\sqrt{5} + 1)^2}{(\sqrt{5} - 1)(\sqrt{5} + 1)} = \frac{5 + 2\sqrt{5} + 1}{5 - 1} = \frac{6 + 2\sqrt{5}}{4} = \frac{3 + \sqrt{5}}{2}.$$

**Étape 2 — Rationaliser la seconde fraction.**
De même, avec le conjugué $\sqrt{5} - 1$ :
$$\frac{\sqrt{5} - 1}{\sqrt{5} + 1} = \frac{(\sqrt{5} - 1)^2}{5 - 1} = \frac{6 - 2\sqrt{5}}{4} = \frac{3 - \sqrt{5}}{2}.$$

**Étape 3 — Additionner.**
$$\frac{3 + \sqrt{5}}{2} + \frac{3 - \sqrt{5}}{2} = \frac{3 + \sqrt{5} + 3 - \sqrt{5}}{2} = \frac{6}{2} = 3.$$
Vérification numérique : $\frac{3{,}236}{1{,}236} \approx 2{,}618$ et $\frac{1{,}236}{3{,}236} \approx 0{,}382$, dont la somme vaut bien $3$.

> **Conclusion.** Le résultat est $\boxed{3}$.`,
    r`**Étape 1 — Rationaliser la fraction.**
Le dénominateur est $\sqrt{5} - \sqrt{2}$ ; son conjugué est $\sqrt{5} + \sqrt{2}$. On multiplie en haut et en bas :
$$\frac{3}{\sqrt{5} - \sqrt{2}} = \frac{3(\sqrt{5} + \sqrt{2})}{(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2})} = \frac{3(\sqrt{5} + \sqrt{2})}{5 - 2} = \frac{3(\sqrt{5} + \sqrt{2})}{3} = \sqrt{5} + \sqrt{2}.$$

**Étape 2 — Retrancher $\sqrt{5}$.**
$$\frac{3}{\sqrt{5} - \sqrt{2}} - \sqrt{5} = (\sqrt{5} + \sqrt{2}) - \sqrt{5} = \sqrt{2}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{5} - \sqrt{2} \approx 0{,}822$, donc $3/0{,}822 \approx 3{,}650$. En retranchant $\sqrt{5} \approx 2{,}236$, on obtient environ $1{,}414$, ce qui est bien $\sqrt{2}$.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{2}}$.`,
    r`**Étape 1 — Tester la proposition A.**
On a $\frac{12}{\sqrt{6}} = \frac{12\sqrt{6}}{(\sqrt{6})^2} = \frac{12\sqrt{6}}{6} = 2\sqrt{6}$. En multipliant par $\frac{1}{2}$ :
$$\frac{12}{\sqrt{6}} \times \frac{1}{2} = 2\sqrt{6} \times \frac{1}{2} = \sqrt{6}.$$
A est vraie.

**Étape 2 — Tester les propositions B et D.**
- B : $\sqrt{12} \times \sqrt{2} = \sqrt{24} = \sqrt{4 \times 6} = 2\sqrt{6} \neq \sqrt{6}$. B est fausse.
- D : $\sqrt{54} = \sqrt{9 \times 6} = 3\sqrt{6}$ et $\sqrt{24} = 2\sqrt{6}$, donc $\sqrt{54} - \sqrt{24} + \sqrt{6} = 3\sqrt{6} - 2\sqrt{6} + \sqrt{6} = 2\sqrt{6} \neq \sqrt{6}$. D est fausse.

**Étape 3 — Tester la proposition C.**
Pour $a \ge 0$ et $b > 0$, $\sqrt{54} \div \sqrt{9} = \sqrt{\frac{54}{9}} = \sqrt{6}$. C est vraie.

**Étape 4 — Conclure.**
Les expressions égales à $\sqrt{6}$ sont A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{12}{\sqrt{6}} \times \frac{1}{2}$ » et la proposition C : « $\sqrt{54} \div \sqrt{9}$ ».`,
    r`**Étape 1 — Chercher un carré de la forme $(\sqrt{a} - \sqrt{b})^2$.**
On veut écrire $8 - 4\sqrt{3}$ sous la forme $a + b - 2\sqrt{ab}$ avec $a$ et $b$ entiers positifs. En identifiant :
$$a + b = 8 \qquad\text{et}\qquad 2\sqrt{ab} = 4\sqrt{3}, \quad\text{soit}\quad \sqrt{ab} = 2\sqrt{3}, \quad ab = 12.$$
Les nombres $6$ et $2$ ont pour somme $8$ et pour produit $12$ : on teste $a = 6$ et $b = 2$.

**Étape 2 — Vérifier le développement.**
$$(\sqrt{6} - \sqrt{2})^2 = (\sqrt{6})^2 - 2\sqrt{6}\,\sqrt{2} + (\sqrt{2})^2 = 6 - 2\sqrt{12} + 2.$$
Or $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$, donc $2\sqrt{12} = 4\sqrt{3}$ et :
$$(\sqrt{6} - \sqrt{2})^2 = 8 - 4\sqrt{3}.$$

**Étape 3 — Prendre la racine carrée.**
Comme $\sqrt{6} > \sqrt{2}$, le nombre $\sqrt{6} - \sqrt{2}$ est strictement positif. C'est donc l'unique racine carrée positive de $8 - 4\sqrt{3}$ :
$$\sqrt{8 - 4\sqrt{3}} = \sqrt{6} - \sqrt{2}.$$

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{6} - \sqrt{2}}$.`,
    r`**Étape 1 — Reconnaître un carré remarquable.**
On cherche à écrire $7 - 4\sqrt{3}$ sous la forme $(\sqrt{a} - \sqrt{b})^2 = a + b - 2\sqrt{ab}$. On veut $a + b = 7$ et $2\sqrt{ab} = 4\sqrt{3}$, donc $ab = 12$. Les nombres $4$ et $3$ conviennent : $4 + 3 = 7$ et $4 \times 3 = 12$. Vérifions :
$$(2 - \sqrt{3})^2 = 4 - 4\sqrt{3} + 3 = 7 - 4\sqrt{3}.$$

**Étape 2 — Choisir le signe.**
On a $\sqrt{7 - 4\sqrt{3}} = \lvert 2 - \sqrt{3} \rvert$. Comme $2 = \sqrt{4} > \sqrt{3}$, on a $2 - \sqrt{3} > 0$, donc :
$$\sqrt{7 - 4\sqrt{3}} = 2 - \sqrt{3}.$$

**Étape 3 — Éliminer les autres propositions.**
A, $\sqrt{3} - 2 \approx -0{,}268$, est négatif : impossible pour une racine carrée. C, $2 + \sqrt{3}$, a pour carré $7 + 4\sqrt{3} \neq 7 - 4\sqrt{3}$. D, $\sqrt{7} - 2\sqrt{3} \approx 2{,}646 - 3{,}464 = -0{,}818$, est négatif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $2 - \sqrt{3}$ ».`,
    r`**Étape 1 — Développer le carré de la somme.**
On pose $X = \sqrt{3 + \sqrt{5}} + \sqrt{3 - \sqrt{5}}$. Les nombres sous les racines sont positifs : $3 = \sqrt{9} > \sqrt{5}$, donc $3 - \sqrt{5} > 0$. En développant $(u + v)^2 = u^2 + 2uv + v^2$ :
$$X^2 = (3 + \sqrt{5}) + (3 - \sqrt{5}) + 2\sqrt{(3 + \sqrt{5})(3 - \sqrt{5})}.$$

**Étape 2 — Simplifier le produit sous la racine.**
On utilise $(x + y)(x - y) = x^2 - y^2$ :
$$(3 + \sqrt{5})(3 - \sqrt{5}) = 3^2 - (\sqrt{5})^2 = 9 - 5 = 4.$$
Donc l'expression devient :
$$X^2 = 6 + 2\sqrt{4} = 6 + 2 \times 2 = 10.$$

**Étape 3 — Vérifier.**
Numériquement, $3 + \sqrt{5} \approx 5{,}236$ et $3 - \sqrt{5} \approx 0{,}764$. Leurs racines carrées valent environ $2{,}288$ et $0{,}874$, de somme $3{,}162$, dont le carré vaut bien environ $10$.

> **Conclusion.** Le résultat est $\boxed{10}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
On multiplie le numérateur et le dénominateur par le conjugué $\sqrt{2} + 1$ :
$$\frac{1}{\sqrt{2} - 1} = \frac{\sqrt{2} + 1}{(\sqrt{2} - 1)(\sqrt{2} + 1)} = \frac{\sqrt{2} + 1}{(\sqrt{2})^2 - 1^2} = \frac{\sqrt{2} + 1}{2 - 1} = \sqrt{2} + 1.$$
A est vraie.

**Étape 2 — Vérifier la proposition B.**
Avec le conjugué $\sqrt{5} - \sqrt{3}$ :
$$\frac{1}{\sqrt{5} + \sqrt{3}} = \frac{\sqrt{5} - \sqrt{3}}{(\sqrt{5} + \sqrt{3})(\sqrt{5} - \sqrt{3})} = \frac{\sqrt{5} - \sqrt{3}}{5 - 3} = \frac{\sqrt{5} - \sqrt{3}}{2}.$$
B est vraie.

**Étape 3 — Vérifier la proposition D.**
Avec le conjugué $\sqrt{3} - \sqrt{2}$ :
$$\frac{1}{\sqrt{3} + \sqrt{2}} = \frac{\sqrt{3} - \sqrt{2}}{(\sqrt{3} + \sqrt{2})(\sqrt{3} - \sqrt{2})} = \frac{\sqrt{3} - \sqrt{2}}{3 - 2} = \sqrt{3} - \sqrt{2}.$$
D est vraie.

**Étape 4 — Éliminer la proposition C.**
En multipliant par le conjugué $\sqrt{7} + 2$ :
$$\frac{1}{\sqrt{7} - 2} = \frac{\sqrt{7} + 2}{(\sqrt{7} - 2)(\sqrt{7} + 2)} = \frac{\sqrt{7} + 2}{7 - 4} = \frac{\sqrt{7} + 2}{3}.$$
Cette valeur n'est pas $\sqrt{7} - 2$ (numériquement $1{,}548 \neq 0{,}646$). C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\frac{1}{\sqrt{2} - 1} = \sqrt{2} + 1$ », la proposition B : « $\frac{1}{\sqrt{5} + \sqrt{3}} = \frac{\sqrt{5} - \sqrt{3}}{2}$ » et la proposition D : « $\frac{1}{\sqrt{3} + \sqrt{2}} = \sqrt{3} - \sqrt{2}$ ».`,
    r`**Étape 1 — Reconnaître un carré remarquable.**
On cherche à écrire $9 - 4\sqrt{5}$ sous la forme $(x - y)^2$. Posons $x = \sqrt{5}$ et $y = 2$ :
$$(\sqrt{5} - 2)^2 = (\sqrt{5})^2 - 2 \times \sqrt{5} \times 2 + 2^2 = 5 - 4\sqrt{5} + 4 = 9 - 4\sqrt{5}.$$

**Étape 2 — Déterminer le signe.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. Ici :
$$\sqrt{9 - 4\sqrt{5}} = \sqrt{(\sqrt{5} - 2)^2} = \lvert \sqrt{5} - 2 \rvert.$$
Comme $5 > 4$, on a $\sqrt{5} > \sqrt{4} = 2$, donc $\sqrt{5} - 2 > 0$. Par conséquent :
$$\lvert \sqrt{5} - 2 \rvert = \sqrt{5} - 2.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{5} - 2 \approx 0{,}236 > 0$. De plus, $9 - 4\sqrt{5} \approx 9 - 8{,}944 = 0{,}056$ et $(\sqrt{5} - 2)^2 = 9 - 4\sqrt{5}$ : le résultat est cohérent et positif, comme toute racine carrée.

> **Conclusion.** L'expression simplifiée est $\boxed{\sqrt{5} - 2}$.`,
  ],
  "2nde-reels-p6-s3": [
    r`**Étape 1 — Comparer les carrés des nombres proposés.**
Les quatre nombres sont positifs : comparer leurs carrés revient à les comparer. On obtient :
- A : $(\sqrt{5})^2 = 5$ ;
- B : $(\sqrt{3} + \sqrt{2})^2 = 3 + 2\sqrt{6} + 2 = 5 + 2\sqrt{6}$ ;
- C : $(\sqrt{10})^2 = 10$ ;
- D : $(2\sqrt{2})^2 = 4 \times 2 = 8$.

**Étape 2 — Comparer $5 + 2\sqrt{6}$ et $10$.**
On a $2\sqrt{6} = \sqrt{4 \times 6} = \sqrt{24}$. Comme $24 < 25$, on a $\sqrt{24} < \sqrt{25} = 5$, donc $5 + 2\sqrt{6} < 5 + 5 = 10$. Ainsi le carré de B est strictement inférieur à celui de C.

**Étape 3 — Conclure.**
On a $5 < 8 < 5 + 2\sqrt{6} < 10$ : le plus grand carré est $10$, donc le plus grand nombre est $\sqrt{10}$ (environ $3{,}162$). Numériquement : B $\approx 3{,}146$, D $\approx 2{,}828$, A $\approx 2{,}236$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{10}$ ».`,
    r`**Étape 1 — Élever au carré les deux membres.**
Le nombre $\sqrt{5} + \sqrt{2}$ est positif, donc $\sqrt{n} > \sqrt{5} + \sqrt{2}$ équivaut, en élevant au carré, à :
$$n > (\sqrt{5} + \sqrt{2})^2 = 5 + 2\sqrt{5}\,\sqrt{2} + 2 = 7 + 2\sqrt{10}.$$

**Étape 2 — Encadrer $7 + 2\sqrt{10}$.**
On a $2\sqrt{10} = \sqrt{40}$. Or $36 < 40 < 49$, donc $\sqrt{36} < \sqrt{40} < \sqrt{49}$, c'est-à-dire $6 < 2\sqrt{10} < 7$. En ajoutant $7$ :
$$13 < 7 + 2\sqrt{10} < 14.$$
Plus précisément, $7 + 2\sqrt{10} \approx 13{,}325$.

**Étape 3 — Trouver le plus petit entier.**
Il faut donc $n > 13{,}325$ environ. Le plus petit entier naturel qui convient est $14$. Vérifions : pour $n = 13$, $\sqrt{13} \approx 3{,}606 < 3{,}650 \approx \sqrt{5} + \sqrt{2}$ ; pour $n = 14$, $\sqrt{14} \approx 3{,}742 > 3{,}650$.

> **Conclusion.** Le plus petit entier naturel qui convient est $\boxed{14}$.`,
    r`**Étape 1 — Comparer les carrés.**
Les deux nombres $\sqrt{11}$ et $3{,}3$ sont strictement positifs. On compare leurs carrés :
$$(\sqrt{11})^2 = 11, \qquad 3{,}3^2 = 10{,}89.$$

**Étape 2 — Conclure à partir des carrés.**
Comme $11 > 10{,}89$, on a $(\sqrt{11})^2 > 3{,}3^2$. Pour des réels positifs, l'ordre des carrés est le même que l'ordre des nombres, donc :
$$\sqrt{11} > 3{,}3.$$
Numériquement, $\sqrt{11} \approx 3{,}3166 > 3{,}3$.

**Étape 3 — Éliminer les autres propositions.**
A est l'inégalité inverse, elle est donc fausse. B est fausse puisque $\sqrt{11} \approx 3{,}3166 \neq 3{,}3$ (d'ailleurs $3{,}3^2 = 10{,}89 \neq 11$). D est fausse : la comparaison par les carrés se fait sans calculatrice.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{11} > 3{,}3$ ».`,
    r`**Étape 1 — Utiliser la croissance de la racine carrée.**
La fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$. Pour $n \ge 0$ :
$$\sqrt{n} < \sqrt{20} \iff n < 20.$$

**Étape 2 — Chercher le plus grand entier naturel.**
Les entiers naturels strictement inférieurs à $20$ sont $0, 1, 2, \ldots, 19$. Le plus grand d'entre eux est $19$.

**Étape 3 — Vérifier.**
$\sqrt{19} \approx 4{,}359 < 4{,}472 \approx \sqrt{20}$. En revanche, pour $n = 20$, $\sqrt{20} < \sqrt{20}$ est faux (il y a égalité), et pour $n = 21$, $\sqrt{21} > \sqrt{20}$.

> **Conclusion.** Le plus grand entier naturel qui convient est $\boxed{19}$.`,
    r`**Étape 1 — Utiliser les carrés pour comparer à $\sqrt{10}$.**
Les nombres $\sqrt{2} + \sqrt{3}$ et $\sqrt{10}$ sont positifs. D'une part :
$$(\sqrt{2} + \sqrt{3})^2 = 2 + 2\sqrt{6} + 3 = 5 + 2\sqrt{6}.$$
D'autre part, $(\sqrt{10})^2 = 10$. Or $2\sqrt{6} = \sqrt{24} < \sqrt{25} = 5$, donc $5 + 2\sqrt{6} < 5 + 5 = 10$. Ainsi $(\sqrt{2} + \sqrt{3})^2 < (\sqrt{10})^2$, d'où $\sqrt{2} + \sqrt{3} < \sqrt{10}$. A est vraie, B est fausse et D est vraie.

**Étape 2 — Comparer à $4$.**
On a $(\sqrt{2} + \sqrt{3})^2 = 5 + 2\sqrt{6}$. Comme $\sqrt{6} < \sqrt{9} = 3$, on a $2\sqrt{6} < 6$, donc $5 + 2\sqrt{6} < 11 < 16 = 4^2$. Ainsi $\sqrt{2} + \sqrt{3} < 4$. C est vraie.

**Étape 3 — Conclure.**
Les inégalités vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{2} + \sqrt{3} < \sqrt{10}$ », la proposition C : « $\sqrt{2} + \sqrt{3} < 4$ » et la proposition D : « $(\sqrt{2} + \sqrt{3})^2 < 10$ ».`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On utilise $(x - y)^2 = x^2 - 2xy + y^2$ avec $x = \sqrt{5}$ et $y = \sqrt{2}$ :
$$(\sqrt{5} - \sqrt{2})^2 = (\sqrt{5})^2 - 2\sqrt{5}\,\sqrt{2} + (\sqrt{2})^2.$$

**Étape 2 — Calculer chaque terme.**
On a $(\sqrt{5})^2 = 5$, $(\sqrt{2})^2 = 2$, et $2\sqrt{5}\,\sqrt{2} = 2\sqrt{10}$. Donc :
$$(\sqrt{5} - \sqrt{2})^2 = 5 - 2\sqrt{10} + 2 = 7 - 2\sqrt{10}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{5} - \sqrt{2} \approx 2{,}236 - 1{,}414 = 0{,}822$, dont le carré vaut environ $0{,}676$. Or $7 - 2\sqrt{10} \approx 7 - 2 \times 3{,}162 = 0{,}676$. Le résultat est cohérent. C'est bien le carré d'une différence, donc le double produit est précédé du signe moins.

> **Conclusion.** L'expression développée est $\boxed{7 - 2\sqrt{10}}$.`,
    r`**Étape 1 — Comparer le carré de la somme à des carrés d'entiers.**
Posons $S = \sqrt{5} + \sqrt{8}$. Alors :
$$S^2 = 5 + 2\sqrt{5}\,\sqrt{8} + 8 = 13 + 2\sqrt{40} = 13 + 4\sqrt{10}.$$
Comme $\sqrt{10} \approx 3{,}162$, on a $S^2 \approx 13 + 12{,}649 = 25{,}649$.

**Étape 2 — Encadrer $S$ entre deux entiers consécutifs.**
On compare $S^2$ aux carrés $5^2 = 25$ et $6^2 = 36$ : $25 < S^2 < 36$. En effet, $4\sqrt{10} > 4 \times 3 = 12$, donc $S^2 > 13 + 12 = 25$ ; et $4\sqrt{10} < 4 \times 4 = 16$, donc $S^2 < 13 + 16 = 29 < 36$. Les nombres $S$ et les entiers étant positifs, on a $5 < S < 6$.

**Étape 3 — Conclure.**
Le plus petit entier naturel supérieur ou égal à $S$ est donc $6$ (car $5 < S$, donc $5$ ne convient pas). Vérification numérique : $S \approx 5{,}064$.

> **Conclusion.** Le plus petit entier naturel qui convient est $\boxed{6}$.`,
    r`**Étape 1 — Élever au carré le premier membre.**
Les nombres $\sqrt{6} + \sqrt{2}$ et $\sqrt{15}$ sont positifs ; comparer leurs carrés revient à les comparer :
$$(\sqrt{6} + \sqrt{2})^2 = 6 + 2\sqrt{6}\,\sqrt{2} + 2 = 8 + 2\sqrt{12} = 8 + 4\sqrt{3}.$$

**Étape 2 — Comparer $8 + 4\sqrt{3}$ à $15$.**
On compare $4\sqrt{3}$ à $7$ en comparant leurs carrés : $(4\sqrt{3})^2 = 16 \times 3 = 48$ et $7^2 = 49$. Comme $48 < 49$, on a $4\sqrt{3} < 7$, donc :
$$8 + 4\sqrt{3} < 8 + 7 = 15.$$
Ainsi $(\sqrt{6} + \sqrt{2})^2 < (\sqrt{15})^2$, d'où $\sqrt{6} + \sqrt{2} < \sqrt{15}$.

**Étape 3 — Éliminer les autres propositions.**
B est l'inégalité inverse, fausse. C affirme une égalité, fausse puisque les carrés sont différents ($14{,}928 \ldots \neq 15$). D est fausse : la comparaison par les carrés est une méthode efficace sans calculatrice.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{6} + \sqrt{2} < \sqrt{15}$ ».`,
    r`**Étape 1 — Calculer le carré de $\sqrt{3} + \sqrt{5}$.**
$$(\sqrt{3} + \sqrt{5})^2 = 3 + 2\sqrt{15} + 5 = 8 + 2\sqrt{15}.$$
Tous les nombres comparés étant positifs, il suffit de comparer $8 + 2\sqrt{15}$ aux carrés des autres nombres.

**Étape 2 — Comparer à $\sqrt{15}$ et à $4$.**
- Face à $\sqrt{15}$ : $(2\sqrt{15})^2 = 60 > 49 = 7^2$, donc $2\sqrt{15} > 7$ et $8 + 2\sqrt{15} > 15 = (\sqrt{15})^2$. Ainsi $\sqrt{3} + \sqrt{5} > \sqrt{15}$ : A est vraie.
- Face à $4$ : comme $15 < 16$, on a $\sqrt{15} < 4$, donc $2\sqrt{15} < 8$ et $8 + 2\sqrt{15} < 16 = 4^2$. Ainsi $\sqrt{3} + \sqrt{5} < 4$ : B est vraie, C est fausse.

**Étape 3 — Comparer à $\sqrt{17}$.**
On compare $8 + 2\sqrt{15}$ à $17$, soit $2\sqrt{15}$ à $9$. Or $(2\sqrt{15})^2 = 60 < 81 = 9^2$, donc $2\sqrt{15} < 9$ et $8 + 2\sqrt{15} < 17$. Ainsi $\sqrt{3} + \sqrt{5} < \sqrt{17}$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{3} + \sqrt{5} > \sqrt{15}$ », la proposition B : « $\sqrt{3} + \sqrt{5} < 4$ » et la proposition D : « $\sqrt{3} + \sqrt{5} < \sqrt{17}$ ».`,
    r`**Étape 1 — Encadrer $\sqrt{10} + \sqrt{2}$.**
Posons $S = \sqrt{10} + \sqrt{2}$. Alors :
$$S^2 = 10 + 2\sqrt{10}\,\sqrt{2} + 2 = 12 + 2\sqrt{20} = 12 + 4\sqrt{5}.$$
Comme $2 < \sqrt{5} < 3$, on a $8 < 4\sqrt{5} < 12$, donc $20 < S^2 < 24$.

**Étape 2 — Encadrer $S$ par deux entiers consécutifs.**
On a $4^2 = 16 < 20 < S^2$ et $S^2 < 24 < 25 = 5^2$. Les nombres $S$ et $4$, $5$ étant positifs, on en déduit :
$$4 < S < 5.$$
Plus précisément, $S \approx 3{,}162 + 1{,}414 = 4{,}576$.

**Étape 3 — Trouver le plus grand entier strictement inférieur.**
Les entiers naturels strictement inférieurs à $S$ sont $0, 1, 2, 3, 4$. Le plus grand est $4$. En effet $4 < S$, tandis que $5 > S$.

> **Conclusion.** Le plus grand entier naturel qui convient est $\boxed{4}$.`,
    r`**Étape 1 — Élever chaque nombre au carré.**
Les quatre nombres sont positifs. Pour chacun, on développe le carré :
- A : $(\sqrt{2} + \sqrt{7})^2 = 2 + 2\sqrt{14} + 7 = 9 + 2\sqrt{14}$ ;
- B : $(\sqrt{3} + \sqrt{6})^2 = 3 + 2\sqrt{18} + 6 = 9 + 2\sqrt{18}$ ;
- C : $(\sqrt{4} + \sqrt{5})^2 = 4 + 2\sqrt{20} + 5 = 9 + 2\sqrt{20}$ ;
- D : $(\sqrt{1} + \sqrt{8})^2 = 1 + 2\sqrt{8} + 8 = 9 + 2\sqrt{8}$.

**Étape 2 — Comparer les nombres sous les racines.**
Tous les carrés ont la forme $9 + 2\sqrt{p}$ avec $p$ égal à $14$, $18$, $20$ ou $8$. Comme la fonction racine carrée est croissante, il suffit de comparer les produits :
$$8 < 14 < 18 < 20.$$
Donc $9 + 2\sqrt{8} < 9 + 2\sqrt{14} < 9 + 2\sqrt{18} < 9 + 2\sqrt{20}$.

**Étape 3 — Conclure.**
Le plus grand carré est celui de C, donc le plus grand nombre est $\sqrt{4} + \sqrt{5} = 2 + \sqrt{5} \approx 4{,}236$. Numériquement : A $\approx 4{,}060$, B $\approx 4{,}181$, D $\approx 3{,}828$.

> **Conclusion.** La bonne réponse est la proposition C : « $\sqrt{4} + \sqrt{5}$ ».`,
    r`**Étape 1 — Comparer $2\sqrt{2}$ à $3$.**
Les deux nombres sont positifs. On compare leurs carrés :
$$(2\sqrt{2})^2 = 4 \times 2 = 8 < 9 = 3^2,$$
donc $2\sqrt{2} < 3$. Le nombre A convient.

**Étape 2 — Comparer $\sqrt{3} + 1$ à $3$.**
On élève au carré :
$$(\sqrt{3} + 1)^2 = 3 + 2\sqrt{3} + 1 = 4 + 2\sqrt{3}.$$
Or $\sqrt{3} < \sqrt{4} = 2$, donc $2\sqrt{3} < 4$ et $4 + 2\sqrt{3} < 8 < 9$. Ainsi $\sqrt{3} + 1 < 3$. Le nombre B convient.

**Étape 3 — Éliminer C et D.**
- C : $(\sqrt{2} + \sqrt{3})^2 = 5 + 2\sqrt{6}$. Comme $\sqrt{6} > \sqrt{4} = 2$, on a $2\sqrt{6} > 4$, donc $5 + 2\sqrt{6} > 9$ et $\sqrt{2} + \sqrt{3} > 3$. C ne convient pas.
- D : $2 + \sqrt{5} > 2 + \sqrt{4} = 4 > 3$. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2\sqrt{2}$ » et la proposition B : « $\sqrt{3} + 1$ ».`,
    r`**Étape 1 — Écarter les valeurs approchées.**
Les quatre nombres sont positifs. On peut les comparer par leurs carrés :
- A : $\left(\frac{\sqrt{3} - 1}{2}\right)^2 = \frac{3 - 2\sqrt{3} + 1}{4} = \frac{2 - \sqrt{3}}{2}$ ;
- B : $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ ;
- C : $\left(\frac{\sqrt{5} - 1}{2}\right)^2 = \frac{5 - 2\sqrt{5} + 1}{4} = \frac{3 - \sqrt{5}}{2}$ ;
- D : $\left(\frac{\sqrt{2}}{2}\right)^2 = \frac{2}{4} = \frac{1}{2}$.

**Étape 2 — Comparer les carrés.**
- C est plus grand que B : $\frac{3 - \sqrt{5}}{2} > \frac{1}{4}$ équivaut à $6 - 2\sqrt{5} > 1$, soit $2\sqrt{5} < 5$, ce qui est vrai car $(2\sqrt{5})^2 = 20 < 25$.
- A est plus petit que B : $\frac{2 - \sqrt{3}}{2} < \frac{1}{4}$ équivaut à $4 - 2\sqrt{3} < 1$, soit $3 < 2\sqrt{3}$, vrai car $9 < 12$.
- C est plus petit que D : $\frac{3 - \sqrt{5}}{2} < \frac{1}{2}$ équivaut à $3 - \sqrt{5} < 1$, soit $\sqrt{5} > 2$, vrai car $5 > 4$.

**Étape 3 — Conclure.**
On a donc $A^2 < B^2 < C^2 < D^2 = \frac{1}{2}$ : le plus grand nombre est D, $\frac{\sqrt{2}}{2} \approx 0{,}707$.

> **Conclusion.** La bonne réponse est la proposition D : « $\frac{\sqrt{2}}{2}$ ».`,
    r`**Étape 1 — Élever au carré.**
Le nombre $\sqrt{7} + \sqrt{3}$ est positif, donc $\sqrt{n} > \sqrt{7} + \sqrt{3}$ équivaut à :
$$n > (\sqrt{7} + \sqrt{3})^2 = 7 + 2\sqrt{7}\,\sqrt{3} + 3 = 10 + 2\sqrt{21}.$$

**Étape 2 — Encadrer $10 + 2\sqrt{21}$.**
On écrit $2\sqrt{21} = \sqrt{4 \times 21} = \sqrt{84}$. Or $81 < 84 < 100$, donc $9 < \sqrt{84} < 10$. En ajoutant $10$ :
$$19 < 10 + 2\sqrt{21} < 20.$$
Plus précisément, $10 + 2\sqrt{21} \approx 10 + 9{,}165 = 19{,}165$.

**Étape 3 — Trouver le plus petit entier.**
Il faut $n > 19{,}165$ environ. Le plus petit entier naturel qui convient est donc $20$. Vérifions : pour $n = 19$, $\sqrt{19} \approx 4{,}359 < 4{,}378 \approx \sqrt{7} + \sqrt{3}$ ; pour $n = 20$, $\sqrt{20} \approx 4{,}472 > 4{,}378$.

> **Conclusion.** Le plus petit entier naturel qui convient est $\boxed{20}$.`,
    r`**Étape 1 — Reconnaître une identité remarquable.**
On utilise $(x + y)^2 = x^2 + 2xy + y^2$ avec $x = \sqrt{7}$ et $y = \sqrt{3}$ :
$$(\sqrt{7} + \sqrt{3})^2 = (\sqrt{7})^2 + 2\sqrt{7}\,\sqrt{3} + (\sqrt{3})^2.$$

**Étape 2 — Calculer et réduire.**
On a $(\sqrt{7})^2 = 7$, $(\sqrt{3})^2 = 3$, et $2\sqrt{7}\,\sqrt{3} = 2\sqrt{21}$. Donc :
$$(\sqrt{7} + \sqrt{3})^2 = 7 + 2\sqrt{21} + 3 = 10 + 2\sqrt{21}.$$

**Étape 3 — Vérifier.**
Numériquement, $\sqrt{7} + \sqrt{3} \approx 2{,}646 + 1{,}732 = 4{,}378$, dont le carré vaut environ $19{,}165$. Or $10 + 2\sqrt{21} \approx 10 + 2 \times 4{,}583 = 19{,}166$. Le résultat est cohérent ; le double produit $2\sqrt{21}$ ne doit pas être oublié.

> **Conclusion.** L'expression développée est $\boxed{10 + 2\sqrt{21}}$.`,
    r`**Étape 1 — Vérifier que les deux nombres sont positifs.**
Comme $10 > 7$, on a $\sqrt{10} > \sqrt{7}$, donc $\sqrt{10} - \sqrt{7} > 0$. De même $\sqrt{6} > \sqrt{5}$, donc $\sqrt{6} - \sqrt{5} > 0$. On peut comparer ces deux nombres positifs.

**Étape 2 — Rationaliser les numérateurs.**
En multipliant par l'expression conjuguée :
$$\sqrt{10} - \sqrt{7} = \frac{(\sqrt{10} - \sqrt{7})(\sqrt{10} + \sqrt{7})}{\sqrt{10} + \sqrt{7}} = \frac{10 - 7}{\sqrt{10} + \sqrt{7}} = \frac{3}{\sqrt{10} + \sqrt{7}},$$
$$\sqrt{6} - \sqrt{5} = \frac{6 - 5}{\sqrt{6} + \sqrt{5}} = \frac{1}{\sqrt{6} + \sqrt{5}}.$$

**Étape 3 — Comparer les deux fractions.**
Les dénominateurs sont strictement positifs. Comparons $\frac{3}{\sqrt{10} + \sqrt{7}}$ et $\frac{1}{\sqrt{6} + \sqrt{5}}$ en croisant les produits :
$$3(\sqrt{6} + \sqrt{5}) \quad\text{et}\quad \sqrt{10} + \sqrt{7}.$$
Or $\sqrt{6} > 2$ et $\sqrt{5} > 2$, donc $3(\sqrt{6} + \sqrt{5}) > 3 \times 4 = 12$. D'autre part $\sqrt{10} < 4$ et $\sqrt{7} < 3$, donc $\sqrt{10} + \sqrt{7} < 7$. Ainsi :
$$\frac{3}{\sqrt{10} + \sqrt{7}} > \frac{1}{\sqrt{6} + \sqrt{5}}.$$
Numériquement, $\sqrt{10} - \sqrt{7} \approx 0{,}516 > 0{,}213 \approx \sqrt{6} - \sqrt{5}$. A et C sont donc fausses, et D est fausse car $0{,}516 < 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{10} - \sqrt{7} > \sqrt{6} - \sqrt{5}$ ».`,
    r`**Étape 1 — Vérifier que les nombres sous les racines sont positifs.**
On a $\sqrt{5} < \sqrt{9} = 3$, donc $2\sqrt{5} < 6$ et $6 - 2\sqrt{5} > 0$. Le nombre $6 + 2\sqrt{5}$ est évidemment positif. Les deux racines carrées sont donc définies.

**Étape 2 — Reconnaître deux carrés remarquables.**
On développe :
$$(\sqrt{5} + 1)^2 = 5 + 2\sqrt{5} + 1 = 6 + 2\sqrt{5},$$
$$(\sqrt{5} - 1)^2 = 5 - 2\sqrt{5} + 1 = 6 - 2\sqrt{5}.$$
Comme $\sqrt{5} + 1 > 0$ et $\sqrt{5} - 1 > 0$ (car $\sqrt{5} > \sqrt{1} = 1$), on obtient :
$$\sqrt{6 + 2\sqrt{5}} = \sqrt{5} + 1, \qquad \sqrt{6 - 2\sqrt{5}} = \sqrt{5} - 1.$$

**Étape 3 — Faire la différence.**
$$(\sqrt{5} + 1) - (\sqrt{5} - 1) = \sqrt{5} + 1 - \sqrt{5} + 1 = 2.$$
Vérification numérique : $\sqrt{6 + 2\sqrt{5}} \approx 3{,}236$ et $\sqrt{6 - 2\sqrt{5}} \approx 1{,}236$, dont la différence vaut bien $2$.

> **Conclusion.** Le résultat est $\boxed{2}$.`,
    r`**Étape 1 — Chercher un carré de la forme $(a + b\sqrt{2})^2$.**
On veut écrire $9 + 4\sqrt{2}$ comme le carré d'une somme. Essayons $(1 + 2\sqrt{2})^2$ :
$$(1 + 2\sqrt{2})^2 = 1^2 + 2 \times 1 \times 2\sqrt{2} + (2\sqrt{2})^2 = 1 + 4\sqrt{2} + 8 = 9 + 4\sqrt{2}.$$

**Étape 2 — Prendre la racine carrée.**
Les nombres $1 + 2\sqrt{2}$ et $\sqrt{9 + 4\sqrt{2}}$ sont tous les deux strictement positifs et ont le même carré. Deux réels positifs ayant le même carré sont égaux, donc :
$$\sqrt{9 + 4\sqrt{2}} = 1 + 2\sqrt{2}.$$

**Étape 3 — Vérifier.**
Numériquement, $9 + 4\sqrt{2} \approx 9 + 5{,}657 = 14{,}657$, dont la racine carrée vaut environ $3{,}828$. Or $1 + 2\sqrt{2} \approx 1 + 2{,}828 = 3{,}828$. Le résultat est cohérent et bien positif.

> **Conclusion.** L'expression simplifiée est $\boxed{1 + 2\sqrt{2}}$.`,
    r`**Étape 1 — Vérifier la proposition A.**
Soient $a$ et $b$ deux réels tels que $0 \le a < b$. Alors $b > 0$, donc $b + a > 0$, et $b - a > 0$. Par conséquent :
$$b^2 - a^2 = (b - a)(b + a) > 0, \qquad\text{donc}\qquad a^2 < b^2.$$
De plus, la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$ : comme $0 \le a < b$, on a $\sqrt{a} < \sqrt{b}$. A est vraie.

**Étape 2 — Éliminer les propositions B et C.**
Prenons $a = -3$ et $b = -2$ : on a bien $a < b \le 0$, mais $a^2 = 9$ et $b^2 = 4$, donc $a^2 > b^2$ (et non $a^2 < b^2$). B est fausse. Ce même couple vérifie $a < b$ sans vérifier $a^2 < b^2$ : C est donc fausse aussi. En effet, élever au carré ne conserve l'ordre que pour des nombres positifs.

**Étape 3 — Vérifier la proposition D.**
Pour $a \ge 0$ et $b \ge 0$, la fonction racine carrée est strictement croissante sur $[0\,;\,+\infty[$ : $a < b$ entraîne $\sqrt{a} < \sqrt{b}$, et réciproquement $\sqrt{a} < \sqrt{b}$ entraîne $a < b$ (car $a = (\sqrt{a})^2$ et $b = (\sqrt{b})^2$). D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 \le a < b$, alors $a^2 < b^2$ et $\sqrt{a} < \sqrt{b}$. » et la proposition D : « Pour tous réels $a \ge 0$ et $b \ge 0$, $a < b \iff \sqrt{a} < \sqrt{b}$. »`,
    r`**Étape 1 — Vérifier la positivité des deux nombres.**
On a $17 > 16$, donc $\sqrt{17} > 4$ et $\sqrt{17} - 4 > 0$. De même $16 > 15$, donc $4 > \sqrt{15}$ et $4 - \sqrt{15} > 0$. Les deux nombres à comparer sont strictement positifs.

**Étape 2 — Utiliser les expressions conjuguées.**
En multipliant par l'expression conjuguée :
$$\sqrt{17} - 4 = \frac{(\sqrt{17} - 4)(\sqrt{17} + 4)}{\sqrt{17} + 4} = \frac{17 - 16}{\sqrt{17} + 4} = \frac{1}{\sqrt{17} + 4},$$
$$4 - \sqrt{15} = \frac{(4 - \sqrt{15})(4 + \sqrt{15})}{4 + \sqrt{15}} = \frac{16 - 15}{4 + \sqrt{15}} = \frac{1}{4 + \sqrt{15}}.$$

**Étape 3 — Comparer les deux fractions.**
Comme $17 > 15$, on a $\sqrt{17} > \sqrt{15}$, donc :
$$\sqrt{17} + 4 > 4 + \sqrt{15} > 0.$$
Les deux dénominateurs sont positifs et le premier est strictement plus grand que le second : en passant aux inverses, l'ordre est renversé :
$$\frac{1}{\sqrt{17} + 4} < \frac{1}{4 + \sqrt{15}}.$$
Ainsi $\sqrt{17} - 4 < 4 - \sqrt{15}$. Numériquement, $\sqrt{17} - 4 \approx 0{,}123$ et $4 - \sqrt{15} \approx 0{,}127$. A et C sont fausses. D est fausse car $\sqrt{17} - 4 \approx 0{,}123 < 1$ (en fait $\sqrt{17} < 5$, donc $\sqrt{17} - 4 < 1$).

> **Conclusion.** La bonne réponse est la proposition B : « $\sqrt{17} - 4 < 4 - \sqrt{15}$ ».`,
  ],
  "2nde-reels-p7-s0": [
    r`**Étape 1 — Se rappeler la correspondance intervalle-inégalités.**
Par définition, un réel $x$ appartient à l'intervalle $[a\,;\,b]$ si et seulement si $a \le x \le b$. Les deux crochets sont fermés, donc les deux bornes sont incluses. Ici $a = -3$ et $b = 5$, d'où
$$x \in [-3\,;\,5] \iff -3 \le x \le 5.$$

**Étape 2 — Éliminer les autres propositions.**
A utilise deux inégalités strictes : il exclut les bornes $-3$ et $5$, qui pourtant appartiennent à l'intervalle. C exclut la borne $5$ à cause du crochet ouvert à droite. D exclut la borne $-3$. Par exemple, $x = -3$ et $x = 5$ vérifient bien $-3 \le x \le 5$.

**Étape 3 — Conclure.**
La seule écriture exacte est $-3 \le x \le 5$.

> **Conclusion.** La bonne réponse est la proposition B : « $-3 \le x \le 5$ ».`,
    r`**Étape 1 — Distinguer majoration et minoration.**
Écrire $x \le M$ encadre $x$ par le haut : on dit que $M$ est un majorant de $x$ et que l'inégalité $x \le M$ est une majoration. À l'inverse, écrire $x \ge m$ encadre $x$ par le bas : $m$ est un minorant et l'inégalité est une minoration.

**Étape 2 — Appliquer au cas de l'énoncé.**
La condition donnée est $x \le M$ : le nombre $M$ se trouve au-dessus de $x$ sur la droite numérique. Le nombre $M$ est donc un majorant de $x$ ; on peut aussi dire que $M$ fournit une majoration de $x$.

**Étape 3 — Vérifier sur un exemple.**
Si $x \le 5$, alors $M = 5$ est un majorant de $x$, et $M = 6$ en est un autre. En revanche, $4$ n'est pas un majorant de $x$ si $x = 4{,}5$.

> **Conclusion.** Un nombre $M$ tel que $x \le M$ est un majorant de $x$ (il définit une majoration).`,
    r`**Étape 1 — Chercher les entiers qui majorent $7{,}2$.**
On cherche le plus petit entier $M$ tel que $7{,}2 \le M$. Les entiers candidats sont les entiers situés à droite de $7{,}2$ sur la droite numérique : $8, 9, 10, \ldots$

**Étape 2 — Éliminer les entiers trop petits.**
Les entiers $0, 1, \ldots, 7$ sont strictement inférieurs à $7{,}2$ : ils ne peuvent pas majorer $7{,}2$. Par exemple $7 < 7{,}2$. Le premier entier qui convient est donc $8$, et l'on a bien $7{,}2 \le 8$.

**Étape 3 — Conclure.**
Comme $8$ convient et qu'aucun entier plus petit ne convient, le plus petit entier majorant est $8$.

> **Conclusion.** Le plus petit entier $M$ tel que $7{,}2 \le M$ est $\boxed{8}$.`,
    r`**Étape 1 — Traduire la condition $A \le B$.**
On peut retrancher $A$ aux deux membres d'une inégalité sans en changer le sens : $A \le B$ équivaut à $0 \le B - A$, c'est-à-dire $B - A \ge 0$. Pour démontrer $A \le B$, il suffit donc de démontrer que $B - A$ est positif ou nul. C'est la proposition D.

**Étape 2 — Éliminer les autres propositions.**
A : la somme $A + B$ ne renseigne pas sur l'ordre entre $A$ et $B$ ; par exemple $A = -5$ et $B = -2$ vérifient $A \le B$ mais $A + B = -7 < 0$. B : $B - A \le 0$ signifie $B \le A$, c'est l'inégalité inverse. C : $A - B \ge 0$ signifie $A \ge B$, qui est aussi l'inverse de ce que l'on veut montrer.

**Étape 3 — Vérifier sur un exemple.**
Pour $A = 1$ et $B = 4$, on a $A \le B$ et $B - A = 3 \ge 0$, alors que $A - B = -3 < 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $B - A$ ».`,
    r`**Étape 1 — Donner une valeur approchée de référence.**
On a $\dfrac{5}{3} = 5 \div 3 = 1{,}6666\ldots$, un nombre compris entre $1{,}6$ et $1{,}7$ et, plus grossièrement, entre $1$ et $2$.

**Étape 2 — Tester chaque encadrement.**
A : $1 \le 1{,}666\ldots \le 2$ est vrai. B : $1{,}6 \le 1{,}666\ldots \le 1{,}7$ est vrai, car $1{,}6 < 1{,}666\ldots < 1{,}7$. C : $1{,}7 \le 1{,}666\ldots$ est faux, puisque $1{,}7 > 1{,}666\ldots$ ; cet encadrement est incorrect. D : $0 \le 1{,}666\ldots \le 2$ est vrai.

**Étape 3 — Conclure.**
Les encadrements corrects sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1 \le \dfrac{5}{3} \le 2$ », la proposition B : « $1{,}6 \le \dfrac{5}{3} \le 1{,}7$ » et la proposition D : « $0 \le \dfrac{5}{3} \le 2$ ».`,
    r`**Étape 1 — Encadrer $7$ par deux carrés consécutifs.**
On connaît les carrés des petits entiers : $2^2 = 4$, $3^2 = 9$. Comme $7$ est compris entre $4$ et $9$ :
$$4 \le 7 \le 9.$$

**Étape 2 — Passer à la racine carrée.**
La fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : si $0 \le u \le v$, alors $\sqrt{u} \le \sqrt{v}$. En appliquant à $4 \le 7 \le 9$ :
$$\sqrt{4} \le \sqrt{7} \le \sqrt{9}, \qquad\text{soit}\qquad 2 \le \sqrt{7} \le 3.$$

**Étape 3 — Identifier $n$.**
On a bien la forme $n \le \sqrt{7} \le n+1$ avec $n = 2$. Vérification : $\sqrt{7} \approx 2{,}646$, qui est bien entre $2$ et $3$.

> **Conclusion.** L'entier cherché est $\boxed{2}$.`,
    r`**Étape 1 — Traduire $x \ge -1$ en intervalle.**
L'ensemble des réels $x$ tels que $x \ge -1$ est formé de tous les nombres situés à droite de $-1$, y compris $-1$ lui-même. La borne $-1$ est donc incluse : le crochet est fermé du côté de $-1$. On va jusqu'à $+\infty$, qui n'est jamais inclus : le crochet est toujours ouvert du côté de $+\infty$. On obtient $[-1\,;\,+\infty[$.

**Étape 2 — Éliminer les autres propositions.**
A, $]-\infty\,;\,-1]$, correspond à $x \le -1$ : c'est l'inverse. C, $]-1\,;\,+\infty[$, exclut la valeur $-1$, qui vérifie pourtant $x \ge -1$. D, $]-\infty\,;\,-1[$, correspond à $x < -1$ et n'a pas le bon sens.

**Étape 3 — Vérifier.**
Le nombre $-1$ appartient bien à $[-1\,;\,+\infty[$ et vérifie $-1 \ge -1$ ; le nombre $0$ aussi. Le nombre $-2$ n'appartient pas à cet intervalle et ne vérifie pas $-2 \ge -1$.

> **Conclusion.** La bonne réponse est la proposition B : « $[-1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Distribuer le signe moins.**
On a $D(x) = (2x+3) - (x+5)$. Le signe moins placé devant la parenthèse change le signe de chaque terme de $x+5$ :
$$D(x) = 2x + 3 - x - 5.$$

**Étape 2 — Regrouper les termes.**
Les termes en $x$ donnent $2x - x = x$ et les constantes donnent $3 - 5 = -2$. Ainsi
$$D(x) = x - 2.$$

**Étape 3 — Vérifier sur une valeur.**
Pour $x = 4$ : $(2 \times 4 + 3) - (4 + 5) = 11 - 9 = 2$, et $x - 2 = 4 - 2 = 2$. Pour $x = 0$ : $3 - 5 = -2$ et $0 - 2 = -2$. Les deux expressions coïncident.

> **Conclusion.** On obtient $D(x) = \boxed{x-2}$.`,
    r`**Étape 1 — Retrancher $3{,}14$ aux deux membres.**
On part de l'inégalité $3{,}1415 < \pi$. En retranchant le même nombre $3{,}14$ aux deux membres, on conserve le sens de l'inégalité :
$$3{,}1415 - 3{,}14 < \pi - 3{,}14.$$

**Étape 2 — Effectuer le calcul de gauche.**
On aligne les décimales : $3{,}1415 - 3{,}1400 = 0{,}0015$. Ainsi
$$\pi - 3{,}14 > 0{,}0015.$$
Le nombre $0{,}0015$ est donc une minoration de $\pi - 3{,}14$.

**Étape 3 — Vérifier.**
En utilisant $\pi \approx 3{,}14159$, on obtient $\pi - 3{,}14 \approx 0{,}00159$, qui est bien supérieur à $0{,}0015$. La minoration obtenue est cohérente.

> **Conclusion.** On obtient la minoration $\pi - 3{,}14 > \boxed{0.0015}$.`,
    r`**Étape 1 — Utiliser le sens de l'inégalité.**
On sait que $x \le -2$. Comme $-2 < 0$, on en déduit, par transitivité de l'ordre, que $x < 0$ : le réel $x$ est donc strictement négatif.

**Étape 2 — Éliminer les autres propositions.**
A, $x \ge 2$, est faux : un réel vérifiant $x \le -2$ ne peut pas être supérieur ou égal à $2$. B est faux : $x$ est négatif, pas positif. D est faux : $x \le -2$ n'oblige pas $x$ à être égal à $-2$ ; par exemple $x = -5$ convient aussi. La proposition C est donc la seule correcte.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = -3$, on a bien $-3 \le -2$ et $-3$ est négatif. Pour $x = -2$, $-2 \le -2$ et $-2$ est négatif aussi.

> **Conclusion.** La bonne réponse est la proposition C : « $x$ est négatif. ».`,
    r`**Étape 1 — Ajouter $1$ aux membres de l'encadrement.**
On sait que $-2 \le x \le 5$. En ajoutant $1$ à chaque membre, on conserve l'ordre :
$$-2 + 1 \le x + 1 \le 5 + 1, \qquad\text{soit}\qquad -1 \le x + 1 \le 6.$$
Ainsi, pour tout réel $x$ compris entre $-2$ et $5$, on a $x + 1 \le 6$.

**Étape 2 — Montrer que $6$ est le plus petit majorant possible.**
La valeur $x = 5$ est autorisée, car $-2 \le 5 \le 5$. Pour cette valeur, $x + 1 = 6$. Donc tout nombre $M$ strictement inférieur à $6$ ne peut pas majorer $x + 1$ : la condition $x + 1 \le M$ échoue pour $x = 5$.

**Étape 3 — Conclure.**
La plus petite valeur de $M$ qui convient est donc $6$.

> **Conclusion.** La plus petite majoration possible est $M = \boxed{6}$.`,
    r`**Étape 1 — Développer $A(x)$.**
On développe le produit $(x-3)(x+1)$ :
$$A(x) = x^2 + x - 3x - 3 = x^2 - 2x - 3.$$
Comme $B = -4$, la différence vaut
$$A(x) - B = (x^2 - 2x - 3) - (-4) = x^2 - 2x - 3 + 4 = x^2 - 2x + 1.$$

**Étape 2 — Reconnaître une identité remarquable.**
On reconnaît $(a-b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 1$ :
$$A(x) - B = x^2 - 2x + 1 = (x-1)^2.$$
Un carré est positif ou nul pour tout réel $x$, donc $A(x) - B \ge 0$, c'est-à-dire $A(x) \ge -4$.

**Étape 3 — Vérifier.**
Pour $x = 1$, $A(1) = (-2) \times 2 = -4$, donc $A(1) - B = 0$, ce qui correspond à $(1-1)^2 = 0$. Pour $x = 0$, $A(0) = (-3) \times 1 = -3$, donc $A(0) - B = -3 + 4 = 1$ et $(0-1)^2 = 1$ : les deux expressions coïncident encore.

> **Conclusion.** On obtient $A(x) - B = \boxed{x^2-2x+1}$.`,
    r`**Étape 1 — Multiplier l'encadrement par $-1$.**
On sait que $-4 \le x \le 2$. En multipliant par $-1$, le sens des inégalités change :
$$-2 \le -x \le 4.$$

**Étape 2 — Ajouter $3$.**
En ajoutant $3$ à chaque membre :
$$-2 + 3 \le 3 - x \le 4 + 3, \qquad\text{soit}\qquad 1 \le 3 - x \le 7.$$
Ainsi $3 - x$ ne dépasse jamais $7$.

**Étape 3 — Vérifier que $7$ est atteint.**
La valeur $x = -4$ est dans l'intervalle $[-4\,;\,2]$ et donne $3 - (-4) = 3 + 4 = 7$. La plus grande valeur possible est donc bien $7$.

> **Conclusion.** La plus grande valeur possible de $3 - x$ est $\boxed{7}$.`,
    r`**Étape 1 — Tester la borne $x = 3$.**
L'hypothèse est $x \le 3$ : elle est satisfaite pour $x = 3$, car $3 \le 3$ est vrai. La conclusion annoncée est $x < 3$ : pour $x = 3$, elle est fausse, car $3 < 3$ est faux.

**Étape 2 — Conclure sur l'affirmation.**
Le réel $x = 3$ vérifie l'hypothèse mais pas la conclusion : c'est un contre-exemple. L'implication « si $x \le 3$, alors $x < 3$ » n'est donc pas vraie pour tous les réels $x$. Il ne faut pas confondre l'inégalité large $\le$, qui autorise l'égalité, avec l'inégalité stricte $<$.

**Étape 3 — Vérifier un autre cas.**
Pour $x = 2$, l'hypothèse $2 \le 3$ et la conclusion $2 < 3$ sont vraies toutes les deux. C'est bien le cas limite $x = 3$ qui met l'implication en défaut.

> **Conclusion.** La réponse est « faux » : le contre-exemple $x = 3$ le montre.`,
    r`**Étape 1 — Valider la proposition A.**
On a l'équivalence : $A \le B \iff 0 \le B - A \iff B - A \ge 0$. En effet, on retranche $A$ aux deux membres de $A \le B$ sans changer le sens de l'inégalité. La proposition A est vraie.

**Étape 2 — Examiner les propositions B, C et D.**
B est fausse : l'inégalité $x \le M$ encadre $x$ par le haut, donc $M$ est un majorant de $x$, pas une minoration. C est vraie : c'est la définition même de l'intervalle fermé $[a\,;\,b]$, qui contient tous les réels compris entre $a$ et $b$, bornes incluses. D est vraie : $x \ge m$ signifie que $m$ est un minorant de $x$.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour montrer que $A \le B$, on peut montrer que $B - A \ge 0$. », la proposition C : « L'écriture $a \le x \le b$ signifie que $x \in [a\,;\,b]$. » et la proposition D : « Si $x \ge m$, alors $m$ est un minorant de $x$. ».`,
    r`**Étape 1 — Multiplier l'encadrement de $x$ par $-2$.**
On sait que $-2 \le x \le 3$. En multipliant par $-2$, qui est strictement négatif, le sens des inégalités est renversé :
$$-2 \times 3 \le -2x \le -2 \times (-2), \qquad\text{soit}\qquad -6 \le -2x \le 4.$$

**Étape 2 — Ajouter $5$.**
En ajoutant $5$ à chaque membre :
$$-6 + 5 \le 5 - 2x \le 4 + 5, \qquad\text{soit}\qquad -1 \le 5 - 2x \le 9.$$
Ainsi $5 - 2x$ ne dépasse jamais $9$.

**Étape 3 — Vérifier que $9$ est atteint.**
Pour $x = -2$, qui appartient bien à $[-2\,;\,3]$, on a $5 - 2 \times (-2) = 5 + 4 = 9$. La plus grande valeur possible est donc bien $9$.

> **Conclusion.** La plus grande valeur possible de $5 - 2x$ est $\boxed{9}$.`,
    r`**Étape 1 — Calculer la différence avec $-9$.**
On développe $(x+1)(x-5) = x^2 - 5x + x - 5 = x^2 - 4x - 5$. Puis on ajoute $9$, c'est-à-dire qu'on calcule $(x+1)(x-5) - (-9)$ :
$$(x+1)(x-5) + 9 = x^2 - 4x - 5 + 9 = x^2 - 4x + 4.$$

**Étape 2 — Reconnaître un carré.**
On reconnaît $(a-b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 2$ :
$$x^2 - 4x + 4 = (x-2)^2.$$
Ainsi $(x+1)(x-5) + 9 = (x-2)^2 \ge 0$ pour tout réel $x$, donc $(x+1)(x-5) \ge -9$.

**Étape 3 — Chercher le cas d'égalité.**
Il y a égalité si et seulement si $(x-2)^2 = 0$, c'est-à-dire $x - 2 = 0$, donc $x = 2$. Vérification : $(2+1)(2-5) = 3 \times (-3) = -9$.

> **Conclusion.** L'égalité est atteinte pour $x = \boxed{2}$.`,
    r`**Étape 1 — Calculer la différence $x^2 + 1 - 2x$.**
Pour démontrer $x^2 + 1 \ge 2x$, on étudie la différence $x^2 + 1 - 2x$. En réordonnant les termes :
$$x^2 + 1 - 2x = x^2 - 2x + 1.$$
On reconnaît l'identité remarquable $(a-b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 1$ :
$$x^2 + 1 - 2x = (x-1)^2.$$
C'est la proposition A.

**Étape 2 — Exploiter le résultat.**
Un carré est toujours positif ou nul, donc $(x-1)^2 \ge 0$ pour tout réel $x$. On en déduit $x^2 + 1 - 2x \ge 0$, c'est-à-dire $x^2 + 1 \ge 2x$.

**Étape 3 — Éliminer les autres propositions.**
B développerait $(x+1)^2 = x^2 + 2x + 1$, qui n'est pas égal à $x^2 + 1 - 2x$ (le signe de $2x$ change). C donne l'expression opposée : $2x - (x^2+1) = -(x-1)^2$, qui est négative ou nulle, pas égale à $x^2+1-2x$. D oublie tout simplement le terme $-2x$.

> **Conclusion.** La bonne réponse est la proposition A : « $x^2 + 1 - 2x = (x-1)^2$ ».`,
    r`**Étape 1 — Traduire $2 \le x \le 5$.**
L'encadrement $2 \le x \le 5$ signifie simultanément que $x$ est supérieur ou égal à $2$ et inférieur ou égal à $5$. La proposition A, « $2 \le x$ et $x \le 5$ », est donc vraie.

**Étape 2 — Vérifier les traductions par différences.**
B : $x - 2 \ge 0 \iff x \ge 2$ et $5 - x \ge 0 \iff x \le 5$. Les deux conditions réunies donnent exactement $2 \le x \le 5$ : B est vraie. D : $x - 5 \le 0 \iff x \le 5$ et $2 - x \le 0 \iff x \ge 2$ : D est vraie aussi.

**Étape 3 — Écarter la proposition fausse.**
C : $x \in ]2\,;\,5[$ exclut les bornes $2$ et $5$. Or $x = 2$ vérifie $2 \le x \le 5$ sans appartenir à $]2\,;\,5[$. C n'est donc pas équivalente à l'encadrement.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $2 \le x$ et $x \le 5$ », la proposition B : « $x - 2 \ge 0$ et $5 - x \ge 0$ » et la proposition D : « $x - 5 \le 0$ et $2 - x \le 0$ ».`,
    r`**Étape 1 — Mettre les deux fractions au même dénominateur.**
On veut calculer $B(x) - A(x) = \dfrac{x+5}{2} - \dfrac{2x+3}{4}$. Le dénominateur commun est $4$ : on multiplie le numérateur et le dénominateur de la première fraction par $2$ :
$$\frac{x+5}{2} = \frac{2(x+5)}{4} = \frac{2x+10}{4}.$$

**Étape 2 — Soustraire et réduire.**
$$B(x) - A(x) = \frac{2x+10}{4} - \frac{2x+3}{4} = \frac{(2x+10) - (2x+3)}{4} = \frac{2x + 10 - 2x - 3}{4} = \frac{7}{4}.$$
Les termes en $x$ s'annulent : la différence est constante, égale à $\dfrac{7}{4}$.

**Étape 3 — Interpréter et vérifier.**
Comme $\dfrac{7}{4} > 0$, on a $B(x) - A(x) > 0$, donc $A(x) < B(x)$ pour tout réel $x$. Vérification pour $x = 0$ : $B(0) - A(0) = \dfrac{5}{2} - \dfrac{3}{4} = \dfrac{10}{4} - \dfrac{3}{4} = \dfrac{7}{4}$. La fraction $\dfrac{7}{4}$ est irréductible car $7$ est premier et ne divise pas $4$.

> **Conclusion.** On obtient $B(x) - A(x) = \boxed{7/4}$.`,
  ],
  "2nde-reels-p7-s1": [
    r`**Étape 1 — Additionner les inégalités de même sens.**
On a $1 \le x \le 4$ et $2 \le y \le 6$. En additionnant membre à membre les deux inégalités de gauche, puis celles de droite :
$$1 + 2 \le x + y \le 4 + 6, \qquad\text{soit}\qquad 3 \le x + y \le 10.$$

**Étape 2 — Vérifier que les bornes sont atteintes.**
Pour $x = 1$ et $y = 2$, on obtient $x + y = 3$ ; pour $x = 4$ et $y = 6$, on obtient $x + y = 10$. Aucun encadrement plus étroit n'est donc possible.

**Étape 3 — Éliminer les autres propositions.**
B et D donnent $2$ comme borne inférieure : c'est la borne inférieure de $y$ seule, pas la somme $1 + 2$. C donne $8$ comme borne supérieure, ce qui exclut par exemple $x = 4$ et $y = 6$ dont la somme vaut $10$. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $3 \le x+y \le 10$ ».`,
    r`**Étape 1 — Additionner les deux minorations.**
On sait que $x \ge 2$ et $y \ge 5$. Ces deux inégalités sont de même sens : en les additionnant membre à membre, on obtient
$$x + y \ge 2 + 5, \qquad\text{soit}\qquad x + y \ge 7.$$

**Étape 2 — Vérifier que $7$ est le plus petit minorant possible.**
La valeur $x = 2$ et la valeur $y = 5$ sont autorisées, car $2 \ge 2$ et $5 \ge 5$. Pour ce choix, $x + y = 2 + 5 = 7$. Donc aucun nombre strictement supérieur à $7$ ne peut minorer $x + y$.

**Étape 3 — Conclure.**
La minoration attendue est $x + y \ge 7$.

> **Conclusion.** La minoration obtenue est $x + y \ge \boxed{7}$.`,
    r`**Étape 1 — Rappeler la règle d'addition des inégalités.**
Si $a \le x \le b$ et $c \le y \le d$, alors $a + c \le x + y \le b + d$. Cette propriété vient du fait que l'on peut additionner membre à membre deux inégalités de même sens : si $x \le b$ et $y \le d$, alors $x + y \le b + d$, et de même pour les minorations.

**Étape 2 — Vérifier l'absence de condition de signe.**
Contrairement à la multiplication, l'addition ne renverse jamais l'ordre : ajouter un même nombre aux deux membres d'une inégalité conserve son sens, que ce nombre soit positif ou négatif. Par exemple, avec $-3 \le x \le -1$ et $2 \le y \le 4$, on obtient bien $-3 + 2 \le x + y \le -1 + 4$, soit $-1 \le x + y \le 3$.

**Étape 3 — Conclure.**
La réponse est donc « oui » : aucune condition de signe n'est nécessaire.

> **Conclusion.** La réponse est « oui » : on peut toujours additionner membre à membre deux inégalités de même sens.`,
    r`**Étape 1 — Additionner membre à membre.**
On a $-3 \le x \le 1$ et $0 \le y \le 4$. Les inégalités sont de même sens, donc on peut les additionner :
$$-3 + 0 \le x + y \le 1 + 4, \qquad\text{soit}\qquad -3 \le x + y \le 5.$$

**Étape 2 — Lire la majoration.**
La partie droite de l'encadrement donne $x + y \le 5$ : le nombre $5$ est donc une majoration de $x + y$. Cette borne est atteinte pour $x = 1$ et $y = 4$, qui vérifient bien les deux encadrements.

**Étape 3 — Vérifier.**
Avec $x = 0$ et $y = 0$, on a $x + y = 0$, qui est bien compris entre $-3$ et $5$. La majoration $x + y \le 5$ est correcte et la plus petite possible.

> **Conclusion.** La majoration obtenue est $x + y \le \boxed{5}$.`,
    r`**Étape 1 — Additionner les deux encadrements.**
On sait que $2 \le a \le 5$ et $-4 \le b \le -1$. En additionnant membre à membre :
$$2 + (-4) \le a + b \le 5 + (-1), \qquad\text{soit}\qquad -2 \le a + b \le 4.$$

**Étape 2 — Tester les propositions A et B.**
A : $a + b \ge -2$ est exactement la minoration trouvée, donc A est vraie. B : $a + b \le 4$ est exactement la majoration trouvée, donc B est vraie.

**Étape 3 — Réfuter C et D.**
C : $a + b \le 1$ est faux, car pour $a = 5$ et $b = -1$ on obtient $a + b = 4 > 1$. D : $a + b \ge 0$ est faux, car pour $a = 2$ et $b = -4$ on obtient $a + b = -2 < 0$. Les seules inégalités toujours vraies sont donc A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $a+b \ge -2$ » et la proposition B : « $a+b \le 4$ ».`,
    r`**Étape 1 — Écrire les deux encadrements.**
La longueur vérifie $12{,}4 \le L \le 12{,}6$ et la largeur vérifie $7{,}1 \le \ell \le 7{,}3$ (en cm). Le demi-périmètre est la somme $L + \ell$.

**Étape 2 — Additionner membre à membre.**
$$12{,}4 + 7{,}1 \le L + \ell \le 12{,}6 + 7{,}3, \qquad\text{soit}\qquad 19{,}5 \le L + \ell \le 19{,}9.$$
La plus grande valeur possible est donc $19{,}9$ cm.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $L = 12{,}6$ et $\ell = 7{,}3$, qui sont les bornes supérieures autorisées, on a $L + \ell = 12{,}6 + 7{,}3 = 19{,}9$. La valeur est bien possible.

> **Conclusion.** La plus grande valeur possible du demi-périmètre est $\boxed{19.9}$ cm.`,
    r`**Étape 1 — Additionner les inégalités.**
On sait que $0 < x \le 2$ et $3 \le y < 7$. En additionnant membre à membre : d'une part $0 + 3 < x + y$ (inégalité stricte car $x > 0$), d'autre part $x + y < 2 + 7$ (inégalité stricte car $y < 7$). Donc
$$3 < x + y < 9.$$

**Étape 2 — Vérifier que les bornes ne sont pas atteintes.**
La valeur $3$ serait obtenue pour $x = 0$ et $y = 3$, mais $x = 0$ est exclu par $x > 0$. La valeur $9$ serait obtenue pour $x = 2$ et $y = 7$, mais $y = 7$ est exclu par $y < 7$. Les bornes sont donc bien ouvertes.

**Étape 3 — Éliminer les autres propositions.**
A et C sont fausses car elles laissent croire que $9$ peut être atteint (crochet fermé en $9$). D est fausse car elle laisse croire que $3$ peut être atteint. Seule B donne l'encadrement le plus précis.

> **Conclusion.** La bonne réponse est la proposition B : « $3 < x+y < 9$ ».`,
    r`**Étape 1 — Additionner les trois encadrements.**
On a $1 \le a \le 4$, $-2 \le b \le 3$ et $-5 \le c \le 0$. En additionnant les trois membres de gauche, puis les trois membres de droite :
$$1 + (-2) + (-5) \le a + b + c \le 4 + 3 + 0,$$
soit $-6 \le a + b + c \le 7$.

**Étape 2 — Montrer que $7$ est atteint.**
Choisissons $a = 4$, $b = 3$ et $c = 0$ : ces valeurs vérifient bien les trois encadrements. Alors $a + b + c = 4 + 3 + 0 = 7$. La majoration $7$ est donc la plus petite possible.

**Étape 3 — Vérifier la minoration.**
Pour $a = 1$, $b = -2$ et $c = -5$, on obtient $a + b + c = -6$, ce qui confirme que l'encadrement $-6 \le a + b + c \le 7$ est le plus précis possible.

> **Conclusion.** La plus grande valeur possible de $a+b+c$ est $\boxed{7}$.`,
    r`**Étape 1 — Comparer les sens des inégalités.**
L'élève dispose de $x \le 4$ (sens $\le$) et de $y \ge 3$ (sens $\ge$). Ces deux inégalités sont de sens contraires : on ne peut pas les additionner membre à membre pour obtenir une inégalité sur $x + y$.

**Étape 2 — Trouver un contre-exemple.**
Prenons $x = 4$ et $y = 10$ : on a bien $4 \le 4$ et $10 \ge 3$, mais $x + y = 14$, qui n'est pas inférieur ou égal à $7$. L'affirmation « $x + y \le 7$ » est donc fausse.

**Étape 3 — Expliquer pourquoi.**
Comme $y$ n'est pas majoré (il peut être aussi grand qu'on veut), $x + y$ n'est pas majoré non plus. Le raisonnement correct aurait été d'additionner deux inégalités de même sens, par exemple $x \le 4$ et $y \le 3$, qui donnent $x + y \le 7$.

> **Conclusion.** La réponse est « non » : les deux inégalités sont de sens contraires, donc on ne peut pas les additionner.`,
    r`**Étape 1 — Encadrer chaque prix.**
Le livre coûte entre $12{,}50$ € et $14{,}90$ €, donc $12{,}50 \le L \le 14{,}90$. Le cahier coûte entre $2{,}10$ € et $3{,}20$ €, donc $2{,}10 \le C \le 3{,}20$.

**Étape 2 — Additionner les encadrements.**
La dépense totale est $L + C$. En additionnant membre à membre :
$$12{,}50 + 2{,}10 \le L + C \le 14{,}90 + 3{,}20, \qquad\text{soit}\qquad 14{,}60 \le L + C \le 18{,}10.$$

**Étape 3 — Lire la réponse et vérifier.**
La plus grande dépense totale possible est $18{,}10$ €, atteinte lorsque le livre coûte $14{,}90$ € et le cahier $3{,}20$ €. On vérifie : $14{,}90 + 3{,}20 = 18{,}10$.

> **Conclusion.** La plus grande dépense totale possible est $\boxed{18.1}$ €.`,
    r`**Étape 1 — Additionner les encadrements de même sens.**
On a $-5 \le x \le -1$ et $2 \le y \le 6$. En additionnant membre à membre les inégalités de gauche, puis celles de droite :
$$-5 + 2 \le x + y \le -1 + 6, \qquad\text{soit}\qquad -3 \le x + y \le 5.$$
La règle d'addition des inégalités de même sens s'applique sans condition de signe.

**Étape 2 — Vérifier que les bornes sont atteintes.**
Pour $x = -5$ et $y = 2$, on obtient $x + y = -3$ ; pour $x = -1$ et $y = 6$, on obtient $x + y = 5$. L'encadrement $-3 \le x + y \le 5$ est donc le plus précis possible.

**Étape 3 — Éliminer les autres propositions.**
A et D annoncent $-11$ comme borne inférieure : c'est $-5 - 6$, un calcul qui soustrait les bornes au lieu de les additionner. B donne $1$ comme borne supérieure : c'est $-1 + 2$, qui mélange la borne supérieure de $x$ et la borne inférieure de $y$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-3 \le x+y \le 5$ ».`,
    r`**Étape 1 — Retirer les parenthèses.**
Pour tout réel $x$, on a
$$f(x) = (x + 4) + (-x + 7) = x + 4 - x + 7.$$

**Étape 2 — Regrouper les termes.**
Les termes en $x$ s'annulent : $x - x = 0$. Les constantes s'ajoutent : $4 + 7 = 11$. Ainsi, pour tout réel $x$,
$$f(x) = 11.$$
La fonction $f$ est donc constante : sa valeur ne dépend pas de $x$.

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 2$ : $f(2) = (2 + 4) + (-2 + 7) = 6 + 5 = 11$. Pour $x = -3$ : $f(-3) = (-3 + 4) + (3 + 7) = 1 + 10 = 11$. Les deux calculs donnent bien $11$.

> **Conclusion.** On obtient $f(x) = \boxed{11}$.`,
    r`**Étape 1 — Simplifier $S$.**
On a
$$S = x + y + (x - y) = x + y + x - y = 2x.$$
Les termes en $y$ s'annulent : la valeur de $S$ ne dépend pas de $y$, quelles que soient les valeurs autorisées pour $y$.

**Étape 2 — Encadrer $2x$.**
On sait que $-2 \le x \le 5$. En additionnant l'encadrement de $x$ avec lui-même :
$$-2 + (-2) \le x + x \le 5 + 5, \qquad\text{soit}\qquad -4 \le 2x \le 10.$$
Donc $S = 2x \le 10$.

**Étape 3 — Vérifier que $10$ est atteint.**
Prenons $x = 5$ et $y = 0$ : ces valeurs vérifient bien les encadrements donnés. Alors $S = 5 + 0 + (5 - 0) = 10$. La borne supérieure $10$ est donc atteinte.

> **Conclusion.** La plus grande valeur possible de $S$ est $\boxed{10}$.`,
    r`**Étape 1 — Valider A et B.**
A est la propriété du cours : si $a \le x \le b$ et $c \le y \le d$, alors $a + c \le x + y \le b + d$. Elle est vraie. B : les inégalités $x \le 5$ et $y \le 3$ sont de même sens ; en les additionnant membre à membre, on obtient $x + y \le 8$. B est vraie.

**Étape 2 — Réfuter C.**
Les inégalités $x \le 5$ et $y \ge -2$ sont de sens contraires : on ne peut pas les additionner. En prenant $x = 0$ et $y = 10$, on obtient $x + y = 10 > 3$. C est donc fausse.

**Étape 3 — Valider D.**
Soit $a$ un réel. En ajoutant $a$ à chaque membre de l'encadrement $-1 \le x \le 4$, on conserve l'ordre : $-1 + a \le x + a \le 4 + a$. D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $a \le x \le b$ et $c \le y \le d$, alors $a+c \le x+y \le b+d$. », la proposition B : « Si $x \le 5$ et $y \le 3$, alors $x+y \le 8$. » et la proposition D : « Si $-1 \le x \le 4$, alors $-1+a \le x+a \le 4+a$ pour tout réel $a$. ».`,
    r`**Étape 1 — Analyser les données.**
L'élève écrit $x \ge -2$ (sens $\ge$) et $y \le 4$ (sens $\le$). Ces deux inégalités sont de sens contraires : on ne peut pas les additionner membre à membre, car la règle exige des inégalités de même sens.

**Étape 2 — Réfuter la conclusion par un contre-exemple.**
Prenons $x = 10$ et $y = 4$ : on a bien $10 \ge -2$ et $4 \le 4$, mais $x + y = 14$, qui n'est pas inférieur ou égal à $2$. La conclusion « $x + y \le 2$ » est donc fausse. De plus, $x$ n'est pas majoré et peut être aussi grand qu'on veut, donc $x + y$ n'a aucune majoration.

**Étape 3 — Éliminer les autres phrases.**
A est fausse : on n'obtient pas non plus $x + y \ge 2$ (avec $x = -2$ et $y = -10$, on a $x + y = -12 < 2$). B est hors sujet : il n'y a aucune multiplication par $2$ à faire. C est fausse puisque le contre-exemple précédent invalide la conclusion. La phrase D décrit correctement l'erreur.

> **Conclusion.** La bonne réponse est la proposition D : « Il additionne des inégalités de sens différents, ce qui ne permet pas de majorer $x+y$. ».`,
    r`**Étape 1 — Encadrer la somme des trois durées.**
Notons $t_1, t_2, t_3$ les durées des trois figures. On a $4{,}2 \le t_1 \le 4{,}5$, $3{,}1 \le t_2 \le 3{,}4$ et $5{,}0 \le t_3 \le 5{,}3$. En additionnant les trois encadrements membre à membre :
$$4{,}2 + 3{,}1 + 5{,}0 \le t_1 + t_2 + t_3 \le 4{,}5 + 3{,}4 + 5{,}3,$$
soit $12{,}3 \le t_1 + t_2 + t_3 \le 13{,}2$.

**Étape 2 — Tenir compte de la bonification.**
La durée totale après bonification est $T = t_1 + t_2 + t_3 - 0{,}8$. En retranchant $0{,}8$ à chaque membre de l'encadrement précédent :
$$12{,}3 - 0{,}8 \le T \le 13{,}2 - 0{,}8, \qquad\text{soit}\qquad 11{,}5 \le T \le 12{,}4.$$

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $t_1 = 4{,}2$, $t_2 = 3{,}1$ et $t_3 = 5{,}0$, la somme vaut $12{,}3$ et $T = 12{,}3 - 0{,}8 = 11{,}5$. La plus petite durée possible est donc bien atteinte.

> **Conclusion.** La plus petite durée totale possible est $\boxed{11.5}$ s.`,
    r`**Étape 1 — Retirer les parenthèses.**
Pour tout réel $x$ :
$$A(x) = (x + 1) + (x - 2) + (7 - 2x) = x + 1 + x - 2 + 7 - 2x.$$

**Étape 2 — Regrouper les termes de même nature.**
Les termes en $x$ donnent $x + x - 2x = 0$. Les constantes donnent $1 - 2 + 7 = 6$. Ainsi, pour tout réel $x$,
$$A(x) = 6.$$

**Étape 3 — Vérifier et interpréter.**
Pour $x = 0$ : $A(0) = 1 + (-2) + 7 = 6$. Pour $x = 4$ : $A(4) = 5 + 2 + (-1) = 6$. La somme est constante : les termes en $x$ s'annulent, donc $A(x)$ ne dépend pas de $x$ et son meilleur encadrement est $6 \le A(x) \le 6$.

> **Conclusion.** On obtient $A(x) = \boxed{6}$.`,
    r`**Étape 1 — Calculer l'encadrement de référence.**
On sait que $-2 \le x \le 1$ et $3 \le y \le 5$. En additionnant membre à membre :
$$-2 + 3 \le x + y \le 1 + 5, \qquad\text{soit}\qquad 1 \le x + y \le 6.$$

**Étape 2 — Tester chaque proposition.**
A : $1 \le x + y \le 6$ est exactement l'encadrement de référence : correct. B : $0 \le x + y \le 6$ est vrai, car $x + y \ge 1$ entraîne $x + y \ge 0$ ; l'encadrement est correct, simplement moins précis. D : $1 \le x + y \le 8$ est vrai aussi, car $x + y \le 6$ entraîne $x + y \le 8$. C : $2 \le x + y \le 6$ est faux, car pour $x = -2$ et $y = 3$ on obtient $x + y = 1 < 2$.

**Étape 3 — Conclure.**
Les encadrements corrects sont A, B et D ; C est le seul qui soit faux.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1 \le x+y \le 6$ », la proposition B : « $0 \le x+y \le 6$ » et la proposition D : « $1 \le x+y \le 8$ ».`,
    r`**Étape 1 — Encadrer la masse du troisième colis.**
Notons $m_1$, $m_2$, $m_3$ les masses des trois colis. On a $2{,}4 \le m_1 \le 2{,}6$ et $1{,}8 \le m_2 \le 2{,}0$. Le troisième colis vérifie $m_3 = 2m_1 - 0{,}7$. Comme $2m_1 = m_1 + m_1$, on encadre : $4{,}8 \le 2m_1 \le 5{,}2$, puis $4{,}1 \le m_3 \le 4{,}5$.

**Étape 2 — Additionner les trois masses.**
La masse totale est $M = m_1 + m_2 + m_3$. En additionnant les trois encadrements :
$$2{,}4 + 1{,}8 + 4{,}1 \le M \le 2{,}6 + 2{,}0 + 4{,}5, \qquad\text{soit}\qquad 8{,}3 \le M \le 9{,}1.$$

**Étape 3 — Vérifier que le maximum est atteint.**
Pour $m_1 = 2{,}6$ et $m_2 = 2{,}0$, on a $m_3 = 2 \times 2{,}6 - 0{,}7 = 5{,}2 - 0{,}7 = 4{,}5$ et $M = 2{,}6 + 2{,}0 + 4{,}5 = 9{,}1$ kg. La borne supérieure est bien atteinte.

> **Conclusion.** La plus grande masse totale possible est $\boxed{9.1}$ kg.`,
    r`**Étape 1 — Majorer $x + y$.**
Les inégalités $x \le 4$ et $y \le 6$ sont de même sens (sens $\le$) : en les additionnant membre à membre, on obtient
$$x + y \le 4 + 6, \qquad\text{soit}\qquad x + y \le 10.$$
L'affirmation de l'élève est donc vraie : $10$ est bien une majoration de $x + y$.

**Étape 2 — Montrer que $10$ est le meilleur majorant possible.**
Les valeurs $x = 4$ et $y = 6$ vérifient les hypothèses, car $4 \le 4$ et $6 \le 6$. Pour ce choix, $x + y = 4 + 6 = 10$. Soit $M$ un réel strictement inférieur à $10$ : avec $x = 4$ et $y = 6$, on a $x + y = 10 > M$, donc $x + y \le M$ est faux. Aucun nombre plus petit que $10$ ne peut donc majorer $x + y$.

**Étape 3 — Conclure.**
La majoration $10$ est atteinte et ne peut pas être améliorée.

> **Conclusion.** La réponse est « oui » : $10$ est le meilleur majorant possible de $x+y$.`,
  ],
  "2nde-reels-p7-s2": [
    r`**Étape 1 — Vérifier les signes.**
On a $2 \le x \le 5$ et $3 \le y \le 4$ : tous les nombres sont positifs. Dans ce cas, on peut multiplier terme à terme les inégalités de même sens : si $0 \le a \le x \le b$ et $0 \le c \le y \le d$, alors $ac \le xy \le bd$.

**Étape 2 — Calculer les bornes.**
La borne inférieure est $2 \times 3 = 6$ et la borne supérieure est $5 \times 4 = 20$. Donc
$$6 \le xy \le 20.$$
Les bornes sont atteintes pour $(x;y) = (2;3)$ et $(x;y) = (5;4)$.

**Étape 3 — Éliminer les autres propositions.**
B utilise $5$ comme borne inférieure (confusion avec la borne supérieure de $x$) et $9 = 3 \times 3$ comme borne supérieure. C garde $6$ mais oublie que $y$ peut valoir $4$, ce qui donne $5 \times 4 = 20$. D combine les deux erreurs. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $6 \le xy \le 20$ ».`,
    r`**Étape 1 — Multiplier terme à terme.**
Les réels $x$ et $y$ sont positifs : $0 < 1 \le x \le 4$ et $0 < 2 \le y \le 3$. On peut donc multiplier les inégalités membre à membre :
$$1 \times 2 \le xy \le 4 \times 3, \qquad\text{soit}\qquad 2 \le xy \le 12.$$

**Étape 2 — Lire la borne supérieure.**
Le produit $xy$ ne dépasse jamais $12$. Cette valeur est atteinte pour $x = 4$ et $y = 3$, qui vérifient bien les deux encadrements.

**Étape 3 — Vérifier la cohérence.**
Pour $x = 2$ et $y = 2$, on obtient $xy = 4$, bien compris entre $2$ et $12$. La plus grande valeur possible est donc bien $12$.

> **Conclusion.** La plus grande valeur possible du produit $xy$ est $\boxed{12}$.`,
    r`**Étape 1 — Se souvenir de la règle.**
La multiplication par un nombre négatif renverse l'ordre : si $u \le v$ et $k < 0$, alors $ku \ge kv$. On ne peut donc pas multiplier terme à terme deux inégalités de même sens sans connaître les signes des nombres.

**Étape 2 — Donner un contre-exemple.**
Prenons $-2 \le 1$ et $-1 \le 1$. En multipliant terme à terme les bornes les plus à gauche et les plus à droite, on obtiendrait $(-2) \times (-1) \le 1 \times 1$, c'est-à-dire $2 \le 1$, ce qui est faux.

**Étape 3 — Conclure.**
Il faut passer par les quatre produits aux bornes ou faire une disjonction de cas sur les signes. La réponse est donc « non ».

> **Conclusion.** La réponse est « non » : sans condition de signe, on ne peut pas multiplier terme à terme deux inégalités.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -4$, $b = -2$, $c = 3$ et $d = 5$. Les quatre produits sont :
$$ac = (-4) \times 3 = -12, \qquad ad = (-4) \times 5 = -20,$$
$$bc = (-2) \times 3 = -6, \qquad bd = (-2) \times 5 = -10.$$

**Étape 2 — Prendre le plus petit et le plus grand.**
Le produit $xy$ est toujours compris entre le plus petit et le plus grand de ces quatre nombres. Le plus petit est $-20$ et le plus grand est $-6$, donc
$$-20 \le xy \le -6.$$

**Étape 3 — Vérifier que la borne est atteinte.**
La valeur $-20$ est obtenue pour $x = -4$ et $y = 5$, qui vérifient bien les encadrements. La plus petite valeur possible est donc $-20$.

> **Conclusion.** La plus petite valeur possible du produit $xy$ est $\boxed{-20}$.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = 0$, $b = 2$, $c = -3$ et $d = 4$. Les quatre produits sont :
$$ac = 0 \times (-3) = 0, \qquad ad = 0 \times 4 = 0, \qquad bc = 2 \times (-3) = -6, \qquad bd = 2 \times 4 = 8.$$
Le produit $xy$ est donc compris entre $-6$ et $8$ : $-6 \le xy \le 8$.

**Étape 2 — Tester les propositions A et B.**
A : $xy \ge -6$ est la minoration trouvée, donc A est vraie. B : $xy \le 8$ est la majoration trouvée, donc B est vraie.

**Étape 3 — Réfuter C et D.**
C : $xy \ge 0$ est faux, car pour $x = 2$ et $y = -3$ on obtient $xy = -6 < 0$. D : $xy \le 6$ est faux, car pour $x = 2$ et $y = 4$ on obtient $xy = 8 > 6$. Seules A et B sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $xy \ge -6$ » et la proposition B : « $xy \le 8$ ».`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = 1$, $b = 3$, $c = -2$ et $d = 4$. Les quatre produits sont :
$$ac = 1 \times (-2) = -2, \qquad ad = 1 \times 4 = 4, \qquad bc = 3 \times (-2) = -6, \qquad bd = 3 \times 4 = 12.$$

**Étape 2 — Encadrer le produit.**
Le plus petit de ces produits est $-6$ et le plus grand est $12$, donc
$$-6 \le xy \le 12.$$

**Étape 3 — Vérifier le maximum.**
La valeur $12$ est obtenue pour $x = 3$ et $y = 4$, qui vérifient bien $1 \le x \le 3$ et $-2 \le y \le 4$. La plus grande valeur possible est donc $12$.

> **Conclusion.** La plus grande valeur possible du produit $xy$ est $\boxed{12}$.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -3$, $b = -1$, $c = -4$ et $d = -2$. Les quatre produits sont :
$$ac = (-3) \times (-4) = 12, \qquad ad = (-3) \times (-2) = 6,$$
$$bc = (-1) \times (-4) = 4, \qquad bd = (-1) \times (-2) = 2.$$

**Étape 2 — Encadrer le produit.**
Le plus petit est $2$ et le plus grand est $12$, donc $2 \le xy \le 12$. On remarque que les deux nombres sont négatifs, donc leur produit est positif, et que les bornes ne se multiplient pas terme à terme : $(-3) \times (-4) = 12$ donne le maximum, tandis que $(-1) \times (-2) = 2$ donne le minimum.

**Étape 3 — Éliminer les autres propositions.**
A est fausse car $xy$ peut valoir $12 > 8$ (pour $x = -3$ et $y = -4$). B est fausse car $xy$ est positif. C est fausse car $xy$ peut valoir $2 < 6$ (pour $x = -1$ et $y = -2$). Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $2 \le xy \le 12$ ».`,
    r`**Étape 1 — Vérifier les signes.**
La longueur et la largeur sont positives : $0 < 4{,}2 \le L \le 4{,}5$ et $0 < 2{,}1 \le \ell \le 2{,}3$. On peut donc multiplier terme à terme les deux encadrements.

**Étape 2 — Multiplier membre à membre.**
$$4{,}2 \times 2{,}1 \le L \times \ell \le 4{,}5 \times 2{,}3.$$
On calcule $4{,}2 \times 2{,}1 = 8{,}82$ et $4{,}5 \times 2{,}3 = 10{,}35$. Donc
$$8{,}82 \le L\ell \le 10{,}35.$$

**Étape 3 — Vérifier la borne supérieure.**
La valeur $10{,}35$ est atteinte pour $L = 4{,}5$ et $\ell = 2{,}3$, qui sont les bornes supérieures autorisées. La plus grande aire possible est donc $10{,}35$ cm².

> **Conclusion.** La plus grande aire possible est $\boxed{10.35}$ cm².`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -2$, $b = 3$, $c = -1$ et $d = 4$. Les quatre produits sont :
$$ac = (-2) \times (-1) = 2, \qquad ad = (-2) \times 4 = -8,$$
$$bc = 3 \times (-1) = -3, \qquad bd = 3 \times 4 = 12.$$

**Étape 2 — Encadrer le produit.**
Le plus petit de ces quatre nombres est $-8$ et le plus grand est $12$. Ainsi, pour tous réels $x$ et $y$ vérifiant les encadrements, on a $-8 \le xy \le 12$.

**Étape 3 — Conclure sur l'inégalité demandée.**
Comme $xy \le 12$ pour tous ces réels, l'inégalité $xy \le 12$ est vraie. Elle est même optimale, car $x = 3$ et $y = 4$ donnent $xy = 12$. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai » : le produit $xy$ ne dépasse jamais $12$.`,
    r`**Étape 1 — Distribuer chaque terme du premier facteur.**
On utilise la double distributivité : $(a+b)(c-d) = ac - ad + bc - bd$. Ici,
$$P(x) = (2x+1)(3-x) = 2x \times 3 + 2x \times (-x) + 1 \times 3 + 1 \times (-x).$$

**Étape 2 — Calculer et réduire.**
$$P(x) = 6x - 2x^2 + 3 - x = -2x^2 + 5x + 3.$$
Les termes en $x$ donnent $6x - x = 5x$.

**Étape 3 — Vérifier sur une valeur.**
Pour $x = 1$ : $(2 \times 1 + 1)(3 - 1) = 3 \times 2 = 6$, et $-2 \times 1^2 + 5 \times 1 + 3 = -2 + 5 + 3 = 6$. Pour $x = 0$ : $1 \times 3 = 3$ et $3$ également. Le développement est correct.

> **Conclusion.** On obtient $P(x) = \boxed{-2x^2+5x+3}$.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -2$, $b = 3$, $c = -5$ et $d = 4$. Les quatre produits sont :
$$ac = (-2) \times (-5) = 10, \qquad ad = (-2) \times 4 = -8,$$
$$bc = 3 \times (-5) = -15, \qquad bd = 3 \times 4 = 12.$$

**Étape 2 — Encadrer le produit.**
Le plus petit de ces nombres est $-15$ et le plus grand est $12$, donc
$$-15 \le xy \le 12.$$

**Étape 3 — Vérifier que la borne est atteinte.**
La valeur $-15$ est obtenue pour $x = 3$ et $y = -5$, qui vérifient bien $-2 \le x \le 3$ et $-5 \le y \le 4$. La plus petite valeur possible de $xy$ est donc $-15$.

> **Conclusion.** La plus petite valeur possible du produit $xy$ est $\boxed{-15}$.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -2$, $b = 3$, $c = 1$ et $d = 5$. Les quatre produits sont :
$$ac = (-2) \times 1 = -2, \qquad ad = (-2) \times 5 = -10, \qquad bc = 3 \times 1 = 3, \qquad bd = 3 \times 5 = 15.$$
Le produit $xy$ est donc compris entre $-10$ et $15$ : $-10 \le xy \le 15$.

**Étape 2 — Identifier l'erreur de l'élève.**
L'élève a pris $-2$ comme borne inférieure, c'est-à-dire $a \times c = (-2) \times 1$. Or, comme $x$ peut être négatif et $y$ positif, le produit le plus petit en valeur est obtenu avec le $x$ le plus négatif et le $y$ le plus grand : $(-2) \times 5 = -10$. La borne $-2$ est fausse : pour $x = -2$ et $y = 5$, on a $xy = -10 < -2$. La phrase B décrit correctement l'erreur.

**Étape 3 — Éliminer les autres phrases.**
A est fausse : on n'additionne pas des bornes pour un produit. C est fausse puisque $-2 \le xy$ n'est pas vérifié pour $x = -2$, $y = 5$. D est absurde : on n'inverse pas les bornes d'un intervalle.

> **Conclusion.** La bonne réponse est la proposition B : « Il a multiplié les deux bornes inférieures alors que $x$ peut être négatif : la borne inférieure est $(-2) \times 5 = -10$. ».`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = 2$, $b = 5$, $c = -3$ et $d = -1$. Les quatre produits sont :
$$ac = 2 \times (-3) = -6, \qquad ad = 2 \times (-1) = -2,$$
$$bc = 5 \times (-3) = -15, \qquad bd = 5 \times (-1) = -5.$$

**Étape 2 — Encadrer le produit.**
Le plus petit est $-15$ et le plus grand est $-2$, donc
$$-15 \le xy \le -2.$$
Tous les produits sont négatifs, puisque $x > 0$ et $y < 0$.

**Étape 3 — Vérifier le maximum.**
La valeur $-2$ est obtenue pour $x = 2$ et $y = -1$, qui vérifient bien les encadrements. La plus grande valeur possible est donc $-2$, et non $0$ : le produit ne peut pas être nul car $x \ge 2$ et $y \le -1$.

> **Conclusion.** La plus grande valeur possible du produit $xy$ est $\boxed{-2}$.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -4$, $b = 2$, $c = -1$ et $d = 5$. Les quatre produits sont :
$$ac = (-4) \times (-1) = 4, \qquad ad = (-4) \times 5 = -20, \qquad bc = 2 \times (-1) = -2, \qquad bd = 2 \times 5 = 10.$$
Le plus petit est $-20$ et le plus grand est $10$, donc $-20 \le xy \le 10$.

**Étape 2 — Tester chaque proposition.**
A : $-20 \le xy \le 10$ est exactement l'encadrement de référence : correct. D : $-20 \le xy \le 12$ est vrai aussi, car $xy \le 10$ entraîne $xy \le 12$ : correct, mais moins précis. B : $-4 \le xy \le 10$ est faux, car pour $x = -4$ et $y = 5$ on obtient $xy = -20 < -4$. C : $-20 \le xy \le 8$ est faux, car pour $x = 2$ et $y = 5$ on obtient $xy = 10 > 8$.

**Étape 3 — Conclure.**
Les encadrements corrects sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-20 \le xy \le 10$ » et la proposition D : « $-20 \le xy \le 12$ ».`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -3$, $b = 2$, $c = 1$ et $d = 4$. Les quatre produits sont :
$$ac = (-3) \times 1 = -3, \qquad ad = (-3) \times 4 = -12, \qquad bc = 2 \times 1 = 2, \qquad bd = 2 \times 4 = 8.$$
Le plus petit est $-12$ et le plus grand est $8$, donc l'encadrement le plus précis est $-12 \le xy \le 8$.

**Étape 2 — Éliminer les autres propositions.**
A et D donnent $-3$ comme borne inférieure : c'est $a \times c = (-3) \times 1$, or $y$ peut valoir $4$, ce qui donne $(-3) \times 4 = -12$, plus petit encore. B donne $2$ comme borne supérieure : c'est $b \times c = 2 \times 1$, or $y$ peut valoir $4$, ce qui donne $2 \times 4 = 8$. Seule C est exacte.

**Étape 3 — Vérifier.**
Pour $x = -3$ et $y = 4$, on obtient $xy = -12$ ; pour $x = 2$ et $y = 4$, on obtient $xy = 8$. Les deux bornes sont atteintes.

> **Conclusion.** La bonne réponse est la proposition C : « $-12 \le xy \le 8$ ».`,
    r`**Étape 1 — Encadrer le produit de la base par la hauteur.**
La base et la hauteur sont positives : $0 < 4 \le b \le 6$ et $0 < 2 \le h \le 5$. On peut donc multiplier terme à terme :
$$4 \times 2 \le bh \le 6 \times 5, \qquad\text{soit}\qquad 8 \le bh \le 30.$$

**Étape 2 — Diviser par $2$ pour obtenir l'aire.**
L'aire du triangle est $\mathcal{A} = \dfrac{bh}{2}$. En divisant chaque membre de l'encadrement par $2$, qui est positif, l'ordre est conservé :
$$\frac{8}{2} \le \mathcal{A} \le \frac{30}{2}, \qquad\text{soit}\qquad 4 \le \mathcal{A} \le 15.$$

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $b = 4$ et $h = 2$, on obtient $\mathcal{A} = \dfrac{4 \times 2}{2} = 4$ cm². La plus petite aire possible est donc bien $4$ cm².

> **Conclusion.** La plus petite aire possible du triangle est $\boxed{4}$ cm².`,
    r`**Étape 1 — Développer avec la double distributivité.**
Pour tous réels $a, b, c, d$, on a $(a-b)(c+d) = ac + ad - bc - bd$. Avec $a = 2x$, $b = 3$, $c = x$ et $d = 4$ :
$$f(x) = (2x-3)(x+4) = 2x \times x + 2x \times 4 - 3 \times x - 3 \times 4.$$

**Étape 2 — Calculer et réduire.**
$$f(x) = 2x^2 + 8x - 3x - 12 = 2x^2 + 5x - 12.$$
Les termes en $x$ donnent $8x - 3x = 5x$.

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 1$ : $(2 - 3)(1 + 4) = (-1) \times 5 = -5$ et $2 + 5 - 12 = -5$. Pour $x = 0$ : $(-3) \times 4 = -12$ et $-12$. Le développement est correct.

> **Conclusion.** On obtient $f(x) = \boxed{2x^2+5x-12}$.`,
    r`**Étape 1 — Calculer les quatre produits aux bornes.**
On a $a = -3$, $b = 4$, $c = -2$ et $d = 5$. Les quatre produits sont :
$$ac = (-3) \times (-2) = 6, \qquad ad = (-3) \times 5 = -15,$$
$$bc = 4 \times (-2) = -8, \qquad bd = 4 \times 5 = 20.$$
Le plus petit est $-15$ et le plus grand est $20$, donc pour tous les réels considérés, $-15 \le xy \le 20$.

**Étape 2 — Tester chaque affirmation.**
A : le plus petit des quatre produits vaut bien $-15$ : vraie. B : le plus grand vaut bien $20$ : vraie. C : la multiplication terme à terme donnerait $(-3) \times (-2) = 6$ comme borne inférieure, ce qui est faux puisque $xy$ peut valoir $-15$ ; de plus $-6 \le xy$ est faux pour $x = -3$ et $y = 5$ : C est fausse. D : avec $x = -3$ et $y = 5$, on obtient $xy = -15 < 0$ : le produit peut être négatif, donc D est vraie.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le plus petit des quatre produits $ac$, $ad$, $bc$, $bd$ vaut $-15$. », la proposition B : « Le plus grand des quatre produits $ac$, $ad$, $bc$, $bd$ vaut $20$. » et la proposition D : « Le produit $xy$ peut être négatif. ».`,
    r`**Étape 1 — Encadrer le facteur $y - 1$.**
On sait que $3 \le y \le 5$. En retranchant $1$ à chaque membre, on obtient $2 \le y - 1 \le 4$. Le produit $P = x(y-1)$ est donc le produit de $x \in [-1\,;\,2]$ par $z = y - 1 \in [2\,;\,4]$.

**Étape 2 — Calculer les quatre produits aux bornes.**
Les bornes sont $a = -1$, $b = 2$, $c = 2$ et $d = 4$. Les quatre produits sont :
$$ac = (-1) \times 2 = -2, \qquad ad = (-1) \times 4 = -4, \qquad bc = 2 \times 2 = 4, \qquad bd = 2 \times 4 = 8.$$
Le plus petit est $-4$ et le plus grand est $8$, donc $-4 \le P \le 8$.

**Étape 3 — Vérifier le maximum.**
Pour $x = 2$ et $y = 5$, on a $P = 2 \times (5 - 1) = 2 \times 4 = 8$. La plus grande valeur possible de $P$ est donc bien $8$.

> **Conclusion.** La plus grande valeur possible de $P$ est $\boxed{8}$.`,
    r`**Étape 1 — Multiplier terme à terme.**
Les réels $x$ et $y$ sont strictement positifs : $0 < 1 \le x \le 3$ et $0 < 2 \le y \le 5$. On peut donc multiplier les encadrements membre à membre :
$$1 \times 2 \le xy \le 3 \times 5, \qquad\text{soit}\qquad 2 \le xy \le 15.$$

**Étape 2 — Lire la majoration.**
La partie droite de l'encadrement donne $xy \le 15$ : le produit $xy$ ne peut jamais dépasser $15$. La valeur $15$ est elle-même atteinte pour $x = 3$ et $y = 5$, qui vérifient les hypothèses.

**Étape 3 — Conclure.**
Comme $xy \le 15$ pour tous les réels autorisés, l'inégalité $xy > 15$ n'est jamais vérifiée. La réponse est donc « non ».

> **Conclusion.** La réponse est « non » : le produit $xy$ ne peut pas être strictement supérieur à $15$.`,
  ],
  "2nde-reels-p7-s3": [
    r`**Étape 1 — Vérifier que $x$ est positif.**
On a $0 \le 2 \le x \le 5$. Sur $[0\,;\,+\infty[$, la fonction carré est croissante : si $0 \le a \le x \le b$, alors $a^2 \le x^2 \le b^2$.

**Étape 2 — Élever les bornes au carré.**
$$2^2 \le x^2 \le 5^2, \qquad\text{soit}\qquad 4 \le x^2 \le 25.$$
Les bornes sont atteintes pour $x = 2$ et $x = 5$.

**Étape 3 — Éliminer les autres propositions.**
B donne $10 = 2 \times 5$ comme borne supérieure : c'est un produit, pas un carré. C et D donnent $2$ comme borne inférieure, comme si l'on ne changeait pas les bornes en élevant au carré. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $4 \le x^2 \le 25$ ».`,
    r`**Étape 1 — Encadrer $7$ par deux carrés consécutifs.**
On connaît les carrés des petits entiers : $2^2 = 4$ et $3^2 = 9$. Comme $4 \le 7 \le 9$, on a
$$2^2 \le 7 \le 3^2.$$

**Étape 2 — Appliquer la racine carrée.**
La fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : si $0 \le u \le v$, alors $\sqrt{u} \le \sqrt{v}$. Donc
$$2 \le \sqrt{7} \le 3.$$

**Étape 3 — Identifier $n$.**
On a bien la forme $n \le \sqrt{7} \le n+1$ avec $n = 2$. Vérification : $\sqrt{7} \approx 2{,}646$, qui est bien compris entre $2$ et $3$.

> **Conclusion.** L'entier cherché est $\boxed{2}$.`,
    r`**Étape 1 — Rappeler la définition d'une fonction croissante.**
Une fonction $f$ est croissante sur un intervalle $I$ lorsque, pour tous réels $u$ et $v$ de $I$ tels que $u \le v$, on a $f(u) \le f(v)$.

**Étape 2 — Appliquer à la fonction racine carrée.**
Si $0 \le u \le v$, alors $u \le v$ entraîne $\sqrt{u} \le \sqrt{v}$. Par exemple $4 \le 9$ entraîne $\sqrt{4} = 2 \le 3 = \sqrt{9}$, et $0 \le x \le 3$ entraîne $0 \le \sqrt{x} \le \sqrt{3}$. L'ordre est conservé : la fonction racine carrée est croissante sur $[0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Le mot attendu est « croissante ».

> **Conclusion.** La fonction racine carrée est croissante sur $[0\,;\,+\infty[$.`,
    r`**Étape 1 — Tenir compte du signe de $x$.**
On sait que $-5 \le x \le -2$ : tous les réels de cet intervalle sont négatifs. Sur $]-\infty\,;\,0]$, la fonction carré est décroissante : si $a \le x \le b \le 0$, alors $b^2 \le x^2 \le a^2$.

**Étape 2 — Écrire l'encadrement.**
Avec $a = -5$ et $b = -2$ :
$$(-2)^2 \le x^2 \le (-5)^2, \qquad\text{soit}\qquad 4 \le x^2 \le 25.$$
Le carré renverse donc l'ordre des bornes.

**Étape 3 — Lire la réponse.**
La plus grande valeur possible de $x^2$ est la borne supérieure $25$, atteinte pour $x = -5$. Vérification : $(-5)^2 = 25$.

> **Conclusion.** La plus grande valeur possible de $x^2$ est $\boxed{25}$.`,
    r`**Étape 1 — Utiliser la positivité du carré.**
Pour tout réel $x$, on a $x^2 \ge 0$ : l'inégalité C est donc vraie, et la valeur $0$ est atteinte pour $x = 0$, qui appartient bien à $[-3\,;\,2]$.

**Étape 2 — Chercher la plus grande valeur de $x^2$.**
Le carré est croissant sur $[0\,;\,+\infty[$ et décroissant sur $]-\infty\,;\,0]$. Il faut donc comparer les carrés des bornes : $(-3)^2 = 9$ et $2^2 = 4$. La plus grande valeur est $9$, atteinte pour $x = -3$. Ainsi $x^2 \le 9$ : l'inégalité A est vraie.

**Étape 3 — Réfuter B et D.**
B : $x^2 \ge 4$ est faux, car pour $x = 0$ on obtient $x^2 = 0 < 4$. D : $x^2 \le 4$ est faux, car pour $x = -3$ on obtient $x^2 = 9 > 4$. Seules A et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $x^2 \le 9$ » et la proposition C : « $x^2 \ge 0$ ».`,
    r`**Étape 1 — Appliquer la racine carrée à l'encadrement.**
On a $0 < 1 \le x \le 4$. La fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : en appliquant $\sqrt{\cdot}$ à chaque membre, l'ordre est conservé :
$$\sqrt{1} \le \sqrt{x} \le \sqrt{4}, \qquad\text{soit}\qquad 1 \le \sqrt{x} \le 2.$$

**Étape 2 — Lire la borne supérieure.**
La plus grande valeur possible de $\sqrt{x}$ est $2$. Elle est atteinte pour $x = 4$, qui vérifie bien $1 \le x \le 4$.

**Étape 3 — Vérifier.**
Pour $x = 2$, on a $\sqrt{2} \approx 1{,}414$, qui est bien compris entre $1$ et $2$. Pour $x = 1$, $\sqrt{1} = 1$. L'encadrement est cohérent.

> **Conclusion.** La plus grande valeur possible de $\sqrt{x}$ est $\boxed{2}$.`,
    r`**Étape 1 — Tenir compte du signe des bornes.**
On a $-4 \le x \le -1$ : tous les réels sont négatifs. La fonction carré est décroissante sur $]-\infty\,;\,0]$, donc l'ordre des bornes est renversé lorsqu'on élève au carré :
$$(-1)^2 \le x^2 \le (-4)^2.$$

**Étape 2 — Calculer les bornes.**
$$1 \le x^2 \le 16.$$
Vérification sur un réel intérieur : pour $x = -2$, on a $x^2 = 4$, bien compris entre $1$ et $16$.

**Étape 3 — Éliminer les autres propositions.**
A est absurde, car $16 \le x^2 \le 1$ n'a aucun sens (la borne inférieure dépasse la borne supérieure). C est impossible, car un carré est toujours positif ou nul. D est fausse, car pour $x = -4$ on obtient $x^2 = 16 > 4$. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $1 \le x^2 \le 16$ ».`,
    r`**Étape 1 — Prendre la racine carrée des membres.**
On sait que $x \ge 0$ et $4 \le x^2 \le 49$. Comme tous les nombres sont positifs, la fonction racine carrée, croissante sur $[0\,;\,+\infty[$, permet d'écrire :
$$\sqrt{4} \le \sqrt{x^2} \le \sqrt{49}.$$
Or $\sqrt{x^2} = x$ puisque $x \ge 0$.

**Étape 2 — Calculer les bornes.**
$$\sqrt{4} = 2 \qquad\text{et}\qquad \sqrt{49} = 7, \qquad\text{donc}\qquad 2 \le x \le 7.$$

**Étape 3 — Vérifier la borne supérieure.**
La plus grande valeur possible de $x$ est $7$. Pour $x = 7$, on a $x^2 = 49$, qui vérifie bien $4 \le 49 \le 49$.

> **Conclusion.** La plus grande valeur possible de $x$ est $\boxed{7}$.`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $a = -5$, $x = -3$ et $b = -1$. On a bien $a \le x \le b \le 0$, car $-5 \le -3 \le -1 \le 0$.

**Étape 2 — Calculer les carrés.**
$$a^2 = (-5)^2 = 25, \qquad x^2 = (-3)^2 = 9, \qquad b^2 = (-1)^2 = 1.$$
L'inégalité $a^2 \le x^2 \le b^2$ deviendrait $25 \le 9 \le 1$, ce qui est faux.

**Étape 3 — Énoncer la règle correcte.**
Sur $]-\infty\,;\,0]$, le carré est décroissant : l'ordre est renversé. La bonne formulation est donc $b^2 \le x^2 \le a^2$, soit ici $1 \le 9 \le 25$. L'affirmation de l'énoncé est fausse.

> **Conclusion.** La réponse est « faux » : pour $a \le x \le b \le 0$, on a $b^2 \le x^2 \le a^2$ et non $a^2 \le x^2 \le b^2$.`,
    r`**Étape 1 — Développer le carré.**
On utilise l'identité remarquable $(a-b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 2$ :
$$(x-2)^2 = x^2 - 2 \times x \times 2 + 2^2.$$

**Étape 2 — Réduire.**
$$f(x) = x^2 - 4x + 4.$$

**Étape 3 — Vérifier sur une valeur.**
Pour $x = 3$ : $(3-2)^2 = 1^2 = 1$, et $3^2 - 4 \times 3 + 4 = 9 - 12 + 4 = 1$. Pour $x = 0$ : $(-2)^2 = 4$ et $0 - 0 + 4 = 4$. Le développement est correct.

> **Conclusion.** On obtient $f(x) = \boxed{x^2-4x+4}$.`,
    r`**Étape 1 — Repérer que l'intervalle contient $0$.**
On a $-4 \le x \le 6$, donc $0$ appartient à l'intervalle. La fonction carré n'est pas monotone sur $[-4\,;\,6]$ : elle décroît sur $[-4\,;\,0]$ puis croît sur $[0\,;\,6]$. Le minimum est donc $0$, atteint pour $x = 0$.

**Étape 2 — Comparer les carrés des bornes.**
Pour le maximum, on compare les carrés des deux bornes : $(-4)^2 = 16$ et $6^2 = 36$. Sur $[0\,;\,6]$, $x^2 \le 36$ ; sur $[-4\,;\,0]$, $x^2 \le 16 \le 36$. Donc pour tout $x$ de l'intervalle,
$$0 \le x^2 \le 36.$$

**Étape 3 — Vérifier que $36$ est atteint.**
La valeur $x = 6$ appartient à l'intervalle et donne $x^2 = 36$. La plus grande valeur possible est donc bien $36$.

> **Conclusion.** La plus grande valeur possible de $x^2$ est $\boxed{36}$.`,
    r`**Étape 1 — Utiliser l'équivalence du cours.**
Pour $M \ge 0$, l'inégalité $x^2 \le M^2$ équivaut à $|x| \le M$, c'est-à-dire à $-M \le x \le M$. Ici $M = 3$, car $9 = 3^2$.

**Étape 2 — Traduire l'inégalité.**
$$x^2 \le 9 \iff |x| \le 3 \iff -3 \le x \le 3.$$
La proposition C est donc la bonne.

**Étape 3 — Éliminer les autres propositions.**
A et B oublient les réels négatifs : pour $x = -2$, on a $x^2 = 4 \le 9$ alors que $x$ n'est pas dans $[0\,;\,3]$ et n'est pas positif. D est trop large : avec $x = -5$, on a bien $-9 \le x \le 9$, mais $x^2 = 25 > 9$. Seule C est équivalente.

> **Conclusion.** La bonne réponse est la proposition C : « $-3 \le x \le 3$ ».`,
    r`**Étape 1 — Résoudre l'inéquation $x^2 \le 16$.**
On utilise l'équivalence $x^2 \le M^2 \iff -M \le x \le M$ pour $M \ge 0$. Ici $M = 4$, donc
$$x^2 \le 16 \iff -4 \le x \le 4.$$
L'ensemble des réels possibles est l'intervalle $[-4\,;\,4]$.

**Étape 2 — Lire la plus petite valeur.**
La plus petite valeur possible de $x$ est donc la borne inférieure $-4$. Elle est atteinte, car $(-4)^2 = 16 \le 16$.

**Étape 3 — Vérifier.**
Pour $x = -5$, on a $x^2 = 25 > 16$ : $x = -5$ ne convient pas. Pour $x = -4$, $x^2 = 16$ convient. La plus petite valeur possible est bien $-4$.

> **Conclusion.** La plus petite valeur possible de $x$ est $\boxed{-4}$.`,
    r`**Étape 1 — Valider A et B.**
A : si $0 \le x \le 3$, le carré et la racine carrée sont croissants sur $[0\,;\,+\infty[$, donc $0^2 \le x^2 \le 3^2$ et $\sqrt{0} \le \sqrt{x} \le \sqrt{3}$ : A est vraie. B : $x^2 \le 25$ équivaut à $|x| \le 5$, soit $-5 \le x \le 5$ : B est vraie.

**Étape 2 — Valider C et réfuter D.**
C : sur $[-4\,;\,-1]$, le carré est décroissant, donc l'ordre est renversé : $(-1)^2 \le x^2 \le (-4)^2$, soit $1 \le x^2 \le 16$ : C est vraie. D : $x = -2$ vérifie $x^2 = 4 \le 9$, mais pas $0 \le x \le 3$ : D est fausse.

**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 \le x \le 3$, alors $0 \le x^2 \le 9$ et $0 \le \sqrt{x} \le \sqrt{3}$. », la proposition B : « Si $x^2 \le 25$, alors $-5 \le x \le 5$. » et la proposition C : « Si $-4 \le x \le -1$, alors $1 \le x^2 \le 16$. ».`,
    r`**Étape 1 — Simplifier $\sqrt{x^2}$.**
Pour tout réel $x$, on a $\sqrt{x^2} = |x|$. Ici $x$ est négatif, car $-3 \le x \le -1$, donc $|x| = -x$.

**Étape 2 — Encadrer $-x$.**
De $-3 \le x \le -1$, on multiplie par $-1$, ce qui renverse l'ordre :
$$1 \le -x \le 3.$$
Ainsi $1 \le \sqrt{x^2} \le 3$.

**Étape 3 — Éliminer les autres propositions.**
A est absurde (bornes inversées). B est impossible, car une racine carrée est positive ou nulle. C est trop large : la valeur $0$ n'est jamais atteinte, puisque $|x| \ge 1$ ; la borne inférieure est $1$. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $1 \le \sqrt{x^2} \le 3$ ».`,
    r`**Étape 1 — Encadrer $x^2$ et $y^2$.**
Comme $0 < 1 \le x \le 2$, on a $1^2 \le x^2 \le 2^2$, soit $1 \le x^2 \le 4$. Comme $0 < 3 \le y \le 4$, on a $3^2 \le y^2 \le 4^2$, soit $9 \le y^2 \le 16$.

**Étape 2 — Additionner les deux encadrements.**
Les inégalités sont de même sens, donc on peut les additionner membre à membre :
$$1 + 9 \le x^2 + y^2 \le 4 + 16, \qquad\text{soit}\qquad 10 \le x^2 + y^2 \le 20.$$

**Étape 3 — Éliminer les autres propositions.**
B et D donnent des bornes inférieures trop petites : $4 = 1 + 3$ et $9$ oublient que $x^2$ et $y^2$ sont au moins $1$ et $9$. C donne $16$ comme borne supérieure, ce qui oublie la contribution de $x^2$ (au plus $4$). Seule A est exacte ; les bornes sont atteintes pour $(x;y) = (1;3)$ et $(2;4)$.

> **Conclusion.** La bonne réponse est la proposition A : « $10 \le x^2+y^2 \le 20$ ».`,
    r`**Étape 1 — Encadrer $x^2$ et $y^2$ séparément.**
Pour $x \in [-3\,;\,2]$, l'intervalle contient $0$ : le minimum de $x^2$ est $0$ et le maximum est le plus grand des carrés des bornes, $(-3)^2 = 9$ et $2^2 = 4$. Donc $0 \le x^2 \le 9$. Pour $y \in [-1\,;\,4]$, de même, $0 \le y^2 \le 16$ (le maximum est $4^2 = 16$).

**Étape 2 — Additionner les encadrements.**
$$0 + 0 \le x^2 + y^2 \le 9 + 16, \qquad\text{soit}\qquad 0 \le x^2 + y^2 \le 25.$$

**Étape 3 — Vérifier que $25$ est atteint.**
Pour $x = -3$ et $y = 4$, qui appartiennent bien aux intervalles donnés, on obtient $x^2 + y^2 = 9 + 16 = 25$. La plus grande valeur possible est donc $25$.

> **Conclusion.** La plus grande valeur possible de $x^2 + y^2$ est $\boxed{25}$.`,
    r`**Étape 1 — Réfuter A et D par des contre-exemples.**
A : pour $x = -2$, $\sqrt{x^2} = \sqrt{4} = 2 \neq -2$. En général $\sqrt{x^2} = |x|$ et non $x$ : A est fausse. D : pour $x = -5$ et $y = -1$, on a bien $x \le y \le 0$, mais $x^2 = 25 > 1 = y^2$ : sur $]-\infty\,;\,0]$, le carré est décroissant, donc D est fausse.

**Étape 2 — Valider B et C.**
B : c'est l'équivalence du cours $x^2 \le M^2 \iff |x| \le M \iff -M \le x \le M$ pour $M \ge 0$ : B est vraie. C : si $0 \le x \le y$, le carré et la racine carrée sont croissants sur $[0\,;\,+\infty[$, donc $x^2 \le y^2$ et $\sqrt{x} \le \sqrt{y}$ : C est vraie.

**Étape 3 — Conclure.**
Les seules affirmations vraies sont B et C.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si $x^2 \le M^2$ avec $M \ge 0$, alors $-M \le x \le M$. » et la proposition C : « Si $0 \le x \le y$, alors $x^2 \le y^2$ et $\sqrt{x} \le \sqrt{y}$. ».`,
    r`**Étape 1 — Traduire la condition sur le côté.**
Notons $c$ la longueur du côté du carré, en cm. On a $c \ge 0$ et l'aire vaut $c^2$, donc $c^2 \le 50$. Comme la fonction carré est croissante sur $[0\,;\,+\infty[$ et que $50 = (\sqrt{50})^2$,
$$c^2 \le 50 \iff 0 \le c \le \sqrt{50}.$$

**Étape 2 — Encadrer $\sqrt{50}$ entre deux entiers.**
On sait que $49 < 50 < 64$, donc $7^2 < 50 < 8^2$ et, par croissance de la racine carrée, $7 < \sqrt{50} < 8$. Ainsi $c \le \sqrt{50} \approx 7{,}07$.

**Étape 3 — Chercher le plus grand entier.**
Le plus grand entier vérifiant $c \le \sqrt{50}$ est $7$. Vérification : $7^2 = 49 \le 50$, tandis que $8^2 = 64 > 50$. La plus grande longueur entière possible est donc $7$ cm.

> **Conclusion.** La plus grande longueur entière possible du côté est $\boxed{7}$ cm.`,
    r`**Étape 1 — Développer $(x+3)^2$.**
On utilise l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$ avec $a = x$ et $b = 3$ :
$$(x+3)^2 = x^2 + 2 \times x \times 3 + 3^2 = x^2 + 6x + 9.$$

**Étape 2 — Retrancher $x^2$.**
$$g(x) = (x^2 + 6x + 9) - x^2 = 6x + 9.$$
Les termes en $x^2$ s'annulent : l'expression obtenue est affine.

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 1$ : $(1+3)^2 - 1^2 = 16 - 1 = 15$ et $6 \times 1 + 9 = 15$. Pour $x = -2$ : $(-2+3)^2 - (-2)^2 = 1 - 4 = -3$ et $6 \times (-2) + 9 = -3$. Les deux expressions coïncident.

> **Conclusion.** On obtient $g(x) = \boxed{6x+9}$.`,
  ],
  "2nde-reels-p7-s4": [
    r`**Étape 1 — Rappeler la règle de l'inverse.**
La fonction inverse est décroissante sur $]0\,;\,+\infty[$ : si $0 < a \le x \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$.

**Étape 2 — Appliquer avec $a = 2$ et $b = 4$.**
$$ \dfrac{1}{4} \le \dfrac{1}{x} \le \dfrac{1}{2}, \qquad\text{soit}\qquad 0{,}25 \le \dfrac{1}{x} \le 0{,}5. $$
La borne inférieure est atteinte pour $x = 4$ et la borne supérieure pour $x = 2$.

**Étape 3 — Éliminer les autres propositions.**
B renverse l'ordre des bornes, ce qui donnerait $0{,}5 \le 0{,}25$, impossible. C donne $2$ comme borne supérieure : c'est la borne supérieure de $x$, pas de son inverse. D recopie l'encadrement de $x$ sans inverser. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}25 \le \dfrac{1}{x} \le 0{,}5$ ».`,
    r`**Étape 1 — Inverser l'encadrement.**
On a $0 < 4 \le x \le 8$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$ : l'ordre des bornes est renversé.
$$ \dfrac{1}{8} \le \dfrac{1}{x} \le \dfrac{1}{4}. $$

**Étape 2 — Lire la plus grande valeur.**
La borne supérieure est $\dfrac{1}{4} = 0{,}25$. Elle est atteinte pour $x = 4$, qui vérifie bien $4 \le x \le 8$.

**Étape 3 — Vérifier.**
Pour $x = 8$, on obtient $\dfrac{1}{8} = 0{,}125$, bien compris entre $0{,}125$ et $0{,}25$. La plus grande valeur possible de $\dfrac{1}{x}$ est donc $0{,}25$.

> **Conclusion.** La plus grande valeur possible de $\dfrac{1}{x}$ est $\boxed{0.25}$.`,
    r`**Étape 1 — Rappeler la définition.**
Une fonction $f$ est décroissante sur un intervalle $I$ lorsque, pour tous réels $u$ et $v$ de $I$ tels que $u \le v$, on a $f(u) \ge f(v)$ : l'ordre des images est renversé.

**Étape 2 — Vérifier sur la fonction inverse.**
Si $0 < u \le v$, alors en divisant l'inégalité $u \le v$ par le produit positif $uv$, on obtient $\dfrac{1}{v} \le \dfrac{1}{u}$. Par exemple $2 \le 4$ donne $\dfrac{1}{2} = 0{,}5 \ge 0{,}25 = \dfrac{1}{4}$. L'ordre est bien renversé : la fonction inverse est décroissante sur $]0\,;\,+\infty[$.

**Étape 3 — Conclure.**
Le mot attendu est « décroissante ».

> **Conclusion.** Sur $]0\,;\,+\infty[$, la fonction inverse est décroissante.`,
    r`**Étape 1 — Inverser un encadrement de réels négatifs.**
On a $-8 \le x \le -2$, donc $x < 0$. La fonction inverse est aussi décroissante sur $]-\infty\,;\,0[$ : l'ordre des bornes est renversé, mais il faut rester attentif aux signes.
$$ \dfrac{1}{-2} \le \dfrac{1}{x} \le \dfrac{1}{-8}, \qquad\text{soit}\qquad -0{,}5 \le \dfrac{1}{x} \le -0{,}125. $$

**Étape 2 — Lire la plus petite valeur.**
La borne inférieure est $-0{,}5$. C'est bien la plus petite valeur, car $-0{,}5 < -0{,}125$. Elle est atteinte pour $x = -2$.

**Étape 3 — Vérifier.**
Pour $x = -8$, on obtient $\dfrac{1}{-8} = -0{,}125$, qui est plus grand que $-0{,}5$. La plus petite valeur possible est donc $-0{,}5$.

> **Conclusion.** La plus petite valeur possible de $\dfrac{1}{x}$ est $\boxed{-0.5}$.`,
    r`**Étape 1 — Inverser l'encadrement.**
On a $0 < 1 \le x \le 2$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$ :
$$ \dfrac{1}{2} \le \dfrac{1}{x} \le \dfrac{1}{1}, \qquad\text{soit}\qquad 0{,}5 \le \dfrac{1}{x} \le 1. $$

**Étape 2 — Tester les propositions.**
A recopie exactement cet encadrement : A est vraie. D propose $0{,}4 \le \dfrac{1}{x} \le 1{,}2$ : comme $0{,}4 \le 0{,}5$ et $1 \le 1{,}2$, cet encadrement plus large est vrai aussi.

**Étape 3 — Réfuter B et C.**
B affirme $\dfrac{1}{x} \ge 1$, ce qui est faux pour $x = 2$ (on obtient $0{,}5$). C affirme $\dfrac{1}{x} \le 0{,}5$, ce qui est faux pour $x = 1$ (on obtient $1$). Les seules propositions vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0{,}5 \le \dfrac{1}{x} \le 1$ » et la proposition D : « $0{,}4 \le \dfrac{1}{x} \le 1{,}2$ ».`,
    r`**Étape 1 — Inverser l'encadrement.**
On a $0 < 0{,}02 \le x \le 0{,}05$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$ : l'ordre des bornes est renversé.
$$ \dfrac{1}{0{,}05} \le \dfrac{1}{x} \le \dfrac{1}{0{,}02}. $$

**Étape 2 — Calculer les bornes.**
$\dfrac{1}{0{,}05} = 20$ et $\dfrac{1}{0{,}02} = 50$, donc $20 \le \dfrac{1}{x} \le 50$. La plus petite valeur possible est $20$.

**Étape 3 — Vérifier.**
Cette valeur est atteinte pour $x = 0{,}05$, qui vérifie bien l'encadrement initial. Pour $x = 0{,}02$, on obtient $50$, la plus grande valeur. La plus petite valeur possible de $\dfrac{1}{x}$ est donc $20$.

> **Conclusion.** La plus petite valeur possible de $\dfrac{1}{x}$ est $\boxed{20}$.`,
    r`**Étape 1 — Inverser un encadrement négatif.**
On a $-4 \le x \le -2$, donc $x < 0$. La fonction inverse est décroissante sur $]-\infty\,;\,0[$ : l'ordre des bornes est renversé.
$$ \dfrac{1}{-2} \le \dfrac{1}{x} \le \dfrac{1}{-4}, \qquad\text{soit}\qquad -\dfrac{1}{2} \le \dfrac{1}{x} \le -\dfrac{1}{4}. $$

**Étape 2 — Vérifier par un exemple.**
Pour $x = -3$, on obtient $\dfrac{1}{-3} = -\dfrac{1}{3} \approx -0{,}333$, qui est bien compris entre $-\dfrac{1}{2} = -0{,}5$ et $-\dfrac{1}{4} = -0{,}25$.

**Étape 3 — Éliminer les autres propositions.**
A donne $-2$ et $-1$ : ces nombres ne sont pas les inverses des bornes. C renverse l'ordre des valeurs négatives, ce qui est impossible puisque $-\dfrac{1}{4} > -\dfrac{1}{2}$. D donne un inverse positif, alors que $x$ est négatif. Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « $-\dfrac{1}{2} \le \dfrac{1}{x} \le -\dfrac{1}{4}$ ».`,
    r`**Étape 1 — Encadrer $\dfrac{1}{y}$.**
On a $0 < 2 \le y \le 3$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$ :
$$ \dfrac{1}{3} \le \dfrac{1}{y} \le \dfrac{1}{2}. $$

**Étape 2 — Multiplier par $x$.**
On sait que $0 < 6 \le x \le 12$ et que $\dfrac{1}{y}$ est positif : on peut multiplier les encadrements terme à terme. Les produits des bornes sont $6 \times \dfrac{1}{3} = 2$, $6 \times \dfrac{1}{2} = 3$, $12 \times \dfrac{1}{3} = 4$ et $12 \times \dfrac{1}{2} = 6$. Le plus petit est $2$ et le plus grand est $6$, donc $2 \le \dfrac{x}{y} \le 6$.

**Étape 3 — Vérifier le maximum.**
La valeur $6$ est atteinte pour $x = 12$ et $y = 2$, qui vérifient bien les encadrements. La plus grande valeur possible de $\dfrac{x}{y}$ est donc $6$.

> **Conclusion.** La plus grande valeur possible du quotient $\dfrac{x}{y}$ est $\boxed{6}$.`,
    r`**Étape 1 — Rappeler la règle sur un intervalle négatif.**
La fonction inverse est décroissante sur $]-\infty\,;\,0[$ : si $a \le x \le b < 0$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$. Les deux bornes sont négatives et celle qui a la plus grande valeur absolue donne l'inverse le plus proche de $0$.

**Étape 2 — Vérifier par un exemple.**
Prenons $a = -4$ et $b = -2$, avec $x = -3$. On a bien $-4 \le -3 \le -2 < 0$ et
$$ \dfrac{1}{-2} = -0{,}5 \le \dfrac{1}{-3} \approx -0{,}333 \le \dfrac{1}{-4} = -0{,}25. $$
L'encadrement proposé est donc respecté.

**Étape 3 — Conclure.**
La règle est vraie pour tous les réels négatifs de l'intervalle. La réponse est « vrai ».

> **Conclusion.** La réponse est « vrai » : si $a \le x \le b < 0$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$.`,
    r`**Étape 1 — Factoriser le numérateur.**
On reconnaît une différence de deux carrés : $x^2 - 9 = x^2 - 3^2 = (x - 3)(x + 3)$.

**Étape 2 — Simplifier le quotient.**
Pour tout réel $x \neq 3$, on peut diviser le numérateur et le dénominateur par $x - 3$, qui est non nul :
$$ \dfrac{x^2-9}{x-3} = \dfrac{(x-3)(x+3)}{x-3} = x + 3. $$

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 0$ : $\dfrac{0-9}{0-3} = \dfrac{-9}{-3} = 3$ et $0 + 3 = 3$. Pour $x = 4$ : $\dfrac{16-9}{4-3} = 7$ et $4 + 3 = 7$. Les deux expressions coïncident pour $x \neq 3$.

> **Conclusion.** On obtient $\boxed{x+3}$.`,
    r`**Étape 1 — Encadrer l'inverse de $y$.**
On a $-4 \le y \le -2$, donc $y < 0$. La fonction inverse est décroissante sur $]-\infty\,;\,0[$ :
$$ \dfrac{1}{-2} \le \dfrac{1}{y} \le \dfrac{1}{-4}, \qquad\text{soit}\qquad -\dfrac{1}{2} \le \dfrac{1}{y} \le -\dfrac{1}{4}. $$

**Étape 2 — Multiplier par $x$.**
On sait que $0 < 6 \le x \le 12$ et que $\dfrac{1}{y}$ est négatif. Les quatre produits aux bornes sont :
$$ 6 \times \left(-\dfrac{1}{2}\right) = -3, \quad 6 \times \left(-\dfrac{1}{4}\right) = -1{,}5, \quad 12 \times \left(-\dfrac{1}{2}\right) = -6, \quad 12 \times \left(-\dfrac{1}{4}\right) = -3. $$
Le plus petit est $-6$ et le plus grand est $-1{,}5$, donc $-6 \le \dfrac{x}{y} \le -1{,}5$.

**Étape 3 — Éliminer les autres propositions.**
A oublie de multiplier par $x$ : c'est seulement l'encadrement de $\dfrac{1}{y}$. B donne $-3$ comme borne inférieure, ce qui est faux car pour $x = 12$ et $y = -2$ on obtient $\dfrac{x}{y} = -6 < -3$. D donne $-3$ comme borne supérieure, ce qui est faux car pour $x = 6$ et $y = -4$ on obtient $\dfrac{x}{y} = -1{,}5 > -3$. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-6 \le \dfrac{x}{y} \le -1{,}5$ ».`,
    r`**Étape 1 — Inverser un encadrement négatif.**
On a $-0{,}5 \le x \le -0{,}2$, donc $x < 0$. La fonction inverse est décroissante sur $]-\infty\,;\,0[$ : l'ordre des bornes est renversé.
$$ \dfrac{1}{-0{,}2} \le \dfrac{1}{x} \le \dfrac{1}{-0{,}5}, \qquad\text{soit}\qquad -5 \le \dfrac{1}{x} \le -2. $$

**Étape 2 — Lire la plus grande valeur.**
La borne supérieure est $-2$. Elle est bien plus grande que $-5$, et elle est atteinte pour $x = -0{,}5$, qui vérifie l'encadrement initial.

**Étape 3 — Vérifier.**
Pour $x = -0{,}2$, on obtient $\dfrac{1}{-0{,}2} = -5$, la plus petite valeur. Pour $x = -0{,}4$, on obtient $-2{,}5$, bien compris entre $-5$ et $-2$. La plus grande valeur possible est donc $-2$.

> **Conclusion.** La plus grande valeur possible de $\dfrac{1}{x}$ est $\boxed{-2}$.`,
    r`**Étape 1 — Encadrer l'inverse de $y$.**
On a $-3 \le y \le -1$, donc $y < 0$. La fonction inverse est décroissante sur $]-\infty\,;\,0[$ :
$$ \dfrac{1}{-1} \le \dfrac{1}{y} \le \dfrac{1}{-3}, \qquad\text{soit}\qquad -1 \le \dfrac{1}{y} \le -\dfrac{1}{3}. $$

**Étape 2 — Multiplier par $x$.**
On a $0 < 6 \le x \le 9$ et $\dfrac{1}{y}$ est négatif. Les quatre produits aux bornes sont :
$$ 6 \times (-1) = -6, \quad 6 \times \left(-\dfrac{1}{3}\right) = -2, \quad 9 \times (-1) = -9, \quad 9 \times \left(-\dfrac{1}{3}\right) = -3. $$
Le plus petit est $-9$ et le plus grand est $-2$, donc $-9 \le \dfrac{x}{y} \le -2$.

**Étape 3 — Tester chaque proposition.**
A est exactement l'encadrement trouvé : vraie. C et D sont des conséquences plus larges de cet encadrement : vraies. B est fausse, car pour $x = 9$ et $y = -1$ on obtient $\dfrac{x}{y} = -9 < -3$. Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $-9 \le \dfrac{x}{y} \le -2$ », la proposition C : « $\dfrac{x}{y} \le -2$ » et la proposition D : « $\dfrac{x}{y} \ge -9$ ».`,
    r`**Étape 1 — Factoriser le numérateur.**
On remarque que $4x^2 = (2x)^2$ et $9 = 3^2$. Le numérateur est donc une différence de deux carrés :
$$ 4x^2 - 9 = (2x)^2 - 3^2 = (2x - 3)(2x + 3). $$

**Étape 2 — Simplifier le quotient.**
Pour tout réel $x \neq \dfrac{3}{2}$, le facteur $2x - 3$ est non nul. On peut donc simplifier :
$$ \dfrac{4x^2-9}{2x-3} = \dfrac{(2x-3)(2x+3)}{2x-3} = 2x + 3. $$

**Étape 3 — Vérifier sur deux valeurs.**
Pour $x = 1$ : $\dfrac{4-9}{2-3} = \dfrac{-5}{-1} = 5$ et $2 \times 1 + 3 = 5$. Pour $x = -1$ : $\dfrac{4-9}{-2-3} = \dfrac{-5}{-5} = 1$ et $2 \times (-1) + 3 = 1$. Les deux expressions coïncident.

> **Conclusion.** On obtient $\boxed{2x+3}$.`,
    r`**Étape 1 — Encadrer $x - 1$.**
On sait que $2 \le x \le 5$. En retranchant $1$ à chaque membre, on obtient :
$$ 1 \le x - 1 \le 4. $$
Ce nombre est strictement positif.

**Étape 2 — Inverser l'encadrement.**
La fonction inverse est décroissante sur $]0\,;\,+\infty[$ : l'ordre des bornes est renversé.
$$ \dfrac{1}{4} \le \dfrac{1}{x-1} \le \dfrac{1}{1}, \qquad\text{soit}\qquad 0{,}25 \le \dfrac{1}{x-1} \le 1. $$

**Étape 3 — Vérifier le maximum.**
La plus grande valeur est $1$, atteinte pour $x = 2$, car $2 - 1 = 1$ et $\dfrac{1}{1} = 1$. Pour $x = 5$, on obtient $\dfrac{1}{4} = 0{,}25$. La plus grande valeur possible est donc $1$.

> **Conclusion.** La plus grande valeur possible de $\dfrac{1}{x-1}$ est $\boxed{1}$.`,
    r`**Étape 1 — Encadrer les deux facteurs du quotient.**
De $2 \le x \le 5$, on déduit en ajoutant $1$ : $3 \le x+1 \le 6$. De $1 \le y \le 4$, on déduit en inversant (fonction inverse décroissante sur $]0\,;\,+\infty[$) :
$$ \dfrac{1}{4} \le \dfrac{1}{y} \le 1. $$

**Étape 2 — Multiplier les encadrements.**
Les deux facteurs $x+1$ et $\dfrac{1}{y}$ sont strictement positifs. Le quotient $\dfrac{x+1}{y}$ est compris entre le plus petit et le plus grand des quatre produits aux bornes :
$$ 3 \times \dfrac{1}{4} = \dfrac{3}{4}, \quad 3 \times 1 = 3, \quad 6 \times \dfrac{1}{4} = \dfrac{3}{2}, \quad 6 \times 1 = 6. $$
Le plus petit est $\dfrac{3}{4} = 0{,}75$, donc $\dfrac{x+1}{y} \ge 0{,}75$.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $x = 2$ et $y = 4$, on obtient $\dfrac{2+1}{4} = \dfrac{3}{4} = 0{,}75$. La plus petite valeur possible est donc bien $0{,}75$.

> **Conclusion.** La plus petite valeur possible de $\dfrac{x+1}{y}$ est $\boxed{0.75}$.`,
    r`**Étape 1 — Encadrer l'inverse de $y$.**
On a $0 < 2 \le y \le 4$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$ :
$$ \dfrac{1}{4} \le \dfrac{1}{y} \le \dfrac{1}{2}. $$

**Étape 2 — Multiplier par $x$.**
On sait que $-3 \le x \le -1$ et que $\dfrac{1}{y}$ est positif : le quotient $\dfrac{x}{y}$ est négatif. Les quatre produits aux bornes sont :
$$ (-3) \times \dfrac{1}{4} = -0{,}75, \quad (-3) \times \dfrac{1}{2} = -1{,}5, \quad (-1) \times \dfrac{1}{4} = -0{,}25, \quad (-1) \times \dfrac{1}{2} = -0{,}5. $$
Le plus petit est $-1{,}5$ et le plus grand est $-0{,}25$, donc $-1{,}5 \le \dfrac{x}{y} \le -0{,}25$.

**Étape 3 — Éliminer les autres propositions.**
A omet la borne $-0{,}25$, atteinte pour $x = -1$ et $y = 4$. B omet la borne $-1{,}5$, atteinte pour $x = -3$ et $y = 2$. C donnerait $-3$ et $-1$, qui ne sont pas les bornes du quotient. Seule D est exacte.

> **Conclusion.** La bonne réponse est la proposition D : « $-1{,}5 \le \dfrac{x}{y} \le -0{,}25$ ».`,
    r`**Étape 1 — Valider A.**
C'est la règle du cours : sur $]0\,;\,+\infty[$, la fonction inverse est décroissante. Si $0 < a \le x \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$ : A est vraie.

**Étape 2 — Valider C et D.**
C : pour $2 \le x \le 5$, on obtient $\dfrac{1}{5} \le \dfrac{1}{x} \le \dfrac{1}{2}$, soit $0{,}2 \le \dfrac{1}{x} \le 0{,}5$ : C est vraie. D : pour $-3 \le x \le -1$, l'inverse est décroissant sur $]-\infty\,;\,0[$ et renverse l'ordre : $\dfrac{1}{-1} \le \dfrac{1}{x} \le \dfrac{1}{-3}$, soit $-1 \le \dfrac{1}{x} \le -\dfrac{1}{3}$ : D est vraie.

**Étape 3 — Réfuter B.**
Prenons $a = -4$, $x = -3$ et $b = -2$ : on a bien $a \le x \le b < 0$, mais $\dfrac{1}{x} = -\dfrac{1}{3} \approx -0{,}333$ n'est pas compris entre $\dfrac{1}{a} = -0{,}25$ et $\dfrac{1}{b} = -0{,}5$, puisque $-0{,}25 > -0{,}333$. B est fausse. Les propositions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $0 < a \le x \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$. », la proposition C : « Si $2 \le x \le 5$, alors $0{,}2 \le \dfrac{1}{x} \le 0{,}5$. » et la proposition D : « Si $-3 \le x \le -1$, alors $-1 \le \dfrac{1}{x} \le -\dfrac{1}{3}$. ».`,
    r`**Étape 1 — Encadrer le numérateur et le dénominateur.**
De $3 \le x \le 7$, on déduit en retranchant $1$ : $2 \le x-1 \le 6$. De $1 \le y \le 4$, on déduit en ajoutant $1$ : $2 \le y+1 \le 5$. Ces deux quantités sont strictement positives.

**Étape 2 — Inverser puis multiplier.**
La fonction inverse étant décroissante sur $]0\,;\,+\infty[$ :
$$ \dfrac{1}{5} \le \dfrac{1}{y+1} \le \dfrac{1}{2}. $$
Les quatre produits aux bornes de $(x-1) \times \dfrac{1}{y+1}$ sont :
$$ 2 \times \dfrac{1}{5} = 0{,}4, \quad 2 \times \dfrac{1}{2} = 1, \quad 6 \times \dfrac{1}{5} = 1{,}2, \quad 6 \times \dfrac{1}{2} = 3. $$
Le plus petit est $0{,}4$, donc $\dfrac{x-1}{y+1} \ge 0{,}4$.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $x = 3$ et $y = 4$, on obtient $\dfrac{3-1}{4+1} = \dfrac{2}{5} = 0{,}4$. La plus petite valeur possible est donc bien $0{,}4$.

> **Conclusion.** La plus petite valeur possible de $\dfrac{x-1}{y+1}$ est $\boxed{0.4}$.`,
    r`**Étape 1 — Encadrer l'inverse de $y$.**
On a $0 < 2 \le y \le 3$. La fonction inverse est décroissante sur $]0\,;\,+\infty[$ :
$$ \dfrac{1}{3} \le \dfrac{1}{y} \le \dfrac{1}{2}. $$

**Étape 2 — Multiplier par $x$.**
On sait que $0 < 1 \le x \le 4$ et que $\dfrac{1}{y}$ est positif. Les quatre produits aux bornes sont $1 \times \dfrac{1}{3} = \dfrac{1}{3}$, $1 \times \dfrac{1}{2} = \dfrac{1}{2}$, $4 \times \dfrac{1}{3} = \dfrac{4}{3}$ et $4 \times \dfrac{1}{2} = 2$. Le plus petit est $\dfrac{1}{3}$ et le plus grand est $2$, donc $\dfrac{1}{3} \le \dfrac{x}{y} \le 2$.

**Étape 3 — Vérifier la borne supérieure.**
La valeur $2$ est atteinte pour $x = 4$ et $y = 2$, qui vérifient bien $1 \le x \le 4$ et $2 \le y \le 3$. La plus grande valeur possible de $\dfrac{x}{y}$ est donc bien $2$. La réponse est « oui ».

> **Conclusion.** La réponse est « oui » : la plus grande valeur possible de $\dfrac{x}{y}$ est bien $2$.`,
  ],
  "2nde-reels-p8-s0": [
    r`**Étape 1 — Calculer les produits.**
En multipliant par $-3$ : $2 \times (-3) = -6$ et $5 \times (-3) = -15$.

**Étape 2 — Appliquer la règle du sens.**
Multiplier une inégalité par un nombre strictement négatif change le sens de l'inégalité : $\le$ devient $\ge$. On obtient donc $-6 \ge -15$.

**Étape 3 — Vérifier.**
$-6$ est bien supérieur à $-15$ ; l'inégalité $-6 \le -15$ serait fausse. Les options C et D sont absurdes.

> **Conclusion.** La bonne réponse est la proposition B : « $-6 \ge -15$ ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
$(-3)^2 = 9$, donc $\sqrt{(-3)^2} = \sqrt{9} = 3$.

**Étape 2 — Comparer à la valeur proposée.**
$3 \neq -3$, donc l'égalité $\sqrt{(-3)^2} = -3$ est fausse.

**Étape 3 — Retenir la formule correcte.**
Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$ : ici $\lvert -3 \rvert = 3$. La racine carrée est toujours positive.

> **Conclusion.** La réponse est « non » : $\sqrt{(-3)^2} = 3 \neq -3$.`,
    r`**Étape 1 — Calculer la somme sous la racine.**
$9 + 16 = 25$.

**Étape 2 — Prendre la racine carrée.**
$\sqrt{9+16} = \sqrt{25} = 5$.

**Étape 3 — Expliquer le piège.**
On ne distribue pas la racine sur une somme : $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$, qui est différent de $5$. L'option A correspond à cette erreur ; $12$ et $25$ ne correspondent à aucun calcul correct.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Calculer d'abord le carré.**
$(-3)^2 = (-3) \times (-3) = 9$, car le produit de deux nombres négatifs est positif.

**Étape 2 — Prendre la racine carrée.**
On obtient alors $\sqrt{(-3)^2} = \sqrt{9} = 3$.

**Étape 3 — Vérifier avec la formule du cours.**
La règle est $\sqrt{a^2} = \lvert a \rvert$ pour tout réel $a$, et non $\sqrt{a^2} = a$. Ici $\lvert -3 \rvert = 3$ : on retrouve bien le résultat, et non $-3$.

> **Conclusion.** On a $\sqrt{(-3)^2} = \boxed{3}$.`,
    r`**Étape 1 — Valider la formule du cours.**
Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$ : la proposition A est vraie.

**Étape 2 — Réfuter $\sqrt{a^2} = a$ et $\lvert a \rvert = a$.**
Avec $a = -1$ : $\sqrt{(-1)^2} = \sqrt{1} = 1 \neq -1$, donc B est fausse. De même $\lvert -1 \rvert = 1 \neq -1$, donc D est fausse.

**Étape 3 — Valider la positivité.**
Une valeur absolue est toujours positive ou nulle : $\lvert a \rvert \ge 0$ pour tout réel $a$. La proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{a^2} = \lvert a \rvert$ » et la proposition C : « $\lvert a \rvert \ge 0$ ».`,
    r`**Étape 1 — Calculer les carrés séparément.**
$(-3)^2 = 9$ et $2^2 = 4$.

**Étape 2 — Comparer les résultats.**
Entre $9$ et $4$, c'est $9$ qui est le plus grand : $9 \ge 4$.

**Étape 3 — Comprendre le piège.**
L'élévation au carré ne conserve pas l'ordre en général : elle ne le conserve que sur les nombres positifs. Ici, partir de $-3 \le 2$ ne donne pas $9 \le 4$, mais bien $9 \ge 4$.

> **Conclusion.** La bonne réponse est la proposition B : « $9 \ge 4$ ».`,
    r`**Étape 1 — Utiliser la définition de la valeur absolue.**
$\lvert x+2 \rvert$ est la distance entre $x$ et $-2$ : en effet $\lvert x+2 \rvert = \lvert x-(-2) \rvert$. Le centre est donc $-2$.

**Étape 2 — Traduire l'inéquation.**
$\lvert x+2 \rvert < 3$ signifie que la distance de $x$ à $-2$ est strictement inférieure à $3$ :
$$-2-3 < x < -2+3, \quad\text{soit}\quad -5 < x < 1.$$

**Étape 3 — Écrire l'intervalle.**
La borne $1$ est exclue (inégalité stricte), donc l'ensemble des solutions est $]-5\,;\,1[$. L'option B est le résultat de l'erreur de centre (centre $+2$).

> **Conclusion.** La bonne réponse est la proposition A : « $]-5\,;\,1[$ ».`,
    r`**Étape 1 — Traduire la valeur absolue en deux cas.**
$\lvert x-1 \rvert = 3$ signifie que $x-1 = 3$ ou que $x-1 = -3$.

**Étape 2 — Résoudre chaque cas.**
$x-1 = 3$ donne $x = 4$. $x-1 = -3$ donne $x = -2$.

**Étape 3 — Sélectionner la plus petite solution.**
Les solutions sont $-2$ et $4$ ; la plus petite est $-2$. Vérification : $\lvert -2-1 \rvert = \lvert -3 \rvert = 3$.

> **Conclusion.** La plus petite solution est $\boxed{-2}$.`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $\lvert x \rvert \ge 0$.

**Étape 2 — Comparer avec le second membre.**
Le second membre est $-2$, qui est strictement négatif. Un nombre positif ou nul ne peut pas être inférieur ou égal à $-2$.

**Étape 3 — Conclure sur l'ensemble des solutions.**
Aucun réel ne vérifie $\lvert x \rvert \le -2$ : l'ensemble des solutions est $\varnothing$. En revanche, une inéquation comme $\lvert x \rvert \ge -2$ serait vraie pour tout réel $x$.

> **Conclusion.** La réponse est « non » : l'inéquation $\lvert x \rvert \le -2$ n'a aucune solution réelle.`,
    r`**Étape 1 — Prendre la racine carrée des deux membres.**
$x^2 = 9$ équivaut à $x = 3$ ou $x = -3$ : deux réels ont pour carré $9$.

**Étape 2 — Vérifier les solutions.**
$3^2 = 9$ et $(-3)^2 = 9$. Il ne faut pas oublier la solution négative.

**Étape 3 — Écrire l'ensemble des solutions.**
$S = \{-3\,;\,3\}$. L'option A oublie $-3$, l'option B oublie $3$, l'option D est fausse car des solutions existent.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-3\,;\,3\}$ ».`,
    r`**Étape 1 — Traduire la valeur absolue.**
$\lvert x-1 \rvert \le 3$ signifie que la distance de $x$ à $1$ est inférieure ou égale à $3$ : le centre est $1$.

**Étape 2 — Encadrer $x$.**
$$-3 \le x-1 \le 3.$$
En ajoutant $1$ à chaque membre : $-2 \le x \le 4$.

**Étape 3 — Choisir les crochets.**
L'inégalité est large, donc les bornes $-2$ et $4$ sont incluses : $S = [-2\,;\,4]$. L'option A oublierait l'inclusion des bornes (cas de $<$).

> **Conclusion.** La bonne réponse est la proposition B : « $[-2\,;\,4]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $(-5)^2 = 25$, donc $\sqrt{(-5)^2} = \sqrt{25} = 5$ : correct. B : pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$ : correct.

**Étape 2 — Réfuter C.**
$\sqrt{9+16} = \sqrt{25} = 5$, tandis que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$ : les deux membres diffèrent, on ne découpe pas une racine sur une somme.

**Étape 3 — Réfuter D.**
$\sqrt{(-4) \times (-9)} = \sqrt{36} = 6$, mais $\sqrt{-4}$ et $\sqrt{-9}$ n'existent pas dans $\mathbb{R}$ : la règle $\sqrt{ab} = \sqrt{a}\sqrt{b}$ exige $a \ge 0$ et $b \ge 0$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $\sqrt{(-5)^2} = 5$ » et la proposition B : « $\sqrt{a^2} = \lvert a \rvert$ pour tout réel $a$ ».`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $\lvert x \rvert \ge 0$.

**Étape 2 — Comparer avec $-1$.**
L'équation $\lvert x \rvert = -1$ demanderait une valeur absolue égale à un nombre strictement négatif : c'est impossible.

**Étape 3 — Distinguer $\varnothing$ et $\{0\}$.**
Aucun réel n'est solution, donc $S = \varnothing$. L'ensemble $\{0\}$ est la solution de $\lvert x \rvert = 0$, pas de $\lvert x \rvert = -1$.

> **Conclusion.** La bonne réponse est la proposition A : « $\varnothing$ ».`,
    r`**Étape 1 — Traduire l'équation.**
$\lvert x+2 \rvert = 3$ signifie que $x+2 = 3$ ou que $x+2 = -3$.

**Étape 2 — Résoudre les deux cas.**
$x+2 = 3$ donne $x = 1$. $x+2 = -3$ donne $x = -5$.

**Étape 3 — Compter et vérifier.**
Les solutions sont $-5$ et $1$ : il y en a $2$. On vérifie : $\lvert 1+2 \rvert = 3$ et $\lvert -5+2 \rvert = \lvert -3 \rvert = 3$.

> **Conclusion.** L'équation admet $\boxed{2}$ solutions réelles.`,
    r`**Étape 1 — Utiliser la positivité de la valeur absolue.**
Pour tout réel $x$, $\lvert x-a \rvert \ge 0$.

**Étape 2 — Comparer avec $-2$.**
Comme $0 \ge -2$, on a pour tout réel $x$ : $\lvert x-a \rvert \ge 0 \ge -2$.

**Étape 3 — Conclure.**
L'inéquation $\lvert x-a \rvert \ge -2$ est donc vraie pour tout réel $x$. C'est le cas général de $\lvert x-a \rvert \ge r$ lorsque $r < 0$ : l'ensemble des solutions est $\mathbb{R}$.

> **Conclusion.** La réponse est « oui » : tout réel $x$ vérifie $\lvert x-a \rvert \ge -2$.`,
    r`**Étape 1 — Traduire l'intersection.**
$x \in A \cap B$ signifie $x \in A$ et $x \in B$ : il faut donc
$$-2 \le x \le 3 \quad\text{et}\quad 1 < x \le 5.$$

**Étape 2 — Combiner les conditions.**
La condition la plus forte à gauche est $x > 1$ (car $1 > -2$) et à droite $x \le 3$ (car $3 < 5$). Donc $1 < x \le 3$.

**Étape 3 — Écrire l'intervalle.**
La borne $1$ est exclue (car $1 \notin B$) et la borne $3$ est incluse (car $3 \in A$ et $3 \in B$) : $A \cap B = ]1\,;\,3]$. L'option A est la réunion, pas l'intersection.

> **Conclusion.** La bonne réponse est la proposition B : « $]1\,;\,3]$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : l'intersection de $[-2\,;\,3]$ et $]1\,;\,5]$ est $]1\,;\,3]$ (on combine $x \ge -2$, $x \le 3$, $x > 1$, $x \le 5$) : vrai. B : la réunion $[-2\,;\,3] \cup ]1\,;\,5]$ recouvre tous les réels de $-2$ à $5$, bornes incluses : $[-2\,;\,5]$, vrai.

**Étape 2 — Réfuter C.**
$x \in [-3\,;\,1[$ exige $x < 1$, tandis que $x \in [1\,;\,4]$ exige $x \ge 1$. Aucun réel ne vérifie les deux : l'intersection est $\varnothing$, pas $\{1\}$ (la borne $1$ est exclue du premier intervalle).

**Étape 3 — Réfuter D.**
$x < 2$ n'entraîne pas $x^2 < 4$ : avec $x = -3$, on a bien $-3 < 2$ mais $x^2 = 9 \not< 4$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $[-2\,;\,3] \cap ]1\,;\,5] = ]1\,;\,3]$ » et la proposition B : « $[-2\,;\,3] \cup ]1\,;\,5] = [-2\,;\,5]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$\lvert x+2 \rvert < 3$ équivaut à $-3 < x+2 < 3$, donc à $-5 < x < 1$ : l'ensemble des solutions est $]-5\,;\,1[$.

**Étape 2 — Lister les entiers relatifs solutions.**
Les entiers strictement compris entre $-5$ et $1$ sont $-4$, $-3$, $-2$, $-1$ et $0$. Les bornes $-5$ et $1$ sont exclues.

**Étape 3 — Compter.**
Il y a $5$ entiers solutions. Vérification : pour $x = 0$, $\lvert 2 \rvert = 2 < 3$ ; pour $x = 1$, $\lvert 3 \rvert = 3$ n'est pas strictement inférieur à $3$.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs solutions.`,
    r`**Étape 1 — Écrire la double inégalité équivalente.**
$\lvert x+2 \rvert < 3$ signifie que la distance de $x$ à $-2$ est strictement inférieure à $3$, soit
$$-3 < x+2 < 3.$$

**Étape 2 — Résoudre les deux inégalités.**
La première $x+2 < 3$ donne $x < 1$. La seconde $x+2 > -3$ donne $x > -5$ (en retranchant $2$ : $x > -5$).

**Étape 3 — Identifier l'erreur.**
L'élève n'a gardé que $x+2 < 3$ et a oublié la seconde inégalité $x+2 > -3$. La solution est $]-5\,;\,1[$, pas $]-\infty\,;\,1[$. L'oubli est décrit par la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « Il a oublié la seconde inégalité $x+2 > -3$ (double inégalité) ».`,
    r`**Étape 1 — Pourquoi on ne divise pas par $x$ directement.**
Pour diviser les deux membres de $x^2 \le x$ par $x$, il faut connaître le signe de $x$ et s'assurer que $x \neq 0$.

**Étape 2 — Discuter selon le signe.**
Si $x > 0$, la division conserve le sens : $x \le 1$, donc $0 < x \le 1$. Si $x < 0$, la division change le sens : $x \ge 1$, impossible avec $x < 0$. Si $x = 0$, l'inégalité $0 \le 0$ est vraie mais la division est interdite.

**Étape 3 — Vérifier l'erreur de l'élève.**
L'ensemble des solutions est $[0\,;\,1]$. L'écriture $x \le 1$ accepte par exemple $x = -1$, or $(-1)^2 = 1 \not\le -1$. Le problème vient donc du changement de sens quand $x < 0$ et de l'interdiction de diviser par $0$.

> **Conclusion.** La bonne réponse est la proposition C : « Parce que le sens change quand $x<0$ et que la division par $0$ est interdite ».`,
  ],
  "2nde-reels-p9-s0": [
    r`**Étape 1 — Développer le carré d'une différence.**
Pour tous réels $a$ et $b$, la formule $(a-b)^2 = a^2 - 2ab + b^2$ donne exactement $a^2 + b^2 - 2ab$. L'expression proposée est donc le développement de $(a-b)^2$.

**Étape 2 — Éliminer les distracteurs.**
A : $(a+b)^2 = a^2 + b^2 + 2ab$, le signe de $2ab$ est faux. C : $a^2 + b^2$ omet le terme $-2ab$. D : $2ab$ n'est pas un carré et change de signe avec $ab$.

**Étape 3 — Vérifier sur un exemple.**
Pour $a = 3$ et $b = 1$ : $a^2 + b^2 - 2ab = 9 + 1 - 6 = 4$ et $(a-b)^2 = 2^2 = 4$.

> **Conclusion.** La bonne réponse est la proposition B : « $(a-b)^2$ ».`,
    r`**Étape 1 — Partir du carré.**
Pour tous réels $a$ et $b$, un carré est positif ou nul : $(a-b)^2 \ge 0$. En développant, $a^2 - 2ab + b^2 \ge 0$.

**Étape 2 — Transposer le terme $-2ab$.**
En ajoutant $2ab$ aux deux membres (sans changer le sens de l'inégalité) : $a^2 + b^2 \ge 2ab$. C'est l'inégalité voulue.

**Étape 3 — Éliminer les distracteurs.**
B et D affirment l'inégalité inverse, fausse pour $a = 1$, $b = 0$ : on aurait $1 \le 0$. C est fausse pour $a = b = 1$ : on aurait $2 \ge 4$.

**Étape 4 — Cas d'égalité.**
Il y a égalité si et seulement si $(a-b)^2 = 0$, c'est-à-dire $a = b$.

> **Conclusion.** La bonne réponse est la proposition A : « $a^2 + b^2 \ge 2ab$ ».`,
    r`**Étape 1 — Écrire l'équation.**
Pour $x > 0$, $x + \dfrac{1}{x} = 2$. En multipliant par $x > 0$, on obtient $x^2 + 1 = 2x$, soit $x^2 - 2x + 1 = 0$.

**Étape 2 — Reconnaître un carré.**
$x^2 - 2x + 1 = (x - 1)^2$, donc l'équation équivaut à $(x - 1)^2 = 0$, d'où $x = 1$. Cette valeur est bien positive.

**Étape 3 — Conclure.**
Il existe une seule valeur de $x > 0$ réalisant l'égalité : $x = 1$.

> **Conclusion.** La réponse est « oui » : l'égalité $x + \dfrac{1}{x} = 2$ a lieu pour l'unique valeur $x = 1$.`,
    r`**Étape 1 — Développer le carré.**
Pour tout réel $x$, $(x-1)^2 = x^2 - 2x + 1$. Or un carré est toujours positif ou nul, donc $(x-1)^2 \ge 0$ équivaut à $x^2 - 2x + 1 \ge 0$.

**Étape 2 — Transposer $-2x$.**
En ajoutant $2x$ aux deux membres : $x^2 + 1 \ge 2x$. C'est exactement l'équivalent de $(x-1)^2 \ge 0$.

**Étape 3 — Éliminer les distracteurs.**
A est l'inégalité contraire, fausse pour $x = 0$ ; B n'est pas équivalente (pour $x = 0$, $x^2 \ge 1$ est faux) ; D n'est vraie que pour $x \ge 1$, alors que $(x-1)^2 \ge 0$ est vraie pour tout réel $x$.

> **Conclusion.** La bonne réponse est la proposition C : « $x^2 + 1 \ge 2x$ ».`,
    r`**Étape 1 — Appliquer l'inégalité $a^2 + b^2 \ge 2ab$.**
Pour $x > 0$, on pose $a = x$ et $b = \dfrac{1}{x}$. Alors $x^2 + \dfrac{1}{x^2} \ge 2 \times x \times \dfrac{1}{x} = 2$.

**Étape 2 — Vérifier que la valeur $2$ est atteinte.**
L'égalité a lieu si et seulement si $a = b$, soit $x = \dfrac{1}{x}$, donc $x^2 = 1$. Comme $x > 0$, cela donne $x = 1$, et alors $1^2 + \dfrac{1}{1^2} = 2$.

**Étape 3 — Conclure.**
La valeur $2$ est un minorant de $x^2 + \dfrac{1}{x^2}$ et il est atteint : c'est le minimum.

> **Conclusion.** La valeur minimale de $x^2 + \dfrac{1}{x^2}$ pour $x > 0$ est $\boxed{2}$.`,
    r`**Étape 1 — Calculer $x + \dfrac{1}{x}$ pour $x = 3$.**
On obtient $3 + \dfrac{1}{3} = \dfrac{10}{3}$, qui n'est pas égal à $2$. L'égalité A n'est pas réalisée.

**Étape 2 — Calculer $x^2 + \dfrac{1}{x^2}$.**
Pour $x = 3$ : $3^2 + \dfrac{1}{3^2} = 9 + \dfrac{1}{9} = \dfrac{82}{9}$, différent de $2$. L'égalité B n'est pas réalisée.

**Étape 3 — Tester la troisième égalité.**
$(x - 1)^2 = (3 - 1)^2 = 4 \neq 0$. L'égalité C n'est pas réalisée non plus.

**Étape 4 — Conclure.**
Aucune des trois égalités n'est réalisée pour $x = 3$.

> **Conclusion.** La bonne réponse est la proposition D : « Aucune de ces trois égalités n'est réalisée pour $x = 3$. ».`,
    r`**Étape 1 — Développer chaque expression.**
- A : $(a-b)^2 = a^2 - 2ab + b^2$, c'est l'expression de départ.
- B : $(b-a)^2 = b^2 - 2ab + a^2 = a^2 + b^2 - 2ab$, car $b^2 + a^2 = a^2 + b^2$.

**Étape 2 — Analyser C et D.**
- C : $(a+b)^2 = a^2 + b^2 + 2ab$, le signe de $2ab$ diffère : ce n'est pas égal pour $ab \neq 0$.
- D : $(a+b)^2 - 4ab = a^2 + 2ab + b^2 - 4ab = a^2 + b^2 - 2ab$, c'est bien l'expression.

**Étape 3 — Conclure.**
Les expressions égales à $a^2 + b^2 - 2ab$ sont A, B et D.

> **Conclusion.** La bonne réponse est la proposition A : « $(a-b)^2$ », la proposition B : « $(b-a)^2$ » et la proposition D : « $(a+b)^2 - 4ab$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
Pour $a = 5$ et $b = 2$ : $a^2 = 25$, $b^2 = 4$ et $2ab = 2 \times 5 \times 2 = 20$.
On vérifie aussi que $a - b = 5 - 2 = 3 > 0$ et $a + b = 7$.

**Étape 2 — Faire la soustraction.**
$a^2 + b^2 - 2ab = 25 + 4 - 20 = 29 - 20 = 9$.

**Étape 3 — Contrôler par le carré.**
L'expression vaut aussi $(a-b)^2 = (5-2)^2 = 3^2 = 9$. Les deux calculs concordent.

> **Conclusion.** Pour $a = 5$ et $b = 2$, on obtient $a^2 + b^2 - 2ab = \boxed{9}$.`,
    r`**Étape 1 — Mettre au même dénominateur.**
Pour $x > 0$ : $x + \dfrac{1}{x} - 2 = \dfrac{x^2}{x} + \dfrac{1}{x} - \dfrac{2x}{x} = \dfrac{x^2 - 2x + 1}{x}$.

**Étape 2 — Reconnaître le carré.**
Le numérateur est $(x - 1)^2$. Ainsi $x + \dfrac{1}{x} - 2 = \dfrac{(x-1)^2}{x}$. Comme $x > 0$ et $(x-1)^2 \ge 0$, cette quantité est positive ou nulle.

**Étape 3 — Éliminer les distracteurs.**
A développe $(x+1)^2 = x^2 + 2x + 1$, signe faux ; C vaut $x + \dfrac{1}{x}$ sans le $-2$ ; D n'a pas le bon dénominateur. De plus l'égalité $x + \dfrac{1}{x} = 2$ correspond à $x = 1$.

> **Conclusion.** La bonne réponse est la proposition B : « $x + \dfrac{1}{x} - 2 = \dfrac{(x-1)^2}{x}$ ».`,
    r`**Étape 1 — Résoudre l'équation.**
Pour $x > 0$, $x + \dfrac{1}{x} = 2$ équivaut, en multipliant par $x$, à $x^2 + 1 = 2x$, soit $x^2 - 2x + 1 = 0$.

**Étape 2 — Factoriser.**
$x^2 - 2x + 1 = (x-1)^2$, donc l'équation devient $(x-1)^2 = 0$, d'où $x = 1$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 1$ : $1 + \dfrac{1}{1} = 2$. Pour $x = 2$ : $2 + \dfrac{1}{2} = \dfrac{5}{2} \neq 2$. Pour $x = \dfrac{1}{2}$ : $\dfrac{1}{2} + 2 = \dfrac{5}{2} \neq 2$. Pour $x = 0$, l'expression $\dfrac{1}{x}$ n'est pas définie.

> **Conclusion.** La bonne réponse est la proposition A : « $x = 1$ ».`,
    r`**Étape 1 — Développer $(a+b)^2$.**
$(a+b)^2 = a^2 + 2ab + b^2$. On veut majorer ce carré par un multiple de $a^2 + b^2$.

**Étape 2 — Utiliser $2ab \le a^2 + b^2$.**
D'après $(a-b)^2 \ge 0$, on a $2ab \le a^2 + b^2$. Donc $(a+b)^2 = a^2 + b^2 + 2ab \le 2(a^2 + b^2)$, et en divisant par $2 > 0$ : $\dfrac{(a+b)^2}{2} \le a^2 + b^2$.

**Étape 3 — Éliminer les distracteurs.**
- A, $a^2 + b^2 \le 2ab$, est fausse pour $a = 1$, $b = 0$ : elle donne $1 \le 0$.
- B, $(a+b)^2 \ge 2(a^2 + b^2)$, est fausse pour $a = 1$, $b = 0$ : elle donne $1 \ge 2$.
- D, $a^2 + b^2 \le \dfrac{(a+b)^2}{2}$, est fausse pour $a = 1$, $b = 0$ : elle donne $1 \le \dfrac{1}{2}$.

Seule C est vraie pour tous réels $a$ et $b$.

> **Conclusion.** La bonne réponse est la proposition C : « $a^2 + b^2 \ge \dfrac{(a+b)^2}{2}$ ».`,
    r`**Étape 1 — Encadrer $x + \dfrac{9}{x}$.**
Pour $x > 0$, on applique $a^2 + b^2 \ge 2ab$ avec $a = \sqrt{x}$ et $b = \dfrac{3}{\sqrt{x}}$. Alors $x + \dfrac{9}{x} \ge 2 \times \sqrt{x} \times \dfrac{3}{\sqrt{x}} = 6$.

**Étape 2 — Constater que la borne est atteinte.**
L'égalité a lieu si et seulement si $a = b$, soit $\sqrt{x} = \dfrac{3}{\sqrt{x}}$, donc $x = 3$ (car $x > 0$). Pour $x = 3$ : $3 + \dfrac{9}{3} = 3 + 3 = 6$.

**Étape 3 — Conclure.**
$6$ est un minorant atteint : c'est le minimum.

> **Conclusion.** La valeur minimale de $x + \dfrac{9}{x}$ pour $x > 0$ est $\boxed{6}$.`,
    r`**Étape 1 — Démontrer A et B.**
- A : d'après $(a-b)^2 \ge 0$ avec $a = \sqrt{x}$ et $b = \dfrac{1}{\sqrt{x}}$, on obtient $x + \dfrac{1}{x} \ge 2$ pour $x > 0$. Vraie.
- B : c'est A appliquée avec $a = x > 0$ et $b = \dfrac{1}{x} > 0$, qui donne $x^2 + \dfrac{1}{x^2} \ge 2$. Vraie.

**Étape 2 — Analyser C.**
Pour $x = \dfrac{1}{2}$ : $x + \dfrac{1}{x} = \dfrac{1}{2} + 2 = \dfrac{5}{2} = 2{,}5$, tandis que $x^2 + \dfrac{1}{x^2} = \dfrac{1}{4} + 4 = \dfrac{17}{4} = 4{,}25$. On a $2{,}5 < 4{,}25$ : C est fausse.

**Étape 3 — Analyser D.**
$x^2 + 1 \ge 2x$ équivaut à $(x-1)^2 \ge 0$, toujours vraie pour tout réel $x$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $x + \dfrac{1}{x} \ge 2$ », la proposition B : « $x^2 + \dfrac{1}{x^2} \ge 2$ » et la proposition D : « $x^2 + 1 \ge 2x$ ».`,
    r`**Étape 1 — Poser $t = x + \dfrac{1}{x}$.**
Pour $x > 0$, on a $t \ge 2$ d'après l'inégalité de référence. De plus $x^2 + \dfrac{1}{x^2} = \left(x + \dfrac{1}{x}\right)^2 - 2 = t^2 - 2$.

**Étape 2 — Résoudre l'équation en $t$.**
L'égalité $x + \dfrac{1}{x} = x^2 + \dfrac{1}{x^2}$ devient $t = t^2 - 2$, soit $t^2 - t - 2 = 0$. Or $t^2 - t - 2 = (t-2)(t+1)$, donc $t = 2$ ou $t = -1$.

**Étape 3 — Revenir à $x$.**
Comme $t \ge 2$, seul $t = 2$ convient. Or $x + \dfrac{1}{x} = 2$ équivaut à $(x-1)^2 = 0$, donc $x = 1$. Pour $x = 1$ : $1 + 1 = 1 + 1 = 2$, l'égalité est bien vérifiée.

> **Conclusion.** La bonne réponse est la proposition A : « $x = 1$ ».`,
    r`**Étape 1 — Relier $ab$ à $a + b$.**
D'après l'inégalité $a^2 + b^2 \ge 2ab$, on a $(a+b)^2 = a^2 + 2ab + b^2 \ge 4ab$. Comme $a + b = 4$, cela donne $16 \ge 4ab$, donc $ab \le 4$.

**Étape 2 — Vérifier que $4$ est atteint.**
Si $a = b = 2$, alors $a + b = 4$ et $ab = 4$. La borne $4$ est donc atteinte, c'est le maximum.

**Étape 3 — Conclure.**
La valeur maximale de $ab$ sous la contrainte $a + b = 4$ est $4$.

> **Conclusion.** La valeur maximale de $ab$ est $\boxed{4}$, atteinte pour $a = b = 2$.`,
    r`**Étape 1 — Majorer $ab$, $bc$ et $ca$.**
Pour tous réels $a, b, c$ : $a^2 + b^2 \ge 2ab$, $b^2 + c^2 \ge 2bc$ et $c^2 + a^2 \ge 2ca$.

**Étape 2 — Additionner les trois inégalités.**
On obtient $2(a^2 + b^2 + c^2) \ge 2(ab + bc + ca)$, soit en divisant par $2$ : $a^2 + b^2 + c^2 \ge ab + bc + ca$. Donc $m = 1$ convient.

**Étape 3 — Montrer que $m$ ne peut pas dépasser $1$.**
Pour $a = b = c = 1$, l'inégalité demandée devient $3 \ge 3m$, donc $m \le 1$. Le plus grand réel $m$ est donc $1$.

> **Conclusion.** Le plus grand réel $m$ tel que $a^2 + b^2 + c^2 \ge m(ab + bc + ca)$ est $\boxed{1}$.`,
    r`**Étape 1 — Relier $ab$ à $a^2 + b^2$.**
D'après $(a-b)^2 \ge 0$, on a $2ab \le a^2 + b^2$. Comme $a^2 + b^2 = 1$, il vient $2ab \le 1$, soit $ab \le \dfrac{1}{2}$.

**Étape 2 — Vérifier que $\dfrac{1}{2}$ est atteint.**
Prenons $a = b = \dfrac{1}{\sqrt{2}}$. Alors $a^2 + b^2 = \dfrac{1}{2} + \dfrac{1}{2} = 1$ et $ab = \dfrac{1}{2}$. La borne est atteinte.

**Étape 3 — Conclure.**
La valeur maximale de $ab$ sous la contrainte $a^2 + b^2 = 1$ est $\dfrac{1}{2}$.

> **Conclusion.** La valeur maximale de $ab$ est $\boxed{0.5}$, atteinte pour $a = b = \dfrac{1}{\sqrt{2}}$.`,
    r`**Étape 1 — Regrouper par blocs carrés.**
$a^2 + b^2 - ab = \left(a - \dfrac{b}{2}\right)^2 + \dfrac{3}{4}b^2$.

**Étape 2 — Étudier le signe.**
C'est une somme de deux carrés, donc toujours positif ou nul. Elle est nulle si et seulement si $a - \dfrac{b}{2} = 0$ et $b = 0$, c'est-à-dire $a = b = 0$. Sinon, elle est strictement positive.

**Étape 3 — Éliminer les distracteurs.**
A est fausse dès que $a$ ou $b$ est non nul. C est fausse pour $a = b = 1$, où l'expression vaut $1 > 0$. D est fausse : pour $a = b = 1$, l'expression vaut $1 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition B : « toujours strictement positive, sauf si $a = b = 0$ où elle est nulle ».`,
    r`**Étape 1 — Rejeter les démarches non démonstratives.**
A : un exemple ne prouve jamais une propriété générale. D : on ne peut pas diviser par $ab$ car $ab$ peut être nul ou négatif, et le sens de l'inégalité changerait.

**Étape 2 — Rejeter C.**
$a^2 + b^2 - 2ab = (a+b)^2 - 4ab$, et non $(a+b)^2$. L'identité écrite est donc fausse.

**Étape 3 — Valider B.**
On écrit $a^2 + b^2 - 2ab = (a-b)^2$. Un carré est toujours positif ou nul, donc $a^2 + b^2 - 2ab \ge 0$, et en ajoutant $2ab$ : $a^2 + b^2 \ge 2ab$. La démarche est correcte pour tous réels $a$ et $b$.

> **Conclusion.** La bonne réponse est la proposition B : « On écrit $a^2 + b^2 - 2ab = (a-b)^2 \ge 0$, ce qui donne $a^2 + b^2 \ge 2ab$. ».`,
    r`**Étape 1 — Montrer que $m = 2$ convient.**
On a $(a-b)^2 \ge 0$, donc $a^2 - 2ab + b^2 \ge 0$, d'où $2ab \le a^2 + b^2$. Alors $(a+b)^2 = a^2 + 2ab + b^2 \le 2(a^2 + b^2)$.

**Étape 2 — Montrer que $m$ ne peut pas être plus petit que $2$.**
Si $a = b = 1$, l'inégalité $(a+b)^2 \le m(a^2 + b^2)$ devient $4 \le 2m$, donc $m \ge 2$.

**Étape 3 — Conclure.**
Le plus petit réel $m$ qui convient pour tous réels $a$ et $b$ est donc $2$.

> **Conclusion.** Le plus petit réel $m$ tel que $(a+b)^2 \le m(a^2 + b^2)$ est $\boxed{2}$.`,
  ],
  "2nde-reels-p9-s1": [
    r`**Étape 1 — Revenir aux racines carrées.**
Pour $a \ge 0$ et $b \ge 0$, les réels $\sqrt{a}$ et $\sqrt{b}$ sont définis et positifs. Un carré est positif ou nul, donc $(\sqrt{a} - \sqrt{b})^2 \ge 0$.

**Étape 2 — Développer et transposer.**
$(\sqrt{a} - \sqrt{b})^2 = a - 2\sqrt{ab} + b$, donc $a + b - 2\sqrt{ab} \ge 0$, d'où $a + b \ge 2\sqrt{ab}$ et, en divisant par $2 > 0$ : $\dfrac{a+b}{2} \ge \sqrt{ab}$.

**Étape 3 — Cas d'égalité et distracteurs.**
L'égalité a lieu si et seulement si $\sqrt{a} = \sqrt{b}$, c'est-à-dire $a = b$. B est fausse : l'inégalité vaut pour tous réels positifs, pas seulement les entiers. C et D sont fausses : pour $a = b = 4$, on a $\dfrac{a+b}{2} = \sqrt{ab} = 4$.

> **Conclusion.** La bonne réponse est la proposition A : « toujours vraie, avec égalité si et seulement si $a = b$ ».`,
    r`**Étape 1 — Appliquer AM-GM.**
Pour $x > 0$, posons $a = x$ et $b = \dfrac{4}{x}$. Ces deux réels sont strictement positifs et $\sqrt{ab} = \sqrt{x \times \dfrac{4}{x}} = \sqrt{4} = 2$. Donc $x + \dfrac{4}{x} \ge 2\sqrt{ab} = 4$.

**Étape 2 — Montrer que $4$ est atteint.**
L'égalité a lieu si et seulement si $a = b$, soit $x = \dfrac{4}{x}$, donc $x^2 = 4$. Comme $x > 0$, cela donne $x = 2$, et alors $2 + \dfrac{4}{2} = 4$.

**Étape 3 — Conclure.**
$4$ est un minorant de $x + \dfrac{4}{x}$ et il est atteint en $x = 2$ : c'est le minimum.

> **Conclusion.** La valeur minimale de $x + \dfrac{4}{x}$ pour $x > 0$ est $\boxed{4}$.`,
    r`**Étape 1 — Calculer les deux moyennes.**
Pour $a = 2$ et $b = 8$ : la moyenne arithmétique vaut $\dfrac{a+b}{2} = \dfrac{2+8}{2} = 5$. La moyenne géométrique vaut $\sqrt{ab} = \sqrt{16} = 4$.

**Étape 2 — Comparer.**
On a $5 > 4$, donc $\dfrac{a+b}{2} > \sqrt{ab}$. L'inégalité AM-GM est ici stricte car $a \neq b$.

**Étape 3 — Éliminer les distracteurs.**
A est faux ($5 \neq 4$) ; C est faux ($5 < 4$ est faux) ; D est faux car $\sqrt{ab} = 4$ et non $8$.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{a+b}{2} > \sqrt{ab}$ ».`,
    r`**Étape 1 — Calculer les deux membres.**
Pour $a = b = 5$ : $\dfrac{a+b}{2} = \dfrac{5+5}{2} = 5$ et $\sqrt{ab} = \sqrt{5 \times 5} = \sqrt{25} = 5$.

**Étape 2 — Utiliser le cas d'égalité.**
L'inégalité AM-GM indique que $\dfrac{a+b}{2} \ge \sqrt{ab}$, avec égalité si et seulement si $a = b$. Ici $a = b = 5$, donc l'égalité est bien réalisée.

**Étape 3 — Conclure.**
Les deux membres valent $5$ : l'égalité a lieu.

> **Conclusion.** La réponse est « oui » : pour $a = b = 5$, $\dfrac{a+b}{2} = \sqrt{ab} = 5$.`,
    r`**Étape 1 — Développer le carré.**
Pour $x > 0$, $\left(\sqrt{x} - \dfrac{2}{\sqrt{x}}\right)^2 = x - 2 \times \sqrt{x} \times \dfrac{2}{\sqrt{x}} + \dfrac{4}{x} = x - 4 + \dfrac{4}{x}$.

**Étape 2 — Ajouter $4$.**
En ajoutant $4$ : $\left(\sqrt{x} - \dfrac{2}{\sqrt{x}}\right)^2 + 4 = x - 4 + \dfrac{4}{x} + 4 = x + \dfrac{4}{x}$.

**Étape 3 — Conclure.**
L'expression obtenue est $x + \dfrac{4}{x}$, et elle est positive ou nulle comme somme d'un carré et de $4$.

> **Conclusion.** L'expression demandée est $\boxed{x+4/x}$.`,
    r`**Étape 1 — Appliquer AM-GM.**
Pour $x > 0$, $x + \dfrac{16}{x} \ge 2\sqrt{x \times \dfrac{16}{x}} = 2\sqrt{16} = 8$.

**Étape 2 — Écrire la condition d'égalité.**
L'égalité a lieu si et seulement si les deux termes sont égaux : $x = \dfrac{16}{x}$, soit $x^2 = 16$. Comme $x > 0$, la seule solution est $x = 4$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 4$ : $4 + \dfrac{16}{4} = 4 + 4 = 8$. Pour $x = 2$ : $2 + 8 = 10 > 8$ ; pour $x = 8$ : $8 + 2 = 10 > 8$ ; pour $x = 16$ : $16 + 1 = 17 > 8$. Seule la valeur $4$ donne l'égalité.

> **Conclusion.** La bonne réponse est la proposition C : « $x = 4$ ».`,
    r`**Étape 1 — Appliquer AM-GM.**
Pour $x > 0$, posons $a = x$ et $b = \dfrac{25}{x}$. Ces réels sont strictement positifs et $\sqrt{ab} = \sqrt{x \times \dfrac{25}{x}} = \sqrt{25} = 5$. Donc $x + \dfrac{25}{x} \ge 2 \times 5 = 10$.

**Étape 2 — Atteindre la borne.**
L'égalité a lieu si et seulement si $x = \dfrac{25}{x}$, soit $x^2 = 25$. Comme $x > 0$, on obtient $x = 5$, et alors $5 + \dfrac{25}{5} = 10$.

**Étape 3 — Conclure.**
La borne $10$ est un minorant atteint : c'est la valeur minimale.

> **Conclusion.** La valeur minimale de $x + \dfrac{25}{x}$ pour $x > 0$ est $\boxed{10}$.`,
    r`**Étape 1 — Démontrer l'inégalité.**
Pour $a > 0$ et $b > 0$, $(\sqrt{a} - \sqrt{b})^2 \ge 0$ donne $a + b - 2\sqrt{ab} \ge 0$, donc $a + b \ge 2\sqrt{ab}$ et, en divisant par $2$ : $\dfrac{a+b}{2} \ge \sqrt{ab}$.

**Étape 2 — Éliminer les distracteurs.**
A est l'inégalité renversée : elle est fausse pour $a = 1$, $b = 4$ car $2 < 2{,}5$. B est fausse car $(\sqrt{a}+\sqrt{b})^2 = a + b + 2\sqrt{ab} > a + b$ pour $a,b > 0$. C est fausse pour $a = b = 1$ : elle donnerait $1 \ge 4$.

**Étape 3 — Conclure.**
La seule inégalité vraie pour tous $a,b > 0$ est celle de la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{a+b}{2} \ge \sqrt{ab}$ ».`,
    r`**Étape 1 — Calculer la moyenne géométrique.**
Pour $a = 1$ et $b = 4$, le nombre $\sqrt{ab}$ vaut $\sqrt{1 \times 4} = \sqrt{4} = 2$.

**Étape 2 — Identifier le vocabulaire.**
La moyenne arithmétique est $\dfrac{a+b}{2} = 2{,}5$, tandis que $\sqrt{ab} = 2$ est la moyenne géométrique de $a$ et $b$. L'inégalité AM-GM dit que la moyenne géométrique ne dépasse pas la moyenne arithmétique.

**Étape 3 — Conclure.**
Le nombre $\sqrt{ab}$ s'appelle la moyenne géométrique.

> **Conclusion.** La réponse est « géométrique » : $\sqrt{ab}$ est la moyenne géométrique de $a$ et $b$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : c'est l'inégalité AM-GM pour $a,b \ge 0$ : $\dfrac{a+b}{2} \ge \sqrt{ab}$. Vraie.
- B : en multipliant A par $2 > 0$, on obtient $a + b \ge 2\sqrt{ab}$. Vraie.

**Étape 2 — Vérifier C.**
D'après B, $2\sqrt{ab} \le a + b$. En divisant par $2$ et en élevant au carré (les deux membres sont positifs) : $ab \le \left(\dfrac{a+b}{2}\right)^2$. Vraie.

**Étape 3 — Réfuter D.**
Pour $a = 16$ et $b = 1$ : $\dfrac{a+b}{2} = 8{,}5$ et $\sqrt{ab} = 4$, donc $\dfrac{a+b}{2} \le \sqrt{ab}$ serait $8{,}5 \le 4$, faux. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{a+b}{2} \ge \sqrt{ab}$ », la proposition B : « $a+b \ge 2\sqrt{ab}$ » et la proposition C : « $ab \le \left(\dfrac{a+b}{2}\right)^2$ ».`,
    r`**Étape 1 — Faire apparaître $x - 1$.**
Pour $x > 1$, on écrit $x = (x - 1) + 1$, donc $x + \dfrac{4}{x-1} = (x - 1) + \dfrac{4}{x-1} + 1$. Les réels $x - 1 > 0$ et $\dfrac{4}{x-1} > 0$ sont strictement positifs.

**Étape 2 — Appliquer AM-GM.**
$(x - 1) + \dfrac{4}{x-1} \ge 2\sqrt{(x-1) \times \dfrac{4}{x-1}} = 2\sqrt{4} = 4$. En ajoutant $1$ : $x + \dfrac{4}{x-1} \ge 5$.

**Étape 3 — Égalité et distracteurs.**
L'égalité a lieu si et seulement si $x - 1 = \dfrac{4}{x-1}$, soit $(x-1)^2 = 4$. Comme $x > 1$, on a $x - 1 = 2$, donc $x = 3$, et alors $3 + \dfrac{4}{2} = 5$. La borne $5$ est atteinte : c'est le minimum. La proposition D est la bonne.

> **Conclusion.** La bonne réponse est la proposition D : « $5$ ».`,
    r`**Étape 1 — Appliquer AM-GM.**
Pour $x > 0$, les termes $2x$ et $\dfrac{8}{x}$ sont strictement positifs et leur produit vaut $2x \times \dfrac{8}{x} = 16$. Donc $2x + \dfrac{8}{x} \ge 2\sqrt{16} = 8$.

**Étape 2 — Vérifier que $8$ est atteint.**
L'égalité a lieu si et seulement si $2x = \dfrac{8}{x}$, soit $2x^2 = 8$, donc $x^2 = 4$. Comme $x > 0$, on trouve $x = 2$, et alors $2 \times 2 + \dfrac{8}{2} = 4 + 4 = 8$.

**Étape 3 — Conclure.**
$8$ est un minorant atteint de $2x + \dfrac{8}{x}$ : c'est le minimum.

> **Conclusion.** La valeur minimale de $2x + \dfrac{8}{x}$ pour $x > 0$ est $\boxed{8}$.`,
    r`**Étape 1 — Se placer dans le cas d'un produit positif.**
Si $x(4-x) \le 0$, alors $x(4-x) \le 4$ est immédiat. Sinon, $x$ et $4-x$ sont strictement positifs.

**Étape 2 — Appliquer AM-GM.**
Pour $x > 0$ et $4 - x > 0$ : $\sqrt{x(4-x)} \le \dfrac{x + (4-x)}{2} = \dfrac{4}{2} = 2$. En élevant au carré (les deux membres sont positifs) : $x(4-x) \le 4$.

**Étape 3 — Égalité.**
L'égalité a lieu si et seulement si $x = 4 - x$, soit $x = 2$, et alors $x(4-x) = 2 \times 2 = 4$. La valeur $4$ est donc atteinte : c'est le maximum.

> **Conclusion.** La valeur maximale de $x(4-x)$ est $\boxed{4}$, atteinte pour $x = 2$.`,
    r`**Étape 1 — Analyser A et B.**
- A : c'est le cours : $\dfrac{a+b}{2} \ge \sqrt{ab}$ pour $a,b > 0$, et un carré est nul si et seulement si $\sqrt{a} = \sqrt{b}$, donc si et seulement si $a = b$. Vraie.
- B : $x + \dfrac{9}{x} \ge 2\sqrt{x \times \dfrac{9}{x}} = 6$, avec égalité si et seulement si $x = \dfrac{9}{x}$, donc $x = 3$ (car $x > 0$). Vraie.

**Étape 2 — Analyser C.**
Pour $a = 1$ et $b = 4$ : $\dfrac{a+b}{2} = \dfrac{5}{2}$ et $\sqrt{ab} = \sqrt{4} = 2$. Ces nombres sont différents : C est fausse.

**Étape 3 — Analyser D.**
$2x + \dfrac{8}{x} \ge 2\sqrt{2x \times \dfrac{8}{x}} = 2\sqrt{16} = 8$, avec égalité si et seulement si $2x = \dfrac{8}{x}$, soit $x = 2$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{a+b}{2} \ge \sqrt{ab}$, avec égalité si et seulement si $a = b$ », la proposition B : « Pour $x > 0$, $x + \dfrac{9}{x} \ge 6$, avec égalité si et seulement si $x = 3$ » et la proposition D : « Pour $x > 0$, $2x + \dfrac{8}{x} \ge 8$, avec égalité si et seulement si $x = 2$ ».`,
    r`**Étape 1 — Appliquer AM-GM.**
Pour $x > 0$, $x + \dfrac{9}{x} \ge 2\sqrt{x \times \dfrac{9}{x}} = 2\sqrt{9} = 6$.

**Étape 2 — Chercher la valeur d'égalité.**
L'égalité a lieu si et seulement si $x = \dfrac{9}{x}$, soit $x^2 = 9$. Comme $x > 0$, la seule solution est $x = 3$.

**Étape 3 — Vérifier.**
Pour $x = 3$ : $3 + \dfrac{9}{3} = 3 + 3 = 6$. Le minimum $6$ est donc effectivement atteint.

> **Conclusion.** La réponse est « oui » : le minimum $6$ de $x + \dfrac{9}{x}$ pour $x > 0$ est atteint pour $x = 3$.`,
    r`**Étape 1 — Développer le produit.**
Pour $a > 0$ et $b > 0$ : $(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right) = 1 + \dfrac{a}{b} + \dfrac{b}{a} + 1 = 2 + \dfrac{a}{b} + \dfrac{b}{a}$.

**Étape 2 — Appliquer AM-GM.**
Les réels $\dfrac{a}{b}$ et $\dfrac{b}{a}$ sont strictement positifs et leur produit vaut $1$. Donc $\dfrac{a}{b} + \dfrac{b}{a} \ge 2\sqrt{1} = 2$, et $(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right) \ge 2 + 2 = 4$.

**Étape 3 — Égalité et distracteurs.**
L'égalité a lieu si et seulement si $\dfrac{a}{b} = \dfrac{b}{a}$, soit $a^2 = b^2$, donc $a = b$ (car $a,b > 0$). A est fausse pour $a = 1$, $b = 4$ : le produit vaut $2{,}5 \times 1{,}25 = 3{,}125 \neq 4$. C et D sont fausses pour $a = b = 1$, où le produit vaut $4$.

> **Conclusion.** La bonne réponse est la proposition B : « toujours supérieure ou égale à $4$, avec égalité si et seulement si $a = b$ ».`,
    r`**Étape 1 — Appliquer AM-GM.**
Pour $x > 0$ et $y > 0$ : $\sqrt{xy} \le \dfrac{x+y}{2} = \dfrac{10}{2} = 5$. En élevant au carré (les deux membres sont positifs) : $xy \le 25$.

**Étape 2 — Vérifier que $25$ est atteint.**
L'égalité a lieu si et seulement si $x = y$. Avec $x + y = 10$, cela donne $x = y = 5$, et alors $xy = 25$.

**Étape 3 — Conclure.**
La valeur $25$ est un majorant atteint de $xy$ : c'est le maximum.

> **Conclusion.** La valeur maximale de $xy$ pour $x + y = 10$ est $\boxed{25}$, atteinte pour $x = y = 5$.`,
    r`**Étape 1 — Séparer la fraction.**
Pour $x > 0$ : $\dfrac{x^2 + 9}{x} = \dfrac{x^2}{x} + \dfrac{9}{x} = x + \dfrac{9}{x}$.

**Étape 2 — Reconnaître la forme demandée.**
L'expression obtenue est bien de la forme $x + \dfrac{a}{x}$ avec $a = 9$. D'après AM-GM, elle est supérieure ou égale à $2\sqrt{9} = 6$, avec égalité pour $x = 3$.

**Étape 3 — Conclure.**
L'expression demandée est $x + \dfrac{9}{x}$.

> **Conclusion.** L'expression demandée est $\boxed{x+9/x}$.`,
    r`**Étape 1 — Vérifier A.**
$(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right) = 2 + \dfrac{a}{b} + \dfrac{b}{a}$, et $\dfrac{a}{b} + \dfrac{b}{a} \ge 2\sqrt{\dfrac{a}{b} \times \dfrac{b}{a}} = 2$ par AM-GM. Le produit est donc supérieur ou égal à $4$. Vraie.

**Étape 2 — Vérifier B et C.**
- B : $x^2 + \dfrac{1}{x^2} \ge 2\sqrt{x^2 \times \dfrac{1}{x^2}} = 2$ pour $x > 0$. Vraie.
- C : $ab \le \left(\dfrac{a+b}{2}\right)^2$ équivaut à $2\sqrt{ab} \le a + b$, qui est AM-GM. Vraie.

**Étape 3 — Réfuter D.**
Pour $a = 16$ et $b = 1$ : $\dfrac{a+b}{2} = 8{,}5$ et $2\sqrt{ab} = 2 \times 4 = 8$. L'inégalité $8{,}5 \le 8$ est fausse. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $(a+b)\left(\dfrac{1}{a}+\dfrac{1}{b}\right) \ge 4$ », la proposition B : « Pour $x > 0$, $x^2 + \dfrac{1}{x^2} \ge 2$ » et la proposition C : « $ab \le \left(\dfrac{a+b}{2}\right)^2$ ».`,
    r`**Étape 1 — Simplifier l'expression.**
Pour $x > 0$ : $\dfrac{x^2 + 3x + 4}{x} = x + 3 + \dfrac{4}{x}$.

**Étape 2 — Appliquer AM-GM.**
Les réels $x$ et $\dfrac{4}{x}$ sont strictement positifs et leur produit vaut $4$. Donc $x + \dfrac{4}{x} \ge 2\sqrt{4} = 4$, et en ajoutant $3$ : $x + 3 + \dfrac{4}{x} \ge 4 + 3 = 7$.

**Étape 3 — Égalité.**
L'égalité a lieu si et seulement si $x = \dfrac{4}{x}$, soit $x^2 = 4$, donc $x = 2$ (car $x > 0$). Pour $x = 2$ : $\dfrac{4 + 6 + 4}{2} = 7$. Le minimum est bien atteint.

> **Conclusion.** La valeur minimale de $\dfrac{x^2+3x+4}{x}$ pour $x > 0$ est $\boxed{7}$.`,
  ],
  "2nde-reels-p9-s2": [
    r`**Étape 1 — Distinguer deux cas.**
Si $x \ge y$, alors $x - y \ge 0$, donc $\lvert x-y \rvert = x - y$ et $\dfrac{x+y+\lvert x-y \rvert}{2} = \dfrac{x+y+x-y}{2} = \dfrac{2x}{2} = x = \max(x\,;\,y)$.

**Étape 2 — Traiter le second cas.**
Si $x < y$, alors $\lvert x-y \rvert = y - x$ et $\dfrac{x+y+y-x}{2} = \dfrac{2y}{2} = y = \max(x\,;\,y)$.

**Étape 3 — Éliminer les distracteurs.**
A est la formule de $\min(x\,;\,y)$. B utilise $\lvert x+y \rvert$ : pour $x = 3$, $y = 1$, elle donne $\dfrac{4+4}{2} = 4 \neq 3$. D vaut $\dfrac{\lvert x-y \rvert}{2}$, qui n'est pas $\max(x\,;\,y)$ pour $x = 3$, $y = 1$ (elle vaut $1$).

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{x+y+\lvert x-y \rvert}{2}$ ».`,
    r`**Étape 1 — Comparer les deux nombres.**
$3$ et $-5$ sont deux réels ; le plus grand des deux est $3$ car $3 > -5$.

**Étape 2 — Vérifier par la formule.**
$\lvert 3 - (-5) \rvert = \lvert 8 \rvert = 8$, donc $\dfrac{3 + (-5) + 8}{2} = \dfrac{6}{2} = 3$.

**Étape 3 — Conclure.**
Le maximum de $3$ et de $-5$ est $3$. On retrouve aussi ce résultat en observant que $3$ est positif et $-5$ négatif : le plus grand est le nombre positif.

> **Conclusion.** $\max(3\,;\,-5) = \boxed{3}$.`,
    r`**Étape 1 — Utiliser les formules du cours.**
Pour tous réels $x$ et $y$ : $\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$ et $\min(x\,;\,y) = \dfrac{x+y-\lvert x-y \rvert}{2}$.

**Étape 2 — Additionner les deux formules.**
La somme vaut $\dfrac{x+y+\lvert x-y \rvert + x+y-\lvert x-y \rvert}{2} = \dfrac{2x+2y}{2} = x+y$.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 3$ et $y = 1$ : $\max = 3$, $\min = 1$, et $3 + 1 = 4 = x + y$. L'égalité est donc vraie pour tous réels $x$ et $y$.

> **Conclusion.** La réponse est « oui » : $\max(x\,;\,y) + \min(x\,;\,y) = x + y$.`,
    r`**Étape 1 — Comparer les deux nombres.**
On compare $-2$ et $5$ : comme $-2 < 5$, le plus petit des deux est $-2$.

**Étape 2 — Vérifier par la formule.**
$\lvert -2 - 5 \rvert = \lvert -7 \rvert = 7$, donc $\dfrac{-2 + 5 - 7}{2} = \dfrac{-4}{2} = -2$.

**Étape 3 — Conclure et contrôler.**
Le minimum de $-2$ et de $5$ est $-2$. Le contrôle est immédiat : $-2$ est négatif et $5$ est positif, donc $-2$ est bien le plus petit des deux nombres.

> **Conclusion.** La bonne réponse est la proposition A : « $-2$ ».`,
    r`**Étape 1 — Situer les nombres sur la droite réelle.**
$-4$ et $-1$ sont négatifs, et $-4 < -1$. Le plus grand des deux est donc $-1$.

**Étape 2 — Vérifier par la formule.**
$\lvert -4 - (-1) \rvert = \lvert -3 \rvert = 3$, donc $\dfrac{-4 + (-1) + 3}{2} = \dfrac{-2}{2} = -1$.

**Étape 3 — Conclure et contrôler.**
Le maximum de $-4$ et de $-1$ est $-1$. En effet, sur la droite réelle, $-4$ est situé à gauche de $-1$ : le nombre le plus à droite est le plus grand.

> **Conclusion.** $\max(-4\,;\,-1) = \boxed{-1}$.`,
    r`**Étape 1 — Comparer $x$ et $-x$ selon le signe de $x$.**
Si $x \ge 0$, alors $x \ge -x$, donc $\max(x\,;\,-x) = x = \lvert x \rvert$. Si $x < 0$, alors $-x > x$, donc $\max(x\,;\,-x) = -x = \lvert x \rvert$.

**Étape 2 — Vérifier par la formule.**
$\lvert x - (-x) \rvert = \lvert 2x \rvert = 2\lvert x \rvert$, donc $\max(x\,;\,-x) = \dfrac{x - x + 2\lvert x \rvert}{2} = \lvert x \rvert$.

**Étape 3 — Éliminer les distracteurs.**
A et B ne conviennent que pour $x \ge 0$ ou $x \le 0$ respectivement ; D est faux pour $x = 3$ : $\max(3\,;\,-3) = 3 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert x \rvert$ ».`,
    r`**Étape 1 — Calculer les deux nombres.**
Pour $x = -5$, on a $x = -5$ et $-x = 5$.

**Étape 2 — Prendre le maximum.**
Le plus grand de $-5$ et de $5$ est $5$, donc $\max(x\,;\,-x) = \max(-5\,;\,5) = 5$.

**Étape 3 — Conclure sur le signe.**
Comme $5 > 0$, le réel $\max(x\,;\,-x)$ est strictement positif. Plus généralement, $\max(x\,;\,-x) = \lvert x \rvert > 0$ dès que $x \neq 0$.

> **Conclusion.** La réponse est « oui » : pour $x = -5$, $\max(x\,;\,-x) = 5 > 0$.`,
    r`**Étape 1 — Calculer les deux termes.**
Pour $x = 1$ : le premier terme vaut $x = 1$ et le second vaut $2 - x = 2 - 1 = 1$.

**Étape 2 — Prendre le maximum.**
Les deux termes sont égaux à $1$, donc $\max(1\,;\,1) = 1$.

**Étape 3 — Vérifier par la formule.**
$\lvert x - (2-x) \rvert = \lvert 2x - 2 \rvert = 0$ pour $x = 1$, donc $\dfrac{1 + 1 + 0}{2} = 1$.

> **Conclusion.** Pour $x = 1$, $\max(x\,;\,2-x) = \boxed{1}$.`,
    r`**Étape 1 — Vérifier A et B.**
Notons $M = \max(x\,;\,y)$ et $m = \min(x\,;\,y)$. L'un vaut $x$, l'autre vaut $y$, donc $M + m = x + y$ (B) et $M - m = \lvert x - y \rvert$ (A), car la différence entre le plus grand et le plus petit est la distance entre $x$ et $y$.

**Étape 2 — Vérifier C.**
C'est la formule du cours : $\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$. Vraie.

**Étape 3 — Réfuter D.**
Pour $x = 3$ et $y = -1$ : $\lvert x+y \rvert = 2$, donc $\dfrac{2 + 3 - 1}{2} = 2$, alors que $\max(3\,;\,-1) = 3$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\max(x\,;\,y) - \min(x\,;\,y) = \lvert x-y \rvert$ », la proposition B : « $\max(x\,;\,y) + \min(x\,;\,y) = x+y$ » et la proposition C : « $\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$ ».`,
    r`**Étape 1 — Distinguer deux cas.**
Si $x \ge 0$, alors $-x \le x$, donc $\min(x\,;\,-x) = -x = -\lvert x \rvert$. Si $x < 0$, alors $x < -x$, donc $\min(x\,;\,-x) = x = -\lvert x \rvert$.

**Étape 2 — Vérifier par la formule.**
$\min(x\,;\,-x) = \dfrac{x - x - \lvert x - (-x) \rvert}{2} = \dfrac{-2\lvert x \rvert}{2} = -\lvert x \rvert$.

**Étape 3 — Éliminer les distracteurs.**
A et B sont faux pour $x = -3$ : $\min(-3\,;\,3) = -3$, alors que $x = -3$ convient à A mais A est faux pour $x = 3$ ; B donne $3$ qui n'est pas le minimum. C est faux pour $x = 3$ : $\min(3\,;\,-3) = -3 \neq 0$.

> **Conclusion.** La bonne réponse est la proposition D : « $-\lvert x \rvert$ ».`,
    r`**Étape 1 — Minorer par la moyenne.**
Pour tout réel $x$, $\max(x\,;\,1-x)$ est l'un des deux nombres $x$ et $1-x$, donc il est supérieur ou égal à leur moyenne : $\max(x\,;\,1-x) \ge \dfrac{x + (1-x)}{2} = \dfrac{1}{2}$.

**Étape 2 — Montrer que la borne est atteinte.**
Pour $x = \dfrac{1}{2}$, les deux nombres $x$ et $1-x$ valent tous deux $\dfrac{1}{2}$, donc $\max\left(\dfrac{1}{2}\,;\,\dfrac{1}{2}\right) = \dfrac{1}{2}$.

**Étape 3 — Éliminer les distracteurs.**
La valeur minimale est $\dfrac{1}{2}$, ce qui élimine B ($1$), C ($0$) et D ($2$), tous supérieurs à $\dfrac{1}{2}$ sauf C qui est inférieur et faux.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{2}$ ».`,
    r`**Étape 1 — Comparer $x$ et $3-x$.**
On a $x \ge 3 - x$ si et seulement si $2x \ge 3$, c'est-à-dire $x \ge \dfrac{3}{2}$. Ainsi $\min(x\,;\,3-x) = x$ sur $\left[0\,;\,\dfrac{3}{2}\right]$ et $\min(x\,;\,3-x) = 3-x$ sur $\left[\dfrac{3}{2}\,;\,3\right]$.

**Étape 2 — Chercher le maximum.**
Sur le premier intervalle, $x \le \dfrac{3}{2}$ ; sur le second, $3 - x \le 3 - \dfrac{3}{2} = \dfrac{3}{2}$. La valeur $\dfrac{3}{2}$ est donc un majorant.

**Étape 3 — Vérifier qu'il est atteint.**
Pour $x = \dfrac{3}{2}$, $\min\left(\dfrac{3}{2}\,;\,\dfrac{3}{2}\right) = \dfrac{3}{2}$. Le maximum vaut donc $\dfrac{3}{2}$.

> **Conclusion.** La valeur maximale de $\min(x\,;\,3-x)$ sur $[0\,;\,3]$ est $\boxed{1.5}$.`,
    r`**Étape 1 — Utiliser l'égalité somme max plus min.**
Pour tous réels $x$ et $y$, $\max(x\,;\,y) + \min(x\,;\,y) = x + y$. Ici $y = 1$, donc $\max(x\,;\,1) + \min(x\,;\,1) = x + 1$.

**Étape 2 — Vérifier avec l'hypothèse $x \ge 1$.**
Pour $x \ge 1$, on a bien $\max(x\,;\,1) = x$ et $\min(x\,;\,1) = 1$, donc la somme vaut $x + 1$. Les deux méthodes concordent.

**Étape 3 — Conclure.**
L'expression demandée est $x + 1$.

> **Conclusion.** L'expression demandée est $\boxed{x+1}$.`,
    r`**Étape 1 — Démontrer A et B.**
Notons $M = \max(x\,;\,y)$ et $m = \min(x\,;\,y)$. Alors $M + m = x + y$ et $M \ge m$. On en déduit $2M \ge M + m = x + y$, donc $M \ge \dfrac{x+y}{2}$ (A). De même $2m \le M + m = x + y$, donc $m \le \dfrac{x+y}{2}$ (B). A et B sont vraies.

**Étape 2 — Réfuter C.**
Pour $x = 1$ et $y = -1$ : $\max(1\,;\,-1) = 1$, tandis que $\lvert x - y \rvert = \lvert 2 \rvert = 2$. On a $1 < 2$ : C est fausse.

**Étape 3 — Vérifier D.**
Pour tous réels $x$ et $y$, $\max(x\,;\,y) + \min(x\,;\,y) = x + y$ : D est vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $\max(x\,;\,y) \ge \dfrac{x+y}{2}$ », la proposition B : « $\min(x\,;\,y) \le \dfrac{x+y}{2}$ » et la proposition D : « $\max(x\,;\,y) + \min(x\,;\,y) = x+y$ ».`,
    r`**Étape 1 — Comparer $2x$ et $3-x$.**
On a $2x \ge 3 - x$ si et seulement si $3x \ge 3$, c'est-à-dire $x \ge 1$. Donc $\max(2x\,;\,3-x) = 3 - x$ pour $x \le 1$ et $\max(2x\,;\,3-x) = 2x$ pour $x \ge 1$.

**Étape 2 — Chercher un minorant.**
Pour $x \le 1$, $3 - x \ge 3 - 1 = 2$. Pour $x \ge 1$, $2x \ge 2 \times 1 = 2$. Dans tous les cas, $\max(2x\,;\,3-x) \ge 2$.

**Étape 3 — Atteindre la borne.**
Pour $x = 1$, les deux nombres valent $2$ : $\max(2\,;\,2) = 2$. La valeur minimale est donc $2$.

> **Conclusion.** La valeur minimale de $\max(2x\,;\,3-x)$ est $\boxed{2}$, atteinte pour $x = 1$.`,
    r`**Étape 1 — Se ramener à la différence entre le plus grand et le plus petit.**
Notons $M = \max(x\,;\,y)$ et $m = \min(x\,;\,y)$. L'un des deux nombres $x$, $y$ vaut $M$ et l'autre vaut $m$ : la quantité $M - m$ est donc la différence entre les deux nombres dans le bon ordre.

**Étape 2 — Reconnaître la valeur absolue.**
La plus grande des deux différences $x - y$ et $y - x$ est $\lvert x - y \rvert$. On a donc $\max(x\,;\,y) - \min(x\,;\,y) = \lvert x - y \rvert$.

**Étape 3 — Éliminer les distracteurs.**
A vaut $x-y$ et peut être négatif (pour $x = 1$, $y = 3$) ; C est faux pour $x = 3$, $y = 1$ ($\lvert x+y \rvert = 4 \neq 2$) ; D est la moitié de la bonne réponse.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert x-y \rvert$ ».`,
    r`**Étape 1 — Utiliser l'identité liant la distance à max et min.**
Pour tous réels $x$ et $y$ : $\lvert x - y \rvert = \max(x\,;\,y) - \min(x\,;\,y)$.

**Étape 2 — Remplacer par les valeurs données.**
$\max(x\,;\,y) = 5$ et $\min(x\,;\,y) = -2$, donc $\lvert x - y \rvert = 5 - (-2) = 5 + 2 = 7$.

**Étape 3 — Vérifier sur les valeurs possibles.**
Les deux réels sont $5$ et $-2$, et $\lvert 5 - (-2) \rvert = 7$.

> **Conclusion.** $\lvert x-y \rvert = \boxed{7}$.`,
    r`**Étape 1 — Filtrer d'abord deux réels.**
Pour tous réels $x$, $y$ et $z$, le maximum des trois nombres est par définition le plus grand d'entre eux. Le maximum de $x$ et $y$ est l'un des deux, et comparer ce résultat à $z$ revient à comparer $z$ à $\max(x\,;\,y)$.

**Étape 2 — Justifier la formule.**
Si $\max(x\,;\,y) \ge z$, alors le plus grand des trois est $\max(x\,;\,y)$ et $\max(\max(x\,;\,y)\,;\,z) = \max(x\,;\,y)$. Sinon $z$ dépasse à la fois $x$ et $y$, donc le plus grand des trois est $z$, et $\max(\max(x\,;\,y)\,;\,z) = z$. Dans les deux cas, on obtient $\max(x\,;\,y\,;\,z)$.

**Étape 3 — Éliminer les distracteurs.**
B et D sont fausses pour $x = y = z = 1$ : elles donnent $2 \neq 1$. C est la moyenne, fausse pour $x = 2$, $y = 2$, $z = 0$ : elle donne $\dfrac{4}{3} \neq 2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\max(\max(x\,;\,y)\,;\,z)$ ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : $\max(-x\,;\,-y) = -\min(x\,;\,y)$, car changer tous les signes renverse l'ordre. En multipliant par $-1$ : $-\min(-x\,;\,-y) = \max(x\,;\,y)$. Vraie.
- B : c'est l'identité $\lvert x-y \rvert = \max(x\,;\,y) - \min(x\,;\,y)$. Vraie.

**Étape 2 — Réfuter C.**
Pour $x = 1$ et $y = -2$ : $\max(x\,;\,y)^2 = 1^2 = 1$, tandis que $\max(x^2\,;\,y^2) = \max(1\,;\,4) = 4$. On a $1 \neq 4$ : C est fausse.

**Étape 3 — Vérifier D.**
D est la formule du cours : $\min(x\,;\,y) = \dfrac{x+y-\lvert x-y \rvert}{2}$, vraie pour tous réels $x$ et $y$.

> **Conclusion.** La bonne réponse est la proposition A : « $\max(x\,;\,y) = -\min(-x\,;\,-y)$ », la proposition B : « $\lvert x-y \rvert = \max(x\,;\,y) - \min(x\,;\,y)$ » et la proposition D : « $\min(x\,;\,y) = \dfrac{x+y-\lvert x-y \rvert}{2}$ ».`,
    r`**Étape 1 — Utiliser l'identité somme max plus min.**
Pour tous réels $x$ et $y$, $\max(x\,;\,y) + \min(x\,;\,y) = x + y$. En prenant $y = 2 - x$, on obtient $f(x) = x + (2 - x) = 2$.

**Étape 2 — Vérifier sur deux valeurs.**
- Pour $x = 0$ : $\max(0\,;\,2) + \min(0\,;\,2) = 2 + 0 = 2$.
- Pour $x = 5$ : $\max(5\,;\,-3) + \min(5\,;\,-3) = 5 + (-3) = 2$.

**Étape 3 — Conclure.**
La fonction $f$ est constante, égale à $2$ pour tout réel $x$.

> **Conclusion.** Pour tout réel $x$, $f(x) = \boxed{2}$.`,
  ],
  "2nde-reels-p9-s3": [
    r`**Étape 1 — Énoncer la propriété de densité.**
Le cours admet que, pour tous réels $a$ et $b$ tels que $a < b$, il existe un rationnel $\frac{p}{10^n}$ strictement compris entre $a$ et $b$.

**Étape 2 — Interpréter.**
Cela signifie que $\mathbb{Q}$ est dense dans $\mathbb{R}$ : aussi proches que soient $a$ et $b$, on peut trouver une fraction entre eux.

**Étape 3 — Éliminer les autres propositions.**
A est fausse : entre $0{,}2$ et $0{,}8$ il n'y a aucun entier. C et D sont fausses puisqu'un rationnel existe toujours.

> **Conclusion.** La bonne réponse est la proposition B : « un rationnel ».`,
    r`**Étape 1 — Utiliser la définition de la partie entière.**
Par définition, $\lfloor 10^n a \rfloor$ est le plus grand entier inférieur ou égal à $10^n a$. On a donc
$$\lfloor 10^n a \rfloor \le 10^n a < \lfloor 10^n a \rfloor + 1.$$

**Étape 2 — Ajouter 1 à gauche.**
Comme $p = \lfloor 10^n a \rfloor + 1$, l'inégalité de droite donne
$$10^n a < p.$$

**Étape 3 — Conclure.**
L'entier $p$ est strictement supérieur à $10^n a$.

> **Conclusion.** La bonne réponse est la proposition C : « $p > 10^n a$ ».`,
    r`**Étape 1 — Encadrer la fraction.**
On a $7 = 2 \times 3 + 1$, donc
$$\frac{7}{3} = 2 + \frac{1}{3}.$$

**Étape 2 — Identifier la partie entière.**
Comme $0 \le \frac{1}{3} < 1$, on a $2 \le \frac{7}{3} < 3$. Le plus grand entier inférieur ou égal à $\frac{7}{3}$ est donc $2$.

**Étape 3 — Vérifier.**
$2 \le \frac{7}{3} \approx 2{,}33 < 3$, ce qui confirme $\lfloor \frac{7}{3} \rfloor = 2$.

> **Conclusion.** $\lfloor \frac{7}{3} \rfloor = \boxed{2}$.`,
    r`**Étape 1 — Situer $-2{,}3$ entre deux entiers consécutifs.**
On a $-3 < -2{,}3 < -2$. Le nombre $-2{,}3$ est donc compris entre $-3$ et $-2$.

**Étape 2 — Appliquer la définition.**
La partie entière est le plus grand entier inférieur ou égal au nombre. Ici, l'entier $-2$ est supérieur à $-2{,}3$, tandis que $-3$ est inférieur à $-2{,}3$. Le plus grand entier $\le -2{,}3$ est donc $-3$.

**Étape 3 — Vérifier.**
On a bien $-3 \le -2{,}3 < -2$. Attention, la partie entière n'est pas $-2$ : c'est le piège classique pour les nombres négatifs non entiers.

> **Conclusion.** $\lfloor -2{,}3 \rfloor = \boxed{-3}$.`,
    r`**Étape 1 — Se rappeler la définition.**
Pour tout réel $t$, la partie entière $\lfloor t \rfloor$ est l'unique entier tel que $\lfloor t \rfloor \le t < \lfloor t \rfloor + 1$.

**Étape 2 — Retenir le vocabulaire.**
Le plus grand entier inférieur ou égal à $t$ porte le nom de partie entière de $t$. On note aussi parfois $E(t)$.

**Étape 3 — Conclure.**
Le nom attendu est « partie entière ».

> **Conclusion.** La réponse est : partie entière.`,
    r`**Étape 1 — Comparer $\frac{2}{5}$ à $\frac{1}{3}$ et $\frac{1}{2}$.**
$\frac{2}{5} = 0{,}4$, $\frac{1}{3} \approx 0{,}333$ et $\frac{1}{2} = 0{,}5$. On a bien $\frac{1}{3} < \frac{2}{5} < \frac{1}{2}$.

**Étape 2 — Éliminer les autres propositions.**
$\frac{1}{6} \approx 0{,}167 < \frac{1}{3}$ ; $\frac{3}{5} = 0{,}6 > \frac{1}{2}$ ; $1 > \frac{1}{2}$. Aucun de ces nombres n'est dans l'intervalle.

**Étape 3 — Conclure.**
Le seul nombre strictement compris entre $\frac{1}{3}$ et $\frac{1}{2}$ est $\frac{2}{5}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\frac{2}{5}$ ».`,
    r`**Étape 1 — Rappeler la définition.**
Pour tout réel $x$, $\lfloor x \rfloor$ est le plus grand entier inférieur ou égal à $x$. Il vérifie donc
$$\lfloor x \rfloor \le x < \lfloor x \rfloor + 1.$$

**Étape 2 — Éliminer les autres propositions.**
- A impose une inégalité stricte à gauche, fausse lorsque $x$ est entier.
- B autorise $x = \lfloor x \rfloor + 1$, ce qui est impossible par maximalité de $\lfloor x \rfloor$.
- D contredit $\lfloor x \rfloor \le x$.

**Étape 3 — Conclure.**
La caractérisation correcte est $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1$ ».`,
    r`**Étape 1 — Tester $n = 0$.**
Pour $n = 0$, $10^0 \times 0{,}3 = 1 \times 0{,}3 = 0{,}3$, qui n'est pas strictement supérieur à $1$.

**Étape 2 — Tester $n = 1$.**
Pour $n = 1$, $10^1 \times 0{,}3 = 10 \times 0{,}3 = 3$, et $3 > 1$. La condition est donc vérifiée pour $n = 1$.

**Étape 3 — Conclure.**
Comme $n = 0$ ne convient pas et que $n = 1$ convient, le plus petit entier $n \ge 0$ cherché est $1$.

> **Conclusion.** Le plus petit entier est $\boxed{1}$.`,
    r`**Étape 1 — Vérifier la présence d'un rationnel.**
$\frac{1}{3} \approx 0{,}333$ et $\frac{1}{2} = 0{,}5$. Par exemple $\frac{2}{5} = 0{,}4$ est un rationnel compris entre les deux : A est vraie.

**Étape 2 — Vérifier la présence d'un irrationnel.**
Le nombre $\frac{2}{5} + \frac{\sqrt{2}}{100}$ est irrationnel (la somme d'un rationnel et d'un irrationnel est irrationnelle) et voisin de $0{,}414$, donc compris entre $\frac{1}{3}$ et $\frac{1}{2}$ : B est vraie. Le cours admet que $\mathbb{Q}$ est dense dans $\mathbb{R}$ : C est vraie.

**Étape 3 — Réfuter D.**
Entre $0{,}2$ et $0{,}8$, il n'existe aucun entier : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Entre $\frac{1}{3}$ et $\frac{1}{2}$, il existe un rationnel. », la proposition B : « Entre $\frac{1}{3}$ et $\frac{1}{2}$, il existe un irrationnel. » et la proposition C : « L'ensemble $\mathbb{Q}$ est dense dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Traduire la double inégalité.**
En multipliant par $10 > 0$, l'inégalité $0{,}2 < \frac{p}{10} < 0{,}8$ devient
$$2 < p < 8.$$

**Étape 2 — Lister les entiers.**
Les entiers strictement compris entre $2$ et $8$ sont $3$, $4$, $5$, $6$ et $7$.

**Étape 3 — Compter.**
Il y a donc $5$ entiers $p$ qui conviennent, correspondant à $\frac{3}{10}$, $\frac{4}{10}$, $\frac{5}{10}$, $\frac{6}{10}$ et $\frac{7}{10}$.

> **Conclusion.** Il y a $\boxed{5}$ entiers $p$ qui conviennent.`,
    r`**Étape 1 — Interpréter l'intervalle.**
Multiplier $a$ et $b$ par $10^n > 0$ conserve l'ordre : $10^n a < 10^n b$. La longueur de l'intervalle $]10^n a\,;\,10^n b[$ est alors $10^n(b-a) > 1$.

**Étape 2 — Justifier l'existence d'un entier.**
Un intervalle ouvert de longueur strictement supérieure à $1$ contient nécessairement au moins un entier. En prenant le premier entier $p$ strictement supérieur à $10^n a$, on obtient $10^n a < p < 10^n b$.

**Étape 3 — Conclure sur le rôle de la condition.**
C'est donc pour garantir la présence d'un entier $p$ dans l'intervalle image que l'on impose $10^n(b-a) > 1$, et non pour rendre $a$, $b$ ou $\frac{p}{10^n}$ entiers.

> **Conclusion.** La bonne réponse est la proposition D : « Pour que l'intervalle $]10^n a\,;\,10^n b[$ contienne un entier ».`,
    r`**Étape 1 — Calculer $10^n a$.**
Ici $n = 1$, donc $10^n a = 10 \times \frac{2}{7} = \frac{20}{7}$. Or $\frac{20}{7} \approx 2{,}857$, donc sa partie entière est $2$.

**Étape 2 — Calculer $p$ puis $\frac{p}{10^n}$.**
On a $p = \lfloor \frac{20}{7} \rfloor + 1 = 2 + 1 = 3$, donc
$$\frac{p}{10^n} = \frac{3}{10} = 0{,}3.$$

**Étape 3 — Vérifier l'encadrement.**
On a $\frac{2}{7} \approx 0{,}286 < 0{,}3 < \frac{3}{7} \approx 0{,}429$ : le rationnel obtenu est bien entre $a$ et $b$.

> **Conclusion.** $\frac{p}{10^n} = \boxed{0.3}$.`,
    r`**Étape 1 — Calculer la longueur de l'intervalle.**
On a $b - a = 0{,}013 - 0{,}01 = 0{,}003$. Il faut trouver le plus petit entier $n \ge 0$ tel que $10^n \times 0{,}003 > 1$.

**Étape 2 — Tester les valeurs successives.**
- $n = 0$ : $0{,}003 \le 1$.
- $n = 1$ : $0{,}03 \le 1$.
- $n = 2$ : $0{,}3 \le 1$.
- $n = 3$ : $3 > 1$.

**Étape 3 — Conclure.**
Le plus petit entier $n \ge 0$ tel que $10^n(b-a) > 1$ est donc $3$.

> **Conclusion.** Le plus petit entier cherché est $\boxed{3}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
- A : par définition, la partie entière est inférieure ou égale à $x$ : $\lfloor x \rfloor \le x$ : vraie.
- B : ajouter $1$ décale la partie entière de $1$ : $\lfloor x+1 \rfloor = \lfloor x \rfloor + 1$. Vraie.

**Étape 2 — Chercher des contre-exemples aux deux dernières.**
- C : avec $x = 0{,}5$ et $y = 0{,}5$, $\lfloor x \rfloor + \lfloor y \rfloor = 0+0 = 0$, tandis que $\lfloor x+y \rfloor = \lfloor 1 \rfloor = 1$ : fausse.
- D : avec $x = 0{,}5$, $\lfloor -x \rfloor = \lfloor -0{,}5 \rfloor = -1$, tandis que $-\lfloor x \rfloor = 0$ : fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A et B.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tout réel $x$, $\lfloor x \rfloor \le x$ » et la proposition B : « Pour tout réel $x$, $\lfloor x+1 \rfloor = \lfloor x \rfloor + 1$ ».`,
    r`**Étape 1 — Encadrer $p$.**
On multiplie $\frac{1}{4} < \frac{p}{100} < \frac{1}{2}$ par $100 > 0$ :
$$25 < p < 50.$$

**Étape 2 — Dénombrer les entiers.**
Les entiers strictement compris entre $25$ et $50$ vont de $26$ à $49$. Leur nombre est
$$49 - 26 + 1 = 24.$$

**Étape 3 — Vérifier les bornes.**
$p = 25$ donnerait $\frac{25}{100} = \frac{1}{4}$, exclu car l'inégalité est stricte ; $p = 50$ donnerait $\frac{1}{2}$, exclu aussi. Les entiers $26$ à $49$ conviennent donc exactement.

> **Conclusion.** Il y a $\boxed{24}$ entiers $p$ qui conviennent.`,
    r`**Étape 1 — Encadrer $p$ par des inégalités rationnelles.**
On multiplie $\frac{1}{3} < \frac{p}{1000} < \frac{1}{2}$ par $1000 > 0$ :
$$\frac{1000}{3} < p < 500.$$
Or $\frac{1000}{3} \approx 333{,}33$.

**Étape 2 — Identifier les entiers.**
Le plus petit entier strictement supérieur à $333{,}33$ est $p = 334$. Le plus grand entier strictement inférieur à $500$ est $p = 499$.

**Étape 3 — Compter.**
Le nombre d'entiers de $334$ à $499$ inclus est
$$499 - 334 + 1 = 166.$$
Les fractions $\frac{p}{1000}$ correspondantes sont bien toutes strictement entre $\frac{1}{3}$ et $\frac{1}{2}$.

> **Conclusion.** Il y a $\boxed{166}$ entiers $p$ qui conviennent.`,
    r`**Étape 1 — Écrire la condition sur $q$.**
On a $x_q = \frac{q}{100} + \frac{\sqrt{2}}{100}$, donc la condition $0{,}3 < x_q < 0{,}4$ équivaut à
$$0{,}3 - \frac{\sqrt{2}}{100} < \frac{q}{100} < 0{,}4 - \frac{\sqrt{2}}{100}.$$

**Étape 2 — Multiplier par 100.**
Comme $\sqrt{2} \approx 1{,}414$, on obtient
$$30 - 1{,}414 < q < 40 - 1{,}414,$$
soit $28{,}586 < q < 38{,}586$.

**Étape 3 — Chercher le plus petit entier.**
Le plus petit entier strictement supérieur à $28{,}586$ est $q = 29$. Pour cette valeur, $x_{29} = 0{,}29 + 0{,}01414 \approx 0{,}30414$, bien dans $]0{,}3\,;\,0{,}4[$.

> **Conclusion.** Le plus petit entier est $\boxed{29}$.`,
    r`**Étape 1 — Justifier la présence d'une infinité de rationnels.**
Entre deux réels distincts, la densité de $\mathbb{Q}$ fournit un rationnel. En appliquant à nouveau la densité entre $a$ et ce rationnel, puis en répétant, on obtient une infinité de rationnels entre $a$ et $b$ : A est vraie.

**Étape 2 — Vérifier les autres propositions.**
- B : le cours indique qu'entre deux réels il existe un irrationnel, par exemple en décalant un rationnel de $\frac{\sqrt{2}}{10^n}$ : vraie.
- D : l'ensemble des irrationnels est dense dans $\mathbb{R}$, puisqu'entre deux réels il en existe un : vraie.
- C : s'il existait un plus grand rationnel $r < \sqrt{2}$, la densité donnerait un rationnel entre $r$ et $\sqrt{2}$, contradiction : fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Entre deux réels distincts, il existe une infinité de rationnels. », la proposition B : « Entre deux réels distincts, il existe un irrationnel. » et la proposition D : « L'ensemble des irrationnels est dense dans $\mathbb{R}$. ».`,
    r`**Étape 1 — Calculer $10^n a$.**
Ici $n = 2$ et $a = \frac{1}{7}$, donc
$$10^n a = 100 \times \frac{1}{7} = \frac{100}{7} \approx 14{,}2857.$$
Sa partie entière est donc $14$.

**Étape 2 — Calculer $p$ et le quotient.**
On a $p = \lfloor \frac{100}{7} \rfloor + 1 = 14 + 1 = 15$, donc
$$\frac{p}{10^n} = \frac{15}{100} = 0{,}15.$$

**Étape 3 — Vérifier l'encadrement.**
On a $\frac{1}{7} \approx 0{,}1429 < 0{,}15 < \frac{1}{6} \approx 0{,}1667$. Le rationnel obtenu est bien strictement compris entre $a$ et $b$.

> **Conclusion.** $\frac{p}{10^n} = \boxed{0.15}$.`,
    r`**Étape 1 — Prouver l'existence d'un entier.**
Posons $n = \lfloor x \rfloor + 1$. Par définition de la partie entière, $\lfloor x \rfloor \le x < \lfloor x \rfloor + 1 = n$. On a donc $x < n$, et comme $\lfloor x \rfloor \le x$, on obtient $n = \lfloor x \rfloor + 1 \le x + 1$. Ainsi $n \in [x\,;\,x+1[$.

**Étape 2 — Prouver l'unicité.**
Supposons que deux entiers $m$ et $m'$ appartiennent à $[x\,;\,x+1[$, avec $m < m'$. Comme $m$ et $m'$ sont des entiers distincts, $m' \ge m + 1$. Or $m \ge x$, donc $m' \ge x + 1$, ce qui contredit $m' < x + 1$. Il ne peut donc y avoir deux entiers dans cet intervalle.

**Étape 3 — Conclure.**
L'intervalle $[x\,;\,x+1[$ contient exactement un entier : celui obtenu en prenant le plus petit entier strictement supérieur à $x$.

> **Conclusion.** La bonne réponse est la proposition B : « exactement un entier ».`,
  ],
  "2nde-reels-p9-s4": [
    r`**Étape 1 — Rappeler le contenu de l'inégalité.**
Pour tous réels $u$ et $v$, on a $\lvert u+v \rvert \le \lvert u \rvert + \lvert v \rvert$. C'est l'inégalité triangulaire, conséquence du fait que $\lvert u+v \rvert$ mesure la distance entre $-u$ et $v$.

**Étape 2 — Éliminer les autres propositions.**
L'égalité de Pythagore concerne les longueurs d'un triangle rectangle ; l'inégalité des moyennes est une autre propriété ; l'inégalité n'est pas fausse puisqu'elle est vraie pour tous réels $u$ et $v$.

**Étape 3 — Conclure.**
Le nom attendu est « triangulaire ».

> **Conclusion.** La bonne réponse est la proposition A : « triangulaire ».`,
    r`**Étape 1 — Écrire $x+2$ avec l'écart $x-2$.**
On a $x+2 = (x-2)+4$. L'inégalité triangulaire donne donc
$$\lvert x+2 \rvert = \lvert (x-2)+4 \rvert \le \lvert x-2 \rvert + \lvert 4 \rvert.$$

**Étape 2 — Utiliser l'hypothèse.**
Comme $\lvert x-2 \rvert \le 0{,}1$, on obtient
$$\lvert x+2 \rvert \le 0{,}1 + 4 = 4{,}1.$$

**Étape 3 — Éliminer les autres propositions.**
$0{,}1$ est l'écart de départ et non un majorant de $\lvert x+2 \rvert$ ; $4$ oublie le terme $\lvert x-2 \rvert$ ; $3{,}9$ est trop petit puisque $x = 2{,}1$ donne $\lvert x+2 \rvert = 4{,}1$.

> **Conclusion.** La bonne réponse est la proposition C : « $4{,}1$ ».`,
    r`**Étape 1 — Utiliser l'inégalité triangulaire.**
On écrit $x+3 = (x-3)+6$. Ainsi
$$\lvert x+3 \rvert = \lvert (x-3)+6 \rvert \le \lvert x-3 \rvert + 6.$$

**Étape 2 — Remplacer par la borne.**
L'hypothèse $\lvert x-3 \rvert \le 0{,}2$ donne
$$\lvert x+3 \rvert \le 0{,}2 + 6 = 6{,}2.$$

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $x = 3{,}2$, on a bien $\lvert x-3 \rvert = 0{,}2$ et $\lvert x+3 \rvert = 6{,}2$. Le majorant $6{,}2$ est donc le meilleur possible.

> **Conclusion.** La bonne réponse est la proposition D : « $6{,}2$ ».`,
    r`**Étape 1 — Factoriser la différence de carrés.**
Pour tout réel $x$,
$$x^2-25 = (x-5)(x+5),$$
donc $\lvert x^2-25 \rvert = \lvert x-5 \rvert \lvert x+5 \rvert$.

**Étape 2 — Majorer le second facteur.**
On écrit $x+5 = (x-5)+10$, donc
$$\lvert x+5 \rvert \le \lvert x-5 \rvert + 10 \le 0{,}1 + 10 = 10{,}1.$$

**Étape 3 — Multiplier les majorants.**
Ainsi
$$\lvert x^2-25 \rvert \le 0{,}1 \times 10{,}1 = 1{,}01.$$
La borne est atteinte pour $x = 5{,}1$, donc ce majorant est optimal.

> **Conclusion.** $\lvert x^2-25 \rvert \le \boxed{1.01}$.`,
    r`**Étape 1 — Reconnaître l'inégalité.**
L'inégalité $\lvert u+v \rvert \le \lvert u \rvert + \lvert v \rvert$ traduit le fait que la distance parcourue en allant de $0$ à $u+v$ est au plus la somme des distances parcourues séparément.

**Étape 2 — Donner son nom.**
Cette inégalité fondamentale est appelée inégalité triangulaire. Elle sert notamment à majorer $\lvert x+a \rvert$ en écrivant $x+a = (x-a)+2a$.

**Étape 3 — Conclure.**
Le nom attendu est « inégalité triangulaire ».

> **Conclusion.** La réponse est : inégalité triangulaire.`,
    r`**Étape 1 — Écrire $x+1$ en fonction de $x-1$.**
On a $x+1 = (x-1)+2$. Par l'inégalité triangulaire,
$$\lvert x+1 \rvert \le \lvert x-1 \rvert + 2.$$

**Étape 2 — Utiliser l'hypothèse.**
Comme $\lvert x-1 \rvert \le 0{,}2$, il vient
$$\lvert x+1 \rvert \le 0{,}2 + 2 = 2{,}2.$$

**Étape 3 — Éliminer les autres propositions.**
Pour $x = 1{,}2$, on a $\lvert x+1 \rvert = 2{,}2$ : le majorant $1{,}8$ ou $1{,}2$ est faux. $0{,}2$ majore seulement $\lvert x-1 \rvert$. La borne $2{,}2$ est atteinte, donc c'est le meilleur majorant de cette forme.

> **Conclusion.** La bonne réponse est la proposition A : « $2{,}2$ ».`,
    r`**Étape 1 — Reconnaître une différence de carrés.**
Pour tous réels $x$,
$$x^2-9 = x^2-3^2 = (x-3)(x+3).$$
On a donc $\lvert x^2-9 \rvert = \lvert x-3 \rvert \lvert x+3 \rvert$.

**Étape 2 — Éliminer les autres propositions.**
A est une somme et non un produit ; B utilise $9$ au lieu de $3$ ; D ne fait apparaître qu'un seul facteur. Le quotient $\lvert x^2-9 \rvert$ ne se majore pas par $\lvert x-3 \rvert^2$ en général.

**Étape 3 — Conclure.**
La factorisation utile est $\lvert x^2-9 \rvert = \lvert x-3 \rvert \lvert x+3 \rvert$.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert x-3 \rvert \lvert x+3 \rvert$ ».`,
    r`**Étape 1 — Factoriser.**
On a $x^2-4 = (x-2)(x+2)$, d'où
$$\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert.$$

**Étape 2 — Majorer le second facteur.**
On écrit $x+2 = (x-2)+4$, donc
$$\lvert x+2 \rvert \le \lvert x-2 \rvert + 4 \le 0{,}05 + 4 = 4{,}05.$$

**Étape 3 — Multiplier.**
Comme $\lvert x-2 \rvert \le 0{,}05$, on obtient
$$\lvert x^2-4 \rvert \le 0{,}05 \times 4{,}05 = 0{,}2025.$$
Cette valeur est atteinte pour $x = 2{,}05$, donc le majorant est optimal.

> **Conclusion.** $\lvert x^2-4 \rvert \le \boxed{0.2025}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
- A : $x+2 = (x-2)+4$, donc $\lvert x+2 \rvert \le \lvert x-2 \rvert + 4 \le 0{,}1 + 4 = 4{,}1$ : vraie.
- B : $\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert \le 0{,}1 \times 4{,}1 = 0{,}41$ : vraie.

**Étape 2 — Vérifier C et réfuter D.**
- C : $\lvert x-2 \rvert \le 0{,}1$ équivaut à $-0{,}1 \le x-2 \le 0{,}1$, soit $1{,}9 \le x \le 2{,}1$ : vraie.
- D : pour $x = 2{,}1$, on a $\lvert x^2-4 \rvert = \lvert 4{,}41-4 \rvert = 0{,}41 > 0{,}4$ : fausse.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x+2 \rvert \le 4{,}1$. », la proposition B : « Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x^2-4 \rvert \le 0{,}41$. » et la proposition C : « Si $\lvert x-2 \rvert \le 0{,}1$, alors $x \in [1{,}9\,;\,2{,}1]$. ».`,
    r`**Étape 1 — Factoriser et majorer le second facteur.**
On a $\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert$. Or $x+2 = (x-2)+4$, donc
$$\lvert x+2 \rvert \le \lvert x-2 \rvert + 4 \le 0{,}2 + 4 = 4{,}2.$$

**Étape 2 — Multiplier par $\lvert x-2 \rvert$.**
Avec $\lvert x-2 \rvert \le 0{,}2$, on obtient
$$\lvert x^2-4 \rvert \le 0{,}2 \times 4{,}2 = 0{,}84.$$

**Étape 3 — Vérifier l'optimalité.**
Pour $x = 2{,}2$, on a $x^2-4 = 4{,}84-4 = 0{,}84$ et $\lvert x-2 \rvert = 0{,}2$. Le majorant $0{,}84$ est donc atteint.

> **Conclusion.** $\lvert x^2-4 \rvert \le \boxed{0.84}$.`,
    r`**Étape 1 — Factoriser et majorer $\lvert x+3 \rvert$.**
On a $\lvert x^2-9 \rvert = \lvert x-3 \rvert \lvert x+3 \rvert$. Écrivons $x+3 = (x-3)+6$ :
$$\lvert x+3 \rvert \le \lvert x-3 \rvert + 6 \le 0{,}2 + 6 = 6{,}2.$$

**Étape 2 — Multiplier les majorants.**
Ainsi
$$\lvert x^2-9 \rvert \le 0{,}2 \times 6{,}2 = 1{,}24.$$

**Étape 3 — Éliminer les autres propositions.**
$0{,}4$ et $0{,}6$ sont trop petits : pour $x = 3{,}2$, $\lvert x^2-9 \rvert = 10{,}24-9 = 1{,}24$. $0{,}64$ oublie le terme $6$ dans $\lvert x+3 \rvert$. Le majorant correct est $1{,}24$.

> **Conclusion.** La bonne réponse est la proposition D : « $1{,}24$ ».`,
    r`**Étape 1 — Factoriser la différence de carrés.**
On a $\lvert x^2-25 \rvert = \lvert x-5 \rvert \lvert x+5 \rvert$. Or $x+5 = (x-5)+10$, donc
$$\lvert x+5 \rvert \le \lvert x-5 \rvert + 10 \le 0{,}05 + 10 = 10{,}05.$$

**Étape 2 — Multiplier par $\lvert x-5 \rvert$.**
Avec $\lvert x-5 \rvert \le 0{,}05$,
$$\lvert x^2-25 \rvert \le 0{,}05 \times 10{,}05 = 0{,}5025.$$

**Étape 3 — Contrôler.**
Pour $x = 5{,}05$, on a $x^2-25 = 25{,}5025-25 = 0{,}5025$. Le majorant obtenu est donc exact et atteint.

> **Conclusion.** $\lvert x^2-25 \rvert \le \boxed{0.5025}$.`,
    r`**Étape 1 — Utiliser la factorisation donnée.**
On a
$$\lvert x^3-1 \rvert = \lvert x-1 \rvert \lvert x^2+x+1 \rvert.$$
Comme $\lvert x-1 \rvert \le 0{,}1$, on a $0{,}9 \le x \le 1{,}1$, donc $x^2+x+1 > 0$ : ainsi $\lvert x^2+x+1 \rvert = x^2+x+1 \le 3{,}31$.

**Étape 2 — Multiplier les majorants.**
On en déduit
$$\lvert x^3-1 \rvert \le 0{,}1 \times 3{,}31 = 0{,}331.$$

**Étape 3 — Vérifier l'optimalité.**
Pour $x = 1{,}1$, on obtient $x^3-1 = 1{,}331-1 = 0{,}331$. Le majorant $0{,}331$ est donc atteint et optimal.

> **Conclusion.** $\lvert x^3-1 \rvert \le \boxed{0.331}$.`,
    r`**Étape 1 — Vérifier les deux premières propositions.**
- A : c'est l'inégalité triangulaire, valable pour tous réels $u$ et $v$ : vraie.
- B : $x+2 = (x-2)+4$, donc $\lvert x+2 \rvert \le \lvert x-2 \rvert + 4 \le 0{,}1 + 4 = 4{,}1$ : vraie.

**Étape 2 — Vérifier C et réfuter D.**
- C : $\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert \le 0{,}1 \times 4{,}1 = 0{,}41$ : vraie.
- D : $\lvert x-2 \rvert \le 0{,}1$ donne $1{,}9 \le x \le 2{,}1$, intervalle fermé. Les valeurs $x = 1{,}9$ et $x = 2{,}1$ conviennent, donc l'intervalle ouvert proposé est faux.

**Étape 3 — Conclure.**
Les propositions vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour tous réels $u$ et $v$, $\lvert u+v \rvert \le \lvert u \rvert + \lvert v \rvert$. », la proposition B : « Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x+2 \rvert \le 4{,}1$. » et la proposition C : « Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x^2-4 \rvert \le 0{,}41$. ».`,
    r`**Étape 1 — Établir un majorant de $\lvert x^2-16 \rvert$.**
On a $\lvert x^2-16 \rvert = \lvert x-4 \rvert \lvert x+4 \rvert$. Or $x+4 = (x-4)+8$, donc
$$\lvert x+4 \rvert \le \lvert x-4 \rvert + 8 \le 0{,}1 + 8 = 8{,}1.$$
Ainsi $\lvert x^2-16 \rvert \le 0{,}1 \times 8{,}1 = 0{,}81$.

**Étape 2 — Chercher le plus petit entier majorant.**
Tout entier $M$ tel que $\lvert x^2-16 \rvert \le M$ pour tous les $x$ considérés doit vérifier $M \ge 0{,}81$. Le plus petit entier supérieur ou égal à $0{,}81$ est $1$.

**Étape 3 — Vérifier que $M = 1$ convient.**
Comme $\lvert x^2-16 \rvert \le 0{,}81 \le 1$, l'entier $1$ majore bien toutes les valeurs prises. L'entier $0$ ne convient pas, car $x = 4$ donne $\lvert x^2-16 \rvert = 0$ mais $x = 4{,}1$ donne $0{,}81 > 0$.

> **Conclusion.** Le plus petit majorant entier est $\boxed{1}$.`,
    r`**Étape 1 — Montrer que $\delta = 0{,}1$ convient.**
Si $\lvert x-2 \rvert \le 0{,}1$, alors $\lvert x+2 \rvert \le \lvert x-2 \rvert + 4 \le 4{,}1$, donc
$$\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert \le 0{,}1 \times 4{,}1 = 0{,}41.$$
Ainsi $\delta = 0{,}1$ convient.

**Étape 2 — Montrer qu'aucun $\delta > 0{,}1$ ne convient.**
Prenons $x = 2+\delta$, qui vérifie $\lvert x-2 \rvert = \delta$. Alors
$$\lvert x^2-4 \rvert = \lvert (2+\delta)^2-4 \rvert = \delta(4+\delta).$$
Pour que l'implication soit vraie, il faut donc $\delta(4+\delta) \le 0{,}41$. La fonction $\delta \mapsto \delta(4+\delta)$ est strictement croissante sur $[0\,;\,+\infty[$ et vaut $0{,}41$ pour $\delta = 0{,}1$. Donc $\delta \le 0{,}1$.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ qui convient est $0{,}1$.

> **Conclusion.** $\delta = \boxed{0.1}$.`,
    r`**Étape 1 — Vérifier que $\delta = 0{,}2$ convient.**
Si $\lvert x-2 \rvert \le 0{,}2$, alors $\lvert x+2 \rvert \le \lvert x-2 \rvert + 4 \le 4{,}2$, donc
$$\lvert x^2-4 \rvert \le 0{,}2 \times 4{,}2 = 0{,}84.$$
La valeur $\delta = 0{,}2$ convient donc.

**Étape 2 — Prouver la nécessité.**
Si l'implication est vraie pour $\delta$, prenons $x = 2+\delta$. On a $\lvert x-2 \rvert = \delta$ et
$$\lvert x^2-4 \rvert = \delta(4+\delta).$$
Il faut donc $\delta(4+\delta) \le 0{,}84$. Or $\delta(4+\delta)$ vaut $0{,}84$ pour $\delta = 0{,}2$ et est strictement croissante sur $[0\,;\,+\infty[$. Ainsi $\delta \le 0{,}2$.

**Étape 3 — Conclure.**
Le plus grand réel $\delta$ tel que l'implication soit vraie est $0{,}2$.

> **Conclusion.** $\delta = \boxed{0.2}$.`,
    r`**Étape 1 — Analyser les propositions.**
- A : tester une seule valeur, même la plus défavorable, ne constitue pas une démonstration pour tout un intervalle.
- C : l'égalité $\lvert x^2-4 \rvert = \lvert x-2 \rvert + \lvert x+2 \rvert$ est fausse en général ; c'est un produit et non une somme.
- D : l'égalité $\lvert x+2 \rvert = \lvert x-2 \rvert + 4$ est fausse (avec $x = 2$, elle donnerait $4 = 4$ mais avec $x = 1$, $3 \neq 5$).

**Étape 2 — Vérifier la proposition B.**
B factorise correctement $x^2-4=(x-2)(x+2)$, puis majore $\lvert x+2 \rvert$ par inégalité triangulaire : $\lvert x+2 \rvert = \lvert (x-2)+4 \rvert \le \lvert x-2 \rvert + 4 \le 4{,}1$. La multiplication des deux majorants donne bien $0{,}41$.

**Étape 3 — Conclure.**
Seule la rédaction B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « On écrit $\lvert x^2-4 \rvert = \lvert x-2 \rvert \lvert x+2 \rvert$, puis $\lvert x+2 \rvert = \lvert (x-2)+4 \rvert \le \lvert x-2 \rvert + 4 \le 4{,}1$, donc $\lvert x^2-4 \rvert \le 0{,}1 \times 4{,}1 = 0{,}41$. ».`,
    r`**Étape 1 — Changer de variable.**
Posons $u = x-1$. L'hypothèse $\lvert x-1 \rvert \le 0{,}1$ devient $\lvert u \rvert \le 0{,}1$, et $x = 1+u$. Alors
$$x^2-2x = (1+u)^2-2(1+u) = 1+2u+u^2-2-2u = u^2-1.$$

**Étape 2 — Étudier la valeur absolue.**
Comme $\lvert u \rvert \le 0{,}1$, on a $0 \le u^2 \le 0{,}01$. Donc
$$-1 \le u^2-1 \le -0{,}99.$$
Ainsi $\lvert x^2-2x \rvert = \lvert u^2-1 \rvert = 1-u^2$, quantité comprise entre $0{,}99$ et $1$.

**Étape 3 — Conclure.**
La plus grande valeur est $1$, atteinte pour $u = 0$, c'est-à-dire $x = 1$. Une majoration naïve par $\lvert x \rvert \lvert x-2 \rvert$ donnerait $1{,}1 \times 1{,}1 = 1{,}21$, moins précise.

> **Conclusion.** La plus grande valeur possible est $\boxed{1}$.`,
    r`**Étape 1 — Factoriser et encadrer $x$.**
On a $\lvert x^3-8 \rvert = \lvert x-2 \rvert \lvert x^2+2x+4 \rvert$. L'hypothèse $\lvert x-2 \rvert \le 0{,}1$ donne $1{,}9 \le x \le 2{,}1$.

**Étape 2 — Majorer le second facteur.**
La fonction $x \mapsto x^2+2x+4$ est croissante sur $[1{,}9\,;\,2{,}1]$ ( somme de fonctions croissantes pour $x > 0$ ). Son maximum est donc atteint en $x = 2{,}1$ :
$$2{,}1^2 + 2 \times 2{,}1 + 4 = 4{,}41 + 4{,}2 + 4 = 12{,}61.$$
Ainsi $\lvert x^3-8 \rvert \le 0{,}1 \times 12{,}61 = 1{,}261$.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $x = 2{,}1$, on a $x^3-8 = 9{,}261-8 = 1{,}261$. Le majorant $1{,}261$ est donc le meilleur possible.

> **Conclusion.** $\lvert x^3-8 \rvert \le \boxed{1.261}$.`,
  ],
  "2nde-reels-p9-s5": [
    r`**Étape 1 — Traduire la valeur absolue.**
Pour $\varepsilon > 0$ et $\ell$ réel : $\lvert u_n - \ell \rvert \le \varepsilon$ signifie que la distance entre $u_n$ et $\ell$ est au plus $\varepsilon$.

**Étape 2 — Passer aux inégalités.**
$\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $-\varepsilon \le u_n - \ell \le \varepsilon$. En ajoutant $\ell$ : $\ell - \varepsilon \le u_n \le \ell + \varepsilon$, c'est-à-dire $u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$.

**Étape 3 — Éliminer les distracteurs.**
A oublie les bornes (inégalité stricte) ; B ne garde que la borne supérieure ; D exclut la borne droite à tort.

> **Conclusion.** La bonne réponse est la proposition C : « $u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$ ».`,
    r`**Étape 1 — Résoudre l'inégalité.**
Pour $n \ge 1$, $\dfrac{1}{n} \le 0{,}01$ équivaut à $n \ge \dfrac{1}{0{,}01} = 100$, car $n > 0$ et on peut multiplier en conservant le sens.

**Étape 2 — Identifier le seuil.**
La condition est donc vérifiée pour tout entier $n \ge 100$, et pour $n = 99$, $\dfrac{1}{99} \approx 0{,}0101 > 0{,}01$. Le plus petit $N$ est donc $100$.

**Étape 3 — Conclure.**
$N = 100$ est le seuil cherché.

> **Conclusion.** Le plus petit entier $N$ tel que $\dfrac{1}{n} \le 0{,}01$ pour tout $n \ge N$ est $\boxed{100}$.`,
    r`**Étape 1 — Écrire la définition.**
La suite $u_n = \dfrac{1}{n}$ tend vers $0$ si, pour tout $\varepsilon > 0$, il existe un entier $N$ tel que $\lvert u_n - 0 \rvert \le \varepsilon$ pour tout $n \ge N$.

**Étape 2 — Vérifier la condition.**
Or $\lvert u_n \rvert = \dfrac{1}{n}$ pour $n \ge 1$. Pour un $\varepsilon > 0$ donné, on choisit $N$ tel que $\dfrac{1}{N} \le \varepsilon$ (par exemple $N = 100$ pour $\varepsilon = 0{,}01$). Alors pour $n \ge N$ : $\dfrac{1}{n} \le \dfrac{1}{N} \le \varepsilon$.

**Étape 3 — Conclure.**
La suite tend bien vers $0$.

> **Conclusion.** La réponse est « oui » : la suite $u_n = \dfrac{1}{n}$ tend vers $0$.`,
    r`**Étape 1 — Utiliser la croissance de la racine carrée.**
La fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$.

**Étape 2 — Vérifier par un exemple.**
Pour $x = 4$ et $y = 9$ : $\sqrt{4} = 2$ et $\sqrt{9} = 3$, et on a bien $2 \le 3$. Les propositions A et C affirment l'inégalité inverse ou l'égalité $\sqrt{y} \le \sqrt{x}$, ce qui est faux pour $x = 4$, $y = 9$.

**Étape 3 — Éliminer B.**
$\sqrt{x} \le y$ est faux pour $x = 16$, $y = 2$ : $\sqrt{16} = 4 > 2$. La proposition correcte est D.

> **Conclusion.** La bonne réponse est la proposition D : « $\sqrt{x} \le \sqrt{y}$ ».`,
    r`**Étape 1 — Appliquer la croissance de la racine carrée.**
Comme $4 \le x \le 9$ et que la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : $\sqrt{4} \le \sqrt{x} \le \sqrt{9}$.

**Étape 2 — Calculer les bornes.**
$\sqrt{4} = 2$ et $\sqrt{9} = 3$, donc $2 \le \sqrt{x} \le 3$.

**Étape 3 — Conclure.**
Le majorant demandé est $M = 3$.

> **Conclusion.** Le majorant est $\boxed{3}$ : si $4 \le x \le 9$, alors $2 \le \sqrt{x} \le 3$.`,
    r`**Étape 1 — Calculer la différence.**
$u_n - 1 = \left(1 + \dfrac{1}{n}\right) - 1 = \dfrac{1}{n}$.

**Étape 2 — Prendre la valeur absolue.**
Pour $n \ge 1$, $\dfrac{1}{n} > 0$, donc $\lvert u_n - 1 \rvert = \left\lvert \dfrac{1}{n} \right\rvert = \dfrac{1}{n}$.

**Étape 3 — Éliminer les distracteurs.**
A vaut $n$ ; C oublie la fraction ; D correspondrait à $1 - \dfrac{1}{n}$, qui n'est pas l'écart à $1$ mais $u_n$ si le signe était changé. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{n}$ ».`,
    r`**Étape 1 — Résoudre l'inégalité.**
Pour $n \ge 1$ : $\dfrac{1}{n} \le 0{,}02$ équivaut à $n \ge \dfrac{1}{0{,}02} = 50$.

**Étape 2 — Vérifier le seuil.**
Pour $n = 50$, $\dfrac{1}{50} = 0{,}02 \le 0{,}02$. Pour $n = 49$, $\dfrac{1}{49} \approx 0{,}0204 > 0{,}02$. Le plus petit entier $N$ est donc $50$.

**Étape 3 — Conclure.**
$N = 50$.

> **Conclusion.** Le plus petit entier $N$ tel que $\dfrac{1}{n} \le 0{,}02$ pour tout $n \ge N$ est $\boxed{50}$.`,
    r`**Étape 1 — Traduire la condition.**
Pour $n \ge 1$, $\lvert u_n \rvert = \dfrac{1}{n+1}$ (le dénominateur est positif). On veut $\dfrac{1}{n+1} \le 0{,}01 = \dfrac{1}{100}$.

**Étape 2 — Résoudre.**
Comme $n+1 > 0$, l'inégalité équivaut à $n+1 \ge 100$, c'est-à-dire $n \ge 99$.

**Étape 3 — Vérifier et éliminer.**
Pour $n = 99$ : $\dfrac{1}{100} = 0{,}01 \le 0{,}01$. Pour $n = 98$ : $\dfrac{1}{99} \approx 0{,}0101 > 0{,}01$. Seule la proposition B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $n \ge 99$ ».`,
    r`**Étape 1 — Appliquer la croissance de la racine carrée.**
Comme $1 \le x \le 4$ et que la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : $\sqrt{1} \le \sqrt{x} \le \sqrt{4}$.

**Étape 2 — Calculer les bornes.**
$\sqrt{1} = 1$ et $\sqrt{4} = 2$, donc $1 \le \sqrt{x} \le 2$.

**Étape 3 — Conclure.**
L'encadrement est bien vérifié pour tout $x \in [1\,;\,4]$.

> **Conclusion.** La réponse est « oui » : si $1 \le x \le 4$, alors $1 \le \sqrt{x} \le 2$.`,
    r`**Étape 1 — Vérifier A et B.**
$\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $-\varepsilon \le u_n - \ell \le \varepsilon$, puis, en ajoutant $\ell$ : $\ell - \varepsilon \le u_n \le \ell + \varepsilon$. C'est exactement $u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$. A et B sont vraies.

**Étape 2 — Vérifier C.**
C'est la croissance de la racine carrée sur $[0\,;\,+\infty[$ : si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$. Vraie.

**Étape 3 — Réfuter D.**
D remplace l'intervalle fermé par un intervalle ouvert : pour $u_n = \ell + \varepsilon$, on a $\lvert u_n - \ell \rvert = \varepsilon \le \varepsilon$ alors que $u_n \notin ]\ell-\varepsilon\,;\,\ell+\varepsilon[$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $u_n \in [\ell-\varepsilon\,;\,\ell+\varepsilon]$. », la proposition B : « $\lvert u_n - \ell \rvert \le \varepsilon$ équivaut à $\ell-\varepsilon \le u_n \le \ell+\varepsilon$. » et la proposition C : « Si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$. ».`,
    r`**Étape 1 — Résoudre l'inégalité.**
Pour $n \ge 1$ : $\dfrac{1}{n} \le 0{,}001 = \dfrac{1}{1000}$ équivaut à $n \ge 1000$.

**Étape 2 — Vérifier les borne et seuil.**
Pour $n = 1000$ : $\dfrac{1}{1000} = 0{,}001 \le 0{,}001$. Pour $n = 999$ : $\dfrac{1}{999} \approx 0{,}001001 > 0{,}001$. Le plus petit entier qui convient est donc $1000$.

**Étape 3 — Éliminer les distracteurs.**
$10$, $100$ et $10000$ : les deux premiers sont trop petits, le dernier est trop grand pour être le plus petit seuil.

> **Conclusion.** La bonne réponse est la proposition C : « $1000$ ».`,
    r`**Étape 1 — Traduire la condition.**
Pour $n \ge 1$, $\dfrac{1}{n+1} > 0$, donc $\dfrac{1}{n+1} \le 0{,}002$ équivaut à $n + 1 \ge \dfrac{1}{0{,}002} = 500$.

**Étape 2 — Isoler $n$.**
On obtient $n \ge 500 - 1 = 499$.

**Étape 3 — Vérifier.**
Pour $n = 499$ : $\dfrac{1}{500} = 0{,}002 \le 0{,}002$. Pour $n = 498$ : $\dfrac{1}{499} \approx 0{,}002004 > 0{,}002$. Le seuil est donc bien $499$.

> **Conclusion.** Le plus petit entier $N$ tel que $\dfrac{1}{n+1} \le 0{,}002$ pour tout $n \ge N$ est $\boxed{499}$.`,
    r`**Étape 1 — Calculer l'écart.**
$u_n - 2 = \left(2 - \dfrac{1}{n}\right) - 2 = -\dfrac{1}{n}$, donc $\lvert u_n - 2 \rvert = \dfrac{1}{n}$ pour $n \ge 1$.

**Étape 2 — Résoudre l'inégalité.**
$\dfrac{1}{n} \le 0{,}05 = \dfrac{1}{20}$ équivaut à $n \ge 20$.

**Étape 3 — Vérifier.**
Pour $n = 20$ : $\lvert u_{20} - 2 \rvert = \dfrac{1}{20} = 0{,}05 \le 0{,}05$. Pour $n = 19$ : $\dfrac{1}{19} \approx 0{,}0526 > 0{,}05$. Le plus petit $N$ est donc $20$.

> **Conclusion.** Le plus petit entier $N$ tel que $\lvert u_n - 2 \rvert \le 0{,}05$ pour tout $n \ge N$ est $\boxed{20}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : c'est la croissance de la racine carrée sur $[0\,;\,+\infty[$. Vraie.
- B : en appliquant A aux bornes $4$ et $16$ : $\sqrt{4} \le \sqrt{x} \le \sqrt{16}$, soit $2 \le \sqrt{x} \le 4$. Vraie.

**Étape 2 — Réfuter C.**
Pour $x = 0{,}25$ : $\sqrt{x} = 0{,}5 > 0{,}25 = x$. L'inégalité $\sqrt{x} \le x$ est donc fausse pour certains $x \ge 0$. C est fausse.

**Étape 3 — Vérifier D.**
Si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$ par croissance, donc $\sqrt{y} - \sqrt{x} \ge 0$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $0 \le x \le y$, alors $\sqrt{x} \le \sqrt{y}$. », la proposition B : « Si $4 \le x \le 16$, alors $2 \le \sqrt{x} \le 4$. » et la proposition D : « Si $0 \le x \le y$, alors $\sqrt{y} - \sqrt{x} \ge 0$. ».`,
    r`**Étape 1 — Utiliser la décroissance de $n \mapsto \dfrac{1}{n}$.**
Pour $n \ge 10$, on a $\dfrac{1}{n} \le \dfrac{1}{10} = 0{,}1$.

**Étape 2 — Comparer à $\varepsilon$.**
Ainsi $\lvert u_n \rvert = \dfrac{1}{n} \le 0{,}1$ pour tout $n \ge 10$. Le seuil $N = 10$ convient donc.

**Étape 3 — Vérifier que c'est le plus petit.**
Pour $n = 9$ : $\dfrac{1}{9} \approx 0{,}111 > 0{,}1$, donc $N = 9$ ne conviendrait pas. La réponse est bien oui pour $N = 10$.

> **Conclusion.** La réponse est « oui » : pour $n \ge 10$, $\dfrac{1}{n} \le 0{,}1$, donc $\lvert u_n \rvert \le \varepsilon$.`,
    r`**Étape 1 — Mettre $u_n - 2$ au même dénominateur.**
$u_n - 2 = \dfrac{2n+1}{n+1} - 2 = \dfrac{2n+1 - 2(n+1)}{n+1} = \dfrac{2n+1-2n-2}{n+1} = \dfrac{-1}{n+1}$.

**Étape 2 — Prendre la valeur absolue.**
Comme $n+1 > 0$, $\lvert u_n - 2 \rvert = \left\lvert \dfrac{-1}{n+1} \right\rvert = \dfrac{1}{n+1}$.

**Étape 3 — Éliminer les distracteurs.**
B oublie le $+1$ du dénominateur ; C et D ne correspondent pas au calcul. Pour $n = 1$, $u_1 = \dfrac{3}{2}$ et $\lvert u_1 - 2 \rvert = \dfrac{1}{2}$, ce que confirme $\dfrac{1}{n+1} = \dfrac{1}{2}$.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{n+1}$ ».`,
    r`**Étape 1 — Utiliser l'écart calculé.**
Pour tout $n \ge 1$, $\lvert u_n - 2 \rvert = \dfrac{1}{n+1}$. La condition $\lvert u_n - 2 \rvert \le 0{,}01$ devient $\dfrac{1}{n+1} \le \dfrac{1}{100}$.

**Étape 2 — Résoudre.**
Comme $n+1 > 0$, cela équivaut à $n+1 \ge 100$, soit $n \ge 99$.

**Étape 3 — Vérifier.**
Pour $n = 99$ : $\lvert u_{99} - 2 \rvert = \dfrac{1}{100} = 0{,}01 \le 0{,}01$. Pour $n = 98$ : $\dfrac{1}{99} \approx 0{,}0101 > 0{,}01$. Le plus petit $N$ est donc $99$.

> **Conclusion.** Le plus petit entier $N$ tel que $\lvert u_n - 2 \rvert \le 0{,}01$ pour tout $n \ge N$ est $\boxed{99}$.`,
    r`**Étape 1 — Résoudre l'inégalité majorante.**
On cherche le plus petit $N$ tel que $\dfrac{1}{2\sqrt{n}} \le 0{,}01$ pour tout $n \ge N$. Comme $\sqrt{n} > 0$, cela équivaut à $2\sqrt{n} \ge 100$, soit $\sqrt{n} \ge 50$.

**Étape 2 — Élever au carré.**
Les deux membres étant positifs : $n \ge 50^2 = 2500$.

**Étape 3 — Vérifier et conclure.**
Pour $n = 2500$ : $\dfrac{1}{2\sqrt{2500}} = \dfrac{1}{2 \times 50} = \dfrac{1}{100} = 0{,}01 \le 0{,}01$. Pour $n = 2499$, la quantité dépasse $0{,}01$. Et comme $\sqrt{n+1}-\sqrt{n} \le \dfrac{1}{2\sqrt{n}}$, on a bien l'écart voulu pour tout $n \ge 2500$.

> **Conclusion.** Le plus petit entier $N$ tel que $\dfrac{1}{2\sqrt{n}} \le 0{,}01$ pour tout $n \ge N$ est $\boxed{2500}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : pour $\varepsilon > 0$, il existe un entier $N$ tel que $\dfrac{1}{N} \le \varepsilon$. Alors pour $n \ge N$, $\dfrac{1}{n} \le \dfrac{1}{N} \le \varepsilon$. Vraie.
- B : pour $\varepsilon > 0$, on choisit $N$ tel que $\dfrac{1}{\sqrt{N}} \le \varepsilon$, c'est-à-dire $N \ge \dfrac{1}{\varepsilon^2}$. Alors pour $n \ge N$, $\dfrac{1}{\sqrt{n}} \le \dfrac{1}{\sqrt{N}} \le \varepsilon$ : la suite tend vers $0$. Vraie.

**Étape 2 — Vérifier C.**
Pour $u_n = \dfrac{1}{n+1}$ et $n \ge 99$ : $\lvert u_n \rvert = \dfrac{1}{n+1} \le \dfrac{1}{100} = 10^{-2}$. Vraie.

**Étape 3 — Réfuter D.**
$\left\lvert \dfrac{(-1)^n}{n} \right\rvert = \dfrac{1}{n} \le \varepsilon$ pour $n$ assez grand : la suite tend vers $0$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $\varepsilon > 0$, il existe un entier $N$ tel que $\dfrac{1}{n} \le \varepsilon$ pour tout $n \ge N$. », la proposition B : « La suite $u_n = \dfrac{1}{\sqrt{n}}$ tend vers $0$. » et la proposition C : « Pour $u_n = \dfrac{1}{n+1}$, on a $\lvert u_n \rvert \le 10^{-2}$ pour tout $n \ge 99$. ».`,
    r`**Étape 1 — Lire la définition du cours.**
$(u_n)$ tend vers $\ell$ si, pour tout $\varepsilon > 0$, il existe un entier $N$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$ pour tout $n \ge N$. L'ordre des quantificateurs est essentiel : $\varepsilon$ est choisi d'abord, puis $N$ dépend de $\varepsilon$.

**Étape 2 — Éliminer les distracteurs.**
B inverse l'ordre : le $\varepsilon$ est fixé une fois pour toutes, ce qui n'exprime pas la convergence. C est trop faible : $\varepsilon$ peut dépendre de $N$. D exige l'inégalité pour tout $n$ avec le même $\varepsilon$, ce qui est impossible dès que $u_n$ n'est pas constant égal à $\ell$.

**Étape 3 — Conclure.**
La formulation correcte est celle de la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « pour tout $\varepsilon > 0$, il existe un entier $N$ tel que $\lvert u_n - \ell \rvert \le \varepsilon$ pour tout $n \ge N$ ».`,
  ],
  "2nde-reels-p9-s6": [
    r`**Étape 1 — Examiner le signe de $xy$.**
Si $x$ et $y$ sont de même signe, alors $xy > 0$ (ils sont non nuls) et $x+y$ a le même signe qu'eux. Ainsi $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ : par exemple $x = 2$, $y = 3$ donnent $\lvert 5 \rvert = 2 + 3$.

**Étape 2 — Étudier le cas de signes contraires.**
Si $x$ et $y$ sont de signes contraires, les deux termes se compensent partiellement : $\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$. Par exemple $x = 3$, $y = -1$ donnent $\lvert 2 \rvert = 2 < 4$.

**Étape 3 — Éliminer les distracteurs.**
B décrit précisément le cas d'inégalité stricte ; C est faux pour $x = 3$, $y = -1$ ; D est faux car l'égalité a bien lieu pour $x = y = 1$.

> **Conclusion.** La bonne réponse est la proposition A : « lorsque $x$ et $y$ sont de même signe ».`,
    r`**Étape 1 — Calculer la somme.**
$x + y = 3 + (-1) = 2$.

**Étape 2 — Prendre la valeur absolue.**
Comme $2 > 0$, $\lvert x+y \rvert = \lvert 2 \rvert = 2$.

**Étape 3 — Comparer avec $\lvert x \rvert + \lvert y \rvert$.**
On a $\lvert x \rvert + \lvert y \rvert = 3 + 1 = 4$. On vérifie bien $\lvert x+y \rvert = 2 < 4$, ce qui illustre le cas de signes contraires.

> **Conclusion.** Pour $x = 3$ et $y = -1$, $\lvert x+y \rvert = \boxed{2}$.`,
    r`**Étape 1 — Calculer chaque membre.**
Pour $x = 2$ et $y = 3$ : $\lvert x+y \rvert = \lvert 2+3 \rvert = \lvert 5 \rvert = 5$.

**Étape 2 — Comparer.**
$\lvert x \rvert + \lvert y \rvert = 2 + 3 = 5$. Les deux membres valent $5$ : l'égalité est vraie.

**Étape 3 — Interpréter.**
$x$ et $y$ sont positifs, donc de même signe : c'est le cas d'égalité de l'inégalité triangulaire.

> **Conclusion.** La réponse est « oui » : pour $x = 2$ et $y = 3$, $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert = 5$.`,
    r`**Étape 1 — Développer le carré.**
Pour tous réels $a$ et $b$ : $(a+b)^2 = a^2 + 2ab + b^2$.

**Étape 2 — Écrire la condition d'égalité.**
$(a+b)^2 = a^2 + b^2$ équivaut à $a^2 + 2ab + b^2 = a^2 + b^2$, c'est-à-dire $2ab = 0$, donc $ab = 0$. Cela signifie $a = 0$ ou $b = 0$.

**Étape 3 — Éliminer les distracteurs.**
L'égalité est fausse pour $a = b = 1$ : $(1+1)^2 = 4 \neq 2$. Elle n'est donc ni générale, ni réservée au cas $a = b$.

> **Conclusion.** La bonne réponse est la proposition B : « seulement lorsque $ab = 0$ ».`,
    r`**Étape 1 — Calculer $(a+b)^2$.**
Pour $a = 2$ et $b = 3$ : $a + b = 5$, donc $(a+b)^2 = 5^2 = 25$.

**Étape 2 — Calculer $a^2 + b^2$.**
$a^2 = 4$, $b^2 = 9$, donc $a^2 + b^2 = 13$.

**Étape 3 — Faire la différence et interpréter.**
$(a+b)^2 - a^2 - b^2 = 25 - 13 = 12$. On retrouve le double produit $2ab = 2 \times 2 \times 3 = 12$ : c'est exactement le terme oublié par l'identité fausse $(a+b)^2 = a^2 + b^2$.

> **Conclusion.** $(a+b)^2 - a^2 - b^2 = \boxed{12}$.`,
    r`**Étape 1 — Calculer $\lvert x+y \rvert$.**
Pour $x = 1$ et $y = -3$ : $x + y = 1 - 3 = -2$, donc $\lvert x+y \rvert = \lvert -2 \rvert = 2$.

**Étape 2 — Calculer $\lvert x \rvert + \lvert y \rvert$.**
$\lvert x \rvert = 1$ et $\lvert y \rvert = 3$, donc $\lvert x \rvert + \lvert y \rvert = 4$.

**Étape 3 — Conclure.**
On obtient $2$ et $4$ : c'est le cas de la proposition B. L'inégalité $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$ est ici stricte, car $x$ et $y$ sont de signes contraires.

> **Conclusion.** La bonne réponse est la proposition B : « $2$ et $4$ ».`,
    r`**Étape 1 — Chercher un contre-exemple.**
Prenons $x = 1$ et $y = -1$, deux réels non nuls de signes contraires. Alors $\lvert x+y \rvert = \lvert 0 \rvert = 0$, tandis que $\lvert x \rvert + \lvert y \rvert = 1 + 1 = 2$.

**Étape 2 — Conclure sur l'égalité.**
On a $0 \neq 2$, donc l'égalité est fausse pour ces réels. L'inégalité triangulaire n'est pas une égalité générale : on a seulement $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$.

**Étape 3 — Conclure.**
La réponse est non.

> **Conclusion.** La réponse est « non » : pour $x = 1$ et $y = -1$, $\lvert x+y \rvert = 0 \neq 2 = \lvert x \rvert + \lvert y \rvert$.`,
    r`**Étape 1 — Calculer $(x+1)^2$ pour $x = -2$.**
$x + 1 = -2 + 1 = -1$, donc $(x+1)^2 = (-1)^2 = 1$.

**Étape 2 — Calculer $x^2 + 1$.**
$x^2 = (-2)^2 = 4$, donc $x^2 + 1 = 5$.

**Étape 3 — Faire la différence.**
$(x+1)^2 - x^2 - 1 = 1 - 4 - 1 = -4$. En développant, $(x+1)^2 - x^2 - 1 = 2x = 2 \times (-2) = -4$ : le terme $2x$ manque dans l'identité fausse $(x+1)^2 = x^2 + 1$.

> **Conclusion.** Pour $x = -2$, $(x+1)^2 - x^2 - 1 = \boxed{-4}$.`,
    r`**Étape 1 — Tester chaque couple.**
- $(2\,;\,3)$ : $\lvert 5 \rvert = 5$ et $\lvert 2 \rvert + \lvert 3 \rvert = 5$ : égalité.
- $(-2\,;\,-3)$ : $\lvert -5 \rvert = 5$ et $2 + 3 = 5$ : égalité.
- $(2\,;\,-3)$ : $\lvert -1 \rvert = 1$ et $2 + 3 = 5$ : $1 \neq 5$, c'est un contre-exemple.
- $(0\,;\,5)$ : $\lvert 5 \rvert = 5$ et $0 + 5 = 5$ : égalité.

**Étape 2 — Conclure.**
Le couple $(2\,;\,-3)$ est le seul à fournir un contre-exemple, car $2$ et $-3$ sont de signes contraires et non nuls.

> **Conclusion.** La bonne réponse est la proposition C : « $(2\,;\,-3)$ ».`,
    r`**Étape 1 — Réfuter la première égalité.**
Pour $x = 1$ et $y = -1$ : $\lvert x+y \rvert = 0$ alors que $\lvert x \rvert + \lvert y \rvert = 2$. L'égalité A est donc fausse pour certains réels (seule l'inégalité $\le$ est générale).

**Étape 2 — Réfuter la deuxième et la quatrième.**
- Pour $a = b = 1$ : $(a+b)^2 = 4$ et $a^2 + b^2 = 2$. L'égalité B est fausse.
- Pour $a = b = 1$ : $\sqrt{a+b} = \sqrt{2}$ et $\sqrt{a} + \sqrt{b} = 2$. L'égalité D est fausse.

**Étape 3 — Vérifier la troisième.**
$\lvert xy \rvert = \lvert x \rvert \lvert y \rvert$ est vraie pour tous réels $x$ et $y$. Ce n'est donc pas une égalité fausse pour certains réels.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ », la proposition B : « $(a+b)^2 = a^2+b^2$ » et la proposition D : « $\sqrt{a+b} = \sqrt{a}+\sqrt{b}$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
Pour $x = 2$ et $y = -5$ : $x + y = 2 - 5 = -3$, donc $\lvert x+y \rvert = 3$. D'autre part $\lvert x \rvert + \lvert y \rvert = 2 + 5 = 7$.

**Étape 2 — Faire la différence.**
$\lvert x+y \rvert - (\lvert x \rvert + \lvert y \rvert) = 3 - 7 = -4$.

**Étape 3 — Éliminer les distracteurs.**
A correspondrait au cas de même signe ; C est l'opposé du résultat ; D est faux car l'écart entre $3$ et $7$ vaut $4$. La différence est bien négative, ce qui traduit l'inégalité stricte.

> **Conclusion.** La bonne réponse est la proposition B : « $-4$ ».`,
    r`**Étape 1 — Rappeler le critère d'égalité.**
Pour des réels $x$ et $y$, on a $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ si et seulement si $xy \ge 0$ (même signe ou l'un nul). L'inégalité est stricte lorsque $xy < 0$.

**Étape 2 — Tester les cinq couples.**
- $(-2\,;\,1)$ : $xy = -2 < 0$, donc $\lvert -1 \rvert = 1 < 3$ : convient.
- $(3\,;\,-4)$ : $xy = -12 < 0$, donc $\lvert -1 \rvert = 1 < 7$ : convient.
- $(-5\,;\,-2)$ : $xy = 10 > 0$ : égalité, ne convient pas.
- $(0\,;\,-7)$ : $xy = 0$ : égalité, ne convient pas.
- $(6\,;\,2)$ : $xy = 12 > 0$ : égalité, ne convient pas.

**Étape 3 — Compter.**
Il y a donc deux couples qui vérifient l'inégalité stricte.

> **Conclusion.** Il y a $\boxed{2}$ couples qui vérifient $\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$.`,
    r`**Étape 1 — Calculer $(x+2)^2$ pour $x = -3$.**
$x + 2 = -3 + 2 = -1$, donc $(x+2)^2 = (-1)^2 = 1$.

**Étape 2 — Calculer $x^2 + 4$.**
$x^2 = (-3)^2 = 9$, donc $x^2 + 4 = 13$.

**Étape 3 — Faire la différence.**
$(x+2)^2 - (x^2+4) = 1 - 13 = -12$. En développant, $(x+2)^2 - (x^2+4) = 4x = 4 \times (-3) = -12$ : l'égalité $(x+2)^2 = x^2+4$ oublie le terme $4x$.

> **Conclusion.** Pour $x = -3$, $(x+2)^2 - (x^2+4) = \boxed{-12}$.`,
    r`**Étape 1 — Vérifier A.**
Si $x$ et $y$ sont non nuls de signes contraires, alors $xy < 0$ et $\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$. Par exemple $x = 3$, $y = -1$ donnent $2 < 4$. Vraie.

**Étape 2 — Vérifier B et C.**
- B : $(a+b)^2 = a^2 + b^2 \iff 2ab = 0 \iff ab = 0$. Vraie.
- C : si $xy \ge 0$, alors $x$ et $y$ sont de même signe ou l'un est nul, et $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ ; si $xy < 0$, l'inégalité est stricte. Vraie.

**Étape 3 — Réfuter D.**
Pour $a = b = 1$ : $\sqrt{a+b} = \sqrt{2}$ et $\sqrt{a} + \sqrt{b} = 2$. On a $\sqrt{2} \neq 2$ : D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$ lorsque $x$ et $y$ sont non nuls de signes contraires. », la proposition B : « $(a+b)^2 = a^2+b^2$ si et seulement si $ab = 0$. » et la proposition C : « $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ si et seulement si $xy \ge 0$. ».`,
    r`**Étape 1 — Calculer chaque membre.**
Pour $x = 1$ et $y = -1$ : $x + y = 0$, donc $\lvert x+y \rvert = 0$. D'autre part $\lvert x \rvert + \lvert y \rvert = 1 + 1 = 2$.

**Étape 2 — Comparer.**
Comme $0 \neq 2$, l'égalité n'a pas lieu. On a seulement $\lvert x+y \rvert = 0 < 2 = \lvert x \rvert + \lvert y \rvert$.

**Étape 3 — Conclure.**
La réponse est non : ce couple est un contre-exemple à l'égalité générale.

> **Conclusion.** La réponse est « non » : pour $x = 1$ et $y = -1$, $\lvert x+y \rvert = 0 \neq 2 = \lvert x \rvert + \lvert y \rvert$.`,
    r`**Étape 1 — Caractériser le cas d'égalité.**
Pour tous réels $x$ et $y$ : $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ si et seulement si $x$ et $y$ sont de même signe ou l'un des deux est nul, ce qui s'écrit $xy \ge 0$.

**Étape 2 — Éliminer les distracteurs.**
A ($xy > 0$) oublie les cas où $x = 0$ ou $y = 0$ : pour $x = 0$, $y = 5$, on a $5 = 5$ alors que $xy = 0$. B ($xy < 0$) correspond au cas d'inégalité stricte. C ($x = y$) est trop restrictif : $x = 2$, $y = 3$ donnent l'égalité sans que $x = y$.

**Étape 3 — Conclure.**
La condition correcte est $xy \ge 0$, proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $xy \ge 0$ ».`,
    r`**Étape 1 — Compter les couples qui ne conviennent pas.**
L'égalité $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$ équivaut à $xy \ge 0$. Elle est donc fausse exactement lorsque $xy < 0$, c'est-à-dire lorsque $x$ et $y$ sont non nuls de signes contraires.

**Étape 2 — Dénombrer ces couples dans $\{-2\,;\,-1\,;\,0\,;\,1\,;\,2\}^2$.**
- $x > 0$ et $y < 0$ : $x \in \{1\,;\,2\}$ et $y \in \{-2\,;\,-1\}$ donnent $2 \times 2 = 4$ couples.
- $x < 0$ et $y > 0$ : $x \in \{-2\,;\,-1\}$ et $y \in \{1\,;\,2\}$ donnent $4$ couples.
Il y a donc $8$ couples qui ne conviennent pas.

**Étape 3 — Conclure.**
Le nombre total de couples est $5 \times 5 = 25$, donc il y a $25 - 8 = 17$ couples qui vérifient l'égalité.

> **Conclusion.** Il y a $\boxed{17}$ couples qui vérifient $\lvert x+y \rvert = \lvert x \rvert + \lvert y \rvert$.`,
    r`**Étape 1 — Calculer les deux membres pour le couple proposé.**
Avec $x = 1$ et $y = -2$ : $x + y = -1$, donc $\lvert x+y \rvert = 1$. Et $\lvert x \rvert + \lvert y \rvert = 1 + 2 = 3$.

**Étape 2 — Comparer.**
On a $1 \neq 3$, donc l'égalité est fausse pour ce couple : c'est bien un contre-exemple.

**Étape 3 — Interpréter.**
Un seul contre-exemple suffit pour montrer qu'une affirmation « pour tous réels $x$ et $y$ » est fausse. L'égalité n'est donc pas vraie pour tous réels.

> **Conclusion.** La réponse est « oui » : $x = 1$, $y = -2$ donne $\lvert x+y \rvert = 1 \neq 3 = \lvert x \rvert + \lvert y \rvert$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : pour tous réels $x$ et $y$, $\lvert xy \rvert = \lvert x \rvert \lvert y \rvert$ : le produit des valeurs absolues est la valeur absolue du produit. Vraie.
- B : c'est l'identité remarquable $(a+b)^2 = a^2 + 2ab + b^2$, valable pour tous réels $a$ et $b$. Vraie.

**Étape 2 — Réfuter C.**
Pour $x = 1$ et $y = -1$ : $\lvert x+y \rvert = 0$ et $\lvert x \rvert + \lvert y \rvert = 2$. L'égalité est fausse : ce n'est pas une identité. C est fausse.

**Étape 3 — Vérifier D.**
Pour $a \ge 0$ et $b \ge 0$, $\sqrt{a}$ et $\sqrt{b}$ sont positifs et $\sqrt{ab} = \sqrt{a}\sqrt{b}$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert xy \rvert = \lvert x \rvert \lvert y \rvert$ », la proposition B : « $(a+b)^2 = a^2+2ab+b^2$ » et la proposition D : « $\sqrt{ab} = \sqrt{a}\sqrt{b}$ ».`,
    r`**Étape 1 — Développer $(x+3)^2$.**
$(x+3)^2 = x^2 + 2 \times x \times 3 + 3^2 = x^2 + 6x + 9$.

**Étape 2 — Retrancher $x^2$.**
$(x+3)^2 - x^2 = (x^2 + 6x + 9) - x^2 = 6x + 9$.

**Étape 3 — Conclure et vérifier.**
L'expression réduite est $6x + 9$, et non $6x$ : le terme constant $9$ vient de $3^2$. Pour $x = 0$ : $(0+3)^2 - 0^2 = 9$, ce que confirme $6 \times 0 + 9 = 9$. Pour $x = 1$ : $(1+3)^2 - 1^2 = 16 - 1 = 15$ et $6 \times 1 + 9 = 15$ : le calcul est cohérent.

> **Conclusion.** L'expression développée et réduite est $\boxed{6x+9}$.`,
  ],
  "2nde-reels-p10-s0": [
    r`**Étape 1 — Relire la liste des entiers naturels.**
L'ensemble $\mathbb{N}$ est formé des nombres entiers positifs ou nuls : $0$, $1$, $2$, $3$, etc.

**Étape 2 — Tester chaque proposition.**
$-3$ et $-0{,}5$ sont négatifs, donc n'appartiennent pas à $\mathbb{N}$. $\dfrac{3}{2} = 1{,}5$ n'est pas entier. En revanche $0$ est un entier naturel : $0 \in \mathbb{N}$.

**Étape 3 — Éliminer les distracteurs.**
A et D sont des nombres négatifs, B est un nombre décimal non entier. Seul $0$ convient.

> **Conclusion.** La bonne réponse est la proposition C : « $0$ ».`,
    r`**Étape 1 — Rappeler la définition de $\mathbb{N}$.**
$\mathbb{N}$ est l'ensemble des nombres entiers positifs ou nuls. Il contient $0$ et tous les entiers obtenus en ajoutant $1$ successivement.

**Étape 2 — Identifier le plus petit élément.**
$0$ appartient à $\mathbb{N}$ et aucun nombre négatif n'appartient à $\mathbb{N}$ : il n'existe donc aucun entier naturel plus petit que $0$.

**Étape 3 — Vérifier.**
$0$ est bien un nombre entier, il n'est pas négatif, et pour tout $n \in \mathbb{N}$ on a $n \ge 0$. Le minimum est donc atteint en $0$.

> **Conclusion.** Le plus petit élément de $\mathbb{N}$ est $\boxed{0}$.`,
    r`**Étape 1 — Relire la définition d'un nombre décimal.**
Un nombre décimal est un nombre qui peut s'écrire sous la forme $\dfrac{a}{10^n}$, où $a$ est un entier et $n$ un entier naturel.

**Étape 2 — Chercher une écriture décimale de $\dfrac{1}{3}$.**
Si $\dfrac{1}{3} = \dfrac{a}{10^n}$, alors $3a = 10^n$. Or $3$ ne divise pas $10^n$ (les seuls diviseurs premiers de $10^n$ sont $2$ et $5$). De plus, la division décimale de $1$ par $3$ ne s'arrête jamais : elle donne $0{,}333\ldots$ avec une infinité de $3$.

**Étape 3 — Conclure.**
$\dfrac{1}{3}$ n'a pas d'écriture décimale finie : ce n'est pas un nombre décimal, bien qu'il soit rationnel.

> **Conclusion.** La réponse est « non » : $\dfrac{1}{3}$ n'est pas un nombre décimal.`,
    r`**Étape 1 — Vérifier les inclusions proposées.**
- A : $\mathbb{D} \subset \mathbb{Z}$ est fausse, car $0{,}5 \in \mathbb{D}$ mais $0{,}5 \notin \mathbb{Z}$.
- B : $\mathbb{Z} \subset \mathbb{N}$ est fausse, car $-2 \in \mathbb{Z}$ mais $-2 \notin \mathbb{N}$.
- C : $\mathbb{Q} \subset \mathbb{D}$ est fausse, car $\dfrac{1}{3} \in \mathbb{Q}$ mais $\dfrac{1}{3} \notin \mathbb{D}$.

**Étape 2 — Vérifier la dernière inclusion.**
Tout entier relatif $n$ s'écrit $n = \dfrac{n}{1}$, avec $n \in \mathbb{Z}$ et $1 \in \mathbb{N}^*$ : c'est donc un rationnel. Ainsi $\mathbb{Z} \subset \mathbb{Q}$ est vraie.

**Étape 3 — Conclure.**
La seule inclusion correcte est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $\mathbb{Z} \subset \mathbb{Q}$ ».`,
    r`**Étape 1 — Faire apparaître une puissance de $10$.**
On a $0{,}75 = \dfrac{0{,}75 \times 100}{100} = \dfrac{75}{100}$.

**Étape 2 — Identifier l'exposant.**
Or $100 = 10^2$, donc $0{,}75 = \dfrac{75}{10^2}$. En comparant avec $\dfrac{75}{10^n}$, on obtient $n = 2$.

**Étape 3 — Vérifier.**
$75 = 7{,}5 \times 10$, donc $\dfrac{75}{100} = \dfrac{7{,}5}{10} = 0{,}75$. L'entier $n$ est bien $2$ : c'est le nombre de chiffres après la virgule.

> **Conclusion.** On a $n = \boxed{2}$.`,
    r`**Étape 1 — Situer $\sqrt{2}$.**
$\sqrt{2}$ est le nombre réel positif dont le carré vaut $2$. Comme $1^2 = 1 < 2 < 4 = 2^2$, on a $1 < \sqrt{2} < 2$ : ce n'est pas un entier relatif.

**Étape 2 — Utiliser l'irrationalité.**
On démontre par l'absurde que $\sqrt{2}$ n'est pas rationnel : on ne peut pas l'écrire $\dfrac{p}{q}$ avec $p$ et $q$ entiers. Ce n'est donc ni un décimal, ni un rationnel.

**Étape 3 — Éliminer les distracteurs.**
A et B sont fausses puisque $\sqrt{2}$ n'est pas rationnel. D est fausse : un rationnel est justement un quotient de deux entiers. $\sqrt{2}$ est un réel non rationnel.

> **Conclusion.** La bonne réponse est la proposition C : « un nombre réel non rationnel ».`,
    r`**Étape 1 — Écrire le nombre en fraction.**
$0{,}125 = \dfrac{125}{1000}$ : le nombre a trois chiffres après la virgule.

**Étape 2 — Reconnaître une puissance de $10$.**
$1000 = 10^3$, donc $0{,}125 = \dfrac{125}{10^3}$. En identifiant avec $\dfrac{125}{10^n}$, on obtient $n = 3$.

**Étape 3 — Vérifier.**
$125 \div 10^3 = 0{,}125$ et l'exposant compte les rangs décimaux : dixièmes, centièmes, millièmes. On ne peut pas réduire à une puissance plus petite car $125$ n'est pas divisible par $10$.

> **Conclusion.** L'entier $n$ est $\boxed{3}$.`,
    r`**Étape 1 — Calculer $\sqrt{9}$.**
$\sqrt{9}$ est le nombre positif dont le carré vaut $9$. Comme $3^2 = 9$, on a $\sqrt{9} = 3$.

**Étape 2 — Reconnaître un rationnel.**
$3 = \dfrac{3}{1}$, avec $3 \in \mathbb{Z}$ et $1 \in \mathbb{N}^*$. C'est donc un nombre rationnel : $\sqrt{9} \in \mathbb{Q}$. Il est même entier naturel.

**Étape 3 — Nuancer.**
Le fait que $\sqrt{9}$ s'écrive avec une racine ne signifie pas qu'il est irrationnel : tout dépend si l'entier sous la racine est un carré parfait. Ici $9 = 3^2$, donc la racine se simplifie.

> **Conclusion.** La réponse est « oui » : $\sqrt{9} = 3$ appartient à $\mathbb{Q}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : $0$ est un nombre entier positif ou nul, donc $0 \in \mathbb{N}$. Vraie.
- B : $-3$ est strictement négatif, il n'appartient pas à $\mathbb{N}$. Fausse.

**Étape 2 — Vérifier C.**
$\dfrac{3}{4} = \dfrac{75}{100} = \dfrac{75}{10^2}$ : c'est de la forme $\dfrac{a}{10^n}$ avec $a = 75$ et $n = 2$. Donc $\dfrac{3}{4} \in \mathbb{D}$. Vraie.

**Étape 3 — Réfuter D.**
$\sqrt{2}$ n'est pas rationnel, donc $\sqrt{2} \notin \mathbb{Q}$. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $0 \in \mathbb{N}$ » et la proposition C : « $\dfrac{3}{4} \in \mathbb{D}$ ».`,
    r`**Étape 1 — Montrer que $\dfrac{3}{7}$ est rationnel.**
Par définition, $\dfrac{3}{7}$ est le quotient de l'entier relatif $3$ par l'entier naturel non nul $7$ : c'est donc un nombre rationnel.

**Étape 2 — Montrer qu'il n'est pas décimal.**
Si $\dfrac{3}{7} = \dfrac{a}{10^n}$, alors $3 \times 10^n = 7a$, donc $7$ diviserait $3 \times 10^n$. Comme $7$ est premier et ne divise ni $3$ ni $10$, c'est impossible. Le nombre n'est pas décimal.

**Étape 3 — Éliminer les distracteurs.**
A est faux puisqu'il n'est pas décimal ; B est faux car $0 < \dfrac{3}{7} < 1$ ; D est faux car $\dfrac{3}{7}$ est rationnel. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « un nombre rationnel non décimal ».`,
    r`**Étape 1 — Relire la définition du cours.**
Un nombre rationnel est un nombre qui peut s'écrire sous la forme $\dfrac{p}{q}$, où $p$ est un entier relatif et $q$ un entier naturel non nul. Cela correspond à la proposition C.

**Étape 2 — Éliminer A.**
La forme $\dfrac{a}{10^n}$ avec $n \in \mathbb{N}$ ne décrit que les nombres décimaux : par exemple $\dfrac{1}{3}$ est rationnel mais ne s'écrit pas ainsi. A est donc trop restrictive.

**Étape 3 — Éliminer B et D.**
B n'écrit que des quotients positifs : $-\dfrac{1}{2}$ est rationnel mais n'est pas de cette forme. D ne convient pas non plus : $\dfrac{1}{2}$ n'est la racine carrée d'aucun entier naturel, car son carré $\dfrac{1}{4}$ n'est pas entier.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{p}{q}$ avec $p$ entier relatif et $q$ entier naturel non nul ».`,
    r`**Étape 1 — Rappeler le contexte.**
On suppose par l'absurde que $\sqrt{2} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $\mathrm{PGCD}(p,q) = 1$. Alors $p^2 = 2q^2$.

**Étape 2 — Étudier la parité.**
Comme $p^2 = 2q^2$, le carré $p^2$ est pair. Le carré d'un entier impair est impair, donc $p$ ne peut pas être impair : $p$ est pair. On écrit alors $p = 2p'$ avec $p' \in \mathbb{Z}$.

**Étape 3 — Poursuivre (pour information).**
En reportant, $4p'^2 = 2q^2$, soit $q^2 = 2p'^2$, donc $q$ est pair aussi. Ainsi $2$ divise $p$ et $q$, contradiction avec $\mathrm{PGCD}(p,q) = 1$.

> **Conclusion.** La réponse est « pair » : $p^2$ pair impose que $p$ soit pair.`,
    r`**Étape 1 — Vérifier A et B.**
- A : tout entier naturel est un entier, donc $\mathbb{N} \subset \mathbb{Z}$. Vraie.
- B : tout entier relatif $n$ s'écrit $n = \dfrac{n}{1} = \dfrac{n}{10^0}$ : c'est un décimal. Donc $\mathbb{Z} \subset \mathbb{D}$. Vraie.

**Étape 2 — Vérifier C.**
Tout décimal s'écrit $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Son dénominateur $10^n$ est un entier naturel non nul, donc c'est un rationnel : $\mathbb{D} \subset \mathbb{Q}$. Vraie.

**Étape 3 — Réfuter D.**
$\dfrac{1}{3}$ est rationnel mais n'est pas décimal : $\mathbb{Q}$ n'est pas inclus dans $\mathbb{D}$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{N} \subset \mathbb{Z}$ », la proposition B : « $\mathbb{Z} \subset \mathbb{D}$ » et la proposition C : « $\mathbb{D} \subset \mathbb{Q}$ ».`,
    r`**Étape 1 — Écrire $0{,}375$ en fraction décimale.**
$0{,}375$ a trois chiffres après la virgule, donc $0{,}375 = \dfrac{375}{1000} = \dfrac{375}{10^3}$.

**Étape 2 — Choisir $a$ non divisible par $10$.**
Ici $a = 375$. Son chiffre des unités est $5$, qui n'est pas $0$, donc $375$ n'est pas divisible par $10$. L'écriture demandée est donc $\dfrac{375}{10^3}$.

**Étape 3 — Vérifier.**
$375 \div 1000 = 0{,}375$. On ne peut pas diviser $a$ par $10$ en gardant un exposant entier : $\dfrac{37{,}5}{100}$ n'a plus un numérateur entier. Le numérateur est bien $375$.

> **Conclusion.** On a $a = \boxed{375}$.`,
    r`**Étape 1 — Rappeler ce que signifie « inclusion stricte ».**
$\mathbb{Z} \subset \mathbb{Q}$ est stricte lorsqu'elle est vraie et qu'il existe au moins un rationnel qui n'est pas entier.

**Étape 2 — Vérifier la proposition A.**
$\dfrac{1}{2}$ est le quotient de deux entiers, donc $\dfrac{1}{2} \in \mathbb{Q}$. En revanche $\dfrac{1}{2} = 0{,}5$ n'est pas un entier, donc $\dfrac{1}{2} \notin \mathbb{Z}$. Cela prouve que l'inclusion est stricte : A est vraie.

**Étape 3 — Éliminer les autres.**
B et C donnent des entiers qui sont aussi rationnels : ils ne montrent pas qu'un élément manque à $\mathbb{Z}$. D repose sur $\sqrt{2} \in \mathbb{Q}$, qui est faux. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{1}{2} \in \mathbb{Q}$ et $\dfrac{1}{2} \notin \mathbb{Z}$ ».`,
    r`**Étape 1 — Écrire l'égalité de départ.**
On suppose $\sqrt{2} = \dfrac{p}{q}$ avec $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$ et $\mathrm{PGCD}(p,q) = 1$. En élevant au carré : $2 = \dfrac{p^2}{q^2}$, soit $p^2 = 2q^2$.

**Étape 2 — Prouver que $p$ est pair.**
$p^2 = 2q^2$ est pair. Le carré d'un impair est impair, donc $p$ est pair : il existe $p' \in \mathbb{Z}$ tel que $p = 2p'$.

**Étape 3 — Prouver que $q$ est pair et conclure.**
En remplaçant : $4p'^2 = 2q^2$, donc $q^2 = 2p'^2$. Ainsi $q^2$ est pair, donc $q$ est pair. Les entiers $p$ et $q$ sont tous les deux pairs, donc $2$ les divise tous les deux, ce qui contredit $\mathrm{PGCD}(p,q) = 1$. L'hypothèse est absurde.

> **Conclusion.** La bonne réponse est la proposition C : « $p$ et $q$ sont tous les deux pairs, ce qui contredit qu'ils soient premiers entre eux. ».`,
    r`**Étape 1 — Rappeler comment reconnaître un décimal.**
Un nombre est décimal s'il peut s'écrire $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$. Pour une fraction irréductible $\dfrac{1}{k}$, cela arrive lorsque $k$ n'a pas de diviseur premier autre que $2$ et $5$.

**Étape 2 — Tester les cinq fractions.**
- $\dfrac{1}{2} = \dfrac{5}{10}$ : décimal.
- $\dfrac{1}{4} = \dfrac{25}{100}$ : décimal.
- $\dfrac{1}{5} = \dfrac{2}{10}$ : décimal.
- $\dfrac{1}{8} = \dfrac{125}{1000}$ : décimal.
- $\dfrac{1}{3}$ ne peut pas s'écrire $\dfrac{a}{10^n}$ car $3$ ne divise pas $10^n$ : non décimal.

**Étape 3 — Compter.**
Il y a donc $4$ nombres décimaux parmi les cinq proposés.

> **Conclusion.** Il y a $\boxed{4}$ nombres décimaux parmi ceux proposés.`,
    r`**Étape 1 — Vérifier A et B.**
- A : tout entier relatif $n$ s'écrit $n = \dfrac{n}{10^0}$, donc c'est un décimal. Vraie.
- B : tout décimal s'écrit $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$ ; comme $10^n \in \mathbb{N}^*$, c'est un rationnel. Vraie.

**Étape 2 — Réfuter C.**
$\dfrac{1}{3}$ est rationnel mais n'est pas décimal : tous les rationnels ne sont pas décimaux. C est fausse.

**Étape 3 — Vérifier D.**
$\sqrt{2}$ est le nombre réel positif dont le carré vaut $2$. Il appartient bien à $\mathbb{R}$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Tout nombre entier relatif est un nombre décimal. », la proposition B : « Tout nombre décimal est un nombre rationnel. » et la proposition D : « $\sqrt{2}$ est un nombre réel. ».`,
    r`**Étape 1 — Relire la définition d'un décimal.**
Un nombre décimal s'écrit $\dfrac{a}{10^n}$ avec $a$ entier relatif et $n$ entier naturel : c'est la proposition A.

**Étape 2 — Éliminer B et D.**
B décrit les nombres rationnels, pas seulement les décimaux : $\dfrac{1}{3}$ vérifie B mais n'est pas décimal. D ne décrit pas tous les décimaux : $0{,}5$ n'est pas la racine carrée d'un entier naturel, puisque son carré vaut $0{,}25$, qui n'est pas entier.

**Étape 3 — Éliminer C.**
Dans C, $n \in \mathbb{Z}^*$ peut être négatif ; alors $10^n$ est du type $0{,}1$ ou $0{,}01$ et $\dfrac{a}{10^n} = a \times 10^{-n}$ est un entier. Par exemple $0{,}5$ ne s'écrit pas $\dfrac{a}{10^n}$ avec $n < 0$ : C est trop restrictive.

> **Conclusion.** La bonne réponse est la proposition A : « $\dfrac{a}{10^n}$ avec $a \in \mathbb{Z}$ et $n \in \mathbb{N}$ ».`,
    r`**Étape 1 — Écrire $2{,}75$ en fraction décimale.**
$2{,}75 = \dfrac{275}{100}$. En simplifiant par $5$ : $\dfrac{275}{100} = \dfrac{55}{20}$, puis par $5$ : $\dfrac{55}{20} = \dfrac{11}{4}$.

**Étape 2 — Vérifier l'irréductibilité.**
$11$ est un nombre premier qui ne divise pas $4$, donc $\mathrm{PGCD}(11,4) = 1$. L'écriture $\dfrac{p}{q}$ demandée est donc $p = 11$ et $q = 4$.

**Étape 3 — Calculer la somme.**
$p + q = 11 + 4 = 15$. Contrôle : $11 \div 4 = 2{,}75$.

> **Conclusion.** On a $p + q = \boxed{15}$.`,
  ],
  "2nde-reels-p10-s1": [
    r`**Étape 1 — Utiliser la règle d'addition.**
Si $a \le b$, ajouter le même réel $c$ aux deux membres conserve le sens de l'inégalité : $a+c \le b+c$. C'est la compatibilité de l'ordre avec l'addition.

**Étape 2 — Éliminer les distracteurs.**
C est faux car l'inégalité peut être une égalité : pour $a = b = 1$ et $c = 0$, on n'a pas $1 < 1$. D est faux lorsque $c < 0$ : avec $a = 1$, $b = 2$, $c = -1$, on a $a \le b$ mais $-1 \ge -2$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 1$, $b = 2$ et $c = 3$ : $1+3 = 4 \le 5 = 2+3$. La proposition A est donc la seule toujours vraie.

> **Conclusion.** La bonne réponse est la proposition A : « $a+c \le b+c$ ».`,
    r`**Étape 1 — Ajouter $5$ aux deux membres.**
On part de $x \le 3$. En ajoutant $5$, le même réel des deux côtés, le sens de l'inégalité est conservé : $x + 5 \le 3 + 5 = 8$.

**Étape 2 — Reconnaître le majorant.**
Ainsi tout $x \le 3$ vérifie $x+5 \le 8$. Le réel $M = 8$ est un majorant, et il est atteint pour $x = 3$, donc c'est le plus petit majorant possible.

**Étape 3 — Vérifier.**
Pour $x = 3$, $x+5 = 8$ ; pour $x = 2$, $x+5 = 7 \le 8$. La borne $8$ est cohérente.

> **Conclusion.** Le plus petit majorant est $M = \boxed{8}$.`,
    r`**Étape 1 — Appliquer la règle de multiplication par un positif.**
Si $a \le b$ et $c > 0$, multiplier les deux membres par $c$ conserve le sens de l'inégalité : $ac \le bc$. C'est la compatibilité de l'ordre avec la multiplication par un réel strictement positif.

**Étape 2 — Vérifier sur un exemple.**
Prenons $a = -2$, $b = 3$ et $c = 4 > 0$. Alors $ac = -8$ et $bc = 12$, et on a bien $-8 \le 12$.

**Étape 3 — Conclure.**
La règle s'applique pour tout réel $c$ strictement positif : la réponse est oui.

> **Conclusion.** La réponse est « oui » : si $a \le b$ et $c > 0$, alors $ac \le bc$.`,
    r`**Étape 1 — Multiplier par un négatif.**
Si $a \le b$ et $c < 0$, multiplier les deux membres par $c$ change le sens de l'inégalité : $ac \ge bc$.

**Étape 2 — Éliminer les distracteurs.**
A est la règle pour $c > 0$ : avec $a = 1$, $b = 2$, $c = -1$, on a $ac = -1$ et $bc = -2$, donc $-1 \ge -2$ et non $-1 \le -2$. B est fausse car $c \neq 0$ et $a \le b$ n'impliquent pas l'égalité. C est fausse : ajouter $c$ ne renverse pas l'inégalité.

**Étape 3 — Conclure.**
La seule formulation correcte pour $c < 0$ est $ac \ge bc$.

> **Conclusion.** La bonne réponse est la proposition D : « $ac \ge bc$ ».`,
    r`**Étape 1 — Utiliser la règle de l'inverse.**
Pour des réels strictement positifs, si $0 < a \le x \le b$, alors les inverses vérifient $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$. L'ordre est renversé par le passage à l'inverse.

**Étape 2 — Appliquer à $3 \le x \le 12$.**
Ici $a = 3$ et $b = 12$. Donc $\dfrac{1}{12} \le \dfrac{1}{x} \le \dfrac{1}{3}$. Le plus grand majorant de $\dfrac{1}{x}$ est donc $\dfrac{1}{3}$.

**Étape 3 — Identifier $a$.**
On cherche $a$ tel que $\dfrac{1}{x} \le \dfrac{1}{a}$ : on obtient $a = 3$, car $\dfrac{1}{3}$ est la valeur de l'inverse en $x = 3$.

> **Conclusion.** On a $a = \boxed{3}$.`,
    r`**Étape 1 — Écrire la différence.**
$A - B = (2x+1) - (x+3) = 2x + 1 - x - 3$.

**Étape 2 — Réduire.**
$A - B = (2x - x) + (1 - 3) = x - 2$.

**Étape 3 — Contrôler et éliminer.**
Pour $x = 0$ : $A = 1$, $B = 3$, donc $A - B = -2$, ce que donne bien $x - 2 = -2$. Les expressions $x+4$, $-x-2$ et $3x+4$ ne donnent pas $-2$ pour $x = 0$ : ce sont des erreurs de signe ou d'addition.

> **Conclusion.** La bonne réponse est la proposition B : « $x-2$ ».`,
    r`**Étape 1 — Utiliser la croissance du carré sur les positifs.**
La fonction carré est croissante sur $[0\,;\,+\infty[$ : si $0 \le x \le y$, alors $x^2 \le y^2$. Ici $0 \le x \le 3$, donc $x^2 \le 3^2 = 9$.

**Étape 2 — Atteindre la borne.**
Pour $x = 3$, on a $x^2 = 9$. Pour $x = 0$, $x^2 = 0$ et pour $x = 2$, $x^2 = 4 \le 9$. Aucun majorant plus petit que $9$ ne peut donc convenir.

**Étape 3 — Conclure.**
Le plus petit majorant de $x^2$ lorsque $0 \le x \le 3$ est $M = 9$.

> **Conclusion.** Le plus petit majorant est $M = \boxed{9}$.`,
    r`**Étape 1 — Appliquer la règle de multiplication par un négatif.**
Lorsqu'on multiplie les deux membres d'une inégalité par un réel strictement négatif, le sens de l'inégalité change.

**Étape 2 — Appliquer à $a \le b$ et $c = -2$.**
Si $a \le b$, alors $(-2)a \ge (-2)b$, c'est-à-dire $-2a \ge -2b$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 1$ et $b = 3$ : $a \le b$, mais $-2a = -2$ et $-2b = -6$, et on a bien $-2 \ge -6$. Le sens a changé.

> **Conclusion.** La réponse est « oui » : multiplier par $-2$ renverse le sens de l'inégalité.`,
    r`**Étape 1 — Vérifier A et B.**
- A : ajouter le même réel $c$ aux deux membres de $a \le b$ conserve le sens : $a+c \le b+c$. Vraie.
- B : de $a \le b$ et $c \le d$ on tire $a+c \le b+c$ puis $b+c \le b+d$, donc $a+c \le b+d$. Vraie.

**Étape 2 — Réfuter C.**
Avec $a = 1$, $b = 2$ et $c = -1 < 0$ : $a \le b$, mais $ac = -1$ et $bc = -2$, donc $ac \ge bc$ et non $ac \le bc$. C est fausse.

**Étape 3 — Réfuter D.**
C'est précisément le cas $c < 0$ : le sens est renversé, donc $ac \ge bc$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $a \le b$, alors $a+c \le b+c$. » et la proposition B : « Si $a \le b$ et $c \le d$, alors $a+c \le b+d$. ».`,
    r`**Étape 1 — Utiliser la règle pour les inverses.**
Si $0 < a \le b$, alors les deux membres sont strictement positifs et le passage à l'inverse renverse l'ordre : $\dfrac{1}{b} \le \dfrac{1}{a}$.

**Étape 2 — Éliminer les distracteurs.**
A affirme l'ordre direct, faux : pour $a = 2$, $b = 4$, $\dfrac{1}{2} = 0{,}5 > 0{,}25 = \dfrac{1}{4}$. B est faux car $\dfrac{1}{a} > 0$. D est faux car $a \le b$ avec $a, b > 0$ donne $a^2 \le b^2$.

**Étape 3 — Conclure.**
La seule inégalité correcte est $\dfrac{1}{b} \le \dfrac{1}{a}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{b} \le \dfrac{1}{a}$ ».`,
    r`**Étape 1 — Utiliser $x^2 = \lvert x \rvert^2$.**
Pour tout réel $x$, on a $x^2 = \lvert x \rvert^2$ et $\lvert x \rvert \ge 0$. De même $y^2 = \lvert y \rvert^2 \ge 0$.

**Étape 2 — Appliquer la croissance du carré sur les positifs.**
Pour des réels positifs, $X^2 \le Y^2$ équivaut à $X \le Y$. Avec $X = \lvert x \rvert$ et $Y = \lvert y \rvert$, on obtient $x^2 \le y^2 \iff \lvert x \rvert \le \lvert y \rvert$.

**Étape 3 — Éliminer les distracteurs.**
A est faux avec $x = 1$, $y = -2$ : $x^2 = 1 \le 4 = y^2$ mais $1 \le -2$ est faux. B est l'inégalité renversée, fausse pour $x = 1$, $y = 2$. D est l'inégalité opposée. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert x \rvert \le \lvert y \rvert$ ».`,
    r`**Étape 1 — Résoudre l'inéquation $x^2 \le 16$.**
On a $16 = 4^2$, donc $x^2 \le 4^2 \iff \lvert x \rvert \le 4 \iff -4 \le x \le 4$.

**Étape 2 — Lister les entiers relatifs.**
Les entiers compris entre $-4$ et $4$ sont $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$ et $4$.

**Étape 3 — Compter.**
Il y en a $4$ négatifs, plus $0$, plus $4$ positifs, soit $4 + 1 + 4 = 9$.

> **Conclusion.** Il y a $\boxed{9}$ entiers relatifs qui vérifient $x^2 \le 16$.`,
    r`**Étape 1 — Écrire la différence.**
$A - B = (x^2 + 4x) - (2x^2 + 3x - 1)$.

**Étape 2 — Distribuer le signe moins.**
En supprimant les parenthèses précédées du signe moins, on change le signe de chaque terme : $A - B = x^2 + 4x - 2x^2 - 3x + 1$.

**Étape 3 — Réduire.**
On regroupe les termes : $x^2 - 2x^2 = -x^2$, $4x - 3x = x$, et la constante vaut $+1$. Donc $A - B = -x^2 + x + 1$. Contrôle pour $x = 0$ : $A - B = 0 - (-1) = 1$.

> **Conclusion.** L'expression réduite est $\boxed{-x^2+x+1}$.`,
    r`**Étape 1 — Vérifier A.**
Sur $[0\,;\,+\infty[$, la fonction carré est croissante. Si $0 \le x \le y$, alors $x^2 \le y^2$. Vraie.

**Étape 2 — Réfuter B.**
Prenons $x = 1$ et $y = -2$ : $x^2 = 1 \le 4 = y^2$, mais $1 \le -2$ est faux. B est fausse.

**Étape 3 — Vérifier C et D.**
- C : $x^2 = \lvert x \rvert^2$ et $y^2 = \lvert y \rvert^2$ avec $\lvert x \rvert, \lvert y \rvert \ge 0$ ; la croissance du carré sur les positifs donne l'équivalence. Vraie.
- D : on encadre terme à terme : $a+c \le b+c \le b+d$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Si $0 \le x \le y$, alors $x^2 \le y^2$. », la proposition C : « Pour tous réels $x$ et $y$, $x^2 \le y^2$ équivaut à $\lvert x \rvert \le \lvert y \rvert$. » et la proposition D : « Si $a \le b$ et $c \le d$, alors $a+c \le b+d$. ».`,
    r`**Étape 1 — Étudier le signe de la différence.**
Pour $x > 0$ : $\dfrac{2}{x} - 3 = \dfrac{2 - 3x}{x}$.

**Étape 2 — Déterminer le signe.**
Le dénominateur $x$ est strictement positif. Le signe de la différence est donc celui de $2 - 3x$. On a $2 - 3x \ge 0 \iff 2 \ge 3x \iff x \le \dfrac{2}{3}$.

**Étape 3 — Conclure et éliminer.**
Ainsi $\dfrac{2}{x} \ge 3$ si et seulement si $0 < x \le \dfrac{2}{3}$. Pour $x = 1$, $\dfrac{2}{x} = 2 < 3$ : les propositions A, B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{2}{x} \ge 3$ si et seulement si $x \le \dfrac{2}{3}$ ».`,
    r`**Étape 1 — Additionner les deux encadrements.**
On sait que $-2 \le a \le 3$ et $1 \le b \le 4$. En additionnant membre à membre des inégalités de même sens : $-2 + 1 \le a + b \le 3 + 4$.

**Étape 2 — Calculer les bornes.**
Cela donne $-1 \le a + b \le 7$. Le réel $7$ est donc un majorant de $a+b$.

**Étape 3 — Vérifier qu'il est atteint.**
Pour $a = 3$ et $b = 4$, on a bien $a+b = 7$. Aucun majorant plus petit ne convient, donc le plus petit majorant est $7$.

> **Conclusion.** Le plus petit majorant de $a+b$ est $\boxed{7}$.`,
    r`**Étape 1 — Transformer la condition sur $y$.**
On a $y \ge -3$. En multipliant par $-1$, le sens change : $-y \le 3$.

**Étape 2 — Additionner avec $x \le 2$.**
Les inégalités $x \le 2$ et $-y \le 3$ sont de même sens, donc en les additionnant : $x - y \le 2 + 3 = 5$. La proposition D est vraie.

**Étape 3 — Éliminer les distracteurs.**
A est fausse : avec $x = 2$, $y = 10$, $x+y = 12 > -1$. B est fausse : avec $x = 2$, $y = -10$, $xy = -20 < -6$. C est fausse : $x = -5 \le 2$ donne $x^2 = 25 > 4$.

> **Conclusion.** La bonne réponse est la proposition D : « $x-y \le 5$ ».`,
    r`**Étape 1 — Repérer le piège du signe.**
L'implication « $x \le 3$ donc $x^2 \le 9$ » n'est valable que si $x \ge 0$, car le carré est croissant sur $[0\,;\,+\infty[$ seulement.

**Étape 2 — Chercher un contre-exemple dans l'intervalle.**
Prenons $x = -4$. On a bien $-4 \le 3$ et $x \in [-4\,;\,3]$, mais $x^2 = 16$.

**Étape 3 — Comparer.**
Comme $16 > 9$, l'inégalité $x^2 \le 9$ est fausse pour $x = -4$. La réponse est donc non.

> **Conclusion.** La réponse est « non » : avec $x = -4$, on a $x^2 = 16 > 9$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : multiplier par $c < 0$ renverse l'inégalité : de $a \le b$ on tire $ac \ge bc$. Vraie.
- B : pour $0 < a \le b$, le passage à l'inverse renverse l'ordre : $\dfrac{1}{b} \le \dfrac{1}{a}$. Vraie.

**Étape 2 — Vérifier C.**
$x^2 \le 9 \iff \lvert x \rvert \le 3 \iff -3 \le x \le 3$, ce qui implique en particulier $x \le 3$. Vraie.

**Étape 3 — Réfuter D.**
Prenons $x = -3$ : on a $-3 \le 2$, mais $x^2 = 9 > 4$. Le carré n'est pas croissant sur $\mathbb{R}$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Si $a \le b$ et $c < 0$, alors $ac \ge bc$. », la proposition B : « Si $0 < a \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{a}$. » et la proposition C : « Si $x^2 \le 9$, alors $x \le 3$. ».`,
    r`**Étape 1 — Séparer selon le signe de $x$.**
Pour $x \in [0\,;\,2]$, le carré est croissant, donc $x^2 \le 2^2 = 4$. Pour $x \in [-5\,;\,0]$, le carré est décroissant : $x^2$ est maximal en $x = -5$, où il vaut $(-5)^2 = 25$.

**Étape 2 — Comparer les deux bornes.**
Le maximum de $x^2$ sur $[-5\,;\,2]$ est donc $\max(4\,;\,25) = 25$, atteint en $x = -5$.

**Étape 3 — Conclure.**
Ainsi $x^2 \le 25$ pour tout $x \in [-5\,;\,2]$, et $25$ ne peut pas être abaissé puisque la valeur est atteinte. Le plus petit entier $M$ est $25$.

> **Conclusion.** Le plus petit entier $M$ tel que $x^2 \le M$ sur $[-5\,;\,2]$ est $\boxed{25}$.`,
  ],
  "2nde-reels-p10-s2": [
    r`**Étape 1 — Relire la définition d'un intervalle fermé.**
L'intervalle $[a\,;\,b]$ est l'ensemble des réels $x$ tels que $a \le x \le b$. Les crochets tournés vers l'intérieur signifient que les bornes sont incluses.

**Étape 2 — Appliquer à $[2\,;\,5]$.**
Ici $a = 2$ et $b = 5$, donc $x \in [2\,;\,5]$ équivaut à $2 \le x \le 5$.

**Étape 3 — Éliminer les distracteurs.**
A décrit $]2\,;\,5[$, C décrit $[2\,;\,5[$ et D décrit $]2\,;\,5]$. Seule la proposition B traduit correctement l'intervalle fermé $[2\,;\,5]$.

> **Conclusion.** La bonne réponse est la proposition B : « $2 \le x \le 5$ ».`,
    r`**Étape 1 — Traduire l'intervalle $]1\,;\,4]$.**
$]1\,;\,4]$ est l'ensemble des réels $x$ tels que $1 < x \le 4$. La borne $1$ est exclue, la borne $4$ est incluse.

**Étape 2 — Lister les entiers.**
Les entiers strictement supérieurs à $1$ et inférieurs ou égaux à $4$ sont $2$, $3$ et $4$.

**Étape 3 — Compter.**
Il y a donc $3$ entiers dans cet intervalle : $4 - 2 + 1 = 3$. Attention : $1$ est exclu, $5$ est trop grand.

> **Conclusion.** Il y a $\boxed{3}$ entiers dans $]1\,;\,4]$.`,
    r`**Étape 1 — Traduire $]3\,;\,3[$.**
$]3\,;\,3[$ est l'ensemble des réels $x$ tels que $3 < x < 3$. Les deux bornes sont strictement exclues et elles sont égales.

**Étape 2 — Montrer qu'aucun réel n'appartient à cet ensemble.**
Supposons qu'un réel $x$ appartienne à $]3\,;\,3[$. Alors $3 < x$ et $x < 3$, donc $3 < 3$, ce qui est absurde. Aucun réel ne vérifie ces deux inégalités.

**Étape 3 — Conclure.**
L'intervalle $]3\,;\,3[$ est donc l'ensemble vide : la réponse est oui.

> **Conclusion.** La réponse est « oui » : l'intervalle $]3\,;\,3[$ est vide, $]3\,;\,3[ = \varnothing$.`,
    r`**Étape 1 — Relire la définition de $[a\,;\,+\infty[$.**
$[a\,;\,+\infty[$ est l'ensemble des réels $x$ tels que $x \ge a$. Le crochet fermé en $a$ signifie que $a$ est inclus : par exemple $5$ appartient à l'ensemble, tandis que $4{,}9$ n'y appartient pas.

**Étape 2 — Appliquer à $a = 5$.**
$x \in [5\,;\,+\infty[$ équivaut donc à $x \ge 5$.

**Étape 3 — Éliminer les distracteurs.**
A décrit $]5\,;\,+\infty[$, qui exclut $5$. B et C décrivent des réels inférieurs ou égaux à $5$. Seule la proposition D correspond à $[5\,;\,+\infty[$.

> **Conclusion.** La bonne réponse est la proposition D : « $x \ge 5$ ».`,
    r`**Étape 1 — Traduire $[4\,;\,4]$.**
$[4\,;\,4]$ est l'ensemble des réels $x$ tels que $4 \le x \le 4$.

**Étape 2 — Résoudre la double inégalité.**
La condition $4 \le x$ et $x \le 4$ impose $x = 4$. Le seul réel qui vérifie les deux inégalités est donc $4$ lui-même.

**Étape 3 — Conclure.**
Ainsi $[4\,;\,4] = \{4\}$ : cet intervalle est bien réduit à un seul nombre. Il ne faut pas le confondre avec $]4\,;\,4[$, qui est vide.

> **Conclusion.** La réponse est « oui » : $[4\,;\,4] = \{4\}$.`,
    r`**Étape 1 — Analyser les bornes.**
L'ensemble cherché est formé des réels $x$ tels que $-1 < x \le 3$. La borne $-1$ est strictement exclue, la borne $3$ est incluse.

**Étape 2 — Choisir les crochets.**
À gauche de $-1$, on met un crochet ouvert : $]-1$. À droite de $3$, on met un crochet fermé : $3]$. On obtient $]-1\,;\,3]$.

**Étape 3 — Éliminer les distracteurs.**
A inclut $-1$ à tort, B exclut $3$ à tort, D est l'inverse : $[-1\,;\,3[$ inclut $-1$ et exclut $3$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $]-1\,;\,3]$ ».`,
    r`**Étape 1 — Traduire l'intervalle $]-3\,;\,2]$.**
$]-3\,;\,2]$ est l'ensemble des réels $x$ tels que $-3 < x \le 2$. La borne $-3$ est exclue, la borne $2$ est incluse.

**Étape 2 — Lister les entiers relatifs.**
Les entiers strictement supérieurs à $-3$ et inférieurs ou égaux à $2$ sont $-2$, $-1$, $0$, $1$ et $2$.

**Étape 3 — Compter.**
Il y en a $5$. On peut vérifier par le calcul : de $-2$ à $2$ il y a $2 - (-2) + 1 = 5$ entiers.

> **Conclusion.** Il y a $\boxed{5}$ entiers relatifs dans $]-3\,;\,2]$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : $\mathbb{R} = ]-\infty\,;\,+\infty[$ est la définition de l'ensemble de tous les réels, avec les bornes infinies ouvertes. Vraie.
- B : $[3\,;\,3]$ est l'ensemble des $x$ tels que $3 \le x \le 3$, donc $[3\,;\,3] = \{3\}$. Vraie.

**Étape 2 — Vérifier C.**
$]3\,;\,3[$ est l'ensemble des $x$ tels que $3 < x < 3$, qui n'existe pas : c'est $\varnothing$. Vraie.

**Étape 3 — Réfuter D.**
$[2\,;\,5]$ contient $2$, alors que $]2\,;\,5[$ exclut $2$. Les deux ensembles ne sont pas égaux. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\mathbb{R} = ]-\infty\,;\,+\infty[$ », la proposition B : « $[3\,;\,3] = \{3\}$ » et la proposition C : « $]3\,;\,3[ = \varnothing$ ».`,
    r`**Étape 1 — Traduire l'intervalle $]2\,;\,7[$.**
$]2\,;\,7[$ est l'ensemble des réels $x$ tels que $2 < x < 7$. Les deux bornes sont strictement exclues.

**Étape 2 — Tester le réel $2$.**
Pour $x = 2$, on a $2 < 2$ qui est faux. Le réel $2$ ne vérifie donc pas la condition d'appartenance, même s'il est la borne de l'intervalle.

**Étape 3 — Conclure.**
$2 \notin ]2\,;\,7[$ : la réponse est non. En revanche $2 \in [2\,;\,7[$.

> **Conclusion.** La réponse est « non » : $2$ n'appartient pas à $]2\,;\,7[$.`,
    r`**Étape 1 — Définir la réunion.**
La réunion $I \cup J$ est l'ensemble des réels qui appartiennent à $I$ ou à $J$ (au moins l'un des deux). Ici $I = [1\,;\,4]$ et $J = [3\,;\,6]$.

**Étape 2 — Remarquer que les intervalles se chevauchent.**
Les deux intervalles ont une partie commune : $[3\,;\,4]$. Sur une droite, ils forment un seul intervalle continu du plus petit réel de $I$, qui est $1$, au plus grand réel de $J$, qui est $6$. Les bornes $1$ et $6$ sont incluses.

**Étape 3 — Conclure et éliminer.**
Ainsi $[1\,;\,4] \cup [3\,;\,6] = [1\,;\,6]$. B est l'intersection, C et D ne sont que des morceaux. La bonne réponse est A.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,6]$ ».`,
    r`**Étape 1 — Définir l'intersection.**
$I \cap J$ est l'ensemble des réels qui appartiennent à la fois à $I$ et à $J$. Ici $I = [0\,;\,5]$ et $J = [2\,;\,7]$.

**Étape 2 — Déterminer les bornes.**
Les réels communs doivent vérifier $0 \le x \le 5$ et $2 \le x \le 7$. La plus grande des deux bornes inférieures est $2$, la plus petite des deux bornes supérieures est $5$. Comme $2$ et $5$ sont inclus dans les deux intervalles, ils sont inclus dans l'intersection : $I \cap J = [2\,;\,5]$.

**Étape 3 — Éliminer les distracteurs.**
A est la réunion. B et D ne contiennent pas $3$, qui appartient pourtant aux deux intervalles. La bonne réponse est C.

> **Conclusion.** La bonne réponse est la proposition C : « $[2\,;\,5]$ ».`,
    r`**Étape 1 — Vérifier A.**
$[1\,;\,3] \cap ]2\,;\,5]$ est formé des réels tels que $1 \le x \le 3$ et $2 < x \le 5$ : cela donne $2 < x \le 3$, soit $]2\,;\,3]$. Vraie.

**Étape 2 — Vérifier B et C.**
- B : $[1\,;\,3]$ et $]2\,;\,5]$ se chevauchent ; leur réunion va de $1$ inclus à $5$ inclus, car $5 \in ]2\,;\,5]$ et tout réel entre $3$ et $5$ est dans le second intervalle. Donc la réunion est $[1\,;\,5]$. Vraie.
- C : les réels à la fois inférieurs ou égaux à $2$ et supérieurs ou égaux à $2$ forment le singleton $\{2\}$. Vraie.

**Étape 3 — Réfuter D.**
Le réel $2$ n'appartient ni à $]-\infty\,;\,2[$ ni à $]2\,;\,+\infty[$ : la réunion proposée omet $2$, elle ne vaut donc pas $\mathbb{R}$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,3] \cap ]2\,;\,5] = ]2\,;\,3]$ », la proposition B : « $[1\,;\,3] \cup ]2\,;\,5] = [1\,;\,5]$ » et la proposition C : « $]-\infty\,;\,2] \cap [2\,;\,+\infty[ = \{2\}$ ».`,
    r`**Étape 1 — Traduire l'intervalle $[-2\,;\,4[$.**
$[-2\,;\,4[$ est l'ensemble des réels $x$ tels que $-2 \le x < 4$. La borne $-2$ est incluse, la borne $4$ est exclue.

**Étape 2 — Lister les entiers.**
Les entiers compris entre $-2$ et $4$, avec $-2$ inclus et $4$ exclu, sont $-2$, $-1$, $0$, $1$, $2$ et $3$.

**Étape 3 — Compter.**
Il y en a $6$ : de $-2$ à $3$, le nombre d'entiers est $3 - (-2) + 1 = 6$. Le nombre $4$ ne doit pas être compté car la borne $4$ est ouverte.

> **Conclusion.** Il y a $\boxed{6}$ entiers dans $[-2\,;\,4[$.`,
    r`**Étape 1 — Rappeler la règle d'appartenance à une intersection.**
Un réel $x$ appartient à $I \cap J$ si et seulement si $x \in I$ et $x \in J$ : il faut que la borne soit incluse dans les deux intervalles.

**Étape 2 — Examiner la borne $5$.**
$I = ]1\,;\,5]$ contient $5$ car son crochet droit est fermé. En revanche $J = [3\,;\,5[$ exclut $5$ car son crochet droit est ouvert. Donc $5 \in I$ mais $5 \notin J$.

**Étape 3 — Conclure.**
La borne $5$ n'appartient pas à $I \cap J$, même si elle appartient à $I$. La réponse correcte est B : $I \cap J = [3\,;\,5[$.

> **Conclusion.** La bonne réponse est la proposition B : « non, car $5 \notin J$ ».`,
    r`**Étape 1 — Analyser la réunion.**
On considère $[1\,;\,5[ \cup [5\,;\,9]$. Le premier intervalle contient les réels de $1$ inclus à $5$ exclu ; le second contient $5$ et les réels jusqu'à $9$ inclus.

**Étape 2 — Placer le réel $5$.**
Le réel $5$ n'appartient pas à $[1\,;\,5[$, mais il appartient à $[5\,;\,9]$ car $5 \le 5 \le 9$. Pour appartenir à la réunion, il suffit d'appartenir à l'un des deux intervalles.

**Étape 3 — Conclure.**
Donc $5 \in [1\,;\,5[ \cup [5\,;\,9]$. En fait la réunion est l'intervalle $[1\,;\,9]$.

> **Conclusion.** La réponse est « oui » : $5 \in [5\,;\,9]$, donc $5$ appartient à la réunion.`,
    r`**Étape 1 — Écrire les conditions.**
$I = ]-\infty\,;\,2]$ est l'ensemble des $x \le 2$. $J = [1\,;\,+\infty[$ est l'ensemble des $x \ge 1$. Donc $x \in I \cap J$ équivaut à $1 \le x \le 2$.

**Étape 2 — Déterminer les bornes.**
Les bornes $1$ et $2$ sont toutes les deux incluses : $1 \in J$ et $1 \le 2$ donc $1 \in I$ ; $2 \in I$ et $2 \ge 1$ donc $2 \in J$. L'intersection est donc l'intervalle fermé $[1\,;\,2]$.

**Étape 3 — Éliminer les distracteurs.**
A est la réunion ; C et D excluent à tort l'une des bornes. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[1\,;\,2]$ ».`,
    r`**Étape 1 — Déterminer $I \cap J$.**
$I = ]-2\,;\,4]$ signifie $-2 < x \le 4$. $J = [1\,;\,6[$ signifie $1 \le x < 6$. L'intersection vérifie donc $1 \le x \le 4$, soit $I \cap J = [1\,;\,4]$.

**Étape 2 — Lister les entiers de $[1\,;\,4]$.**
Les entiers appartenant à cet intervalle sont $1$, $2$, $3$ et $4$.

**Étape 3 — Compter.**
Il y en a $4$. La borne $4$ est bien incluse dans $I$ (crochet fermé) et dans $J$ car $4 < 6$.

> **Conclusion.** Il y a $\boxed{4}$ entiers relatifs dans $I \cap J$.`,
    r`**Étape 1 — Vérifier A.**
$[1\,;\,3] \cap ]-\infty\,;\,2[$ est formé des réels tels que $1 \le x \le 3$ et $x < 2$, soit $1 \le x < 2$. Donc l'intersection est $[1\,;\,2[$. Vraie.

**Étape 2 — Vérifier B et C.**
- B : $[-1\,;\,4]$ et $[2\,;\,5]$ se chevauchent sur $[2\,;\,4]$ ; leur réunion est l'intervalle continu $[-1\,;\,5]$. Vraie.
- C : $x > 0$ et $x \le 0$ sont incompatibles, donc l'intersection est vide. Vraie.

**Étape 3 — Réfuter D.**
$2$ appartient à $[0\,;\,2]$ et à $[2\,;\,4]$, donc $2 \in [0\,;\,2] \cap [2\,;\,4]$. L'intersection vaut $\{2\}$ et n'est pas vide. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $[1\,;\,3] \cap ]-\infty\,;\,2[ = [1\,;\,2[$ », la proposition B : « $[-1\,;\,4] \cup [2\,;\,5] = [-1\,;\,5]$ » et la proposition C : « $]0\,;\,+\infty[ \cap ]-\infty\,;\,0] = \varnothing$ ».`,
    r`**Étape 1 — Relire la définition de l'intersection.**
$I \cap J$ est l'ensemble des réels qui appartiennent à la fois à $I$ et à $J$. Un réel $a$ appartient donc à $I \cap J$ si et seulement si $a \in I$ et $a \in J$.

**Étape 2 — Application aux bornes.**
Une borne incluse dans un seul des deux intervalles n'appartient pas à l'intersection : c'est le cas de $5$ pour $I = ]1\,;\,5]$ et $J = [3\,;\,5[$. La borne doit être incluse dans les deux.

**Étape 3 — Éliminer les distracteurs.**
A décrit la réunion au lieu de l'intersection ; C et D sont contraires à la définition. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « lorsque $a \in I$ et $a \in J$ ».`,
    r`**Étape 1 — Déterminer la réunion $I \cup J$.**
$I = [-5\,;\,2]$ et $J = [1\,;\,4]$. Ces intervalles se chevauchent sur $[1\,;\,2]$. Leur réunion est donc l'intervalle continu qui va de la plus petite borne, $-5$, à la plus grande borne, $4$, les deux étant incluses : $I \cup J = [-5\,;\,4]$.

**Étape 2 — Lister les entiers de $[-5\,;\,4]$.**
Ce sont $-5$, $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$ et $4$.

**Étape 3 — Compter.**
De $-5$ à $4$, il y a $4 - (-5) + 1 = 10$ entiers.

> **Conclusion.** Il y a $\boxed{10}$ entiers relatifs dans $I \cup J$.`,
  ],
  "2nde-reels-p10-s3": [
    r`**Étape 1 — Relire la définition de la valeur absolue.**
Pour tout réel $x$ : si $x \ge 0$, alors $\lvert x \rvert = x$ ; si $x < 0$, alors $\lvert x \rvert = -x$.

**Étape 2 — Appliquer au cas $x < 0$.**
Comme $x$ est strictement négatif, $-x$ est strictement positif et $\lvert x \rvert = -x$. Par exemple, pour $x = -5$, $\lvert -5 \rvert = 5 = -(-5)$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait une valeur absolue négative, ce qui est impossible. C et D ne correspondent pas à la définition : pour $x = -5$, $x^2 = 25$ et $\dfrac{1}{x} = -0{,}2$, alors que $\lvert x \rvert = 5$.

> **Conclusion.** La bonne réponse est la proposition B : « $-x$ ».`,
    r`**Étape 1 — Calculer chaque valeur absolue.**
$\lvert -7 \rvert = 7$ car $-7 < 0$, et $\lvert 3 \rvert = 3$ car $3 \ge 0$.

**Étape 2 — Additionner.**
$\lvert -7 \rvert + \lvert 3 \rvert = 7 + 3 = 10$.

**Étape 3 — Vérifier.**
La valeur absolue est toujours positive ou nulle : la somme de deux nombres positifs est bien positive. On ne confond pas avec $\lvert -7+3 \rvert = \lvert -4 \rvert = 4$, qui est une autre expression.

> **Conclusion.** On obtient $\lvert -7 \rvert + \lvert 3 \rvert = \boxed{10}$.`,
    r`**Étape 1 — Distinguer les deux cas.**
Si $x \ge 0$, alors $\lvert x \rvert = x \ge 0$. Si $x < 0$, alors $\lvert x \rvert = -x > 0$.

**Étape 2 — Conclure sur le signe.**
Dans les deux cas, $\lvert x \rvert \ge 0$ : la valeur absolue d'un réel est toujours positive ou nulle.

**Étape 3 — Remarquer le cas d'égalité à zéro.**
$\lvert x \rvert = 0$ équivaut à $x = 0$. Pour $x = -4$, $\lvert -4 \rvert = 4 > 0$ ; pour $x = 0$, $\lvert 0 \rvert = 0$. La réponse est donc oui.

> **Conclusion.** La réponse est « oui » : pour tout réel $x$, $\lvert x \rvert \ge 0$.`,
    r`**Étape 1 — Rappeler la formule de la distance.**
La distance entre deux réels $a$ et $b$ sur la droite numérique est $d(a\,;\,b) = \lvert b-a \rvert$.

**Étape 2 — Calculer.**
Ici $d(2\,;\,7) = \lvert 7-2 \rvert = \lvert 5 \rvert = 5$.

**Étape 3 — Éliminer les distracteurs.**
A est négatif, donc impossible pour une distance. C correspondrait à la distance entre $0$ et $9$, D à la somme $2+7$ ou à une erreur de calcul. Seule la valeur $5$ convient.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Calculer l'expression entre les barres.**
On commence par l'intérieur : $3 - 8 = -5$.

**Étape 2 — Appliquer la valeur absolue.**
Comme $-5 < 0$, $\lvert 3-8 \rvert = \lvert -5 \rvert = 5$.

**Étape 3 — Interpréter.**
C'est la distance entre les réels $3$ et $8$ : $d(3\,;\,8) = \lvert 8-3 \rvert = 5$. Le résultat est bien positif. On obtient le même nombre en calculant $d(8\,;\,3) = \lvert 3-8 \rvert = 5$ : la distance ne dépend pas de l'ordre des deux réels.

> **Conclusion.** On a $\lvert 3-8 \rvert = \boxed{5}$.`,
    r`**Étape 1 — Vérifier la règle du produit.**
Pour tous réels $x$ et $y$, la valeur absolue du produit est égale au produit des valeurs absolues : $\lvert x y \rvert = \lvert x \rvert \lvert y \rvert$.

**Étape 2 — Vérifier sur un exemple avec des signes.**
Prenons $x = -2$ et $y = 3$. Alors $\lvert x y \rvert = \lvert -6 \rvert = 6$, tandis que $\lvert x \rvert \lvert y \rvert = 2 \times 3 = 6$. L'égalité fonctionne aussi avec des signes contraires.

**Étape 3 — Éliminer les distracteurs.**
A donne $2+3 = 5 \neq 6$, B donne $-6$ négatif, C donne $\lvert -5 \rvert = 5$. Seule la proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $\lvert x \rvert \lvert y \rvert$ ».`,
    r`**Étape 1 — Calculer $x^2$.**
Pour $x = -4$, $x^2 = (-4)^2 = 16$.

**Étape 2 — Prendre la racine carrée.**
$\sqrt{x^2} = \sqrt{16} = 4$, car $\sqrt{16}$ est le nombre positif dont le carré vaut $16$.

**Étape 3 — Interpréter par la formule du cours.**
On sait que $\sqrt{x^2} = \lvert x \rvert$. Ici $\lvert -4 \rvert = 4$ : le résultat est bien $4$, et non $-4$.

> **Conclusion.** Pour $x = -4$, $\sqrt{x^2} = \boxed{4}$.`,
    r`**Étape 1 — Calculer séparément les deux membres.**
Pour $x = -3$ : $\sqrt{x^2} = \sqrt{(-3)^2} = \sqrt{9} = 3$. D'autre part $x = -3$.

**Étape 2 — Comparer.**
On a $3 \neq -3$, donc $\sqrt{x^2} \neq x$. L'égalité est fausse pour $x = -3$.

**Étape 3 — Énoncer la règle correcte.**
La formule générale est $\sqrt{x^2} = \lvert x \rvert$, qui vaut $x$ seulement lorsque $x \ge 0$. Pour $x < 0$, elle vaut $-x$.

> **Conclusion.** La réponse est « non » : pour $x = -3$, $\sqrt{x^2} = 3 \neq -3 = x$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : $\lvert x y \rvert = \lvert x \rvert \lvert y \rvert$ est la propriété de multiplicativité de la valeur absolue. Vraie.
- B : $x^2 \ge 0$, donc $\lvert x^2 \rvert = x^2$. Vraie.

**Étape 2 — Vérifier C.**
Le quotient a pour valeur absolue le quotient des valeurs absolues : $\left\lvert \dfrac{x}{y} \right\rvert = \dfrac{\lvert x \rvert}{\lvert y \rvert}$ pour $y \neq 0$. Vraie.

**Étape 3 — Réfuter D.**
Avec $x = 1$ et $y = -1$ : $\lvert x+y \rvert = 0$ tandis que $\lvert x \rvert + \lvert y \rvert = 2$. L'égalité est fausse en général ; seule l'inégalité $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$ est vraie. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x y \rvert = \lvert x \rvert \lvert y \rvert$ », la proposition B : « $\lvert x^2 \rvert = x^2$ » et la proposition C : « $\left\lvert \dfrac{x}{y} \right\rvert = \dfrac{\lvert x \rvert}{\lvert y \rvert}$ ».`,
    r`**Étape 1 — Utiliser l'équivalence du cours.**
Pour $r \ge 0$ : $\lvert x \rvert \le r \iff -r \le x \le r$. Ici $r = 3 \ge 0$, donc $\lvert x \rvert \le 3 \iff -3 \le x \le 3$.

**Étape 2 — Interpréter en termes de distance.**
$\lvert x \rvert = d(0\,;\,x)$ : les réels à une distance de $0$ inférieure ou égale à $3$ forment l'intervalle $[-3\,;\,3]$.

**Étape 3 — Éliminer les distracteurs.**
A et C ne donnent qu'une seule borne ; D correspond à $\lvert x \rvert \ge 3$. Seule B traduit correctement l'inégalité.

> **Conclusion.** La bonne réponse est la proposition B : « $-3 \le x \le 3$ ».`,
    r`**Étape 1 — Utiliser l'équivalence du cours.**
Pour $r \ge 0$ : $\lvert x \rvert \ge r \iff x \le -r$ ou $x \ge r$. Ici $r = 2$, donc $\lvert x \rvert \ge 2 \iff x \le -2$ ou $x \ge 2$.

**Étape 2 — Vérifier sur des exemples.**
$x = 3$ vérifie $\lvert 3 \rvert = 3 \ge 2$ et $3 \ge 2$ ; $x = -5$ vérifie $\lvert -5 \rvert = 5 \ge 2$ et $-5 \le -2$. En revanche $x = 0$ ne convient pas.

**Étape 3 — Éliminer les distracteurs.**
A correspond à $\lvert x \rvert \le 2$ ; B et D ne retiennent qu'une des deux parties de la solution. Seule C est complète.

> **Conclusion.** La bonne réponse est la proposition C : « $x \le -2$ ou $x \ge 2$ ».`,
    r`**Étape 1 — Appliquer la formule de la distance.**
$d(a\,;\,b) = \lvert b-a \rvert$. Avec $a = -3$ et $b = 4$ : $d(-3\,;\,4) = \lvert 4-(-3) \rvert$.

**Étape 2 — Calculer.**
$4-(-3) = 4+3 = 7$, donc $d(-3\,;\,4) = \lvert 7 \rvert = 7$.

**Étape 3 — Vérifier l'ordre.**
On aurait aussi pu écrire $\lvert -3-4 \rvert = \lvert -7 \rvert = 7$ : la distance est la même dans les deux sens.

> **Conclusion.** La distance est $d(-3\,;\,4) = \boxed{7}$.`,
    r`**Étape 1 — Déterminer le signe de $x-3$.**
On sait que $x \le 3$. En retranchant $3$ : $x - 3 \le 0$. L'expression entre les barres est donc négative ou nulle.

**Étape 2 — Appliquer la définition.**
Pour un réel $u \le 0$, $\lvert u \rvert = -u$. Avec $u = x-3$, on obtient $\lvert x-3 \rvert = -(x-3)$.

**Étape 3 — Développer et vérifier.**
$-(x-3) = -x+3$. Contrôle avec $x = 1 \le 3$ : $\lvert 1-3 \rvert = 2$ et $-1+3 = 2$. Avec $x = 3$ : $\lvert 0 \rvert = 0$ et $-3+3 = 0$.

> **Conclusion.** Pour $x \le 3$, $\lvert x-3 \rvert = \boxed{-x+3}$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : $\lvert x \rvert \ge 0$ pour tout réel $x$, par définition de la valeur absolue. Vraie.
- B : $\lvert x \rvert^2 = x^2$ : c'est la propriété du cours, car $\lvert x \rvert = x$ ou $\lvert x \rvert = -x$, et $(-x)^2 = x^2$. Vraie.

**Étape 2 — Réfuter C.**
Pour $x = -3$, $\sqrt{x^2} = \sqrt{9} = 3$, tandis que $x = -3$. La formule correcte est $\sqrt{x^2} = \lvert x \rvert$. C est fausse.

**Étape 3 — Vérifier D.**
C'est l'inégalité triangulaire : pour tous réels $x$ et $y$, $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$. Vraie.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout réel $x$, $\lvert x \rvert \ge 0$. », la proposition B : « Pour tout réel $x$, $\lvert x \rvert^2 = x^2$. » et la proposition D : « Pour tous réels $x$ et $y$, $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$. ».`,
    r`**Étape 1 — Traduire l'inégalité.**
Pour $r = 2 \ge 0$ : $\lvert x+1 \rvert \le 2 \iff -2 \le x+1 \le 2$.

**Étape 2 — Isoler $x$.**
En retranchant $1$ à chaque membre : $-2-1 \le x \le 2-1$, soit $-3 \le x \le 1$. L'ensemble des solutions est donc $[-3\,;\,1]$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 0$ : $\lvert 0+1 \rvert = 1 \le 2$, et $0 \in [-3\,;\,1]$. Les autres propositions donnent des intervalles décalés ou la solution de $\lvert x+1 \rvert \ge 2$ (proposition C). Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $-3 \le x \le 1$ ».`,
    r`**Étape 1 — Traduire l'inégalité.**
$\lvert 2x-3 \rvert \le 5 \iff -5 \le 2x-3 \le 5$.

**Étape 2 — Isoler $x$.**
En ajoutant $3$ : $-2 \le 2x \le 8$. En divisant par $2 > 0$ : $-1 \le x \le 4$.

**Étape 3 — Compter les entiers.**
Les entiers de $[-1\,;\,4]$ sont $-1$, $0$, $1$, $2$, $3$ et $4$, soit $4-(-1)+1 = 6$ entiers.

> **Conclusion.** Il y a $\boxed{6}$ entiers relatifs solutions de $\lvert 2x-3 \rvert \le 5$.`,
    r`**Étape 1 — Distinguer le cas d'égalité.**
L'inégalité triangulaire $\lvert x+y \rvert \le \lvert x \rvert + \lvert y \rvert$ devient une égalité lorsque $x$ et $y$ sont de même signe ou lorsque l'un des deux est nul, ce qui se résume par $xy \ge 0$.

**Étape 2 — Vérifier avec des exemples.**
Pour $x = 2$ et $y = 3$ : $\lvert 5 \rvert = 5 = 2+3$ et $xy = 6 > 0$. Pour $x = 0$ et $y = -4$ : $\lvert -4 \rvert = 4 = 0+4$ et $xy = 0$. Pour $x = 2$ et $y = -3$ : $\lvert -1 \rvert = 1 < 5$ et $xy = -6 < 0$.

**Étape 3 — Éliminer les distracteurs.**
B oublie le cas $xy = 0$ : $x = 0$, $y = 5$ donne l'égalité sans $xy > 0$. C est trop restrictif. D correspond au cas d'inégalité stricte. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $xy \ge 0$ ».`,
    r`**Étape 1 — Calculer le membre de gauche.**
$x + y = -2 + 5 = 3$, donc $\lvert x+y \rvert = \lvert 3 \rvert = 3$.

**Étape 2 — Calculer le membre de droite.**
$\lvert x \rvert + \lvert y \rvert = \lvert -2 \rvert + \lvert 5 \rvert = 2 + 5 = 7$.

**Étape 3 — Comparer.**
On a $3 \neq 7$, donc l'égalité n'a pas lieu. On a seulement $\lvert x+y \rvert < \lvert x \rvert + \lvert y \rvert$, car $x$ et $y$ sont de signes contraires : $xy = -10 < 0$.

> **Conclusion.** La réponse est « non » : $\lvert -2+5 \rvert = 3 \neq 7 = \lvert -2 \rvert + \lvert 5 \rvert$.`,
    r`**Étape 1 — Vérifier A.**
$\lvert -3+5 \rvert = \lvert 2 \rvert = 2$, tandis que $\lvert -3 \rvert + \lvert 5 \rvert = 3 + 5 = 8$. L'égalité est fausse : A ne convient pas.

**Étape 2 — Vérifier B et C.**
- B : $\lvert -3 \times 5 \rvert = \lvert -15 \rvert = 15$ et $\lvert -3 \rvert \times \lvert 5 \rvert = 3 \times 5 = 15$. Vraie.
- C : $d(2\,;\,5) = \lvert 5-2 \rvert = 3$ et $d(5\,;\,2) = \lvert 2-5 \rvert = 3$. Vraie.

**Étape 3 — Vérifier D.**
$d(-1\,;\,4) = \lvert 4-(-1) \rvert = \lvert 5 \rvert = 5$. Vraie.

> **Conclusion.** La bonne réponse est la proposition B : « $\lvert -3 \times 5 \rvert = \lvert -3 \rvert \times \lvert 5 \rvert$ », la proposition C : « $d(2\,;\,5) = d(5\,;\,2)$ » et la proposition D : « $d(-1\,;\,4) = \lvert 4-(-1) \rvert$ ».`,
    r`**Étape 1 — Étudier le signe de chaque expression.**
Pour $x \in [-2\,;\,2]$ : $x \le 2$ donc $x - 2 \le 0$, et $x \ge -2$ donc $x + 2 \ge 0$.

**Étape 2 — Retirer les valeurs absolues.**
Ainsi $\lvert x-2 \rvert = -(x-2) = 2-x$ et $\lvert x+2 \rvert = x+2$.

**Étape 3 — Additionner et vérifier.**
$\lvert x-2 \rvert + \lvert x+2 \rvert = (2-x) + (x+2) = 4$. Contrôle pour $x = 0$ : $\lvert -2 \rvert + \lvert 2 \rvert = 4$ ; pour $x = 2$ : $0 + 4 = 4$. L'expression est constante égale à $4$, ce qui élimine A, B et D.

> **Conclusion.** La bonne réponse est la proposition C : « $4$ ».`,
  ],
  "2nde-reels-p10-s4": [
    r`**Étape 1 — Écrire l'équation sous la forme $\lvert x-a \rvert = r$.**
On a $\lvert x-3 \rvert = 2$, de la forme $\lvert x-a \rvert = r$ avec $a = 3$ et $r = 2 > 0$.

**Étape 2 — Appliquer la règle du cours.**
Pour $r > 0$, l'équation $\lvert x-a \rvert = r$ a pour solutions $a-r$ et $a+r$. Ici $a-r = 3-2 = 1$ et $a+r = 3+2 = 5$.

**Étape 3 — Vérifier et éliminer.**
$\lvert 1-3 \rvert = \lvert -2 \rvert = 2$ et $\lvert 5-3 \rvert = \lvert 2 \rvert = 2$. A donne $-1$ qui ne convient pas : $\lvert -4 \rvert = 4$. C oublie une solution, D est faux pour la même raison. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\{1\,;\,5\}$ ».`,
    r`**Étape 1 — Reconnaître le cas $r = 0$.**
L'équation s'écrit $\lvert x-4 \rvert = 0$. Une valeur absolue est nulle si et seulement si le réel qu'elle encadre est nul.

**Étape 2 — Résoudre.**
Ainsi $x - 4 = 0$, c'est-à-dire $x = 4$. L'ensemble des solutions est le singleton $\{4\}$.

**Étape 3 — Vérifier.**
Pour $x = 4$ : $\lvert 4-4 \rvert = \lvert 0 \rvert = 0$. Aucun autre réel ne peut convenir car $\lvert x-4 \rvert > 0$ lorsque $x \neq 4$.

> **Conclusion.** La solution est $x = \boxed{4}$.`,
    r`**Étape 1 — Rappeler le signe d'une valeur absolue.**
Pour tout réel $x$, $\lvert x-2 \rvert \ge 0$ : une valeur absolue ne peut jamais être strictement négative.

**Étape 2 — Comparer avec le second membre.**
L'équation demande $\lvert x-2 \rvert = -3$, c'est-à-dire une valeur absolue égale à un nombre strictement négatif. C'est impossible.

**Étape 3 — Conclure.**
L'ensemble des solutions est l'ensemble vide : $S = \varnothing$. L'équation n'a aucune solution réelle.

> **Conclusion.** La réponse est « non » : $\lvert x-2 \rvert = -3$ n'a aucune solution.`,
    r`**Étape 1 — Identifier $a$ et $r$.**
$\lvert x+1 \rvert = 3$ s'écrit $\lvert x-(-1) \rvert = 3$, donc $a = -1$ et $r = 3 > 0$.

**Étape 2 — Calculer les deux solutions.**
$a - r = -1 - 3 = -4$ et $a + r = -1 + 3 = 2$. L'ensemble des solutions est donc $\{-4\,;\,2\}$.

**Étape 3 — Vérifier et éliminer.**
$\lvert -4+1 \rvert = \lvert -3 \rvert = 3$ et $\lvert 2+1 \rvert = \lvert 3 \rvert = 3$. A confond le signe de $a$ ; B oublie une solution ; D résout $\lvert x \rvert = 3$. Seule C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-4\,;\,2\}$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$\lvert x-1 \rvert \le 2$ équivaut à $-2 \le x-1 \le 2$, car $r = 2 \ge 0$. En ajoutant $1$ : $-1 \le x \le 3$.

**Étape 2 — Reconnaître l'intervalle.**
L'ensemble des solutions est donc $S = [-1\,;\,3]$, ce qui confirme l'énoncé. Les deux bornes sont incluses puisque les inégalités sont larges.

**Étape 3 — Identifier la borne supérieure.**
La borne supérieure de cet intervalle est le plus grand réel de $S$ : c'est $3$. La borne inférieure est $-1$.

> **Conclusion.** La borne supérieure est $\boxed{3}$.`,
    r`**Étape 1 — Appliquer l'équivalence du cours.**
Pour $r = 3 \ge 0$ : $\lvert x-2 \rvert \le 3 \iff -3 \le x-2 \le 3$.

**Étape 2 — Isoler $x$.**
En ajoutant $2$ à chaque membre : $-3+2 \le x \le 3+2$, soit $-1 \le x \le 5$. Donc $S = [-1\,;\,5]$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = -1$ : $\lvert -1-2 \rvert = 3 \le 3$, la borne est bien incluse ; de même pour $x = 5$. A est décalé, C exclut les bornes à tort, D correspond à $\lvert x-2 \rvert \ge 3$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $[-1\,;\,5]$ ».`,
    r`**Étape 1 — Résoudre l'inéquation.**
$\lvert x-5 \rvert < 2$ équivaut à $-2 < x-5 < 2$. En ajoutant $5$ : $3 < x < 7$. L'ensemble des solutions est donc l'intervalle ouvert $]3\,;\,7[$.

**Étape 2 — Lister les entiers solutions.**
Les entiers $x$ tels que $3 < x < 7$ sont $4$, $5$ et $6$. Les bornes $3$ et $7$ sont exclues car l'inégalité est stricte.

**Étape 3 — Compter.**
Il y a donc $3$ entiers solutions, ce qui est cohérent avec la longueur de l'intervalle et l'exclusion des deux bornes.

> **Conclusion.** Il y a $\boxed{3}$ entiers solutions de $\lvert x-5 \rvert < 2$.`,
    r`**Étape 1 — Résoudre l'inéquation.**
$\lvert x \rvert < 2$ équivaut à $-2 < x < 2$. L'ensemble des solutions est l'intervalle ouvert $]-2\,;\,2[$.

**Étape 2 — Tester le réel $2$.**
Pour $x = 2$, $\lvert x \rvert = \lvert 2 \rvert = 2$, et l'inégalité $2 < 2$ est fausse. Le réel $2$ est une borne exclue de l'intervalle.

**Étape 3 — Conclure.**
Donc $2 \notin S$ : la réponse est non. On a en revanche $2 \in [-2\,;\,2]$, qui est la solution de $\lvert x \rvert \le 2$.

> **Conclusion.** La réponse est « non » : $2$ n'appartient pas à l'ensemble des solutions de $\lvert x \rvert < 2$.`,
    r`**Étape 1 — Résoudre A et B.**
- A : $\lvert x-3 \rvert = 2$ donne $x = 3-2 = 1$ ou $x = 3+2 = 5$ : deux solutions distinctes. Vraie.
- B : $\lvert x+1 \rvert = 0$ donne $x+1 = 0$, soit $x = -1$ : une seule solution. Fausse.

**Étape 2 — Résoudre C.**
$\lvert x-4 \rvert = 5$ donne $x = 4-5 = -1$ ou $x = 4+5 = 9$ : deux solutions distinctes. Vraie.

**Étape 3 — Réfuter D.**
$\lvert x-2 \rvert = -1$ est impossible car une valeur absolue est toujours positive ou nulle : aucune solution. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x-3 \rvert = 2$ » et la proposition C : « $\lvert x-4 \rvert = 5$ ».`,
    r`**Étape 1 — Utiliser l'équivalence du cours.**
Pour $r = 1 > 0$ : $\lvert x-3 \rvert \ge 1 \iff x-3 \le -1$ ou $x-3 \ge 1$.

**Étape 2 — Résoudre les deux inéquations.**
$x-3 \le -1$ donne $x \le 2$ ; $x-3 \ge 1$ donne $x \ge 4$. L'ensemble des solutions est donc $]-\infty\,;\,2] \cup [4\,;\,+\infty[$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 2$ : $\lvert 2-3 \rvert = 1 \ge 1$, borne incluse ; pour $x = 4$ : $\lvert 4-3 \rvert = 1 \ge 1$, incluse aussi. B et D correspondent à $\lvert x-3 \rvert \le 1$, C exclut les bornes à tort. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $]-\infty\,;\,2] \cup [4\,;\,+\infty[$ ».`,
    r`**Étape 1 — Séparer selon le signe de $2x-3$.**
L'équation $\lvert 2x-3 \rvert = 5$ équivaut à $2x-3 = 5$ ou $2x-3 = -5$, car la valeur absolue d'un réel vaut $5$ si ce réel vaut $5$ ou $-5$.

**Étape 2 — Résoudre chaque équation.**
- $2x-3 = 5$ donne $2x = 8$, soit $x = 4$.
- $2x-3 = -5$ donne $2x = -2$, soit $x = -1$.

**Étape 3 — Vérifier et éliminer.**
$\lvert 2 \times 4 - 3 \rvert = \lvert 5 \rvert = 5$ et $\lvert 2 \times (-1) - 3 \rvert = \lvert -5 \rvert = 5$. A inverse les signes, B oublie une solution, D divise mal par $2$. Seule C donne $\{-1\,;\,4\}$.

> **Conclusion.** La bonne réponse est la proposition C : « $\{-1\,;\,4\}$ ».`,
    r`**Étape 1 — Appliquer l'équivalence pour $\lvert x-2 \rvert \ge 4$.**
Pour $r = 4 > 0$ : $\lvert x-2 \rvert \ge 4 \iff x-2 \le -4$ ou $x-2 \ge 4$. En ajoutant $2$ : $x \le -2$ ou $x \ge 6$.

**Étape 2 — Identifier les bornes.**
L'ensemble des solutions est $]-\infty\,;\,-2] \cup [6\,;\,+\infty[$. On lit $a = -2$ et $b = 6$.

**Étape 3 — Calculer la somme.**
$a + b = -2 + 6 = 4$. Contrôle : $x = 0$ ne convient pas car $\lvert -2 \rvert = 2 < 4$, et $x = 6$ convient car $\lvert 4 \rvert = 4 \ge 4$.

> **Conclusion.** On a $a+b = \boxed{4}$.`,
    r`**Étape 1 — Résoudre $\lvert x-1 \rvert \le 0$.**
Une valeur absolue est toujours positive ou nulle. L'inégalité $\lvert x-1 \rvert \le 0$ impose donc $\lvert x-1 \rvert = 0$.

**Étape 2 — Trouver la solution.**
$\lvert x-1 \rvert = 0$ équivaut à $x - 1 = 0$, soit $x = 1$. L'ensemble des solutions est le singleton $\{1\}$.

**Étape 3 — Conclure.**
Cet ensemble est bien réduit à un seul nombre, $1$. Pour tout autre réel $x$, $\lvert x-1 \rvert > 0$ et l'inégalité est fausse.

> **Conclusion.** La réponse est « oui » : $S = \{1\}$ est réduit à un seul nombre.`,
    r`**Étape 1 — Résoudre la première inéquation.**
$\lvert x-1 \rvert \ge 2 \iff x-1 \le -2$ ou $x-1 \ge 2$, soit $x \le -1$ ou $x \ge 3$. L'ensemble des solutions est $]-\infty\,;\,-1] \cup [3\,;\,+\infty[$. Vraie.

**Étape 2 — Vérifier la deuxième.**
$\lvert 1-x \rvert = \lvert -(x-1) \rvert = \lvert x-1 \rvert$, car deux réels opposés ont la même valeur absolue. L'inéquation $\lvert 1-x \rvert \ge 2$ a donc le même ensemble de solutions. Vraie.

**Étape 3 — Réfuter les deux dernières.**
- C : l'inégalité stricte $\lvert x-1 \rvert > 2$ exclut les bornes $-1$ et $3$, ce qui donne $]-\infty\,;\,-1[ \cup ]3\,;\,+\infty[$. Fausse.
- D : $\lvert x+1 \rvert \ge 2$ est centré en $-1$ et donne $x \le -3$ ou $x \ge 1$. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x-1 \rvert \ge 2$ » et la proposition B : « $\lvert 1-x \rvert \ge 2$ ».`,
    r`**Étape 1 — Traduire l'inégalité stricte.**
Pour $r = 4 > 0$ : $\lvert x+2 \rvert < 4 \iff -4 < x+2 < 4$.

**Étape 2 — Isoler $x$.**
En retranchant $2$ à chaque membre : $-4-2 < x < 4-2$, soit $-6 < x < 2$. L'ensemble des solutions est donc l'intervalle ouvert $]-6\,;\,2[$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 0$ : $\lvert 2 \rvert = 2 < 4$, et $0 \in ]-6\,;\,2[$. A inclut les bornes à tort, B est centré sur $-2$, C correspond à $\lvert x+2 \rvert > 4$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $]-6\,;\,2[$ ».`,
    r`**Étape 1 — Résoudre $\lvert 2x-1 \rvert = \lvert x+4 \rvert$.**
Deux réels ont la même valeur absolue si et seulement s'ils sont égaux ou opposés. Donc $2x-1 = x+4$ ou $2x-1 = -(x+4)$.

**Étape 2 — Calculer les deux solutions.**
- $2x-1 = x+4$ donne $x = 5$.
- $2x-1 = -x-4$ donne $3x = -3$, soit $x = -1$.

**Étape 3 — Vérifier et comparer.**
Pour $x = 5$ : $\lvert 9 \rvert = 9$ et $\lvert 9 \rvert = 9$. Pour $x = -1$ : $\lvert -3 \rvert = 3$ et $\lvert 3 \rvert = 3$. Les deux solutions sont $-1$ et $5$ ; la plus grande est $5$.

> **Conclusion.** La plus grande solution est $\boxed{5}$.`,
    r`**Étape 1 — Élever au carré.**
Les deux membres sont positifs ou nuls. Pour $u, v \ge 0$, on a $\lvert u \rvert \le \lvert v \rvert \iff u^2 \le v^2$. Ainsi $\lvert x-2 \rvert \le \lvert x+4 \rvert \iff (x-2)^2 \le (x+4)^2$.

**Étape 2 — Développer et réduire.**
$x^2 - 4x + 4 \le x^2 + 8x + 16$. Les $x^2$ s'annulent : $-4x + 4 \le 8x + 16$, d'où $-12x \le 12$, soit $x \ge -1$. L'ensemble des solutions est $[-1\,;\,+\infty[$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = -1$ : $\lvert -3 \rvert = 3$ et $\lvert 3 \rvert = 3$, la borne est incluse. Pour $x = 0$ : $2 \le 4$. A et D sont des demi-droites opposées, B commence à $2$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $[-1\,;\,+\infty[$ ».`,
    r`**Étape 1 — Conditionner par le signe du second membre.**
Le membre de gauche $\lvert x-3 \rvert$ est positif ou nul. L'équation $\lvert x-3 \rvert = 2x$ impose donc $2x \ge 0$, c'est-à-dire $x \ge 0$.

**Étape 2 — Résoudre les deux cas.**
Pour $x \ge 0$ : $x-3 = 2x$ donne $x = -3$, rejeté car $x < 0$ ; $x-3 = -2x$ donne $3x = 3$, soit $x = 1$, qui vérifie bien $x \ge 0$.

**Étape 3 — Vérifier.**
Pour $x = 1$ : $\lvert 1-3 \rvert = 2$ et $2x = 2$. Pour $x = -3$ : $\lvert -6 \rvert = 6 \neq -6 = 2x$. Il y a donc exactement une solution, $x = 1$.

> **Conclusion.** La réponse est « oui » : l'équation admet exactement une solution, $x = 1$.`,
    r`**Étape 1 — Vérifier A et C.**
- A : $\lvert x-2 \rvert = 4$ donne $x - 2 = 4$ ou $x - 2 = -4$, soit $x = 6$ ou $x = -2$. L'ensemble des solutions est $\{-2\,;\,6\}$. Vraie.
- C : $\lvert 2-x \rvert = \lvert x-2 \rvert$, donc l'équation a le même ensemble de solutions. Vraie.

**Étape 2 — Réfuter B.**
$\lvert x+2 \rvert = 8$ donne $x+2 = 8$ ou $x+2 = -8$, soit $x = 6$ ou $x = -10$. L'ensemble est $\{-10\,;\,6\}$, différent de $\{-2\,;\,6\}$. Fausse.

**Étape 3 — Réfuter D.**
$\lvert x-2 \rvert = -4$ est impossible car une valeur absolue est positive ou nulle. L'ensemble des solutions est vide. Fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x-2 \rvert = 4$ » et la proposition C : « $\lvert 2-x \rvert = 4$ ».`,
    r`**Étape 1 — Étudier le signe du second membre.**
L'inéquation $\lvert x-3 \rvert < x+1$ impose $x+1 > 0$, car le membre de gauche est positif ou nul. On doit donc avoir $x > -1$, et alors $x+1 > 0$.

**Étape 2 — Traduire l'inégalité.**
Pour $x > -1$ : $\lvert x-3 \rvert < x+1 \iff -(x+1) < x-3 < x+1$.
- À gauche : $-x-1 < x-3 \iff 2 < 2x \iff x > 1$.
- À droite : $x-3 < x+1 \iff -3 < 1$, toujours vraie.

**Étape 3 — Combiner et conclure.**
Les conditions $x > -1$ et $x > 1$ donnent $x > 1$. L'ensemble des solutions est $]1\,;\,+\infty[$, donc $a = 1$. Contrôle : $x = 2$ donne $1 < 3$ ; $x = 0$ donne $3 < 1$, faux.

> **Conclusion.** On a $a = \boxed{1}$.`,
  ],
  "2nde-reels-p10-s5": [
    r`**Étape 1 — Relire la définition de la racine carrée.**
Pour $a \ge 0$, $\sqrt a$ est l'unique réel positif ou nul dont le carré vaut $a$.

**Étape 2 — En déduire le signe.**
Par définition, $\sqrt a \ge 0$ : le nombre $\sqrt a$ est donc positif ou nul. Il n'est jamais strictement négatif. Pour $a = 0$, $\sqrt 0 = 0$ ; pour $a > 0$, $\sqrt a > 0$.

**Étape 3 — Éliminer les distracteurs.**
A est faux pour $a = 0$. C est faux car $\sqrt a \ge 0$. D est faux car le signe est toujours connu. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « positif ou nul ».`,
    r`**Étape 1 — Calculer chaque racine.**
$\sqrt{49} = 7$ car $7 \ge 0$ et $7^2 = 49$. De même, $\sqrt{16} = 4$ car $4^2 = 16$.

**Étape 2 — Additionner.**
$\sqrt{49}+\sqrt{16} = 7+4 = 11$.

**Étape 3 — Vérifier l'erreur à éviter.**
Il ne faut pas écrire $\sqrt{49}+\sqrt{16} = \sqrt{65}$ : la racine carrée ne se répartit pas sur une somme. En effet $\sqrt{65}$ est compris entre $8$ et $9$, alors que le résultat exact est $11$.

> **Conclusion.** On a $\sqrt{49}+\sqrt{16} = \boxed{11}$.`,
    r`**Étape 1 — Rappeler le domaine d'existence.**
La racine carrée $\sqrt a$ n'est définie dans $\mathbb{R}$ que pour $a \ge 0$, car le carré d'un réel est toujours positif ou nul.

**Étape 2 — Appliquer à $a = -4$.**
Ici $a = -4 < 0$. Aucun réel $x$ ne vérifie $x^2 = -4$, puisque $x^2 \ge 0$.

**Étape 3 — Conclure.**
L'expression $\sqrt{-4}$ n'existe pas dans $\mathbb{R}$ : la réponse est non.

> **Conclusion.** La réponse est « non » : $\sqrt{-4}$ n'existe pas dans $\mathbb{R}$.`,
    r`**Étape 1 — Utiliser la définition de la racine carrée.**
Pour $a \ge 0$, on a $(\sqrt a)^2 = a$. Ici $a = 5 \ge 0$.

**Étape 2 — Appliquer la formule.**
$(\sqrt{5})^2 = 5$. On peut aussi vérifier : $\sqrt{5}$ est le nombre positif dont le carré vaut $5$, donc son carré est $5$.

**Étape 3 — Éliminer les distracteurs.**
A donnerait le carré du carré, B correspondrait à $2 \times 5$, D confond $\sqrt 5$ avec son carré. Seule la proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $5$ ».`,
    r`**Étape 1 — Utiliser la définition.**
Pour $a \ge 0$, $\sqrt a$ est l'unique réel positif ou nul dont le carré vaut $a$. Ici $a = 0$.

**Étape 2 — Chercher le réel $x \ge 0$ tel que $x^2 = 0$.**
Le seul réel dont le carré est nul est $0$ : en effet, si $x \neq 0$, alors $x^2 > 0$. Donc $\sqrt 0 = 0$.

**Étape 3 — Vérifier.**
$0 \ge 0$ et $0^2 = 0$ : la définition est bien satisfaite. La racine carrée de $0$ est bien définie et vaut $0$.

> **Conclusion.** On a $\sqrt{0} = \boxed{0}$.`,
    r`**Étape 1 — Utiliser la règle du produit.**
Pour $a \ge 0$ et $b \ge 0$, $\sqrt{ab} = \sqrt a \sqrt b$. Avec $a = 12$ et $b = 3$, on obtient $\sqrt{12} \times \sqrt{3} = \sqrt{12 \times 3}$.

**Étape 2 — Calculer sous la racine.**
$12 \times 3 = 36$, donc $\sqrt{12} \times \sqrt{3} = \sqrt{36} = 6$.

**Étape 3 — Éliminer les distracteurs.**
B est le carré du résultat, C et D sont des simplifications incorrectes. La bonne réponse est A. On vérifie que $\sqrt{12} \approx 3{,}46$ et $\sqrt 3 \approx 1{,}73$, dont le produit est proche de $6$.

> **Conclusion.** La bonne réponse est la proposition A : « $6$ ».`,
    r`**Étape 1 — Regrouper sous une seule racine.**
Pour $a \ge 0$ et $b \ge 0$, $\sqrt a \times \sqrt b = \sqrt{ab}$. Ici $a = 18$ et $b = 2$, donc $\sqrt{18}\times\sqrt{2} = \sqrt{18 \times 2}$.

**Étape 2 — Calculer.**
$18 \times 2 = 36$, donc $\sqrt{18}\times\sqrt{2} = \sqrt{36} = 6$.

**Étape 3 — Contrôler par les formes simplifiées.**
$\sqrt{18} = 3\sqrt 2$ et $\sqrt 2$ reste inchangé. Le produit vaut $3\sqrt 2 \times \sqrt 2 = 3 \times 2 = 6$, ce qui confirme le résultat.

> **Conclusion.** On a $\sqrt{18}\times\sqrt{2} = \boxed{6}$.`,
    r`**Étape 1 — Donner un ordre de grandeur.**
$\sqrt 2 \approx 1{,}414$ et $\sqrt 3 \approx 1{,}732$, donc $\sqrt 2+\sqrt 3 \approx 3{,}146$.

**Étape 2 — Comparer avec $\sqrt 5$.**
$\sqrt 5 \approx 2{,}236$, ce qui est très différent de $3{,}146$. L'égalité est donc fausse.

**Étape 3 — Justifier par le carré.**
$(\sqrt 2+\sqrt 3)^2 = 2+2\sqrt 6+3 = 5+2\sqrt 6 > 5 = (\sqrt 5)^2$. Comme les deux membres sont positifs, $\sqrt 2+\sqrt 3 > \sqrt 5$, donc il n'y a pas égalité.

> **Conclusion.** La réponse est « non » : $\sqrt 2+\sqrt 3 \approx 3{,}146 \neq 2{,}236 \approx \sqrt 5$.`,
    r`**Étape 1 — Utiliser la règle du quotient.**
Pour $a \ge 0$ et $b > 0$, $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt a}{\sqrt b}$. Ici $a = 9$ et $b = 16$.

**Étape 2 — Calculer.**
$\sqrt{\dfrac{9}{16}} = \dfrac{\sqrt 9}{\sqrt{16}} = \dfrac{3}{4}$.

**Étape 3 — Vérifier et éliminer.**
$\left(\dfrac{3}{4}\right)^2 = \dfrac{9}{16}$, donc le résultat est cohérent. A donne le nombre sous la racine, C divise par $8$ au lieu de $4$, D donne le carré de la fraction. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{3}{4}$ ».`,
    r`**Étape 1 — Vérifier A.**
Si $a \ge 0$, alors $\lvert a \rvert = a$, donc $\sqrt{a^2} = \lvert a \rvert = a$. Vraie.

**Étape 2 — Réfuter B.**
Prenons $a = -3$ : $\sqrt{(-3)^2} = \sqrt 9 = 3$, alors que $a = -3$. L'égalité est fausse pour les réels négatifs.

**Étape 3 — Vérifier C et D.**
- C : pour $a, b \ge 0$, $\sqrt{ab} = \sqrt a \sqrt b$. Vraie.
- D : pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$. Vraie, car $\sqrt{a^2} \ge 0$ et $(\sqrt{a^2})^2 = a^2 = \lvert a \rvert^2$.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{a^2}=a$ pour $a \ge 0$ », la proposition C : « $\sqrt{ab}=\sqrt a\sqrt b$ pour $a \ge 0$ et $b \ge 0$ » et la proposition D : « $\sqrt{a^2}=\lvert a \rvert$ pour tout réel $a$ ».`,
    r`**Étape 1 — Appliquer la formule $\sqrt{a^2}=\lvert a \rvert$.**
Pour tout réel $a$, $\sqrt{a^2} = \lvert a \rvert$. Ici $a = -7$, donc $\sqrt{(-7)^2} = \lvert -7 \rvert$.

**Étape 2 — Calculer.**
$\lvert -7 \rvert = 7$, donc $\sqrt{(-7)^2} = 7$.

**Étape 3 — Éliminer les distracteurs.**
A est faux car une racine carrée est positive ou nulle. C oublie la racine : $(-7)^2 = 49$ et $\sqrt{49} = 7$. D est faux car $\sqrt{a^2}$ est un nombre unique, positif. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $7$ ».`,
    r`**Étape 1 — Calculer chaque terme.**
$\sqrt{(-5)^2} = \lvert -5 \rvert = 5$, car $(-5)^2 = 25$ et $\sqrt{25} = 5$. De même, $\sqrt{3^2} = \lvert 3 \rvert = 3$.

**Étape 2 — Additionner.**
$5 + 3 = 8$.

**Étape 3 — Vérifier.**
Sans la valeur absolue, on aurait pu écrire à tort $-5 + 3 = -2$, ce qui est impossible pour une somme de racines carrées. Le résultat positif $8$ est correct.

> **Conclusion.** On a $\sqrt{(-5)^2}+\sqrt{3^2} = \boxed{8}$.`,
    r`**Étape 1 — Simplifier chaque racine.**
$\sqrt{50} = \sqrt{25 \times 2} = \sqrt{25}\sqrt 2 = 5\sqrt 2$. De même, $\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt 2$.

**Étape 2 — Additionner.**
$\sqrt{50}+\sqrt{18} = 5\sqrt 2 + 3\sqrt 2 = 8\sqrt 2$.

**Étape 3 — Éliminer les distracteurs.**
A et B sont des erreurs de simplification ou d'addition ; C consiste à additionner les nombres sous la racine, ce qui est faux car $\sqrt{50}+\sqrt{18} \approx 7{,}07+4{,}24 = 11{,}31$ tandis que $\sqrt{68} \approx 8{,}25$. Seule D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $8\sqrt{2}$ ».`,
    r`**Étape 1 — Multiplier par $\sqrt a$.**
Pour $a > 0$, $\sqrt a > 0$ donc $\sqrt a \neq 0$. On peut multiplier le numérateur et le dénominateur par $\sqrt a$ sans changer la valeur de la fraction.

**Étape 2 — Simplifier.**
$\dfrac{1}{\sqrt a} = \dfrac{1 \times \sqrt a}{\sqrt a \times \sqrt a} = \dfrac{\sqrt a}{a}$, car $(\sqrt a)^2 = a$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 4$ : $\dfrac{1}{\sqrt 4} = \dfrac{1}{2}$ et $\dfrac{\sqrt 4}{4} = \dfrac{2}{4} = \dfrac{1}{2}$. L'égalité est donc vraie.

> **Conclusion.** La réponse est « oui » : pour $a>0$, $\dfrac{1}{\sqrt a}=\dfrac{\sqrt a}{a}$.`,
    r`**Étape 1 — Encadrer $\sqrt{50}$ par deux entiers.**
On cherche les carrés parfaits voisins de $50$ : $7^2 = 49$ et $8^2 = 64$. Comme $49 \le 50 < 64$ et que la fonction racine carrée est croissante sur $[0\,;\,+\infty[$, on obtient $7 \le \sqrt{50} < 8$.

**Étape 2 — Lire la partie entière.**
Le seul entier compris entre $\sqrt{50}$ et $\sqrt{50}+1$ est $7$ : la partie entière de $\sqrt{50}$ est $7$.

**Étape 3 — Préciser.**
En fait $\sqrt{50} = 5\sqrt 2 \approx 7{,}071$, ce qui confirme que la partie entière est bien $7$ et non $8$.

> **Conclusion.** La partie entière de $\sqrt{50}$ est $\boxed{7}$.`,
    r`**Étape 1 — Reconnaître $\sqrt{u^2}=\lvert u \rvert$.**
Pour tout réel $u$, $\sqrt{u^2} = \lvert u \rvert$. Donc $\sqrt{(3-\sqrt 5)^2} = \lvert 3-\sqrt 5 \rvert$ et $\sqrt{(2-\sqrt 5)^2} = \lvert 2-\sqrt 5 \rvert$.

**Étape 2 — Déterminer les signes.**
Comme $3^2 = 9 > 5$, on a $3 > \sqrt 5$, donc $3-\sqrt 5 > 0$. Comme $2^2 = 4 < 5$, on a $2 < \sqrt 5$, donc $2-\sqrt 5 < 0$.

**Étape 3 — Calculer la somme.**
Ainsi $\lvert 3-\sqrt 5 \rvert = 3-\sqrt 5$ et $\lvert 2-\sqrt 5 \rvert = \sqrt 5-2$. La somme vaut $3-\sqrt 5+\sqrt 5-2 = 1$.

> **Conclusion.** On obtient $\boxed{1}$.`,
    r`**Étape 1 — Utiliser $\sqrt{u^2}=\lvert u \rvert$.**
Pour tout réel $x$, $\sqrt{(x-3)^2} = \lvert x-3 \rvert$. Il faut ensuite déterminer le signe de $x-3$.

**Étape 2 — Appliquer la condition $x \le 3$.**
Si $x \le 3$, alors $x-3 \le 0$. Pour un réel négatif ou nul, la valeur absolue est son opposé : $\lvert x-3 \rvert = -(x-3)$.

**Étape 3 — Développer et vérifier.**
$-(x-3) = -x+3$. Contrôle pour $x = 1$ : $\sqrt{(1-3)^2} = \sqrt 4 = 2$ et $-1+3 = 2$. Pour $x = 3$ : $0 = 0$. L'expression simplifiée est donc $-x+3$.

> **Conclusion.** Pour $x \le 3$, $\sqrt{(x-3)^2} = \boxed{-x+3}$.`,
    r`**Étape 1 — Élever au carré les deux membres.**
Pour $a, b \ge 0$, les deux membres $\sqrt{a+b}$ et $\sqrt a+\sqrt b$ sont positifs ou nuls. Ils sont égaux si et seulement si leurs carrés sont égaux.

**Étape 2 — Calculer les carrés.**
$(\sqrt{a+b})^2 = a+b$ et $(\sqrt a+\sqrt b)^2 = a+2\sqrt{ab}+b$. L'égalité des carrés équivaut à $2\sqrt{ab} = 0$, soit $ab = 0$.

**Étape 3 — Conclure et éliminer.**
Ainsi l'égalité a lieu lorsque $ab = 0$ (l'un des deux au moins est nul), et non pour $a=b$ si $a=b=1$ : $\sqrt 2 \neq 2$. B et D sont faux, A est faux car $\sqrt 2+\sqrt 3 \neq \sqrt 5$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « lorsque $ab=0$ ».`,
    r`**Étape 1 — Vérifier A.**
Pour $a, b \ge 0$, $\sqrt{ab} = \sqrt a \sqrt b$ est la règle du produit des racines carrées. Vraie.

**Étape 2 — Vérifier B et D.**
- B : comme $\sqrt{ab} \ge 0$, on a $a+b \le a+b+2\sqrt{ab}$, donc $\sqrt{a+b} \le \sqrt a+\sqrt b$. Vraie.
- D : la fonction racine carrée est croissante sur $[0\,;\,+\infty[$ : si $0 \le a \le b$, alors $\sqrt a \le \sqrt b$. Vraie.

**Étape 3 — Réfuter C.**
Avec $a = b = 1$ : $\sqrt{a^2+b^2} = \sqrt 2 \neq 2 = a+b$. C est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $\sqrt{ab}=\sqrt a\sqrt b$ », la proposition B : « $\sqrt{a+b} \le \sqrt a+\sqrt b$ » et la proposition D : « si $a \le b$, alors $\sqrt a \le \sqrt b$ ».`,
    r`**Étape 1 — Développer $(2+\sqrt b)^2$.**
$(2+\sqrt b)^2 = 2^2+2 \times 2\sqrt b+(\sqrt b)^2 = 4+4\sqrt b+b = (4+b)+4\sqrt b$.

**Étape 2 — Identifier avec $7+4\sqrt 3$.**
On veut $4+b = 7$ et $\sqrt b = \sqrt 3$, ce qui donne $b = 3$. Alors $(2+\sqrt 3)^2 = 7+4\sqrt 3$.

**Étape 3 — Vérifier la positivité.**
Comme $2+\sqrt 3 > 0$, on a bien $\sqrt{7+4\sqrt 3} = 2+\sqrt 3$, donc $b = 3$. Contrôle numérique : $7+4\sqrt 3 \approx 13{,}928$ et $2+\sqrt 3 \approx 3{,}732$, dont le carré vaut environ $13{,}928$.

> **Conclusion.** On a $b = \boxed{3}$.`,
  ],
  "2nde-reels-p10-s6": [
    r`**Étape 1 — Relire la règle d'addition des encadrements.**
Si $a \le x \le b$ et $c \le y \le d$, alors $a+c \le x+y \le b+d$ : on additionne membre à membre des inégalités de même sens.

**Étape 2 — Appliquer avec les bornes.**
Ici $a = 1$, $b = 4$, $c = 2$, $d = 5$. Donc $1+2 \le x+y \le 4+5$, soit $3 \le x+y \le 9$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 1$, $y = 2$, $x+y = 3$ ; pour $x = 4$, $y = 5$, $x+y = 9$. B et C majorent à tort par un produit, D minore à tort par $4$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $3 \le x+y \le 9$ ».`,
    r`**Étape 1 — Lire l'encadrement.**
L'énoncé donne $3 \le x \le 7$ : tout réel $x$ considéré est compris entre $3$ et $7$.

**Étape 2 — Identifier un majorant.**
Comme $x \le 7$, le réel $7$ est un majorant de $x$. Il est atteint lorsque $x = 7$, valeur autorisée par l'inégalité large.

**Étape 3 — Montrer qu'il est le plus petit.**
Tout réel $M < 7$ ne peut pas majorer $x$ : pour $x = 7$, on a $7 > M$. Le plus petit majorant est donc bien $7$.

> **Conclusion.** Le plus petit majorant est $\boxed{7}$.`,
    r`**Étape 1 — Utiliser la règle de l'inverse.**
Pour des réels strictement positifs, passer à l'inverse renverse l'ordre : si $0 < a \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{a}$.

**Étape 2 — Appliquer à $x \le 8$.**
On sait $0 < x \le 8$, donc $x$ et $8$ sont strictement positifs. En prenant les inverses : $\dfrac{1}{8} \le \dfrac{1}{x}$.

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 4$ : $\dfrac{1}{x} = 0{,}25$ et $\dfrac{1}{8} = 0{,}125$, et on a bien $0{,}25 \ge 0{,}125$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : si $0 < x \le 8$, alors $\dfrac{1}{x} \ge \dfrac{1}{8}$.`,
    r`**Étape 1 — Additionner les encadrements.**
On a $0 \le x \le 2$ et $1 \le y \le 3$. En additionnant membre à membre : $0+1 \le x+y \le 2+3$.

**Étape 2 — Simplifier.**
On obtient $1 \le x+y \le 5$.

**Étape 3 — Éliminer les distracteurs.**
A minore à tort par $2$ ; B et D majorent à tort par $6$ au lieu de $2+3 = 5$. Seule C donne le bon encadrement. Contrôle : pour $x = 0$, $y = 1$, $x+y = 1$ ; pour $x = 2$, $y = 3$, $x+y = 5$.

> **Conclusion.** La bonne réponse est la proposition C : « $1 \le x+y \le 5$ ».`,
    r`**Étape 1 — Utiliser la règle du produit pour des réels positifs.**
Si $0 \le a \le x \le b$ et $0 \le c \le y \le d$, alors $ac \le xy \le bd$. Ici $x \ge 2$ et $y \ge 3$ sont positifs.

**Étape 2 — Appliquer avec les bornes.**
La borne inférieure du produit est $2 \times 3 = 6$ et la borne supérieure est $5 \times 4 = 20$. Donc $6 \le xy \le 20$.

**Étape 3 — Identifier le majorant.**
Le plus petit majorant de $xy$ est la borne supérieure $20$, atteinte pour $x = 5$ et $y = 4$.

> **Conclusion.** Le plus petit majorant de $xy$ est $\boxed{20}$.`,
    r`**Étape 1 — Vérifier les hypothèses de positivité.**
On a $0 \le x \le 3$ et $0 \le y \le 4$ : les quatre bornes sont positives ou nulles. La règle du produit s'applique : $0 \times 0 \le xy \le 3 \times 4$.

**Étape 2 — Simplifier.**
On obtient $0 \le xy \le 12$.

**Étape 3 — Éliminer les distracteurs.**
A majore à tort par $7$ au lieu de $3 \times 4 = 12$. C donne un encadrement inversé sans rapport avec les bornes. D exclut à tort les bornes $0$ et $12$, qui sont atteintes (par exemple $x = 0, y = 0$ et $x = 3, y = 4$). Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $0 \le xy \le 12$ ».`,
    r`**Étape 1 — Appliquer la règle de l'inverse.**
Pour $0 < a \le x \le b$, on a $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$. Ici $a = 2$ et $b = 5$, donc $\dfrac{1}{5} \le \dfrac{1}{x} \le \dfrac{1}{2}$.

**Étape 2 — Identifier le majorant.**
Le plus petit majorant de $\dfrac{1}{x}$ est donc $\dfrac{1}{2} = 0{,}5$, valeur atteinte pour $x = 2$.

**Étape 3 — Vérifier.**
Pour $x = 5$, $\dfrac{1}{x} = 0{,}2 \le 0{,}5$ ; pour $x = 3$, $\dfrac{1}{x} \approx 0{,}33 \le 0{,}5$. Le majorant $0{,}5$ convient et ne peut pas être abaissé.

> **Conclusion.** Le plus petit majorant est $\boxed{0.5}$.`,
    r`**Étape 1 — Comparer les inverses.**
On sait $0 < a \le x \le b$. Les réels $a$, $x$ et $b$ sont strictement positifs, donc leurs inverses existent et sont strictement positifs.

**Étape 2 — Appliquer le renversement de l'ordre.**
De $a \le x$, on tire $\dfrac{1}{x} \le \dfrac{1}{a}$. De $x \le b$, on tire $\dfrac{1}{b} \le \dfrac{1}{x}$. En réunissant les deux : $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$.

**Étape 3 — Vérifier sur un exemple.**
Avec $a = 2$, $b = 8$ et $x = 4$ : $\dfrac{1}{8} = 0{,}125 \le 0{,}25 = \dfrac{1}{4} \le 0{,}5 = \dfrac{1}{2}$. La double inégalité est vérifiée.

> **Conclusion.** La réponse est « oui » : si $0 < a \le x \le b$, alors $\dfrac{1}{b} \le \dfrac{1}{x} \le \dfrac{1}{a}$.`,
    r`**Étape 1 — Utiliser l'équivalence du cours.**
Pour $M \ge 0$ : $x^2 \le M^2 \iff \lvert x \rvert \le M \iff -M \le x \le M$. Ici $9 = 3^2$ avec $3 \ge 0$.

**Étape 2 — Appliquer.**
$x^2 \le 9 \iff \lvert x \rvert \le 3 \iff -3 \le x \le 3$.

**Étape 3 — Éliminer les distracteurs.**
A oublie les réels négatifs : $x = -4$ donne $x \le 3$ mais $x^2 = 16 > 9$. B correspond à $x^2 \ge 9$. C oublie aussi les négatifs. Seule D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $-3 \le x \le 3$ ».`,
    r`**Étape 1 — Vérifier A et B.**
- A : $1 \le x \le 2$ et $3 \le y \le 5$ donnent $1+3 \le x+y \le 2+5$, soit $4 \le x+y \le 7$. Vraie.
- B : $0 \le x \le 2$ et $0 \le y \le 3$ avec des réels positifs donnent $0 \times 0 \le xy \le 2 \times 3$, soit $0 \le xy \le 6$. Vraie.

**Étape 2 — Vérifier C.**
$0 < x \le 4$ donne, en passant à l'inverse, $\dfrac{1}{x} \ge \dfrac{1}{4}$. Vraie.

**Étape 3 — Réfuter D.**
Pour $x = 2$, $\lvert x \rvert = 2 \le 2$, mais $-2 < 2 < 2$ est faux à cause de la dernière inégalité stricte. L'implication est fausse avec des inégalités strictes : il faut écrire $-2 \le x \le 2$.

> **Conclusion.** La bonne réponse est la proposition A : « Si $1 \le x \le 2$ et $3 \le y \le 5$, alors $4 \le x+y \le 7$. », la proposition B : « Si $0 \le x \le 2$ et $0 \le y \le 3$, alors $0 \le xy \le 6$. » et la proposition C : « Si $0 < x \le 4$, alors $\dfrac{1}{x} \ge \dfrac{1}{4}$. ».`,
    r`**Étape 1 — Reconnaître un carré.**
$(x-1)^2 \le 4$ s'écrit $(x-1)^2 \le 2^2$. Comme $2 \ge 0$, l'équivalence du cours donne $\lvert x-1 \rvert \le 2$.

**Étape 2 — Traduire en encadrement.**
$\lvert x-1 \rvert \le 2 \iff -2 \le x-1 \le 2$. En ajoutant $1$ : $-1 \le x \le 3$. L'ensemble des solutions est $[-1\,;\,3]$.

**Étape 3 — Éliminer les distracteurs.**
Pour $x = -1$ : $(x-1)^2 = (-2)^2 = 4 \le 4$, borne incluse. B et C sont décalés, D correspond à $(x-1)^2 \ge 4$. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $[-1\,;\,3]$ ».`,
    r`**Étape 1 — Additionner les deux encadrements.**
On a $1 \le x \le 4$ et $-2 \le y \le 3$. La règle d'addition reste valable avec des bornes négatives : $1+(-2) \le x+y \le 4+3$.

**Étape 2 — Simplifier.**
$-1 \le x+y \le 7$.

**Étape 3 — Identifier le minorant.**
Le plus grand minorant de $x+y$ est $-1$, atteint pour $x = 1$ et $y = -2$. Aucun réel plus grand que $-1$ ne peut minorer $x+y$, car la valeur $-1$ est atteinte.

> **Conclusion.** Le plus grand minorant est $\boxed{-1}$.`,
    r`**Étape 1 — Faire apparaître $x-2$.**
On écrit $x+2 = (x-2)+4$. Ainsi $\lvert x+2 \rvert = \lvert (x-2)+4 \rvert$.

**Étape 2 — Appliquer l'inégalité triangulaire.**
$\lvert (x-2)+4 \rvert \le \lvert x-2 \rvert + \lvert 4 \rvert = \lvert x-2 \rvert + 4$. Comme $\lvert x-2 \rvert \le 3$, on obtient $\lvert x+2 \rvert \le 3+4 = 7$.

**Étape 3 — Vérifier que la borne est atteinte.**
Pour $x = 5$, on a $\lvert 5-2 \rvert = 3$ et $\lvert 5+2 \rvert = 7$. La majoration par $7$ est donc optimale, et la réponse est oui.

> **Conclusion.** La réponse est « oui » : si $\lvert x-2 \rvert \le 3$, alors $\lvert x+2 \rvert \le 7$.`,
    r`**Étape 1 — Écrire $x+1$ en fonction de $x-1$.**
On a $x+1 = (x-1)+2$. Donc $\lvert x+1 \rvert = \lvert (x-1)+2 \rvert$.

**Étape 2 — Majorer par l'inégalité triangulaire.**
$\lvert (x-1)+2 \rvert \le \lvert x-1 \rvert + 2 \le 0{,}1+2 = 2{,}1$. C'est la formule $\lvert x+a \rvert \le r+2\lvert a \rvert$ avec $a = 1$ et $r = 0{,}1$.

**Étape 3 — Éliminer les distracteurs.**
A recopie la borne de $\lvert x-1 \rvert$, B oublie la moitié de l'écart, D minore la majoration. La borne $2{,}1$ est atteinte pour $x = 1{,}1$, donc C est la meilleure réponse.

> **Conclusion.** La bonne réponse est la proposition C : « $\lvert x+1 \rvert \le 2{,}1$ ».`,
    r`**Étape 1 — Appliquer la règle du produit pour des réels positifs.**
On a $0 \le x \le 3$ et $0 \le y \le 2$ : les bornes sont positives ou nulles. Donc $0 \times 0 \le xy \le 3 \times 2$.

**Étape 2 — Identifier le majorant.**
Ainsi $0 \le xy \le 6$. Le plus petit majorant de $xy$ est $6$, atteint pour $x = 3$ et $y = 2$.

**Étape 3 — Vérifier.**
Pour $x = 2$ et $y = 2$, $xy = 4 \le 6$ ; pour $x = 3$ et $y = 2$, $xy = 6$. Aucun majorant plus petit que $6$ ne peut donc convenir.

> **Conclusion.** Le plus petit majorant de $xy$ est $\boxed{6}$.`,
    r`**Étape 1 — Écrire $x+3$ à l'aide de $x-3$.**
On a $x+3 = (x-3)+6$. Donc $\lvert x+3 \rvert = \lvert (x-3)+6 \rvert$.

**Étape 2 — Appliquer l'inégalité triangulaire.**
$\lvert (x-3)+6 \rvert \le \lvert x-3 \rvert + 6 \le 0{,}5+6 = 6{,}5$. On reconnaît $\lvert x+a \rvert \le r+2\lvert a \rvert$ avec $a = 3$ et $r = 0{,}5$.

**Étape 3 — Vérifier l'optimalité.**
Pour $x = 3{,}5$, $\lvert x-3 \rvert = 0{,}5$ et $\lvert x+3 \rvert = 6{,}5$. La borne est atteinte : la valeur obtenue est bien $6{,}5$.

> **Conclusion.** La valeur obtenue est $\boxed{6.5}$.`,
    r`**Étape 1 — Écrire $x+2$ à l'aide de $x-2$.**
$x+2 = (x-2)+4$, donc $\lvert x+2 \rvert = \lvert (x-2)+4 \rvert$.

**Étape 2 — Majorer.**
$\lvert (x-2)+4 \rvert \le \lvert x-2 \rvert + 4 \le 1+4 = 5$.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 3$ : $\lvert 3-2 \rvert = 1 \le 1$ et $\lvert 3+2 \rvert = 5$. La borne $5$ est atteinte, donc c'est la meilleure majoration. A est trop petite, C oublie $1$ dans la somme, D est excessive. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $5$ ».`,
    r`**Étape 1 — Utiliser l'équivalence du cours.**
$49 = 7^2$ avec $7 \ge 0$, donc $x^2 \le 49 \iff \lvert x \rvert \le 7 \iff -7 \le x \le 7$.

**Étape 2 — Lister les entiers relatifs.**
Les entiers compris entre $-7$ et $7$ sont $-7$, $-6$, $-5$, $-4$, $-3$, $-2$, $-1$, $0$, $1$, $2$, $3$, $4$, $5$, $6$ et $7$.

**Étape 3 — Compter.**
Il y a $7$ entiers négatifs, puis $0$, puis $7$ entiers positifs, soit $7+1+7 = 15$ entiers.

> **Conclusion.** Il y a $\boxed{15}$ entiers relatifs solutions de $x^2 \le 49$.`,
    r`**Étape 1 — Vérifier A et B.**
- A : si $\lvert x \rvert \le 3$, alors $x^2 = \lvert x \rvert^2 \le 3^2 = 9$. Vraie.
- B : $x^2 \le 25 \iff \lvert x \rvert \le 5 \iff -5 \le x \le 5$, car $25 = 5^2$ et $5 \ge 0$. Vraie.

**Étape 2 — Vérifier C.**
Si $0 < x \le 2$, le passage à l'inverse renverse l'ordre : $\dfrac{1}{x} \ge \dfrac{1}{2}$. Vraie.

**Étape 3 — Réfuter D.**
Prenons $x = 3$ : $\lvert 3-1 \rvert = 2 \le 2$, mais $\lvert 3+1 \rvert = 4 > 2$. D est fausse. En utilisant la règle $\lvert x+a \rvert \le r+2\lvert a \rvert$ avec $a = 1$ et $r = 2$, on obtient seulement la majoration $\lvert x+1 \rvert \le 4$.

> **Conclusion.** La bonne réponse est la proposition A : « $\lvert x \rvert \le 3 \Rightarrow x^2 \le 9$ », la proposition B : « $x^2 \le 25 \iff -5 \le x \le 5$ » et la proposition C : « $0 < x \le 2 \Rightarrow \dfrac{1}{x} \ge \dfrac{1}{2}$ ».`,
    r`**Étape 1 — Traduire chaque condition en encadrement.**
$\lvert x-5 \rvert \le 0{,}2 \iff 4{,}8 \le x \le 5{,}2$. De même, $\lvert y-2 \rvert \le 0{,}3 \iff 1{,}7 \le y \le 2{,}3$.

**Étape 2 — Additionner les encadrements.**
En additionnant membre à membre : $4{,}8+1{,}7 \le x+y \le 5{,}2+2{,}3$, soit $6{,}5 \le x+y \le 7{,}5$.

**Étape 3 — Identifier le majorant.**
Le plus petit majorant de $x+y$ est donc $7{,}5$, atteint pour $x = 5{,}2$ et $y = 2{,}3$. On vérifie que ces valeurs satisfont bien les deux conditions initiales.

> **Conclusion.** Le plus petit majorant est $\boxed{7.5}$.`,
  ],
  "2nde-reels-p10-s7": [
    r`**Étape 1 — Développer $(a-b)^2$.**
$(a-b)^2 = a^2 - 2ab + b^2 = a^2+b^2-2ab$. L'expression de l'énoncé est donc exactement $(a-b)^2$.

**Étape 2 — Éliminer les distracteurs.**
$(a+b)^2 = a^2+2ab+b^2$ diffère par le signe de $2ab$ ; $a^2+b^2$ et $2ab$ ne sont pas égaux à la différence en général. Pour $a = 3$, $b = 1$ : $9+1-6 = 4 = (3-1)^2$.

**Étape 3 — Conclure.**
La seule expression correcte est $(a-b)^2$, proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $(a-b)^2$ ».`,
    r`**Étape 1 — Étudier la différence avec $2$.**
Pour $x>0$ : $x+\dfrac{1}{x}-2 = \dfrac{x^2-2x+1}{x} = \dfrac{(x-1)^2}{x}$.

**Étape 2 — Utiliser le signe.**
Un carré est positif ou nul et $x>0$, donc $\dfrac{(x-1)^2}{x} \ge 0$. Ainsi $x+\dfrac{1}{x} \ge 2$, avec égalité lorsque $x = 1$.

**Étape 3 — Conclure sur le minimum.**
La valeur $2$ est atteinte pour $x = 1$, donc c'est bien la valeur minimale. On vérifie pour $x = 2$ : $2+0{,}5 = 2{,}5 \ge 2$.

> **Conclusion.** La valeur minimale est $\boxed{2}$.`,
    r`**Étape 1 — Utiliser un carré.**
Pour tous réels $a$ et $b$, $(a-b)^2 \ge 0$, car le carré d'un réel est toujours positif ou nul.

**Étape 2 — Développer.**
$(a-b)^2 = a^2-2ab+b^2 \ge 0$, donc $a^2+b^2 \ge 2ab$. L'inégalité est vraie pour tous réels $a$ et $b$, positifs ou non.

**Étape 3 — Vérifier.**
Avec $a = -1$ et $b = 2$ : $a^2+b^2 = 1+4 = 5$ et $2ab = -4$, et on a bien $5 \ge -4$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour tous réels $a$ et $b$, $a^2+b^2 \ge 2ab$.`,
    r`**Étape 1 — Supposer $x \ge y$.**
Si $x \ge y$, alors $\max(x\,;\,y) = x$ et $\lvert x-y \rvert = x-y$. Le membre proposé vaut $\dfrac{x+y+x-y}{2} = \dfrac{2x}{2} = x$.

**Étape 2 — Supposer $y \ge x$.**
Si $y \ge x$, alors $\max(x\,;\,y) = y$ et $\lvert x-y \rvert = y-x$. Le membre vaut $\dfrac{x+y+y-x}{2} = y$.

**Étape 3 — Éliminer les distracteurs.**
Dans les deux cas, on retrouve le maximum. Pour $x = 5$, $y = 2$ : la bonne formule donne $(7+3)/2 = 5$, la formule avec le signe moins donne $2$, et $(x+y)/2$ donne $3{,}5$. Seule la proposition D convient.

> **Conclusion.** La bonne réponse est la proposition D : « $\dfrac{x+y+\lvert x-y \rvert}{2}$ ».`,
    r`**Étape 1 — Calculer les éléments de la formule.**
On a $x+y = 3+5 = 8$ et $x-y = 3-5 = -2$, donc $\lvert x-y \rvert = 2$.

**Étape 2 — Appliquer la formule.**
$\dfrac{x+y+\lvert x-y \rvert}{2} = \dfrac{8+2}{2} = \dfrac{10}{2} = 5$.

**Étape 3 — Interpréter.**
La formule du cours donne $\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$. Ici $\max(3\,;\,5) = 5$, ce qui confirme le calcul.

> **Conclusion.** On obtient $\boxed{5}$.`,
    r`**Étape 1 — Utiliser la forme de la différence avec $2$.**
Pour $x>0$ : $x+\dfrac{1}{x}=2 \iff x+\dfrac{1}{x}-2 = 0 \iff \dfrac{(x-1)^2}{x} = 0$.

**Étape 2 — Résoudre.**
Comme $x>0$, le quotient est nul si et seulement si $(x-1)^2 = 0$, soit $x = 1$. Cette valeur est bien strictement positive.

**Étape 3 — Vérifier et éliminer.**
Pour $x = 1$ : $1+1 = 2$. Pour $x = 2$ : $2+0{,}5 = 2{,}5 \neq 2$ ; les propositions A, C et D ne conviennent pas (C est même exclue par $x>0$). Seule B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $x=1$ ».`,
    r`**Étape 1 — Calculer la moyenne arithmétique.**
$\dfrac{a+b}{2} = \dfrac{9+4}{2} = \dfrac{13}{2} = 6{,}5$.

**Étape 2 — Calculer la moyenne géométrique.**
$\sqrt{ab} = \sqrt{9 \times 4} = \sqrt{36} = 6$.

**Étape 3 — Faire la différence.**
$6{,}5-6 = 0{,}5$. Le résultat est positif, ce qui est cohérent avec l'inégalité $\dfrac{a+b}{2} \ge \sqrt{ab}$ pour $a, b \ge 0$.

> **Conclusion.** La différence vaut $\boxed{0.5}$.`,
    r`**Étape 1 — Élever au carré la différence.**
Pour $a, b \ge 0$, $\sqrt a$ et $\sqrt b$ existent et $(\sqrt a-\sqrt b)^2 \ge 0$. En développant : $a-2\sqrt{ab}+b \ge 0$, donc $\dfrac{a+b}{2} \ge \sqrt{ab}$.

**Étape 2 — Cas d'égalité.**
L'égalité a lieu si et seulement si $(\sqrt a-\sqrt b)^2 = 0$, c'est-à-dire $\sqrt a = \sqrt b$, puis $a = b$. Si $a = b$, alors $\dfrac{a+a}{2} = a = \sqrt{a^2} = \sqrt{ab}$.

**Étape 3 — Conclure.**
Lorsque $a = b$ (avec $a, b \ge 0$), l'égalité est bien vérifiée, par exemple pour $a = b = 4$ : $4 = 4$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : pour $a \ge 0$ et $b \ge 0$, l'égalité a lieu lorsque $a=b$.`,
    r`**Étape 1 — Supposer $x \ge y$.**
Si $x \ge y$, alors $\min(x\,;\,y) = y$ et $\lvert x-y \rvert = x-y$. Le membre proposé vaut $\dfrac{x+y-(x-y)}{2} = \dfrac{2y}{2} = y$.

**Étape 2 — Supposer $y \ge x$.**
Si $y \ge x$, alors $\min(x\,;\,y) = x$ et $\lvert x-y \rvert = y-x$. Le membre vaut $\dfrac{x+y-(y-x)}{2} = \dfrac{2x}{2} = x$.

**Étape 3 — Éliminer les distracteurs.**
Dans les deux cas on obtient le minimum. Pour $x = 5$, $y = 2$ : la proposition C donne $(7-3)/2 = 2$, la proposition A donne $5$, la proposition B donne $3{,}5$ et la proposition D donne $7-3 = 4$. Seule C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{x+y-\lvert x-y \rvert}{2}$ ».`,
    r`**Étape 1 — Vérifier A.**
En développant, $(a-b)^2 = a^2-2ab+b^2 = a^2+b^2-2ab$. L'égalité est vraie pour tous réels $a$ et $b$.

**Étape 2 — Vérifier B et C.**
- B : si $x \ge y$, $\max+\min = x+y$ ; si $y \ge x$, $\max+\min = y+x$. Vraie.
- C : si $x \ge y$, $\max-\min = x-y = \lvert x-y \rvert$ ; si $y \ge x$, $\max-\min = y-x = \lvert x-y \rvert$. Vraie.

**Étape 3 — Réfuter D.**
La formule avec le signe moins donne le minimum, pas le maximum. Pour $x = 5$ et $y = 2$ : $\dfrac{7-3}{2} = 2 \neq 5$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « $a^2+b^2-2ab=(a-b)^2$ », la proposition B : « $\max(x\,;\,y)+\min(x\,;\,y)=x+y$ » et la proposition C : « $\max(x\,;\,y)-\min(x\,;\,y)=\lvert x-y \rvert$ ».`,
    r`**Étape 1 — Mettre au même dénominateur.**
Pour $x>0$ : $x+\dfrac{1}{x}-2 = \dfrac{x^2+1-2x}{x} = \dfrac{x^2-2x+1}{x}$.

**Étape 2 — Reconnaître un carré.**
Le numérateur est $(x-1)^2$. Donc $x+\dfrac{1}{x}-2 = \dfrac{(x-1)^2}{x}$. Comme $(x-1)^2 \ge 0$ et $x>0$, ce quotient est positif ou nul.

**Étape 3 — Éliminer les distracteurs.**
B oublie le dénominateur $x$ : pour $x = 2$, $(x-1)^2 = 1$ alors que $x+\dfrac{1}{x}-2 = 0{,}5$. C est faux pour $x = 2$. D développerait $x+2+\dfrac{1}{x}$, qui n'est pas l'expression. Seule A convient.

> **Conclusion.** La bonne réponse est la proposition A : « $x+\dfrac{1}{x}-2=\dfrac{(x-1)^2}{x} \ge 0$ ».`,
    r`**Étape 1 — Transformer l'équation.**
Pour $x>0$, $x+\dfrac{1}{x}=2 \iff \dfrac{(x-1)^2}{x} = 0$.

**Étape 2 — Résoudre.**
Comme $x \neq 0$, l'équation équivaut à $(x-1)^2 = 0$, donc $x - 1 = 0$ et $x = 1$. La condition $x>0$ est bien respectée.

**Étape 3 — Vérifier.**
Pour $x = 1$ : $1+\dfrac{1}{1} = 2$. C'est l'unique solution, car $(x-1)^2 > 0$ pour $x \neq 1$. Pour $x = \dfrac{1}{2}$ par exemple, on obtient $\dfrac{1}{2}+2 = 2{,}5 \neq 2$, ce qui écarte toute autre valeur.

> **Conclusion.** La solution est $x = \boxed{1}$.`,
    r`**Étape 1 — Démontrer l'inégalité.**
Pour tous réels $a$ et $b$, $(a-b)^2 \ge 0$. En développant : $a^2-2ab+b^2 \ge 0$, donc $a^2+b^2 \ge 2ab$.

**Étape 2 — Étudier le cas d'égalité.**
On a égalité si et seulement si $(a-b)^2 = 0$, c'est-à-dire $a-b = 0$, soit $a = b$. Si $a = b$, alors $a^2+b^2 = 2a^2 = 2ab$.

**Étape 3 — Conclure.**
L'inégalité est vraie pour tous réels $a, b$ et l'égalité a bien lieu exactement lorsque $a = b$. Par exemple $a = b = 3$ donne $9+9 = 18 = 2 \times 9$. La réponse est oui.

> **Conclusion.** La réponse est « oui » : $a^2+b^2 \ge 2ab$ avec égalité si et seulement si $a=b$.`,
    r`**Étape 1 — Utiliser la différence.**
Pour $a, b \ge 0$ : $\dfrac{a+b}{2}-\sqrt{ab} = \dfrac{a-2\sqrt{ab}+b}{2} = \dfrac{(\sqrt a-\sqrt b)^2}{2} \ge 0$.

**Étape 2 — Caractériser l'égalité.**
Cette différence est nulle si et seulement si $(\sqrt a-\sqrt b)^2 = 0$, c'est-à-dire $\sqrt a = \sqrt b$, puis $a = b$.

**Étape 3 — Éliminer les distracteurs.**
A et C décrivent le cas où l'un des nombres est nul, mais alors $\sqrt{ab}=0$ et l'égalité n'a lieu que si l'autre vaut aussi $0$. D impose $a=b=0$, cas particulier seulement. Pour $a = 4$, $b = 1$ : $2{,}5 > 2$, il n'y a pas égalité. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $a=b$ ».`,
    r`**Étape 1 — Calculer la somme et la différence.**
Ici $x = 4$ et $y = -1$. Donc $x+y = 4+(-1) = 3$, et $x-y = 4-(-1) = 5$.

**Étape 2 — Appliquer la formule du minimum.**
$\lvert x-y \rvert = 5$, donc $\dfrac{x+y-\lvert x-y \rvert}{2} = \dfrac{3-5}{2} = \dfrac{-2}{2} = -1$.

**Étape 3 — Interpréter.**
La formule du cours donne $\min(x\,;\,y) = \dfrac{x+y-\lvert x-y \rvert}{2}$. Or $\min(4\,;\,-1) = -1$, ce qui confirme le calcul.

> **Conclusion.** On obtient $\boxed{-1}$.`,
    r`**Étape 1 — Utiliser $\dfrac{a+b}{2} \ge \sqrt{ab}$.**
Pour $x>0$, posons $a = x$ et $b = \dfrac{4}{x}$ : ces deux réels sont strictement positifs et $ab = x \times \dfrac{4}{x} = 4$.

**Étape 2 — Appliquer l'inégalité.**
$\dfrac{1}{2}\left(x+\dfrac{4}{x}\right) \ge \sqrt{4} = 2$, donc $x+\dfrac{4}{x} \ge 4$.

**Étape 3 — Vérifier que le minimum est atteint.**
L'égalité a lieu lorsque $a = b$, soit $x = \dfrac{4}{x}$, donc $x^2 = 4$ et $x = 2$ (car $x>0$). Pour $x = 2$ : $2+2 = 4$. Le minimum est donc bien $4$.

> **Conclusion.** La valeur minimale est $\boxed{4}$.`,
    r`**Étape 1 — Supposer $x \ge y$.**
Alors $\max(x\,;\,y) = x$ et $\min(x\,;\,y) = y$, donc $\max(x\,;\,y)+\min(x\,;\,y) = x+y$.

**Étape 2 — Supposer $y \ge x$.**
Alors $\max(x\,;\,y) = y$ et $\min(x\,;\,y) = x$, donc la somme vaut encore $y+x = x+y$.

**Étape 3 — Éliminer les distracteurs.**
Dans tous les cas, la somme du maximum et du minimum est $x+y$. Pour $x = 5$, $y = 2$ : $\max+\min = 5+2 = 7 = x+y$, tandis que $\lvert x-y \rvert = 3$, $x-y = 3$ et $(x+y)/2 = 3{,}5$. Seule B convient.

> **Conclusion.** La bonne réponse est la proposition B : « $x+y$ ».`,
    r`**Étape 1 — Utiliser l'inégalité des moyennes.**
Pour $a, b \ge 0$ : $\dfrac{a+b}{2} \ge \sqrt{ab}$. Ici $ab = 16$, donc $\sqrt{ab} = 4$ et $\dfrac{a+b}{2} \ge 4$.

**Étape 2 — En déduire la minoration.**
En multipliant par $2 > 0$ : $a+b \ge 8$.

**Étape 3 — Vérifier que la valeur est atteinte.**
L'égalité a lieu lorsque $a = b$. Avec $ab = 16$ et $a = b$, on obtient $a^2 = 16$, donc $a = b = 4$ (les réels sont positifs). Alors $a+b = 8$. La plus petite valeur possible est donc $8$.

> **Conclusion.** La plus petite valeur possible de $a+b$ est $\boxed{8}$.`,
    r`**Étape 1 — Vérifier A.**
Pour $x>0$, $x+\dfrac{1}{x}-2 = \dfrac{(x-1)^2}{x} \ge 0$, donc $x+\dfrac{1}{x} \ge 2$, avec égalité pour $x = 1$. Vraie.

**Étape 2 — Vérifier B et C.**
- B : $a^2+b^2-2ab = (a-b)^2 \ge 0$, donc $a^2+b^2 \ge 2ab$, avec égalité pour $a = b$. Vraie.
- C : c'est la formule du maximum : $\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$. Vraie.

**Étape 3 — Réfuter D.**
L'égalité $\dfrac{a+b}{2} = \sqrt{ab}$ a lieu lorsque $a = b$, et non lorsque $ab = 0$ en général : avec $a = 0$ et $b = 4$, $\dfrac{0+4}{2} = 2 > 0 = \sqrt{0 \times 4}$. D est fausse.

> **Conclusion.** La bonne réponse est la proposition A : « Pour tout $x>0$, $x+\dfrac{1}{x} \ge 2$, avec égalité pour $x=1$. », la proposition B : « Pour tous réels $a$ et $b$, $a^2+b^2 \ge 2ab$, avec égalité pour $a=b$. » et la proposition C : « Pour tous réels $x$ et $y$, $\max(x\,;\,y)=\dfrac{x+y+\lvert x-y \rvert}{2}$. ».`,
    r`**Étape 1 — Utiliser la formule du maximum.**
Pour tous réels $x$ et $y$ : $\max(x\,;\,y) = \dfrac{x+y+\lvert x-y \rvert}{2}$. Ici $x+y = 10$, donc $\max(x\,;\,y) = \dfrac{10+\lvert x-y \rvert}{2}$.

**Étape 2 — Calculer $\lvert x-y \rvert$ à l'aide du produit.**
On sait que $(x-y)^2 = (x+y)^2-4xy$. Donc $(x-y)^2 = 10^2-4 \times 21 = 100-84 = 16$, et $\lvert x-y \rvert = \sqrt{16} = 4$.

**Étape 3 — Conclure.**
$\max(x\,;\,y) = \dfrac{10+4}{2} = 7$. On peut vérifier : $x$ et $y$ sont les racines de $t^2-10t+21 = 0$, soit $t = 3$ et $t = 7$, dont le maximum est bien $7$.

> **Conclusion.** On a $\max(x\,;\,y) = \boxed{7}$.`,
  ],
};
