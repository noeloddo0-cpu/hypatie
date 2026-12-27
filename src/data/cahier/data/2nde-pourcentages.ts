import type { CahierExerciseInput } from "../types";

/** Cahier d'entraînement — 2nde-pourcentages (Pourcentages et évolutions). Fichier généré : ne pas modifier à la main. */
const r = String.raw;

export const bank: Record<string, CahierExerciseInput[]> = {
  "2nde-statistiques-p2-s0": [
    { title: r`Proportion dans une classe`, prompt: r`Dans une classe de $30$ élèves, $12$ font espagnol. Quelle proportion de la classe cela représente-t-il ?`, type: "qcm", options: [r`$0{,}4$`, r`$0{,}12$`, r`$0{,}3$`, r`$0{,}25$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Proportion d'abonnés`, prompt: r`Sur $250$ personnes interrogées, $75$ sont abonnées à un journal. Quelle est la proportion d'abonnés, exprimée sous forme décimale ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Proportion en pourcentage`, prompt: r`Exprimer la proportion $0{,}15$ en pourcentage. Répondre par un nombre suivi du symbole %.`, type: "short", answer: { type: "short", accepted: ["15%"] }, difficulty: 1 },
    { title: r`Pourcentage d'une quantité`, prompt: r`Calculer $20\,\%$ de $80$.`, type: "qcm", options: [r`$20$`, r`$16$`, r`$60$`, r`$4$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Effectif d'une sous-population`, prompt: r`Dans un lycée de $600$ élèves, $45\,\%$ sont externes. Combien d'élèves sont externes ?`, type: "numeric", answer: { type: "numeric", value: 270 }, difficulty: 2 },
    { title: r`Prix après augmentation`, prompt: r`Un article coûte $60$ €. Son prix augmente de $15\,\%$. Quel est son nouveau prix en euros ?`, type: "qcm", options: [r`$75$`, r`$51$`, r`$69$`, r`$90$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Proportion en pourcentage`, prompt: r`Sur $400$ personnes, $130$ préfèrent le thé au café. Quelle est la proportion de personnes qui préfèrent le thé, exprimée en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 32.5 }, difficulty: 2 },
    { title: r`Convertir une proportion en pourcentage`, prompt: r`Une proportion vaut $0{,}28$. Combien de pour cent cela représente-t-il ? Répondre par un nombre suivi du symbole %.`, type: "short", answer: { type: "short", accepted: ["28%"] }, difficulty: 2 },
    { title: r`Calculer un effectif`, prompt: r`Dans une population de $250$ individus, $40\,\%$ présentent un caractère donné. Combien d'individus présentent ce caractère ?`, type: "qcm", options: [r`$100$`, r`$40$`, r`$62{,}5$`, r`$210$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Propriétés des proportions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Une proportion peut s'écrire sous forme de fraction, de nombre décimal ou de pourcentage`, r`Calculer $t\,\%$ d'une quantité $A$, c'est calculer $A \times \frac{t}{100}$`, r`Une proportion d'une partie dans une population peut dépasser $1$`, r`$0{,}07$ correspond à $7\,\%$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Proportion en pourcentage`, prompt: r`Dans un collège de $480$ élèves, $180$ sont en quatrième. Quelle est la proportion d'élèves de quatrième, exprimée en pourcentage ?`, type: "qcm", options: [r`$37{,}5\,\%$`, r`$27{,}5\,\%$`, r`$42{,}5\,\%$`, r`$36\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Montant d'une remise`, prompt: r`Un article coûte $250$ €. Il est soldé avec une remise de $30\,\%$. Quel est le montant de la remise en euros ?`, type: "numeric", answer: { type: "numeric", value: 75 }, difficulty: 3 },
    { title: r`Effectif d'une sous-population`, prompt: r`Une association compte $125$ adhérents, dont $64\,\%$ ont moins de $30$ ans. Combien d'adhérents ont moins de $30$ ans ?`, type: "qcm", options: [r`$64$`, r`$80$`, r`$45$`, r`$61$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Reconnaître une proportion de $25\,\%$`, prompt: r`Parmi les situations suivantes, lesquelles correspondent à une proportion de $25\,\%$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$25$ individus sur $100$`, r`$1$ individu sur $4$`, r`$3$ individus sur $12$`, r`$2$ individus sur $5$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Pourcentage d'une grandeur`, prompt: r`Soit $A = 80$. Que vaut $35\,\%$ de $A$ ?`, type: "qcm", options: [r`$24{,}5$`, r`$35$`, r`$52$`, r`$28$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Pourcentage d'une population`, prompt: r`Dans une ville de $25\,000$ habitants, $18\,\%$ ont plus de $65$ ans. Combien d'habitants ont plus de $65$ ans ?`, type: "qcm", options: [r`$4\,500$`, r`$450$`, r`$1\,800$`, r`$18\,000$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Prix après remise`, prompt: r`Un article coûte $80$ €. Après une remise de $25\,\%$, quel est son nouveau prix en euros ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 5 },
    { title: r`Effectif exprimé en fonction de $x$`, prompt: r`Un club compte $x$ adhérents. Parmi eux, $35\,\%$ sont mineurs. Exprimer le nombre d'adhérents mineurs en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "0.35*x", variable: "x" }, difficulty: 5 },
    { title: r`Écritures équivalentes d'un pourcentage`, prompt: r`Parmi les expressions suivantes, lesquelles donnent $12\,\%$ de $150$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$150 \times \frac{12}{100}$`, r`$150 \times 0{,}12$`, r`$150 \times 1{,}2$`, r`$\frac{150 \times 12}{100}$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Hausse puis baisse`, prompt: r`Un article coûte $80$ €. Son prix augmente de $25\,\%$, puis le nouveau prix diminue de $20\,\%$. Quel est le prix final en euros ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 6 },
  ],
  "2nde-statistiques-p2-s1": [
    { title: r`Garçons externes dans un lycée`, prompt: r`Dans un lycée, $40\,\%$ des élèves sont des garçons et, parmi eux, $60\,\%$ sont externes. Quelle proportion des élèves du lycée sont des garçons externes ?`, type: "qcm", options: [r`$24\,\%$`, r`$100\,\%$`, r`$48\,\%$`, r`$20\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nageuses dans un club`, prompt: r`Dans un club, $60\,\%$ des adhérents pratiquent la natation et, parmi eux, $50\,\%$ sont des femmes. Quelle est la proportion, sous forme décimale, des adhérents qui sont des nageuses ?`, type: "numeric", answer: { type: "numeric", value: 0.3 }, difficulty: 1 },
    { title: r`Opération sur les proportions`, prompt: r`Lorsqu'une proportion $p_1$ d'une population présente un caractère et qu'une proportion $p_2$ de ces individus en présente un autre, faut-il multiplier ou additionner $p_1$ et $p_2$ pour obtenir la proportion du second caractère dans la population totale ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["multiplier"] }, difficulty: 1 },
    { title: r`Livres soldés`, prompt: r`Dans un magasin, $25\,\%$ des articles sont soldés et, parmi les articles soldés, $20\,\%$ sont des livres. Quelle proportion des articles du magasin sont des livres soldés ?`, type: "qcm", options: [r`$5\,\%$`, r`$45\,\%$`, r`$20\,\%$`, r`$25\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Élèves de sixième à la cantine`, prompt: r`Dans un collège, $70\,\%$ des élèves déjeunent à la cantine et, parmi eux, $40\,\%$ sont en sixième. Quelle proportion des élèves du collège, en pourcentage, sont des élèves de sixième qui déjeunent à la cantine ?`, type: "numeric", answer: { type: "numeric", value: 28 }, difficulty: 2 },
    { title: r`Cadres à temps plein`, prompt: r`Dans une entreprise, $80\,\%$ des salariés travaillent à temps plein et, parmi eux, $35\,\%$ sont cadres. Quelle proportion des salariés sont des cadres à temps plein ?`, type: "qcm", options: [r`$35\,\%$`, r`$28\,\%$`, r`$43{,}75\,\%$`, r`$115\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Seniors sportifs`, prompt: r`Dans une population, $45\,\%$ des individus ont plus de $50$ ans et, parmi eux, $20\,\%$ font du sport. Quelle est la proportion, sous forme décimale, des individus qui ont plus de $50$ ans et font du sport ?`, type: "numeric", answer: { type: "numeric", value: 0.09 }, difficulty: 2 },
    { title: r`Billes rouges rayées`, prompt: r`Dans un sac, $50\,\%$ des billes sont rouges et, parmi ces billes rouges, $50\,\%$ sont rayées. La proportion de billes rouges rayées est-elle de $25\,\%$ ou de $100\,\%$ ? Répondre par 25% ou 100%.`, type: "short", answer: { type: "short", accepted: ["25%"] }, difficulty: 2 },
    { title: r`Internes de seconde`, prompt: r`Dans un lycée, un tiers des élèves sont en seconde et, parmi eux, un quart sont internes. Quelle proportion des élèves du lycée sont des internes de seconde ?`, type: "qcm", options: [r`$\frac{7}{12}$`, r`$\frac{1}{12}$`, r`$\frac{1}{7}$`, r`$\frac{1}{3}$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Propriétés des proportions de proportions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si $p_1$ est la proportion d'un premier caractère et $p_2$ la proportion du second parmi ceux qui présentent le premier, la proportion du second dans la population totale est $p_1 \times p_2$`, r`Pour obtenir la proportion du second caractère dans la population totale, il faut additionner $p_1$ et $p_2$`, r`Une proportion de proportion est toujours inférieure ou égale à chacune des deux proportions`, r`Si $30\,\%$ des élèves sont externes et que $50\,\%$ des externes sont en seconde, alors $15\,\%$ des élèves sont externes en seconde`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Vélo quotidien`, prompt: r`Dans une ville, $65\,\%$ des habitants possèdent un vélo et, parmi eux, $40\,\%$ l'utilisent quotidiennement. Quelle proportion des habitants utilisent leur vélo quotidiennement ?`, type: "qcm", options: [r`$40\,\%$`, r`$105\,\%$`, r`$26\,\%$`, r`$65\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Première avec spécialité maths`, prompt: r`Dans un lycée, $30\,\%$ des élèves sont en première et, parmi eux, $60\,\%$ ont choisi la spécialité mathématiques. Quelle proportion des élèves du lycée, en pourcentage, sont en première avec la spécialité mathématiques ?`, type: "numeric", answer: { type: "numeric", value: 18 }, difficulty: 3 },
    { title: r`Clients de plus de $60$ ans`, prompt: r`Dans un magasin, $40\,\%$ des clients paient par carte et, parmi eux, $25\,\%$ ont plus de $60$ ans. Quelle proportion des clients sont des clients de plus de $60$ ans qui paient par carte ?`, type: "qcm", options: [r`$65\,\%$`, r`$10\,\%$`, r`$32{,}5\,\%$`, r`$16\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Filles latinistes`, prompt: r`Dans une classe de $40$ élèves, $50\,\%$ sont des filles et, parmi les filles, $30\,\%$ font du latin. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$15\,\%$ des élèves de la classe sont des filles latinistes`, r`$6$ filles font du latin`, r`Il y a $20$ filles dans la classe`, r`$30\,\%$ des élèves de la classe sont des filles latinistes`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Enfants scolarisés au village`, prompt: r`Dans un village, $20\,\%$ des habitants sont des enfants et, parmi ces enfants, $60\,\%$ vont à l'école du village. Quelle proportion des habitants sont des enfants scolarisés à l'école du village ?`, type: "qcm", options: [r`$80\,\%$`, r`$40\,\%$`, r`$12\,\%$`, r`$6\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Patients guéris avec effets secondaires`, prompt: r`Un médicament est efficace chez $80\,\%$ des patients et, parmi les patients guéris, $25\,\%$ ont eu des effets secondaires. Quelle proportion des patients sont guéris avec des effets secondaires ?`, type: "qcm", options: [r`$105\,\%$`, r`$60\,\%$`, r`$25\,\%$`, r`$20\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Pièces défectueuses fabriquées par A`, prompt: r`Dans une usine, $64\,\%$ des pièces sont fabriquées par la machine A et, parmi elles, $1{,}5\,\%$ sont défectueuses. Quelle proportion des pièces, en pourcentage, sont défectueuses et fabriquées par la machine A ?`, type: "numeric", answer: { type: "numeric", value: 0.96 }, difficulty: 5 },
    { title: r`Nombre de garçons externes`, prompt: r`Dans un lycée de $x$ élèves, $45\,\%$ sont des garçons et, parmi ces garçons, $20\,\%$ sont externes. Exprimer le nombre de garçons externes en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "0.09*x", variable: "x" }, difficulty: 5 },
    { title: r`Proportions composées égales à $18\,\%$`, prompt: r`Parmi les situations suivantes, lesquelles donnent une proportion finale égale à $18\,\%$ ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`$30\,\%$ puis $60\,\%$`, r`$20\,\%$ puis $90\,\%$`, r`$50\,\%$ puis $36\,\%$`, r`$40\,\%$ puis $50\,\%$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
    { title: r`Moins de $20$ ans scolarisés`, prompt: r`Dans une population, $25\,\%$ des individus ont moins de $20$ ans et, parmi eux, $80\,\%$ sont scolarisés. Quelle proportion de la population, en pourcentage, sont des individus de moins de $20$ ans scolarisés ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
  ],
  "2nde-statistiques-p2-s2": [
    { title: r`Moyenne de deux notes coefficientées`, prompt: r`Un élève a obtenu $12$ au coefficient $2$ et $15$ au coefficient $3$. Quelle est sa moyenne pondérée ?`, type: "qcm", options: [r`$13{,}8$`, r`$13{,}5$`, r`$13$`, r`$14$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Moyenne pondérée de trois notes`, prompt: r`Un élève a obtenu $8$ au coefficient $1$, $12$ au coefficient $2$ et $16$ au coefficient $1$. Calculer sa moyenne pondérée.`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Par quoi diviser ?`, prompt: r`Pour calculer une moyenne pondérée $\bar{x} = \frac{n_1x_1+\cdots+n_px_p}{n_1+\cdots+n_p}$, divise-t-on par la somme des valeurs $x_i$ ou par la somme des effectifs $n_i$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["effectifs"] }, difficulty: 1 },
    { title: r`Moyenne d'âges`, prompt: r`Cinq personnes ont pour âges $10$, $12$, $14$, $16$ et $18$ ans. Quelle est leur moyenne d'âge ?`, type: "qcm", options: [r`$14$`, r`$15$`, r`$13$`, r`$16$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Prix moyen pondéré`, prompt: r`Un lot contient $3$ stylos à $2$ € l'unité et $2$ stylos à $3$ € l'unité. Quel est le prix moyen d'un stylo dans ce lot, en euros ?`, type: "numeric", answer: { type: "numeric", value: 2.4 }, difficulty: 2 },
    { title: r`Moyenne avec coefficients`, prompt: r`Un élève a obtenu $10$ au coefficient $2$, $14$ au coefficient $3$ et $16$ au coefficient $5$. Quelle est sa moyenne pondérée ?`, type: "qcm", options: [r`$13{,}33$`, r`$14{,}2$`, r`$14$`, r`$15$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Prix moyen au kilogramme`, prompt: r`Un commerçant vend $4$ kg de fruits à $3$ € le kilogramme et $6$ kg d'un autre fruit à $5$ € le kilogramme. Quel est le prix moyen d'un kilogramme de ce mélange, en euros ?`, type: "numeric", answer: { type: "numeric", value: 4.2 }, difficulty: 2 },
    { title: r`Comparer moyenne simple et moyenne pondérée`, prompt: r`La moyenne simple de $10$ et $14$ est $12$. Si $10$ a pour coefficient $1$ et $14$ pour coefficient $3$, la moyenne pondérée est-elle supérieure, égale ou inférieure à $12$ ? Répondre par un mot.`, type: "short", answer: { type: "short", accepted: ["supérieure"] }, difficulty: 2 },
    { title: r`Moyenne et fréquences`, prompt: r`Une série statistique prend les valeurs $0$, $10$ et $20$ avec les fréquences respectives $0{,}2$, $0{,}5$ et $0{,}3$. Quelle est la moyenne de cette série ?`, type: "qcm", options: [r`$10$`, r`$12$`, r`$11$`, r`$15$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Propriétés de la moyenne pondérée`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La moyenne pondérée divise par la somme des effectifs et non par le nombre de valeurs distinctes`, r`Si les fréquences $f_i$ vérifient $\sum f_i = 1$, la moyenne vaut $\sum f_i x_i$`, r`On peut ignorer les coefficients dans le calcul d'une moyenne pondérée`, r`Une moyenne pondérée est comprise entre la plus petite et la plus grande des valeurs`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Moyenne avec coefficients`, prompt: r`Un contrôle comporte trois notes : $11$ au coefficient $2$, $13$ au coefficient $3$ et $17$ au coefficient $5$. Quelle est la moyenne pondérée ?`, type: "qcm", options: [r`$13{,}67$`, r`$14$`, r`$15$`, r`$14{,}6$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Valeur moyenne d'un timbre`, prompt: r`Un carnet contient $5$ timbres à $0{,}80$ € et $3$ timbres à $1{,}50$ €. Quelle est la valeur moyenne d'un timbre, en euros ?`, type: "numeric", answer: { type: "numeric", value: 1.0625 }, difficulty: 3 },
    { title: r`Moyenne d'un tableau d'effectifs`, prompt: r`Dans un tableau statistique, la valeur $5$ a pour effectif $2$, la valeur $10$ a pour effectif $3$ et la valeur $15$ a pour effectif $5$. Quelle est la moyenne de cette série ?`, type: "qcm", options: [r`$10$`, r`$11{,}5$`, r`$12$`, r`$11$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Effectifs et moyenne`, prompt: r`Dans une série de notes, $4$ élèves ont obtenu $8$ et $6$ élèves ont obtenu $12$. Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`L'effectif total est $10$ élèves`, r`La somme des notes est $104$`, r`La moyenne est $10{,}4$`, r`La moyenne est $10$`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Prix moyen d'articles`, prompt: r`Un magasin vend $12$ articles à $4$ €, $8$ articles à $6$ € et $5$ articles à $10$ €. Quel est le prix moyen d'un article, en euros ?`, type: "qcm", options: [r`$5{,}84$`, r`$6{,}67$`, r`$6$`, r`$5{,}5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Note nécessaire pour obtenir $12$`, prompt: r`Un élève a obtenu $9$ au coefficient $2$ et $14$ au coefficient $3$. Quelle note doit-il obtenir à une évaluation de coefficient $5$ pour que sa moyenne soit égale à $12$ ?`, type: "qcm", options: [r`$12$`, r`$13$`, r`$14$`, r`$15$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Moyenne d'un groupe d'élèves`, prompt: r`Dans une classe, $10$ élèves ont obtenu la note $11$ et $15$ élèves ont obtenu la note $14$. Quelle est la moyenne de la classe ?`, type: "numeric", answer: { type: "numeric", value: 12.8 }, difficulty: 5 },
    { title: r`Moyenne en fonction de $x$`, prompt: r`Un élève a obtenu $10$ au coefficient $2$ et $x$ au coefficient $3$. Exprimer sa moyenne pondérée en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "0.6*x+4", variable: "x" }, difficulty: 5 },
    { title: r`Situations de moyenne pondérée`, prompt: r`Parmi les situations suivantes, lesquelles se calculent par une moyenne pondérée ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La moyenne de notes affectées de coefficients différents`, r`Le prix moyen de fruits achetés en quantités différentes`, r`La moyenne de deux groupes d'effectifs différents en faisant la moyenne simple de leurs deux moyennes`, r`La moyenne d'une série statistique en tenant compte des effectifs de chaque valeur`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Note nécessaire pour obtenir $13$`, prompt: r`Un élève a obtenu une moyenne de $10$ sur quatre notes de coefficient $1$. Il passe une dernière évaluation de coefficient $6$. Quelle note doit-il obtenir pour que la moyenne finale, sur les cinq notes, soit égale à $13$ ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 6 },
  ],
  "2nde-statistiques-p2-s3": [
    { title: r`Moyenne de deux groupes`, prompt: r`Dans un groupe de $20$ élèves, la moyenne est de $10$ ; dans un autre groupe de $30$ élèves, la moyenne est de $15$. Quelle est la moyenne de l'ensemble des deux groupes ?`, type: "qcm", options: [r`$12{,}5$`, r`$13$`, r`$13{,}5$`, r`$14$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Moyenne de garçons et de filles`, prompt: r`$10$ garçons ont une moyenne de $12$ et $20$ filles ont une moyenne de $15$. Calculer la moyenne de l'ensemble.`, type: "numeric", answer: { type: "numeric", value: 14 }, difficulty: 1 },
    { title: r`Pondérer par les effectifs`, prompt: r`Un groupe de $10$ élèves a une moyenne de $12$ et un groupe de $30$ élèves a une moyenne de $16$. Pour réunir ces deux groupes, calcule-t-on la moyenne de l'ensemble par la moyenne simple des deux moyennes ou par la moyenne pondérée par les effectifs ? Répondre par un mot : pondérée ou simple.`, type: "short", answer: { type: "short", accepted: ["pondérée"] }, difficulty: 1 },
    { title: r`Moyenne de deux groupes`, prompt: r`$2$ élèves ont une moyenne de $8$ et $3$ élèves ont une moyenne de $13$. Quelle est la moyenne de l'ensemble ?`, type: "qcm", options: [r`$11$`, r`$10{,}5$`, r`$10$`, r`$12$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Âge moyen d'un groupe réuni`, prompt: r`$30$ personnes ont un âge moyen de $25$ ans et $20$ personnes ont un âge moyen de $30$ ans. Calculer l'âge moyen de l'ensemble de ces $50$ personnes.`, type: "numeric", answer: { type: "numeric", value: 27 }, difficulty: 2 },
    { title: r`Moyenne d'une classe réunie`, prompt: r`Dans une classe, $25$ garçons ont une moyenne de $11$ et $15$ filles ont une moyenne de $15$. Quelle est la moyenne de la classe ?`, type: "qcm", options: [r`$13$`, r`$12{,}5$`, r`$12$`, r`$13{,}5$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Licences et masters`, prompt: r`$40$ étudiants de licence ont une moyenne de $12$ et $10$ étudiants de master ont une moyenne de $16$. Calculer la moyenne de l'ensemble de ces $50$ étudiants.`, type: "numeric", answer: { type: "numeric", value: 12.8 }, difficulty: 2 },
    { title: r`Moyennes égales`, prompt: r`Un groupe de $10$ élèves a une moyenne de $12$ et un groupe de $20$ élèves a aussi une moyenne de $12$. La moyenne de l'ensemble est-elle égale à $12$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 2 },
    { title: r`Âge moyen d'un groupe réuni`, prompt: r`$12$ hommes ont un âge moyen de $40$ ans et $18$ femmes ont un âge moyen de $30$ ans. Quel est l'âge moyen de l'ensemble ?`, type: "qcm", options: [r`$35$`, r`$33$`, r`$34$`, r`$36$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Réunir deux sous-populations`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La moyenne de la population réunie est comprise entre les moyennes des deux sous-populations`, r`La moyenne de la population réunie s'obtient en faisant la moyenne simple des deux moyennes`, r`Si les deux sous-populations ont le même effectif, la moyenne réunie est la moyenne simple des deux moyennes`, r`Pour réunir deux groupes, il faut pondérer les moyennes par les effectifs`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Moyenne de trois groupes`, prompt: r`Trois groupes d'effectifs $10$, $20$ et $30$ ont pour moyennes respectives $8$, $12$ et $16$. Quelle est la moyenne de l'ensemble ?`, type: "qcm", options: [r`$12$`, r`$13{,}33$`, r`$13{,}5$`, r`$14$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver la moyenne d'un groupe`, prompt: r`Dans une classe, $20$ élèves ont une moyenne de $12$ à un contrôle. L'ensemble de la classe, qui compte $30$ élèves, a une moyenne de $13$. Quelle est la moyenne des $10$ autres élèves ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 3 },
    { title: r`Moyenne au milieu`, prompt: r`Deux groupes d'élèves ont pour moyennes respectives $11$ et $15$. La moyenne de l'ensemble vaut $13$. Que peut-on dire des effectifs des deux groupes ?`, type: "qcm", options: [r`Les effectifs des deux groupes sont égaux`, r`Le groupe de moyenne $11$ a plus d'élèves`, r`Le groupe de moyenne $15$ a plus d'élèves`, r`On ne peut rien dire sur les effectifs`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Barycentre des moyennes`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`La moyenne de la population réunie est toujours plus proche de la moyenne du sous-groupe ayant le plus grand effectif`, r`La moyenne de la population réunie est un barycentre des moyennes des sous-populations affecté des effectifs`, r`Si $N_1 = 24$, $\bar{x}_1 = 12$, $N_2 = 16$ et $\bar{x}_2 = 15$, alors la moyenne de l'ensemble vaut $13{,}5$`, r`Si $N_1 = 24$, $\bar{x}_1 = 12$, $N_2 = 16$ et $\bar{x}_2 = 15$, alors la moyenne de l'ensemble vaut $13{,}2$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Moyenne de deux groupes`, prompt: r`Un groupe de $12$ personnes a une moyenne de $14$ et un groupe de $8$ personnes a une moyenne de $9$. Quelle est la moyenne de l'ensemble ?`, type: "qcm", options: [r`$11{,}5$`, r`$11$`, r`$12$`, r`$13$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Retrouver un effectif`, prompt: r`Un groupe comporte $x$ élèves ayant une moyenne de $10$ et $20$ élèves ayant une moyenne de $16$. La moyenne de l'ensemble vaut $14$. Que vaut $x$ ?`, type: "qcm", options: [r`$10$`, r`$20$`, r`$5$`, r`$15$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Moyenne des garçons`, prompt: r`Dans une classe de $30$ élèves, la moyenne est de $13$. Les $18$ filles ont une moyenne de $12$. Quelle est la moyenne des garçons ?`, type: "numeric", answer: { type: "numeric", value: 14.5 }, difficulty: 5 },
    { title: r`Moyenne en fonction de $x$`, prompt: r`Dans une classe de $25$ élèves, $15$ élèves ont une moyenne égale à $x$ et les $10$ autres ont une moyenne de $12$. Exprimer la moyenne de la classe en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "0.6*x+4.8", variable: "x" }, difficulty: 5 },
    { title: r`Propriétés de la moyenne réunie`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Pour trois sous-populations, la moyenne réunie vaut $\frac{N_1\bar{x}_1+N_2\bar{x}_2+N_3\bar{x}_3}{N_1+N_2+N_3}$`, r`La moyenne réunie est nécessairement égale à la moyenne de la sous-population la plus nombreuse`, r`La moyenne réunie est comprise entre la plus petite et la plus grande des moyennes des sous-populations`, r`Si les effectifs de deux sous-populations sont égaux, la moyenne réunie est la moyenne simple des deux moyennes`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Moyenne de trois niveaux`, prompt: r`Dans un lycée, $40$ élèves de première ont une moyenne de $11$, $30$ élèves de terminale ont une moyenne de $14$ et $30$ élèves de seconde ont une moyenne de $10$. Quelle est la moyenne de l'ensemble de ces $100$ élèves ?`, type: "numeric", answer: { type: "numeric", value: 11.6 }, difficulty: 6 },
  ],
  "2nde-statistiques-p2-s4": [
    { title: r`Ajouter un nombre à chaque valeur`, prompt: r`Une série a pour moyenne $12$. On ajoute $3$ à chaque valeur de la série. Quelle est la moyenne de la nouvelle série ?`, type: "qcm", options: [r`$12$`, r`$15$`, r`$9$`, r`$36$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Multiplier chaque valeur par $5$`, prompt: r`Une série a pour moyenne $8$. On multiplie chaque valeur de la série par $5$. Quelle est la moyenne de la nouvelle série ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 1 },
    { title: r`Effet d'une augmentation constante`, prompt: r`Si chaque valeur d'une série est augmentée de $4$, la moyenne augmente-t-elle de $4$ ? Répondre oui ou non.`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Retrancher un nombre à chaque valeur`, prompt: r`Une série a pour moyenne $20$. On retranche $5$ à chaque valeur de la série. Quelle est la moyenne de la nouvelle série ?`, type: "qcm", options: [r`$15$`, r`$25$`, r`$20$`, r`$100$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Transformer par $2x+1$`, prompt: r`Une série a pour moyenne $7$. On remplace chaque valeur $x$ par $2x+1$. Quelle est la moyenne de la nouvelle série ?`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Enchaîner addition et multiplication`, prompt: r`Une série a pour moyenne $10$. On ajoute $2$ à chaque valeur, puis on multiplie le résultat par $3$. Quelle est la moyenne de la nouvelle série ?`, type: "qcm", options: [r`$30$`, r`$32$`, r`$36$`, r`$26$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Températures en degrés Fahrenheit`, prompt: r`Des températures en degrés Celsius ont pour moyenne $20$. On les convertit en degrés Fahrenheit par la formule $F = 1{,}8C+32$. Quelle est la moyenne des températures en degrés Fahrenheit ?`, type: "numeric", answer: { type: "numeric", value: 68 }, difficulty: 2 },
    { title: r`Multiplication d'une série`, prompt: r`Si chaque valeur d'une série est multipliée par $3$, par quel nombre la moyenne est-elle multipliée ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["3"] }, difficulty: 2 },
    { title: r`Transformer par $4x-6$`, prompt: r`Une série a pour moyenne $14$. On remplace chaque valeur $x$ par $4x-6$. Quelle est la moyenne de la nouvelle série ?`, type: "qcm", options: [r`$56$`, r`$44$`, r`$42$`, r`$50$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Propriétés de la linéarité`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si chaque valeur est augmentée de $5$, la moyenne augmente de $5$`, r`Si chaque valeur est multipliée par $2$, la moyenne est multipliée par $2$`, r`La moyenne de $x+3$ est égale à la moyenne de $x$`, r`Si chaque valeur devient $a x_i+b$, la nouvelle moyenne vaut $a\bar{x}+b$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 3 },
    { title: r`Salaire moyen après augmentation`, prompt: r`Le salaire moyen d'une entreprise est de $1\,500$ €. Chaque salaire est augmenté de $3\,\%$. Quel est le nouveau salaire moyen en euros ?`, type: "qcm", options: [r`$1\,503$`, r`$1\,545$`, r`$1\,455$`, r`$1\,800$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Transformer par $5x-10$`, prompt: r`Une série a pour moyenne $24$. On remplace chaque valeur $x$ par $5x-10$. Calculer la moyenne de la nouvelle série.`, type: "numeric", answer: { type: "numeric", value: 110 }, difficulty: 3 },
    { title: r`Retrouver le coefficient $b$`, prompt: r`Une série a pour moyenne $13$. On remplace chaque valeur $x$ par $2x+b$ et la moyenne de la nouvelle série vaut $29$. Quelle est la valeur de $b$ ?`, type: "qcm", options: [r`$3$`, r`$-3$`, r`$16$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Linéarité et pourcentages`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si chaque température en degrés Celsius est convertie par $F=1{,}8C+32$, la moyenne en degrés Fahrenheit vaut $1{,}8\bar{C}+32$`, r`Si on ajoute $10\,\%$ à chaque valeur d'une série, la moyenne augmente de $10\,\%$`, r`Si la moyenne d'une série est $12$, alors après la transformation $y=-x+5$ la nouvelle moyenne vaut $7$`, r`Augmenter chaque valeur de $4$ revient à ajouter $4$ à la moyenne`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Diviser puis ajouter`, prompt: r`Une série a pour moyenne $18$. On remplace chaque valeur $x$ par $\frac{x}{3}+2$. Quelle est la moyenne de la nouvelle série ?`, type: "qcm", options: [r`$6$`, r`$10$`, r`$8$`, r`$12$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Transformer par $3x-4$`, prompt: r`La moyenne d'une série de $20$ valeurs est $15$. On transforme chaque valeur $x$ en $3x-4$. Quelle est la moyenne de la nouvelle série ?`, type: "qcm", options: [r`$45$`, r`$37$`, r`$11$`, r`$41$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Transformer par $-2x+9$`, prompt: r`La moyenne d'une série est $6$. Chaque valeur $x$ devient $-2x+9$. Calculer la moyenne de la nouvelle série.`, type: "numeric", answer: { type: "numeric", value: -3 }, difficulty: 5 },
    { title: r`Nouvelle moyenne en fonction de $x$`, prompt: r`La moyenne d'une série est $x$. Chaque valeur de la série est multipliée par $5$ puis diminuée de $3$. Exprimer la nouvelle moyenne en fonction de $x$, sous forme développée et réduite.`, type: "expression", answer: { type: "expression", expected: "5*x-3", variable: "x" }, difficulty: 5 },
    { title: r`Linéarité de la moyenne`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ? (Plusieurs réponses possibles.)`, type: "multi", options: [r`Si chaque valeur $x_i$ devient $a x_i+b$, la nouvelle moyenne vaut $a\bar{x}+b$`, r`Si chaque valeur est divisée par $4$, la moyenne est divisée par $4$`, r`Ajouter $7$ à chaque valeur divise la moyenne par $7$`, r`Si chaque valeur devient $2x_i+3$ et que la moyenne initiale vaut $5$, la nouvelle moyenne vaut $13$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Retrouver la moyenne initiale`, prompt: r`Après avoir multiplié chaque valeur d'une série par $4$ et retranché $6$, la nouvelle moyenne vaut $30$. Quelle était la moyenne initiale de la série ?`, type: "numeric", answer: { type: "numeric", value: 9 }, difficulty: 6 },
  ],
  "2nde-statistiques-p3-s0": [
    { title: r`Calculer un taux d'évolution en pourcentage`, prompt: r`Une grandeur passe de $200$ à $250$. Quel est son taux d'évolution en pourcentage ?`, type: "qcm", options: [r`$25\,\%$`, r`$20\,\%$`, r`$50\,\%$`, r`$125\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Taux d'évolution en décimal`, prompt: r`Une grandeur passe de $400$ à $460$. Quel est son taux d'évolution, exprimé en décimal ?`, type: "numeric", answer: { type: "numeric", value: 0.15 }, difficulty: 1 },
    { title: r`Reconnaître une baisse de 10 pour cent`, prompt: r`Vrai ou faux : si une grandeur passe de $100$ à $90$, alors son taux d'évolution est $-0.10$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Taux d'évolution négatif en pourcentage`, prompt: r`Une grandeur passe de $50$ à $40$. Quel est son taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: -20 }, difficulty: 1 },
    { title: r`Situations correspondant à une hausse`, prompt: r`Parmi les situations suivantes, lesquelles correspondent à une hausse de la grandeur ?`, type: "multi", options: [r`$V_0=100$ et $V_1=120$`, r`$V_0=200$ et $V_1=150$`, r`$V_0=80$ et $V_1=100$`, r`$V_0=500$ et $V_1=450$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Reconnaître une baisse en pourcentage`, prompt: r`Une grandeur passe de $250$ à $200$. Alors :`, type: "qcm", options: [r`elle augmente de $20\,\%$`, r`elle baisse de $20\,\%$`, r`elle baisse de $25\,\%$`, r`elle augmente de $25\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taux d'évolution d'une hausse`, prompt: r`Une grandeur passe de $1200$ à $1500$. Quel est son taux d'évolution, exprimé en décimal ?`, type: "numeric", answer: { type: "numeric", value: 0.25 }, difficulty: 2 },
    { title: r`Taux d'évolution en pourcentage avec un prix`, prompt: r`Un prix passe de $80$ € à $68$ €. Quel est son taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 2 },
    { title: r`Unicité du taux d'évolution`, prompt: r`Vrai ou faux : le taux d'évolution dépend des unités choisies pour exprimer $V_0$ et $V_1$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Formules du taux d'évolution`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La variation absolue vaut $V_1-V_0$.`, r`Le taux d'évolution vaut $\dfrac{V_1-V_0}{V_0}$.`, r`Un taux d'évolution de $0.08$ correspond à une hausse de $8\,\%$.`, r`Un taux d'évolution de $-0.05$ correspond à une hausse de $5\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Taux d'évolution d'une hausse de 25 pour cent`, prompt: r`Une grandeur passe de $600$ à $750$. Quel est son taux d'évolution en pourcentage ?`, type: "qcm", options: [r`$15\,\%$`, r`$20\,\%$`, r`$25\,\%$`, r`$30\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Retrouver la valeur initiale`, prompt: r`Après une hausse de $25\,\%$, un article coûte $250$ €. Quel était son prix initial ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 3 },
    { title: r`Retrouver la valeur initiale avec 12,5 pour cent`, prompt: r`Après une hausse de $12.5\,\%$, un prix vaut $360$ €. Quelle était sa valeur initiale ?`, type: "numeric", answer: { type: "numeric", value: 320 }, difficulty: 4 },
    { title: r`Traduire un taux d'évolution en égalité`, prompt: r`Le prix d'un article passe de $V_0$ à $V_1$ et le taux d'évolution vaut $t=0.08$. Alors :`, type: "qcm", options: [r`$V_1=0.08\,V_0$`, r`$V_1=0.92\,V_0$`, r`$V_1=1.08\,V_0$`, r`$V_0=1.08\,V_1$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Interpréter une baisse de 150 à 120`, prompt: r`Un prix passe de $150$ € à $120$ €. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La variation absolue vaut $-30$ €.`, r`Le taux d'évolution vaut $-0.2$.`, r`Le prix a baissé de $20\,\%$.`, r`Le prix a baissé de $30\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Évolution de même taux`, prompt: r`Une grandeur passe de $80$ à $100$. Laquelle des évolutions suivantes correspond au même taux d'évolution ?`, type: "qcm", options: [r`de $200$ à $225$`, r`de $200$ à $220$`, r`de $200$ à $240$`, r`de $200$ à $250$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver la valeur initiale après une hausse de 15 pour cent`, prompt: r`Après une hausse de $15\,\%$, un article coûte $253$ €. Quelle était sa valeur initiale ?`, type: "numeric", answer: { type: "numeric", value: 220 }, difficulty: 5 },
    { title: r`Calculer une baisse en pourcentage`, prompt: r`Après une baisse, un prix vaut $72$ € alors qu'il valait $90$ €. Quel est son taux d'évolution en pourcentage ?`, type: "qcm", options: [r`$20\,\%$`, r`$-20\,\%$`, r`$-25\,\%$`, r`$-18\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Taux d'évolution d'une hausse de 150 à 180`, prompt: r`Une grandeur passe de $150$ à $180$. Quel est son taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Synthèse sur le taux d'évolution`, prompt: r`Soit $V_0>0$ et $V_1>0$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$t=\dfrac{V_1-V_0}{V_0}$`, r`$t=\dfrac{V_1}{V_0}-1$`, r`$V_1=(1+t)V_0$`, r`Si $t=-0.25$, alors $V_1=0.25\,V_0$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-statistiques-p3-s1": [
    { title: r`Coefficient associé à une hausse de 15 pour cent`, prompt: r`Augmenter une grandeur de $15\,\%$ revient à la multiplier par :`, type: "qcm", options: [r`$1.15$`, r`$0.15$`, r`$0.85$`, r`$15$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Nouveau prix après une hausse de 15 pour cent`, prompt: r`Un article coûte $80$ €. Après une hausse de $15\,\%$, quel est son nouveau prix ?`, type: "numeric", answer: { type: "numeric", value: 92 }, difficulty: 1 },
    { title: r`Coefficient associé à une baisse de 30 pour cent`, prompt: r`Vrai ou faux : diminuer une grandeur de $30\,\%$ revient à la multiplier par $0.70$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Coefficient multiplicateur d'une baisse`, prompt: r`Quel est le coefficient multiplicateur associé à une baisse de $20\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Reconnaître un coefficient de hausse`, prompt: r`Parmi les coefficients multiplicateurs suivants, lesquels correspondent à une hausse ?`, type: "multi", options: [r`$1.2$`, r`$0.9$`, r`$1.05$`, r`$0.99$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Coefficient multiplicateur d'une baisse de prix`, prompt: r`Un article passe de $80$ € à $56$ €. Quel est le coefficient multiplicateur ?`, type: "qcm", options: [r`$1.3$`, r`$0.7$`, r`$0.3$`, r`$1.7$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient multiplicateur d'une hausse`, prompt: r`Un prix passe de $80$ € à $92$ €. Quel est le coefficient multiplicateur ?`, type: "numeric", answer: { type: "numeric", value: 1.15 }, difficulty: 2 },
    { title: r`Taux d'évolution à partir du coefficient`, prompt: r`Le coefficient multiplicateur d'une évolution vaut $1.25$. Quel est le taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 2 },
    { title: r`Hausse et baisse de même pourcentage`, prompt: r`Vrai ou faux : une hausse de $15\,\%$ suivie d'une baisse de $15\,\%$ ramène le prix à sa valeur initiale. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Propriétés du coefficient multiplicateur`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$CM=\dfrac{V_1}{V_0}$`, r`$CM=1+t$`, r`Si $CM=0.8$, alors la grandeur a baissé de $20\,\%$.`, r`Si $CM=1.2$, alors la grandeur a baissé de $20\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Nouveau prix après une hausse de 20 pour cent`, prompt: r`Un article coûte $150$ €. Après une hausse de $20\,\%$, quel est son nouveau prix ?`, type: "qcm", options: [r`$170$ €`, r`$175$ €`, r`$180$ €`, r`$200$ €`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Nouveau prix après une baisse de 12 pour cent`, prompt: r`Un article coûte $250$ €. Après une baisse de $12\,\%$, quel est son nouveau prix ?`, type: "numeric", answer: { type: "numeric", value: 220 }, difficulty: 3 },
    { title: r`Taux d'évolution d'un prix`, prompt: r`Un prix initial de $120$ € devient $150$ €. Quel est le taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 4 },
    { title: r`Taux d'évolution d'un coefficient inférieur à 1`, prompt: r`Le coefficient multiplicateur d'une évolution vaut $0.92$. Le taux d'évolution en pourcentage est :`, type: "qcm", options: [r`$-8\,\%$`, r`$8\,\%$`, r`$-92\,\%$`, r`$92\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Interpréter un coefficient de 0,7`, prompt: r`Un article passe de $80$ € à $56$ €. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur vaut $0.7$.`, r`Le taux d'évolution vaut $-0.3$.`, r`Le prix a baissé de $30\,\%$.`, r`Le prix a baissé de $25\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient global d'une hausse puis d'une baisse`, prompt: r`Un prix augmente de $15\,\%$ puis diminue de $15\,\%$. Le coefficient multiplicateur global est :`, type: "qcm", options: [r`$1$`, r`$1.15$`, r`$0.85$`, r`$0.9775$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver un prix initial après une hausse de 8 pour cent`, prompt: r`Après une hausse de $8\,\%$, un article coûte $324$ €. Quel était son prix initial ?`, type: "numeric", answer: { type: "numeric", value: 300 }, difficulty: 5 },
    { title: r`Coefficient d'une baisse de 250 à 210`, prompt: r`Un prix initial de $250$ € devient $210$ € après une baisse. Le coefficient multiplicateur associé est :`, type: "qcm", options: [r`$0.16$`, r`$1.16$`, r`$0.84$`, r`$1.19$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Retrouver un prix initial après une hausse de 40 pour cent`, prompt: r`Un article coûte $350$ € après une hausse de $40\,\%$. Quel était son prix initial ?`, type: "numeric", answer: { type: "numeric", value: 250 }, difficulty: 6 },
    { title: r`Synthèse sur les coefficients multiplicateurs`, prompt: r`Un article coûte $200$ €. Son prix augmente de $30\,\%$, puis baisse de $20\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $1.04$.`, r`Le prix final vaut $208$ €.`, r`Le taux d'évolution global vaut $4\,\%$.`, r`Le prix final vaut $200$ €.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-statistiques-p3-s2": [
    { title: r`Deux hausses successives de 10 pour cent`, prompt: r`Augmenter une grandeur de $10\,\%$ puis encore de $10\,\%$ revient à la multiplier par :`, type: "qcm", options: [r`$1.21$`, r`$1.20$`, r`$1.10$`, r`$1$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Taux global de deux hausses`, prompt: r`Un prix augmente de $20\,\%$ puis de $10\,\%$. Quel est le taux d'évolution global en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 1 },
    { title: r`Additivité des taux`, prompt: r`Vrai ou faux : deux hausses successives de $10\,\%$ équivalent à une hausse globale de $20\,\%$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Coefficient global d'une hausse et d'une baisse`, prompt: r`Un prix augmente de $20\,\%$ puis diminue de $10\,\%$. Quel est le coefficient multiplicateur global ?`, type: "numeric", answer: { type: "numeric", value: 1.08 }, difficulty: 1 },
    { title: r`Composition des évolutions`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$CM_{\text{global}}=CM_1\times CM_2$`, r`Le taux d'évolution global est la somme des taux d'évolution successifs.`, r`Le taux d'évolution global est le produit des taux d'évolution successifs.`, r`Une hausse de $10\,\%$ suivie d'une hausse de $10\,\%$ donne une hausse globale de $21\,\%$.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Taux global d'une hausse puis d'une baisse`, prompt: r`Un article augmente de $20\,\%$ puis diminue de $10\,\%$. Le taux d'évolution global est :`, type: "qcm", options: [r`$+10\,\%$`, r`$+8\,\%$`, r`$-8\,\%$`, r`$+30\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Coefficient global de deux hausses`, prompt: r`Un prix augmente de $15\,\%$ puis de $20\,\%$. Quel est le coefficient multiplicateur global ?`, type: "numeric", answer: { type: "numeric", value: 1.38 }, difficulty: 2 },
    { title: r`Prix final après deux évolutions`, prompt: r`Un article coûte $150$ €. Il augmente de $20\,\%$ puis diminue de $10\,\%$. Quel est son prix final ?`, type: "numeric", answer: { type: "numeric", value: 162 }, difficulty: 2 },
    { title: r`Hausse et baisse symétriques`, prompt: r`Vrai ou faux : une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ donne une baisse globale de $1\,\%$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Analyser une hausse de 20 pour cent puis une baisse de 10 pour cent`, prompt: r`Un prix augmente de $20\,\%$ puis diminue de $10\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $1.08$.`, r`Le taux d'évolution global vaut $0.08$.`, r`La hausse globale est de $8\,\%$.`, r`Le prix final est égal au prix initial.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Hausse de 25 pour cent puis baisse de 20 pour cent`, prompt: r`Un article augmente de $25\,\%$ puis diminue de $20\,\%$. Le coefficient multiplicateur global est :`, type: "qcm", options: [r`$1.05$`, r`$0.95$`, r`$1$`, r`$1.2$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Taux global d'une hausse de 30 pour cent et d'une baisse de 20 pour cent`, prompt: r`Un prix augmente de $30\,\%$, puis diminue de $20\,\%$. Quel est le taux d'évolution global en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 3 },
    { title: r`Deux hausses successives de 10 pour cent sur 250 euros`, prompt: r`Un article coûte $250$ €. Après deux hausses successives de $10\,\%$, quel est son prix final ?`, type: "numeric", answer: { type: "numeric", value: 302.5 }, difficulty: 4 },
    { title: r`Interpréter une hausse puis une baisse de 10 pour cent`, prompt: r`Un prix augmente de $10\,\%$ puis diminue de $10\,\%$. Par rapport au prix initial, le prix final :`, type: "qcm", options: [r`augmente de $1\,\%$`, r`reste inchangé`, r`baisse de $10\,\%$`, r`baisse de $1\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Analyser deux hausses successives de 10 pour cent`, prompt: r`Un prix subit deux hausses successives de $10\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $1.21$.`, r`Le taux d'évolution global vaut $21\,\%$.`, r`Le prix final vaut le prix initial multiplié par $1.21$.`, r`Le taux d'évolution global vaut $20\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Hausse de 40 pour cent puis baisse de 25 pour cent`, prompt: r`Un article augmente de $40\,\%$ puis diminue de $25\,\%$. Par rapport au prix initial, le prix final :`, type: "qcm", options: [r`baisse de $5\,\%$`, r`reste inchangé`, r`augmente de $5\,\%$`, r`augmente de $15\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Retrouver une seconde évolution`, prompt: r`Un prix augmente de $20\,\%$, puis subit une seconde évolution. Le coefficient multiplicateur global vaut $1.5$. Quel est le taux de la seconde évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 5 },
    { title: r`Taux global d'une hausse de 25 pour cent puis d'une baisse de 20 pour cent`, prompt: r`Un prix augmente de $25\,\%$, puis diminue de $20\,\%$. Le taux d'évolution global est :`, type: "qcm", options: [r`$-5\,\%$`, r`$0\,\%$`, r`$+5\,\%$`, r`$+45\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Retrouver le prix initial après deux hausses`, prompt: r`Un article coûte $378$ € après une hausse de $20\,\%$ suivie d'une hausse de $5\,\%$. Quel était son prix initial ?`, type: "numeric", answer: { type: "numeric", value: 300 }, difficulty: 6 },
    { title: r`Synthèse sur une hausse puis une baisse`, prompt: r`Un prix augmente de $20\,\%$, puis baisse de $25\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $0.9$.`, r`Le taux d'évolution global vaut $-0.1$.`, r`Le prix final vaut $0.9$ fois le prix initial.`, r`Le prix final est supérieur au prix initial.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-statistiques-p3-s3": [
    { title: r`Coefficient de l'évolution réciproque`, prompt: r`Pour revenir à la valeur initiale après une évolution de coefficient multiplicateur $CM$, il faut multiplier par :`, type: "qcm", options: [r`$1-CM$`, r`$-CM$`, r`$\dfrac{1}{CM}$`, r`$CM$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Revenir après une hausse de 25 pour cent`, prompt: r`Après une hausse de $25\,\%$, par quel coefficient faut-il multiplier le nouveau prix pour revenir au prix initial ?`, type: "numeric", answer: { type: "numeric", value: 0.8 }, difficulty: 1 },
    { title: r`Réciproque d'une hausse de 20 pour cent`, prompt: r`Vrai ou faux : après une hausse de $20\,\%$, il faut une baisse de $20\,\%$ pour revenir au prix initial. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Coefficient réciproque d'une baisse de 20 pour cent`, prompt: r`Après une baisse de $20\,\%$, quel est le coefficient multiplicateur de l'évolution réciproque ?`, type: "numeric", answer: { type: "numeric", value: 1.25 }, difficulty: 1 },
    { title: r`Premières propriétés de l'évolution réciproque`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient de l'évolution réciproque vaut $\dfrac{1}{CM}$.`, r`Le coefficient initial et le coefficient réciproque ont pour produit $1$.`, r`Le taux de l'évolution réciproque est toujours l'opposé du taux initial.`, r`Après une hausse de $25\,\%$, le coefficient réciproque vaut $0.8$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Baisse permettant de compenser une hausse de 25 pour cent`, prompt: r`Après une hausse de $25\,\%$, quelle baisse en pourcentage permet de revenir au prix initial ?`, type: "qcm", options: [r`une baisse de $25\,\%$`, r`une baisse de $20\,\%$`, r`une baisse de $30\,\%$`, r`une hausse de $20\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Réciproque d'une hausse de 60 pour cent`, prompt: r`Après une hausse de $60\,\%$, quel est le coefficient multiplicateur de l'évolution réciproque ?`, type: "numeric", answer: { type: "numeric", value: 0.625 }, difficulty: 2 },
    { title: r`Compenser une baisse de 50 pour cent`, prompt: r`Après une baisse de $50\,\%$, quelle hausse en pourcentage permet de revenir à la valeur initiale ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 2 },
    { title: r`Opposé du taux initial`, prompt: r`Vrai ou faux : l'évolution réciproque d'une hausse de $25\,\%$ est une baisse de $25\,\%$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 3 },
    { title: r`Analyser la réciproque d'une hausse de 25 pour cent`, prompt: r`Après une hausse de $25\,\%$, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur de la hausse vaut $1.25$.`, r`Le coefficient de l'évolution réciproque vaut $0.8$.`, r`L'évolution réciproque est une baisse de $20\,\%$.`, r`L'évolution réciproque est une baisse de $25\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Hausse permettant de compenser une baisse de 20 pour cent`, prompt: r`Après une baisse de $20\,\%$, quelle hausse en pourcentage permet de revenir au prix initial ?`, type: "qcm", options: [r`$20\,\%$`, r`$25\,\%$`, r`$30\,\%$`, r`$80\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Réciproque d'une hausse de 28 pour cent`, prompt: r`Après une hausse de $28\,\%$, quel est le coefficient multiplicateur de l'évolution réciproque ?`, type: "numeric", answer: { type: "numeric", value: 0.78125 }, difficulty: 3 },
    { title: r`Retrouver un prix initial après une hausse de 25 pour cent`, prompt: r`Après une hausse de $25\,\%$, un article coûte $125$ €. Quel était son prix initial ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 4 },
    { title: r`Taux de l'évolution réciproque d'une multiplication par 1,25`, prompt: r`Une grandeur a été multipliée par $1.25$. Pour revenir à sa valeur initiale, on la multiplie par $0.8$. Le taux de l'évolution réciproque est :`, type: "qcm", options: [r`$+20\,\%$`, r`$-25\,\%$`, r`$+25\,\%$`, r`$-20\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Analyser la réciproque d'une hausse de 60 pour cent`, prompt: r`Une grandeur augmente de $60\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur de la hausse vaut $1.6$.`, r`Le coefficient réciproque vaut $0.625$.`, r`L'évolution réciproque est une baisse de $37.5\,\%$.`, r`L'évolution réciproque est une baisse de $60\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Baisse réciproque d'une hausse de 50 pour cent`, prompt: r`Après une hausse de $50\,\%$, quelle baisse permet de revenir à la valeur initiale ?`, type: "qcm", options: [r`une baisse d'environ $33.3\,\%$`, r`une baisse de $50\,\%$`, r`une baisse de $25\,\%$`, r`une baisse d'environ $66.7\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Baisse réciproque d'une hausse de 60 pour cent`, prompt: r`Après une hausse de $60\,\%$, quelle baisse en pourcentage permet de revenir à la valeur initiale ?`, type: "numeric", answer: { type: "numeric", value: 37.5 }, difficulty: 5 },
    { title: r`Formule du taux réciproque`, prompt: r`Soit $t$ le taux d'évolution d'une grandeur. Le taux de l'évolution réciproque est :`, type: "qcm", options: [r`$-t$`, r`$\dfrac{1}{1+t}-1$`, r`$1+t$`, r`$\dfrac{1}{t}$`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Prix intermédiaire avant l'évolution réciproque`, prompt: r`Un article augmente de $25\,\%$, puis on applique l'évolution réciproque. Son prix final est $96$ €. Quel était son prix juste après la hausse ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 6 },
    { title: r`Synthèse sur l'évolution réciproque`, prompt: r`Soit une évolution de coefficient $CM$ et son évolution réciproque de coefficient $CM'$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$CM'=\dfrac{1}{CM}$`, r`$CM\times CM'=1$`, r`Si $CM=1.25$, alors $CM'=0.8$.`, r`Le taux de l'évolution réciproque est toujours l'opposé du taux initial.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-statistiques-p3-s4": [
    { title: r`Indice d'une valeur à partir de la référence`, prompt: r`Une grandeur vaut $200$ à la date de référence, où son indice est $100$. Elle vaut $240$ ensuite. Quel est son indice ?`, type: "qcm", options: [r`$120$`, r`$108$`, r`$80$`, r`$140$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Taux d'évolution déduit d'un indice`, prompt: r`Un indice passe de $100$ à $125$. Quel est le taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Indice et hausse de 8 pour cent`, prompt: r`Vrai ou faux : une hausse de $8\,\%$ correspond à l'indice $108$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 1 },
    { title: r`Calculer un indice`, prompt: r`Une valeur de référence $V_0=50$ a pour indice $100$. Quelle est l'indice d'une valeur $V_1=60$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 1 },
    { title: r`Premières propriétés des indices`, prompt: r`Parmi les affirmations suivantes sur les indices, lesquelles sont vraies ?`, type: "multi", options: [r`Un indice de $115$ correspond à une hausse de $15\,\%$.`, r`Un indice de $90$ correspond à une baisse de $10\,\%$.`, r`Un indice se calcule par $I=100\times\dfrac{V}{V_{\text{réf}}}$.`, r`Un indice de $105$ correspond à une baisse de $5\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 2 },
    { title: r`Taux d'évolution d'une baisse d'indice`, prompt: r`Une grandeur passe d'un indice $100$ à un indice $92$. Le taux d'évolution est :`, type: "qcm", options: [r`$8\,\%$`, r`$-8\,\%$`, r`$-92\,\%$`, r`$-0.08\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taux d'évolution d'un indice 132`, prompt: r`Un prix passe de l'indice $100$ à l'indice $132$. Quel est son taux d'évolution en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 32 }, difficulty: 2 },
    { title: r`Indice après une hausse de 20 pour cent`, prompt: r`Le prix d'un article augmente de $20\,\%$. Par quel indice est-il représenté si l'indice de départ est $100$ ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 2 },
    { title: r`Baisse de 20 pour cent et indice 80`, prompt: r`Vrai ou faux : si une grandeur passe de l'indice $100$ à l'indice $80$, alors elle a baissé de $20\,\%$. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["vrai"] }, difficulty: 3 },
    { title: r`Interpréter un indice de 125`, prompt: r`Un article a pour indice $125$ par rapport à une année de référence d'indice $100$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le prix a augmenté de $25\,\%$.`, r`Le coefficient multiplicateur vaut $1.25$.`, r`Le taux d'évolution vaut $0.25$.`, r`Le prix a augmenté de $125\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Prix final à partir de l'indice`, prompt: r`Un article valait $80$ € à l'année de référence. Son indice est maintenant $135$. Quel est son nouveau prix ?`, type: "qcm", options: [r`$108$ €`, r`$135$ €`, r`$100$ €`, r`$116$ €`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Nouveau prix avec un indice de 118`, prompt: r`Un article coûte $250$ € à l'année de référence, où l'indice vaut $100$. Son indice passe à $118$. Quel est son nouveau prix en euros ?`, type: "numeric", answer: { type: "numeric", value: 295 }, difficulty: 3 },
    { title: r`Indice final après une baisse de prix`, prompt: r`Un prix passe de $180$ € à $153$ €. Si l'indice initial est $100$, quel est l'indice final ?`, type: "numeric", answer: { type: "numeric", value: 85 }, difficulty: 4 },
    { title: r`Coefficient multiplicateur et indice 140`, prompt: r`Le prix d'un produit a pour indice $140$ par rapport à une base $100$. Quel est le coefficient multiplicateur associé à cette évolution ?`, type: "qcm", options: [r`$0.4$`, r`$140$`, r`$1.04$`, r`$1.4$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Indice et taux pour un prix de 200 à 250 euros`, prompt: r`Un article valait $200$ € à l'année de référence, où l'indice vaut $100$. Il coûte maintenant $250$ €. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'indice final vaut $125$.`, r`Le coefficient multiplicateur vaut $1.25$.`, r`Le taux d'évolution vaut $25\,\%$.`, r`L'indice final vaut $110$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Indice après deux hausses successives`, prompt: r`Un article a vu son prix augmenter de $20\,\%$ en un an, puis de $10\,\%$ l'année suivante. Son indice, initialement fixé à $100$, vaut après ces deux évolutions :`, type: "qcm", options: [r`$130$`, r`$132$`, r`$120$`, r`$112$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Taux d'évolution entre deux indices`, prompt: r`Un indice base $100$ en 2015 vaut $80$ en 2020 et $128$ en 2022. Quel est le taux d'évolution en pourcentage entre 2020 et 2022 ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 5 },
    { title: r`Retour à la valeur de référence`, prompt: r`Un prix a pour indice $150$ par rapport à une base $100$. Pour revenir à la valeur de référence, par quel nombre faut-il multiplier ce prix ?`, type: "qcm", options: [r`$0.15$`, r`$1.5$`, r`$\dfrac{2}{3}\approx0.667$`, r`$-0.5$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Indice final après une hausse et une baisse`, prompt: r`Un prix augmente de $20\,\%$, puis baisse de $20\,\%$. Son indice initial est $100$. Quel est son indice final ?`, type: "numeric", answer: { type: "numeric", value: 96 }, difficulty: 6 },
    { title: r`Synthèse sur l'évolution d'un indice`, prompt: r`Un article avait pour indice $120$ en 2020 et pour indice $150$ en 2022, avec une base $100$ en 2018. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Entre 2020 et 2022, le prix a augmenté de $25\,\%$.`, r`L'indice a augmenté de $30$ points.`, r`Entre 2020 et 2022, le taux d'évolution vaut $0.25$.`, r`Entre 2020 et 2022, le prix a augmenté de $30\,\%$.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 6 },
  ],
  "2nde-pourcentages-p2-s0": [
    { title: r`Coefficient global de trois évolutions successives`, prompt: r`Un article augmente de $25\,\%$, puis diminue de $20\,\%$, puis augmente de $10\,\%$. Quel est le coefficient multiplicateur global ?`, type: "numeric", answer: { type: "numeric", value: 1.1 }, difficulty: 1 },
    { title: r`Taux global de deux hausses successives`, prompt: r`Un prix augmente de $20\,\%$, puis augmente encore de $10\,\%$. Quel est le taux d'évolution global ?`, type: "qcm", options: [r`$30\,\%$`, r`$32\,\%$`, r`$132\,\%$`, r`$22\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Hausse et baisse symétriques : retour au prix initial ?`, prompt: r`Vrai ou faux : appliquer une hausse de $20\,\%$ puis une baisse de $20\,\%$ à un prix revient à lui rendre sa valeur initiale. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Prix final après une hausse de 15 pour cent et une baisse de 25 pour cent`, prompt: r`Un article coûte $400$ €. Son prix augmente de $15\,\%$, puis diminue de $25\,\%$. Quel est son prix final, en euros ?`, type: "numeric", answer: { type: "numeric", value: 345 }, difficulty: 1 },
    { title: r`Propriétés du coefficient multiplicateur global`, prompt: r`Parmi les affirmations suivantes sur des évolutions successives d'une grandeur $V_0>0$, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global est le produit des coefficients multiplicateurs de chaque évolution.`, r`Le taux d'évolution global est la somme des taux d'évolution successifs.`, r`Modifier l'ordre des évolutions successives change le coefficient multiplicateur global.`, r`Le coefficient multiplicateur global dépend uniquement de la valeur initiale et de la valeur finale.`], answer: { type: "multi", correct: [0, 3] }, difficulty: 2 },
    { title: r`Coefficient global de trois hausses identiques`, prompt: r`Un prix augmente de $10\,\%$ chaque année pendant $3$ années de suite. Par quel coefficient multiplicateur global est-il multiplié ?`, type: "numeric", answer: { type: "numeric", value: 1.331 }, difficulty: 2 },
    { title: r`Taux global de trois évolutions alternées`, prompt: r`Un prix augmente de $10\,\%$, diminue de $10\,\%$, puis augmente de $10\,\%$. Quel est le taux d'évolution global ?`, type: "qcm", options: [r`$+10\,\%$`, r`$-1\,\%$`, r`$+8{,}9\,\%$`, r`$+33{,}1\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Coefficient global en fonction du taux x`, prompt: r`Un prix augmente d'abord de $x\,\%$ (où $x$ est un nombre réel), puis augmente de $50\,\%$. Exprimer le coefficient multiplicateur global en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1.5+0.015*x", variable: "x" }, difficulty: 2 },
    { title: r`Développement du produit de deux coefficients`, prompt: r`Un prix augmente de $20\,\%$, puis de $15\,\%$. Lequel des nombres suivants est égal au coefficient multiplicateur global ?`, type: "qcm", options: [r`$1+0{,}20+0{,}15+0{,}20\times0{,}15$`, r`$1+0{,}20+0{,}15$`, r`$0{,}20\times0{,}15$`, r`$1{,}20\times0{,}15$`], answer: { type: "qcm", correct: [0] }, difficulty: 3 },
    { title: r`Retrouver le prix initial à partir du prix final`, prompt: r`Après une hausse de $20\,\%$ puis une baisse de $10\,\%$, un article coûte $270$ €. Quel était son prix initial, en euros ?`, type: "numeric", answer: { type: "numeric", value: 250 }, difficulty: 3 },
    { title: r`Quel taux de baisse compense une hausse de 60 pour cent ?`, prompt: r`Un prix augmente de $60\,\%$. Quel taux de baisse, en pourcentage, faut-il appliquer ensuite pour revenir exactement au prix initial ?`, type: "short", answer: { type: "short", accepted: ["37,5"] }, difficulty: 3 },
    { title: r`Taux global de quatre hausses annuelles de 5 pour cent`, prompt: r`Le prix d'un article augmente de $5\,\%$ chaque année pendant $4$ ans. Quel est le taux d'évolution global, en pourcentage ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 21.55, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Bilan de trois évolutions sur un article de 200 euros`, prompt: r`Un article coûte $200$ €. Son prix augmente de $20\,\%$, puis diminue de $25\,\%$, puis augmente de $10\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $0{,}99$.`, r`Le prix final est de $198$ €.`, r`La hausse globale est de $5\,\%$.`, r`Le prix final est supérieur au prix initial.`], answer: { type: "multi", correct: [0, 1] }, difficulty: 4 },
    { title: r`Une baisse égale en euros à la hausse précédente`, prompt: r`Un article coûte $100$ €. Son prix augmente de $10\,\%$, ce qui représente une hausse de $10$ €. Le vendeur veut ensuite appliquer une baisse qui vaille exactement $10$ € sur le nouveau prix. Quel taux de baisse, en pourcentage, doit-il appliquer ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 9.09, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Évolution globale de trois variations de 20 pour cent`, prompt: r`Un prix augmente de $20\,\%$, puis diminue de $20\,\%$, puis augmente de $20\,\%$. Quelle est l'évolution globale ?`, type: "qcm", options: [r`$+20\,\%$`, r`$-4\,\%$`, r`$+16\,\%$`, r`$+15{,}2\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 4 },
    { title: r`Retrouver la troisième évolution connaissant la hausse globale`, prompt: r`Un article subit trois évolutions successives. Son prix augmente d'abord de $20\,\%$, puis diminue de $25\,\%$. Après une troisième évolution, son prix final dépasse son prix initial de $8\,\%$. Quel est le taux d'évolution de la troisième évolution, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 4 },
    { title: r`Deux évolutions de taux opposés t et moins t`, prompt: r`Soit $t$ un réel tel que $0<t<1$. Une grandeur subit une hausse de taux $t$, puis une baisse de $t$ (c'est-à-dire une évolution de taux $-t$). Quel est le taux d'évolution global ?`, type: "qcm", options: [r`$0$`, r`$t^2$`, r`$-t^2$`, r`$-2t$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Taux global d'une hausse et d'une baisse de même taux x`, prompt: r`Un prix augmente de $x\,\%$ (où $x$ est un nombre réel), puis diminue de $x\,\%$. Exprimer le taux d'évolution global en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "-0.0001*x^2", variable: "x" }, difficulty: 5 },
    { title: r`Comparaison de deux placements à intérêts composés sur deux ans`, prompt: r`Un capital est placé à intérêts composés sur deux ans. Le placement A rapporte $3\,\%$ la première année puis $5\,\%$ la seconde. Le placement B rapporte $4\,\%$ chaque année. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global du placement A vaut $1{,}0815$.`, r`Le coefficient multiplicateur global du placement B vaut $1{,}0816$.`, r`Les deux placements donnent exactement le même capital final.`, r`Le placement B est légèrement plus avantageux que le placement A.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Baisse unique ramenant un prix augmenté de 20 pour cent puis de 25 pour cent`, prompt: r`Un article augmente de $20\,\%$, puis une seconde fois de $25\,\%$. Quel taux de baisse unique, en pourcentage, ramènerait son prix à sa valeur initiale ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 33.33, tolerance: 0.005 }, difficulty: 6 },
  ],
  "2nde-pourcentages-p2-s1": [
    { title: r`Taux annuel moyen d'une population en hausse`, prompt: r`Une ville comptait $2\,500$ habitants en 2020 et $3\,600$ habitants en 2022. Quel est le taux d'évolution annuel moyen de sa population entre 2020 et 2022 ?`, type: "qcm", options: [r`$44\,\%$`, r`$22\,\%$`, r`$20\,\%$`, r`$10\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Taux annuel moyen d'un chiffre d'affaires sur trois ans`, prompt: r`Le chiffre d'affaires d'une entreprise est passé de $125\,000$ € à $216\,000$ € en trois ans. Quel est le taux d'évolution annuel moyen, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Taux moyen et moitié du taux global`, prompt: r`Un prix passe de $100$ € à $121$ € en deux ans. Le taux d'évolution annuel moyen est-il supérieur, inférieur ou égal à la moitié du taux d'évolution global ? Répondre par « supérieur », « inférieur » ou « égal ».`, type: "short", answer: { type: "short", accepted: ["inferieur"] }, difficulty: 1 },
    { title: r`Taux annuel moyen de la valeur d'un véhicule`, prompt: r`Un véhicule acheté $20\,000$ € ne vaut plus que $16\,200$ € deux ans plus tard. Quel est le taux d'évolution annuel moyen de sa valeur, en pourcentage ?`, type: "qcm", options: [r`$-10\,\%$`, r`$-19\,\%$`, r`$-9{,}5\,\%$`, r`$-5\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Définition du coefficient multiplicateur moyen`, prompt: r`Soit une grandeur passant d'une valeur $V_0>0$ à une valeur $V_n>0$ en $n$ étapes ($n \ge 1$). On note $t_{\text{moyen}}$ le taux d'évolution moyen par étape. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`$(CM_{\text{moyen}})^n = \dfrac{V_n}{V_0}$`, r`$t_{\text{moyen}} = \left(\dfrac{V_n}{V_0}\right)^{1/n}$`, r`Pour $n=2$, $CM_{\text{moyen}} = \sqrt{\dfrac{V_2}{V_0}}$`, r`Si $V_n < V_0$, alors $CM_{\text{moyen}} < 1$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Valeur d'une action après trois hausses moyennes`, prompt: r`Une action valait $50$ € le 1er janvier 2020. Sa valeur a augmenté en moyenne de $20\,\%$ par an pendant trois ans. Quelle est sa valeur au bout de ces trois ans, en euros ?`, type: "numeric", answer: { type: "numeric", value: 86.4 }, difficulty: 2 },
    { title: r`Taux moyen de deux hausses différentes`, prompt: r`Un prix augmente de $15\,\%$ la première année, puis de $25\,\%$ la deuxième année. Quel est le taux d'évolution annuel moyen sur ces deux années, arrondi au dixième de pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 19.9, tolerance: 0.05 }, difficulty: 2 },
    { title: r`Coefficient multiplicateur moyen en fonction du taux global`, prompt: r`Une grandeur a augmenté de $x\,\%$ en deux ans (avec $x>-100$). Exprimer son coefficient multiplicateur moyen annuel en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt(1+x/100)", variable: "x" }, difficulty: 2 },
    { title: r`Taux moyen de trois évolutions contrastées`, prompt: r`Un prix augmente de $20\,\%$, puis baisse de $10\,\%$, puis augmente de $60\,\%$. Quel est le taux d'évolution moyen par étape, en pourcentage ?`, type: "qcm", options: [r`$23{,}3\,\%$`, r`$24{,}3\,\%$`, r`$20\,\%$`, r`$72{,}8\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Hausses de 20 pour cent puis 5 pour cent : comparaison`, prompt: r`Un article augmente de $20\,\%$ la première année, puis de $5\,\%$ la deuxième année. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $1{,}26$`, r`Le taux d'évolution moyen annuel est exactement égal à $12{,}5\,\%$`, r`Le taux d'évolution moyen annuel est strictement inférieur à $12{,}5\,\%$`, r`Le taux d'évolution global vaut $26\,\%$`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Retrouver l'effectif de départ avec le taux moyen`, prompt: r`Après trois années de hausse moyenne de $10\,\%$ par an, une entreprise compte $1\,331$ salariés. Combien de salariés comptait-elle trois ans plus tôt ?`, type: "numeric", answer: { type: "numeric", value: 1000 }, difficulty: 3 },
    { title: r`Lien entre taux moyen et taux successifs`, prompt: r`Deux évolutions successives ont pour taux $a$ et $b$ (en décimal, avec $a>-1$ et $b>-1$). On note $t$ le taux d'évolution moyen par étape. Quelle égalité est toujours vraie ?`, type: "qcm", options: [r`$t = \dfrac{a+b}{2}$`, r`$t > \dfrac{a+b}{2}$`, r`$1+t = \dfrac{(1+a)+(1+b)}{2}$`, r`$(1+t)^2 = (1+a)(1+b)$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Hausse et baisse symétriques de 20 pour cent`, prompt: r`Un prix augmente de $20\,\%$ la première année, puis baisse de $20\,\%$ la deuxième année. Quel est le taux d'évolution annuel moyen sur ces deux années, arrondi au centième de pourcentage ?`, type: "numeric", answer: { type: "numeric", value: -2.02, tolerance: 0.005 }, difficulty: 4 },
    { title: r`Comparer deux placements sur deux ans`, prompt: r`Un placement A a rapporté $21\,\%$ en deux ans. Un placement B a rapporté $10\,\%$ la première année, puis $11\,\%$ la deuxième année. Quel placement a le meilleur taux d'évolution annuel moyen, et quelle est la valeur de ce taux ?`, type: "qcm", options: [r`Le placement A, avec un taux moyen de $10\,\%$`, r`Le placement B, avec un taux moyen d'environ $10{,}50\,\%$`, r`Le placement A, avec un taux moyen d'environ $10{,}5\,\%$`, r`Les deux placements, avec le même taux moyen de $10{,}5\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Nombre d'années pour doubler à 10 pour cent par an`, prompt: r`Un prix augmente en moyenne de $10\,\%$ par an. Au bout de combien d'années est-il multiplié par plus de $2$ pour la première fois ?`, type: "qcm", options: [r`$7$`, r`$8$`, r`$9$`, r`$10$`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Coefficient moyen avec une hausse inconnue et 50 pour cent`, prompt: r`Une grandeur augmente de $x\,\%$ la première année, puis subit une hausse de $50\,\%$ la deuxième année (avec $x>-100$). Exprimer son coefficient multiplicateur moyen annuel en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "sqrt((1+x/100)*1.5)", variable: "x" }, difficulty: 4 },
    { title: r`Retrouver la seconde évolution connaissant la moyenne`, prompt: r`Un prix augmente de $50\,\%$ la première année. Sur les deux années, le taux d'évolution annuel moyen est de $20\,\%$. Quel a été le taux d'évolution du prix la deuxième année, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: -4 }, difficulty: 5 },
    { title: r`Taux moyen nécessaire pour doubler en trois ans`, prompt: r`Une entreprise souhaite multiplier son chiffre d'affaires par $2$ en trois ans. Quel taux d'évolution annuel moyen, arrondi au dixième de pourcentage, doit-elle atteindre ?`, type: "numeric", answer: { type: "numeric", value: 26, tolerance: 0.05 }, difficulty: 5 },
    { title: r`Synthèse : chiffre d'affaires d'une entreprise sur trois ans`, prompt: r`Le chiffre d'affaires d'une entreprise était de $200\,000$ € en 2020. Il a augmenté de $20\,\%$ en 2021, puis de $50\,\%$ en 2022, puis a diminué de $4\,\%$ en 2023. Quel est le taux d'évolution annuel moyen entre 2020 et 2023, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 6 },
    { title: r`Synthèse : deux magasins, même chiffre d'affaires`, prompt: r`Deux magasins A et B avaient le même chiffre d'affaires en 2021. Entre 2021 et 2023, le chiffre d'affaires de A a augmenté de $21\,\%$, tandis que celui de B a augmenté de $10\,\%$ en 2022 puis de $10\,\%$ en 2023. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le taux d'évolution annuel moyen de A est de $10\,\%$`, r`Le taux d'évolution annuel moyen de B est de $10\,\%$`, r`Le magasin A a le plus fort taux d'évolution annuel moyen, car $21>10$`, r`Le taux d'évolution global de B entre 2021 et 2023 est de $21\,\%$`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
  ],
  "2nde-pourcentages-p2-s2": [
    { title: r`Définition d'évolutions équivalentes`, prompt: r`Deux successions d'évolutions sont dites équivalentes lorsque :`, type: "qcm", options: [r`elles comportent le même nombre d'évolutions.`, r`la somme de leurs taux d'évolution est la même.`, r`elles ont le même coefficient multiplicateur global.`, r`elles ont le même taux d'évolution à chaque étape.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Taux manquant après une hausse de 25 pour cent`, prompt: r`Un prix augmente d'abord de $25\,\%$, puis subit une seconde évolution de taux $t_2$. Globalement, il a augmenté de $50\,\%$. Quel est le taux $t_2$, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 1 },
    { title: r`Évolution unique équivalente à une hausse puis une baisse`, prompt: r`Une hausse de $50\,\%$ suivie d'une baisse de $20\,\%$ équivaut à :`, type: "qcm", options: [r`une hausse de $30\,\%$`, r`une baisse de $20\,\%$`, r`une évolution nulle`, r`une hausse de $20\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 1 },
    { title: r`Taux annuel moyen d'une hausse de 21 pour cent en deux ans`, prompt: r`Le prix d'un article a augmenté de $21\,\%$ en deux ans. Quel est le taux d'évolution annuel moyen, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 1 },
    { title: r`Taux manquant après une baisse de 25 pour cent`, prompt: r`Un article baisse d'abord de $25\,\%$, puis subit une seconde évolution de taux $t_2$. Globalement, son prix a augmenté de $20\,\%$. Quel est le taux $t_2$, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 2 },
    { title: r`Taux annuel moyen et division du taux global`, prompt: r`Un article a augmenté de $69\,\%$ en deux ans. Un vendeur affirme que son taux d'augmentation annuel moyen est donc de $34{,}5\,\%$. Vrai ou faux ? Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Deux hausses de 12 pour cent face à une hausse unique de 24 pour cent`, prompt: r`Un prix subit deux hausses successives de $12\,\%$. De combien de points de pourcentage le taux d'évolution global dépasse-t-il celui d'une hausse unique de $24\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 1.44 }, difficulty: 2 },
    { title: r`Successions équivalentes à une hausse unique de 44 pour cent`, prompt: r`Parmi les successions d'évolutions suivantes, lesquelles sont équivalentes à une hausse unique de $44\,\%$ ?`, type: "multi", options: [r`une hausse de $20\,\%$ suivie d'une hausse de $20\,\%$`, r`une hausse de $10\,\%$ suivie d'une hausse de $30\,\%$`, r`une baisse de $20\,\%$ suivie d'une hausse de $80\,\%$`, r`deux hausses successives de $22\,\%$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 2 },
    { title: r`Taux manquant dans une chaîne de trois évolutions`, prompt: r`Un prix augmente de $20\,\%$, puis baisse de $10\,\%$, puis subit une troisième évolution de taux $t_3$. Globalement, sur les trois étapes, il a augmenté de $62\,\%$. Quel est le taux $t_3$, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 50 }, difficulty: 3 },
    { title: r`Taux manquant après une forte hausse`, prompt: r`Un article augmente de $60\,\%$, puis subit une seconde évolution. Globalement, son prix a diminué de $20\,\%$. La seconde évolution est :`, type: "qcm", options: [r`une baisse de $80\,\%$`, r`une baisse de $50\,\%$`, r`une hausse de $12{,}5\,\%$`, r`une hausse de $50\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Une baisse globale de 100 pour cent est-elle possible ?`, prompt: r`Un article augmente de $20\,\%$, puis subit une seconde évolution. Globalement, sa valeur aurait diminué de $100\,\%$ (elle serait devenue nulle). Est-ce possible ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Taux global de deux hausses successives de taux x`, prompt: r`Un prix subit deux hausses successives de taux $x$, où $x$ est un nombre décimal strictement positif (par exemple $x = 0{,}15$ pour une hausse de $15\,\%$). Exprimer le taux d'évolution global $t$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "2*x+x^2", variable: "x" }, difficulty: 3 },
    { title: r`Coefficient global d'une hausse et d'une baisse du même taux x`, prompt: r`Un prix augmente de $x\,\%$, puis diminue de $x\,\%$, où $x$ est un nombre réel. Exprimer le coefficient multiplicateur global en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "1-x^2/10000", variable: "x" }, difficulty: 4 },
    { title: r`Taux annuel inconnu après trois années d'évolution`, prompt: r`Le prix d'un article augmente de $20\,\%$ la première année, puis de $t\,\%$ chacune des deux années suivantes, avec le même taux $t$. Au bout de trois ans, le prix a globalement augmenté de $102{,}8\,\%$. Quel est le taux annuel $t$, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 30 }, difficulty: 4 },
    { title: r`Trouver le taux d'une hausse suivie d'une baisse équivalente`, prompt: r`Un article subit une hausse de $x\,\%$ suivie d'une baisse de $x\,\%$, où $x > 0$. Globalement, son prix a baissé de $25\,\%$. Quelle est la valeur de $x$ ?`, type: "qcm", options: [r`$50$`, r`$25$`, r`$10$`, r`$5$`], answer: { type: "qcm", correct: [0] }, difficulty: 4 },
    { title: r`Trois affirmations sur des évolutions enchaînées`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Deux hausses successives de $10\,\%$ équivalent à une hausse unique de $21\,\%$.`, r`Une baisse de $50\,\%$ suivie d'une hausse de $100\,\%$ redonne le prix initial.`, r`Une hausse de $30\,\%$ suivie d'une baisse de $30\,\%$ donne une baisse globale de $9\,\%$.`, r`Après une hausse de $50\,\%$, une baisse de $50\,\%$ suffit à revenir au prix initial.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Coefficient d'une baisse qui annule une hausse de x pour cent`, prompt: r`Un prix augmente de $x\,\%$, où $x > 0$. On note $k$ le coefficient multiplicateur de la baisse qui permet de revenir exactement au prix initial. Exprimer $k$ en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "100/(100+x)", variable: "x" }, difficulty: 5 },
    { title: r`Vrai ou faux sur les évolutions et le taux moyen`, prompt: r`Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Si un prix augmente de $20\,\%$ puis baisse de $20\,\%$, il revient à son prix initial.`, r`Si un prix augmente de $25\,\%$ puis baisse de $20\,\%$, il revient à son prix initial.`, r`Si un prix augmente de $36\,\%$ en deux ans, son taux d'augmentation annuel moyen est de $18\,\%$.`, r`Si un prix augmente de $44\,\%$ en deux ans, son taux d'augmentation annuel moyen est de $20\,\%$.`], answer: { type: "multi", correct: [1, 3] }, difficulty: 5 },
    { title: r`Taux manquant sur un trimestre d'évolutions`, prompt: r`En janvier, le prix d'un article augmente de $20\,\%$. En février, il diminue de $10\,\%$. En mars, il augmente de $x\,\%$. Sur l'ensemble du trimestre, le prix a globalement augmenté de $51{,}2\,\%$. Quel est le taux $x$, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 40 }, difficulty: 6 },
    { title: r`Taux annuel moyen sur trois années contrastées`, prompt: r`Le prix d'une matière première augmente de $50\,\%$ la première année, baisse de $4\,\%$ la deuxième année, puis augmente de $20\,\%$ la troisième année. Quel est le taux d'évolution annuel moyen sur ces trois années ?`, type: "qcm", options: [r`$24{,}27\,\%$`, r`$20\,\%$`, r`$72{,}8\,\%$`, r`$22\,\%$`], answer: { type: "qcm", correct: [1] }, difficulty: 6 },
  ],
  "2nde-pourcentages-p3-s0": [
    { title: r`Taux de participation : écart en points de pourcentage`, prompt: r`Lors d'une élection, le taux de participation est passé de $54\,\%$ à $61\,\%$. De combien de points de pourcentage ce taux a-t-il augmenté ?`, type: "qcm", options: [r`$7$ points de pourcentage`, r`$12{,}96$ points de pourcentage`, r`$0{,}07$ point de pourcentage`, r`$7\,\%$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Évolution relative d'un taux de réussite`, prompt: r`Le taux de réussite à un examen est passé de $64\,\%$ à $72\,\%$. Quel est le taux d'évolution relatif de ce taux de réussite, exprimé en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 12.5 }, difficulty: 1 },
    { title: r`Vrai ou faux : 10 points contre 10 pour cent en relatif`, prompt: r`Vrai ou faux : lorsqu'une proportion passe de $40\,\%$ à $50\,\%$, elle augmente de $10\,\%$ en relatif. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Taux de chômage : points de pourcentage ou pour cent ?`, prompt: r`Le taux de chômage d'un pays est passé de $9\,\%$ à $7{,}2\,\%$. Parmi les affirmations suivantes, laquelle est correcte ?`, type: "qcm", options: [r`Il a baissé de $20$ points de pourcentage, soit une baisse relative de $1{,}8\,\%$.`, r`Il a baissé de $1{,}8$ point de pourcentage, soit une baisse relative de $1{,}8\,\%$.`, r`Il a baissé de $1{,}8$ point de pourcentage, soit une baisse relative de $20\,\%$.`, r`Il a baissé de $1{,}8\,\%$, ce qui correspond à une baisse relative de $20$ points de pourcentage.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`De 18 pour cent à 45 pour cent : hausse relative`, prompt: r`En 2015, $18\,\%$ des élèves d'un lycée pratiquaient un sport en club. En 2020, cette proportion était de $45\,\%$. Quel est le taux d'évolution relatif de cette proportion, exprimé en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 2 },
    { title: r`Un titre de journal trompeur sur les énergies renouvelables`, prompt: r`La part des énergies renouvelables dans la production d'électricité d'un pays est passée de $20\,\%$ à $17\,\%$. Un journal titre : « Les énergies renouvelables ont baissé de $3\,\%$ ». Quelle affirmation rectifie correctement ce titre ?`, type: "qcm", options: [r`La baisse est de $15$ points de pourcentage, ce qui correspond à une baisse relative de $3\,\%$.`, r`La baisse est de $3$ points de pourcentage, ce qui correspond à une baisse relative de $3\,\%$.`, r`Le titre est exact : la part des énergies renouvelables dans la production d'électricité a bien baissé de $3\,\%$ en relatif.`, r`La baisse est de $3$ points de pourcentage, ce qui correspond à une baisse relative de $15\,\%$.`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Analyser une hausse de 25 pour cent à 30 pour cent`, prompt: r`Dans un club, la proportion de filles est passée de $25\,\%$ à $30\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La proportion de filles a augmenté de $5$ points de pourcentage.`, r`La proportion de filles a augmenté de $5\,\%$ en relatif.`, r`Le taux d'évolution relatif de la proportion vaut $0{,}2$.`, r`La proportion de filles a augmenté de $20\,\%$ en relatif.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 2 },
    { title: r`Retrouver la hausse relative à partir d'une hausse en points`, prompt: r`L'an dernier, le taux de réussite d'un lycée était de $75\,\%$. Cette année, il a augmenté de $6$ points de pourcentage. Quel est le taux d'évolution relatif de ce taux de réussite, exprimé en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 8 }, difficulty: 2 },
    { title: r`Reconnaître des nombres qui peuvent être des proportions`, prompt: r`Une proportion est un nombre sans unité compris entre $0$ et $1$ (soit entre $0\,\%$ et $100\,\%$). Parmi les nombres suivants, lesquels peuvent être une proportion ?`, type: "multi", options: [r`$0{,}72$`, r`$1{,}15$`, r`$\dfrac{3}{4}$`, r`$105\,\%$`], answer: { type: "multi", correct: [0, 2] }, difficulty: 3 },
    { title: r`Abstention : deux évolutions successives d'une proportion`, prompt: r`Au premier tour d'une élection, le taux d'abstention était de $40\,\%$. Au second tour, il a augmenté de $6$ points de pourcentage. Pour le scrutin suivant, les instituts prévoient que ce taux d'abstention du second tour baissera de $25\,\%$ en relatif. Quel taux d'abstention est prévu pour ce scrutin suivant, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 34.5 }, difficulty: 3 },
    { title: r`Même écart de 2 points, deux évolutions relatives différentes`, prompt: r`Lors de deux relevés successifs, la part du budget d'un ménage consacrée aux loisirs passe de $10\,\%$ à $8\,\%$, puis de $8\,\%$ à $10\,\%$. Parmi les affirmations suivantes, laquelle est correcte ?`, type: "qcm", options: [r`La baisse relative vaut $25\,\%$ et la hausse relative vaut $20\,\%$.`, r`La baisse relative vaut $20\,\%$ et la hausse relative vaut $25\,\%$.`, r`La baisse et la hausse relatives valent toutes deux $20\,\%$.`, r`La baisse et la hausse relatives valent toutes deux $25\,\%$.`], answer: { type: "qcm", correct: [1] }, difficulty: 3 },
    { title: r`Retrouver l'ancien taux à partir d'une hausse en points`, prompt: r`Cette année, le taux de réussite d'un collège est de $55\,\%$. Il a augmenté de $10$ points de pourcentage par rapport à l'an dernier. Quel est le taux d'évolution relatif de ce taux de réussite entre l'an dernier et cette année, en pourcentage ? Arrondir au centième.`, type: "numeric", answer: { type: "numeric", value: 22.22, tolerance: 0.005 }, difficulty: 3 },
    { title: r`Taux d'évolution relatif d'une proportion passant de x pour cent à 60 pour cent`, prompt: r`Un taux de réussite passe de $x\,\%$ à $60\,\%$, où $x$ est un nombre réel tel que $0 < x < 60$. Exprimer le taux d'évolution relatif $t=\dfrac{p_2-p_1}{p_1}$ de cette proportion en fonction de $x$ (donner la valeur décimale de $t$, et non le pourcentage).`, type: "expression", answer: { type: "expression", expected: "(60-x)/x", variable: "x" }, difficulty: 4 },
    { title: r`Pauvreté : baisse puis hausse relatives de 10 pour cent`, prompt: r`Dans un pays, la proportion de la population vivant sous le seuil de pauvreté était de $8\,\%$ en 2020. Entre 2020 et 2021, elle a baissé de $10\,\%$ en relatif. Entre 2021 et 2022, elle a augmenté de $10\,\%$ en relatif. De combien de points de pourcentage cette proportion a-t-elle baissé entre 2020 et 2022 ?`, type: "numeric", answer: { type: "numeric", value: 0.08 }, difficulty: 4 },
    { title: r`Comparer deux lycées : même écart en points, évolutions relatives différentes`, prompt: r`Le taux de réussite au baccalauréat d'un lycée A est passé de $60\,\%$ à $69\,\%$ ; celui d'un lycée B est passé de $75\,\%$ à $84\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Les deux taux ont augmenté de $9$ points de pourcentage.`, r`Les deux taux ont augmenté de $9\,\%$ en relatif.`, r`La hausse relative du lycée A est de $15\,\%$.`, r`La hausse relative du lycée B est de $12\,\%$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 4 },
    { title: r`Retrouver la proportion initiale grâce à la hausse relative`, prompt: r`Dans une entreprise, la proportion de salariés en télétravail a augmenté de $6$ points de pourcentage entre 2019 et 2022. Cette hausse correspond à une augmentation relative de $25\,\%$ de la proportion. Quelle était la proportion de salariés en télétravail en 2019, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 24 }, difficulty: 4 },
    { title: r`Hausse en points puis baisse relative : retour à la proportion initiale`, prompt: r`Une proportion $p$, exprimée en pourcentage, augmente de $10$ points de pourcentage, puis diminue de $10\,\%$ en relatif. Après ces deux évolutions, elle retrouve exactement sa valeur initiale $p$. Quelle est cette proportion initiale $p$, en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 90 }, difficulty: 5 },
    { title: r`Après une baisse relative de 20 pour cent, quelle hausse pour revenir ?`, prompt: r`Une proportion a baissé de $20\,\%$ en relatif. De quel pourcentage relatif doit-elle augmenter pour retrouver exactement sa valeur initiale ?`, type: "qcm", options: [r`$20\,\%$`, r`$16{,}7\,\%$`, r`$25\,\%$`, r`$40\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 5 },
    { title: r`Synthèse : la part des ventes en ligne d'un commerçant`, prompt: r`La part des ventes réalisées en ligne par un commerçant est passée de $2{,}5\,\%$ à $3{,}2\,\%$ entre 2020 et 2023. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La part a augmenté de $0{,}7$ point de pourcentage.`, r`La part a augmenté de $0{,}7\,\%$ en relatif.`, r`Le taux d'évolution relatif de cette part est de $28\,\%$.`, r`Si la part augmentait encore de $0{,}7$ point l'année suivante, elle augmenterait de nouveau de $28\,\%$ en relatif.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 6 },
    { title: r`Synthèse : chômage, hausse en points puis deux baisses relatives`, prompt: r`Le taux de chômage d'un pays était de $8\,\%$ au début de l'année 2020. En 2020, il a augmenté de $2$ points de pourcentage. En 2021, il a baissé de $10\,\%$ en relatif, puis en 2022 il a encore baissé de $10\,\%$ en relatif. De combien de points de pourcentage le taux de chômage a-t-il augmenté entre le début 2020 et la fin 2022 ?`, type: "numeric", answer: { type: "numeric", value: 0.1 }, difficulty: 6 },
  ],
  "2nde-pourcentages-p3-s1": [
    { title: r`Comparer deux hausses en valeur absolue et en pourcentage`, prompt: r`L'article A coûte $80$ € et son prix augmente de $16$ €. L'article B coûte $500$ € et son prix augmente de $45$ €. Quelle affirmation est exacte ?`, type: "qcm", options: [r`B augmente le plus en valeur absolue et en pourcentage.`, r`A augmente le plus en valeur absolue, mais B le plus en pourcentage.`, r`B augmente le plus en valeur absolue, mais A le plus en pourcentage.`, r`A augmente le plus en valeur absolue et en pourcentage.`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`Taux d'évolution d'un abonnement`, prompt: r`Un abonnement coûte $150$ € par an. Son prix augmente de $18$ €. Quel est son taux d'évolution, exprimé en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 1 },
    { title: r`Lire deux coefficients multiplicateurs globaux`, prompt: r`Deux évolutions portant sur la même grandeur de départ ont pour coefficients multiplicateurs globaux $CM_1 = 1{,}15$ et $CM_2 = 0{,}92$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La première est une hausse globale et la seconde une baisse globale.`, r`Les deux évolutions sont des hausses globales.`, r`La première est une baisse globale et la seconde une hausse globale.`, r`Les deux évolutions sont des baisses globales.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Comparer deux coefficients globaux sur un même prix`, prompt: r`Deux magasins partent du même prix initial. Le premier applique un coefficient multiplicateur global de $1{,}18$, le second un coefficient global de $1{,}21$. Quel magasin obtient le prix final le plus élevé ? Répondre par « premier » ou par « second ».`, type: "short", answer: { type: "short", accepted: ["second", "le second"] }, difficulty: 1 },
    { title: r`Deux hausses de 10 pour cent contre une hausse de 21 pour cent`, prompt: r`La population de la commune A augmente de $10\,\%$ puis encore de $10\,\%$. Celle de la commune B augmente une seule fois de $21\,\%$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`La population de A a davantage augmenté que celle de B.`, r`Les deux populations ont augmenté dans exactement la même proportion.`, r`La population de B a davantage augmenté que celle de A.`, r`On ne peut pas comparer les deux évolutions.`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Taux global d'une population après deux hausses`, prompt: r`La population d'un village augmente de $8\,\%$ en 2024, puis de $15\,\%$ en 2025. Quel est le taux d'évolution global de cette population sur les deux années, exprimé en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 24.2 }, difficulty: 2 },
    { title: r`Comparer deux stratégies de hausse`, prompt: r`Un même prix de départ subit soit l'évolution 1 (une hausse de $15\,\%$ suivie d'une hausse de $10\,\%$), soit l'évolution 2 (une hausse unique de $25\,\%$). Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`L'évolution 1 a pour coefficient multiplicateur global $1{,}265$.`, r`L'évolution 2 a pour coefficient multiplicateur global $1{,}25$.`, r`L'évolution 2 conduit au prix final le plus élevé.`, r`L'évolution 1 conduit au prix final le plus élevé.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Variation absolue et taux d'évolution`, prompt: r`Deux articles subissent une hausse : $+30$ € pour le premier, $+45$ € pour le second. Vrai ou faux : le premier article a nécessairement un taux d'évolution plus petit que le second. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 2 },
    { title: r`Choisir la meilleure des trois offres`, prompt: r`Trois offres d'augmentation sont proposées sur un même prix de départ : l'offre A applique $+30\,\%$ puis $-10\,\%$, l'offre B applique deux hausses successives de $12\,\%$, l'offre C applique $+25\,\%$ puis $-2\,\%$. Quel est le taux d'évolution global, en pourcentage, de l'offre la plus avantageuse ?`, type: "numeric", answer: { type: "numeric", value: 25.44 }, difficulty: 3 },
    { title: r`Deux entreprises, deux trajectoires`, prompt: r`En 2023, l'entreprise A réalise un chiffre d'affaires de $200\,000$ €. En 2024, il augmente de $20\,\%$, puis en 2025 il diminue de $10\,\%$. L'entreprise B a réalisé $150\,000$ € en 2023 et son chiffre d'affaires augmente de $8\,\%$ entre 2023 et 2025. Quelle affirmation est vraie ?`, type: "qcm", options: [r`L'entreprise B a connu la plus forte progression relative entre 2023 et 2025.`, r`L'entreprise A a connu la plus forte progression relative entre 2023 et 2025.`, r`On ne peut pas comparer les progressions relatives car les chiffres d'affaires de départ sont différents.`, r`Les deux entreprises ont connu la même progression relative, soit $8\,\%$.`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Méthodes pour comparer deux évolutions`, prompt: r`À propos de la comparaison de deux évolutions, parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`On peut comparer les variations absolues lorsqu'elles sont exprimées dans la même unité.`, r`On peut comparer les taux d'évolution, qui sont des nombres sans unité.`, r`Pour comparer deux successions d'évolutions, on peut comparer les coefficients multiplicateurs globaux.`, r`Une variation absolue plus grande que celle d'une autre évolution donne toujours un taux d'évolution plus grand.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 3 },
    { title: r`Retrouver les prix initiaux avant de comparer`, prompt: r`Un article A augmente de $18$ €, ce qui représente une hausse de $12\,\%$. Un article B augmente de $21$ €, ce qui représente une hausse de $7\,\%$. Quel est le prix initial, en euros, de l'article le plus cher ?`, type: "numeric", answer: { type: "numeric", value: 300 }, difficulty: 3 },
    { title: r`Égaler deux évolutions globales`, prompt: r`Un prix subit une hausse de $25\,\%$, puis une baisse de $t\,\%$. Un autre prix, de même valeur initiale, subit une hausse unique de $10\,\%$. Quelle valeur de $t$, en pourcentage, rend les deux prix finaux égaux ?`, type: "numeric", answer: { type: "numeric", value: 12 }, difficulty: 4 },
    { title: r`Comparer trois placements sur deux ans`, prompt: r`Trois placements proposent sur deux ans les évolutions suivantes : le placement A rapporte $8\,\%$ la première année puis $8\,\%$ la seconde ; le placement B rapporte $15\,\%$ puis $1\,\%$ ; le placement C rapporte $10\,\%$ puis $6\,\%$. Quel est le taux d'évolution global, en pourcentage, du placement le plus rentable ?`, type: "numeric", answer: { type: "numeric", value: 16.64 }, difficulty: 4 },
    { title: r`Comparer deux actionnaires`, prompt: r`Deux actionnaires ont acheté le même jour une action au même prix. M. Martin revend la sienne après une hausse de $30\,\%$ puis une baisse de $15\,\%$. Mme Petit revend la sienne après une baisse de $10\,\%$ puis une hausse de $20\,\%$. Quelle affirmation est vraie ?`, type: "qcm", options: [r`Mme Petit obtient le meilleur résultat.`, r`M. Martin obtient le meilleur résultat, avec une hausse globale de $10{,}5\,\%$.`, r`Les deux actionnaires obtiennent le même résultat.`, r`M. Martin obtient le meilleur résultat, avec une hausse globale de $15\,\%$.`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Comparer deux placements de 2 000 euros`, prompt: r`Deux frères ont placé chacun $2\,000$ €. L'aîné a obtenu une hausse de $18\,\%$ puis une baisse de $6\,\%$ ; le cadet a obtenu deux hausses successives de $6\,\%$. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global de l'aîné vaut $1{,}1092$.`, r`Le cadet obtient la plus grande somme finale.`, r`Les deux frères obtiennent exactement la même somme finale.`, r`L'écart entre les deux sommes finales est de $28{,}80$ €.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Dépasser une hausse unique de 20 pour cent`, prompt: r`Un premier placement est rémunéré à $5\,\%$ par an : chaque année, le capital est multiplié par $1{,}05$. Un second placement propose une hausse unique de $20\,\%$ au bout de la même période. Au bout de combien d'années complètes le premier placement dépasse-t-il pour la première fois le second ?`, type: "numeric", answer: { type: "numeric", value: 4 }, difficulty: 5 },
    { title: r`Coefficient global d'une hausse et d'une baisse de x pour cent`, prompt: r`Un prix subit une hausse de $x\,\%$ suivie d'une baisse de $x\,\%$, où $x$ est un nombre réel strictement positif. Exprimer le coefficient multiplicateur global $CM(x)$ de cette double évolution en fonction de $x$, sous forme développée.`, type: "expression", answer: { type: "expression", expected: "1-x^2/10000" }, difficulty: 5 },
    { title: r`Chiffres d'affaires de deux entreprises`, prompt: r`En 2023, l'entreprise A a réalisé un chiffre d'affaires de $250\,000$ €. En 2024, il a augmenté de $12\,\%$, puis en 2025 il a diminué de $5\,\%$. L'entreprise B a réalisé $280\,000$ € en 2023 ; son chiffre d'affaires a augmenté de $4\,\%$ en 2024 et encore de $4\,\%$ en 2025. 1. Calculer le chiffre d'affaires de chaque entreprise en 2025. 2. Comparer les taux d'évolution globaux des deux entreprises entre 2023 et 2025. 3. Quel est l'écart, en euros, entre les chiffres d'affaires des deux entreprises en 2025 ?`, type: "numeric", answer: { type: "numeric", value: 36848 }, difficulty: 6 },
    { title: r`Deux formules de remise dans un magasin`, prompt: r`Un magasin vend un ordinateur portable $800$ €. Il propose deux formules : la formule A applique une remise de $15\,\%$, puis une remise de $5\,\%$ sur le prix déjà réduit ; la formule B applique une remise unique de $20\,\%$. 1. Calculer le prix payé avec chaque formule. 2. Quelle formule est la plus avantageuse pour l'acheteur ? 3. Quelle remise unique, en pourcentage, aurait donné exactement le même prix final que la formule A ?`, type: "numeric", answer: { type: "numeric", value: 19.25 }, difficulty: 6 },
  ],
  "2nde-pourcentages-p3-s2": [
    { title: r`Calculer un indice base 100`, prompt: r`En 2019, une ville comptait $25\,000$ habitants. En 2023, elle en compte $27\,500$. En prenant 2019 comme année de référence, quel est l'indice de la population en 2023 ?`, type: "numeric", answer: { type: "numeric", value: 110 }, difficulty: 1 },
    { title: r`Interpréter un indice base 100`, prompt: r`L'indice base 100 en 2015 d'un prix vaut $118$ en 2023. Quelle affirmation est exacte ?`, type: "qcm", options: [r`Le prix a augmenté de $18\,\%$ entre 2015 et 2023.`, r`Le prix a été multiplié par $118$ entre 2015 et 2023.`, r`Le prix a augmenté de $118\,\%$ entre 2015 et 2023.`, r`Le prix a baissé de $18\,\%$ entre 2015 et 2023.`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Taux d'évolution entre deux indices`, prompt: r`Entre 2020 et 2023, l'indice d'un prix (base 100 en 2018) est passé de $140$ à $119$. Quel est le taux d'évolution du prix entre 2020 et 2023, exprimé en pourcentage ? (On donnera un nombre négatif pour une baisse.)`, type: "numeric", answer: { type: "numeric", value: -15 }, difficulty: 1 },
    { title: r`Passer d'un indice au coefficient multiplicateur`, prompt: r`L'indice base 100 en 2016 d'un prix vaut $135$ en 2024. Par quel nombre faut-il multiplier le prix de 2016 pour obtenir celui de 2024 ?`, type: "qcm", options: [r`$0{,}35$`, r`$1{,}35$`, r`$1{,}135$`, r`$135$`], answer: { type: "qcm", correct: [1] }, difficulty: 1 },
    { title: r`Retrouver un chiffre d'affaires à partir de l'indice`, prompt: r`En 2019, le chiffre d'affaires d'une entreprise était de $48\,000$ € (indice 100 cette année-là). En 2022, l'indice base 100 en 2019 de son chiffre d'affaires vaut $115$. Quel est son chiffre d'affaires en 2022, en euros ?`, type: "numeric", answer: { type: "numeric", value: 55200 }, difficulty: 2 },
    { title: r`Retrouver un prix de référence grâce à l'indice`, prompt: r`En 2023, un article coûte $65$ €. L'indice base 100 en 2020 de son prix vaut $130$ en 2023. Quel était le prix de l'article en 2020 ?`, type: "qcm", options: [r`$45$`, r`$84{,}5$`, r`$52$`, r`$50$`], answer: { type: "qcm", correct: [3] }, difficulty: 2 },
    { title: r`Indice après une hausse de 10 pour cent`, prompt: r`En 2021, l'indice base 100 en 2019 d'une grandeur vaut $130$. Entre 2021 et 2023, la grandeur augmente de $10\,\%$. Quel est son indice en 2023 (base 100 en 2019) ?`, type: "qcm", options: [r`$140$`, r`$118{,}2$`, r`$143$`, r`$157{,}3$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Analyser une chaîne de trois indices`, prompt: r`L'indice base 100 en 2017 d'une grandeur vaut $100$ en 2017, $150$ en 2018 et $120$ en 2019. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Entre 2018 et 2019, la grandeur a baissé de $30\,\%$.`, r`Entre 2018 et 2019, la grandeur a baissé de $20\,\%$.`, r`Entre 2017 et 2018, la grandeur a augmenté de $50\,\%$.`, r`Entre 2017 et 2019, la grandeur a augmenté de $20\,\%$.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 2 },
    { title: r`Composer deux indices de bases différentes`, prompt: r`Dans la base 100 en 2018, l'indice d'une grandeur vaut $120$ en 2019. Dans la base 100 en 2019, cette même grandeur a pour indice $115$ en 2021. Quel est le taux d'évolution global de la grandeur entre 2018 et 2021 ?`, type: "qcm", options: [r`$+35\,\%$`, r`$+15\,\%$`, r`$138\,\%$`, r`$+38\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Exprimer un taux global en fonction d'un taux`, prompt: r`L'indice base 100 en 2019 d'une grandeur vaut $125$ en 2021. Entre 2021 et 2023, la grandeur évolue d'un taux $x$ (en décimal : $x=0{,}1$ correspond à une hausse de $10\,\%$). Exprimer, en fonction de $x$, le taux d'évolution global (en décimal) de la grandeur entre 2019 et 2023.`, type: "expression", answer: { type: "expression", expected: "0.25+1.25*x", variable: "x" }, difficulty: 3 },
    { title: r`Comparer deux entreprises aux bases différentes`, prompt: r`Le chiffre d'affaires de l'entreprise A a pour indice base 100 en 2018 : $120$ en 2020 et $132$ en 2022. Celui de l'entreprise B a pour indice base 100 en 2020 : $100$ en 2020 et $110$ en 2022. Entre 2020 et 2022 :`, type: "qcm", options: [r`A a progressé plus vite que B.`, r`B a progressé plus vite que A.`, r`A et B ont progressé au même rythme, de $10\,\%$ chacune.`, r`On ne peut pas comparer leurs évolutions, car leurs indices n'ont pas la même base.`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Comparer deux évolutions en points de pourcentage`, prompt: r`L'indice base 100 en 2019 des prix de l'alimentation vaut $122$ en 2023. Pour les transports, l'indice base 100 en 2019 vaut $110$ en 2020, et l'indice base 100 en 2020 vaut $104$ en 2023. De combien de points de pourcentage le taux d'évolution des prix de l'alimentation entre 2019 et 2023 dépasse-t-il celui des transports entre 2019 et 2023 ?`, type: "numeric", answer: { type: "numeric", value: 7.6 }, difficulty: 3 },
    { title: r`Taux annuel constant et indice global`, prompt: r`L'indice base 100 en 2018 d'une grandeur vaut $121$ en 2020. Entre 2018 et 2020, la grandeur a augmenté du même pourcentage chaque année. Quel est ce pourcentage annuel ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 4 },
    { title: r`Hausse de 25 pour cent puis retour au niveau initial`, prompt: r`L'indice base 100 en 2019 d'une grandeur vaut $100$ en 2019, $125$ en 2020, puis $100$ en 2021. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Entre 2020 et 2021, la grandeur a baissé de $20\,\%$.`, r`Entre 2020 et 2021, la grandeur a baissé de $25\,\%$.`, r`Pour retrouver son niveau de 2020, la grandeur devrait ensuite augmenter de $25\,\%$.`, r`La hausse de 2019 à 2020 et la baisse de 2020 à 2021 ont des taux opposés.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Changement de base d'un indice`, prompt: r`Dans la base 100 en 2019, l'indice d'une grandeur vaut $140$ en 2023. Dans la base 100 en 2021, l'indice de cette même grandeur vaut $112$ en 2023. Quel est l'indice de la grandeur en 2021 dans la base 100 en 2019 ?`, type: "numeric", answer: { type: "numeric", value: 125 }, difficulty: 4 },
    { title: r`Indice du chiffre d'affaires par salarié`, prompt: r`En 2018, une entreprise réalisait un chiffre d'affaires de $300\,000$ € avec $100$ salariés. En 2021, son chiffre d'affaires atteint $360\,000$ € avec $80$ salariés. Quel est l'indice base 100 en 2018 du chiffre d'affaires par salarié en 2021 ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 4 },
    { title: r`Même taux de hausse puis de baisse`, prompt: r`Une grandeur subit une hausse de $x\,\%$ une première année, puis une baisse de $x\,\%$ l'année suivante, avec $x>0$. Son indice base 100 avant la première année vaut $100$ ; après les deux années, il vaut $96$. Quelle est la valeur de $x$ ?`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 5 },
    { title: r`Deux hausses successives de taux t et 2t`, prompt: r`Une grandeur subit deux hausses annuelles successives : la première année de $t\,\%$, la seconde de $2t\,\%$, avec $t>0$. Son indice base 100 avant la première hausse vaut $100$ ; après les deux hausses, il vaut $132$. Quelle est la valeur de $t$ ?`, type: "numeric", answer: { type: "numeric", value: 10 }, difficulty: 5 },
    { title: r`Synthèse sur les indices du train et du bus`, prompt: r`L'indice base 100 en 2019 du prix d'un billet de train vaut $100$ en 2019, $120$ en 2021 et $126$ en 2023. L'indice base 100 en 2021 du prix d'un billet de bus vaut $100$ en 2021 et $105$ en 2023. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Entre 2021 et 2023, le prix du billet de train a augmenté de $5\,\%$.`, r`Entre 2019 et 2023, le prix du billet de train a augmenté de $26\,\%$.`, r`Entre 2021 et 2023, le billet de train a augmenté plus vite que le billet de bus.`, r`On ne peut pas connaître l'évolution du prix du billet de bus entre 2019 et 2023.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 6 },
    { title: r`Synthèse sur la recette par adhérent`, prompt: r`L'indice base 100 en 2019 de la recette d'une association vaut $125$ en 2021 et $130$ en 2023. L'indice base 100 en 2021 de son nombre d'adhérents vaut $100$ en 2021 et $104$ en 2023. Entre 2021 et 2023, la recette par adhérent a-t-elle augmenté ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 6 },
  ],
  "2nde-pourcentages-p3-s3": [
    { title: r`Retrouver le prix de départ après une remise`, prompt: r`Après une remise de $20\,\%$, un article est affiché à $144$ €. Quel était son prix de départ, en euros ?`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 1 },
    { title: r`Calculer un prix TTC`, prompt: r`Un article coûte $150$ € hors taxes. La TVA est de $20\,\%$. Quel est son prix TTC, en euros ?`, type: "qcm", options: [r`$180$ €`, r`$170$ €`, r`$120$ €`, r`$300$ €`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Prix initial après une remise de 30 pour cent`, prompt: r`Un article coûte $56$ € après une remise de $30\,\%$. Quel était son prix initial, en euros ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 1 },
    { title: r`Effet d'une remise de 30 pour cent`, prompt: r`Vrai ou faux : une remise de $30\,\%$ sur un prix de $80$ € donne un prix final de $50$ €. Répondre par « vrai » ou par « faux ».`, type: "short", answer: { type: "short", accepted: ["faux"] }, difficulty: 1 },
    { title: r`Prix TTC avec une TVA de 20 pour cent`, prompt: r`Un article est vendu $250$ € hors taxes, avec une TVA de $20\,\%$. Quel est son prix TTC, en euros ?`, type: "qcm", options: [r`$270$ €`, r`$300$ €`, r`$320$ €`, r`$305$ €`], answer: { type: "qcm", correct: [1] }, difficulty: 2 },
    { title: r`Retrouver le prix avant remise`, prompt: r`Un commerçant affiche $126$ € après avoir accordé une remise de $30\,\%$. Quel était le prix de départ, en euros ?`, type: "numeric", answer: { type: "numeric", value: 180 }, difficulty: 2 },
    { title: r`Retrouver le prix hors taxes`, prompt: r`Un article coûte $180$ € TTC. La TVA est de $20\,\%$. Quel est son prix hors taxes, en euros ?`, type: "numeric", answer: { type: "numeric", value: 150 }, difficulty: 2 },
    { title: r`Remise et TVA`, prompt: r`Parmi les affirmations suivantes concernant les remises et les hausses en pourcentage, lesquelles sont vraies ?`, type: "multi", options: [r`Une remise de $20\,\%$ suivie d'une hausse de $20\,\%$ ramène au prix initial.`, r`Appliquer une remise de $20\,\%$ puis une TVA de $20\,\%$ revient à multiplier le prix par $0{,}96$.`, r`Une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ donne le même prix final qu'une baisse de $20\,\%$ suivie d'une hausse de $20\,\%$.`, r`Augmenter un prix de $20\,\%$ puis le baisser de $20\,\%$ redonne le prix de départ.`], answer: { type: "multi", correct: [1, 2] }, difficulty: 2 },
    { title: r`Prix hors taxes à partir du prix TTC`, prompt: r`Un article coûte $246$ € TTC, avec une TVA de $20\,\%$. Quel est son prix hors taxes, en euros ?`, type: "qcm", options: [r`$196{,}80$ €`, r`$200$ €`, r`$205$ €`, r`$225$ €`], answer: { type: "qcm", correct: [2] }, difficulty: 3 },
    { title: r`Pourcentage de remise`, prompt: r`Le prix d'un article passe de $80$ € à $60$ €. Quel est le pourcentage de remise ?`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 3 },
    { title: r`Hausse de 20 pour cent puis baisse de 20 pour cent`, prompt: r`Un commerçant augmente d'abord un prix de $20\,\%$, puis applique une remise de $20\,\%$ sur le nouveau prix. Par rapport au prix initial, le prix final est :`, type: "qcm", options: [r`inchangé`, r`inférieur de $20\,\%$`, r`supérieur de $4\,\%$`, r`inférieur de $4\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Deux remises successives`, prompt: r`Un article subit une remise de $10\,\%$, puis une remise de $20\,\%$ sur le prix déjà remisé. Parmi les affirmations suivantes, lesquelles sont vraies ?`, type: "multi", options: [r`La remise globale est de $28\,\%$.`, r`La remise globale est de $30\,\%$.`, r`Le prix final est $0{,}72$ fois le prix initial.`, r`Les deux remises donnent la même réduction qu'une remise unique de $28\,\%$ sur le prix initial.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 3 },
    { title: r`Remise sur le prix HT puis TVA`, prompt: r`Un article coûte $120$ € hors taxes. Le commerçant applique une remise de $15\,\%$ sur le prix hors taxes, puis ajoute une TVA de $20\,\%$ sur le prix remisé. Quel est le prix TTC, en euros ?`, type: "numeric", answer: { type: "numeric", value: 122.4 }, difficulty: 4 },
    { title: r`Prix initial avant une hausse`, prompt: r`Un article est affiché $90$ € après une hausse de $20\,\%$. Quel était son prix initial, en euros ?`, type: "qcm", options: [r`$70$ €`, r`$72$ €`, r`$75$ €`, r`$108$ €`], answer: { type: "qcm", correct: [2] }, difficulty: 4 },
    { title: r`Montant de la TVA après remise`, prompt: r`Un article coûte $200$ € TTC avec une TVA de $20\,\%$. Le commerçant accorde une remise de $10\,\%$ sur le prix TTC. Quel est le montant de la TVA, en euros, sur le prix remisé ?`, type: "qcm", options: [r`$24$ €`, r`$30$ €`, r`$36$ €`, r`$40$ €`], answer: { type: "qcm", correct: [1] }, difficulty: 4 },
    { title: r`Prix TTC en fonction du prix HT`, prompt: r`Un article coûte $x$ € hors taxes. Le commerçant applique une remise de $20\,\%$ sur le prix hors taxes, puis ajoute une TVA de $20\,\%$ sur le prix remisé. Exprimer le prix TTC en fonction de $x$.`, type: "expression", answer: { type: "expression", expected: "0.96*x", variable: "x" }, difficulty: 4 },
    { title: r`Prix initial après deux remises`, prompt: r`Un article subit une remise de $15\,\%$, puis une remise supplémentaire de $10\,\%$ sur le prix déjà remisé. Il coûte maintenant $153$ €. Quel était son prix initial, en euros ?`, type: "numeric", answer: { type: "numeric", value: 200 }, difficulty: 5 },
    { title: r`Pourcentage de remise pour atteindre un prix cible`, prompt: r`Le prix TTC d'un article est $186$ €. Le commerçant souhaite que le prix TTC après remise soit $155$ €. Quel pourcentage de remise sur le prix TTC doit-il appliquer ? Arrondir au dixième.`, type: "numeric", answer: { type: "numeric", value: 16.7, tolerance: 0.05 }, difficulty: 5 },
    { title: r`Hausse et baisse de TVA`, prompt: r`Un article coûte $500$ € hors taxes. Son prix hors taxes augmente de $10\,\%$, puis le taux de TVA applicable passe de $20\,\%$ à $10\,\%$ et s'applique au nouveau prix hors taxes. Quel est le prix TTC final, en euros ?`, type: "numeric", answer: { type: "numeric", value: 605 }, difficulty: 6 },
    { title: r`Synthèse : trois évolutions d'un cours`, prompt: r`Une action valait $80$ €. Elle baisse de $25\,\%$ lundi, puis augmente de $20\,\%$ mardi, puis baisse de $10\,\%$ mercredi. Quel est son cours final, en euros ?`, type: "numeric", answer: { type: "numeric", value: 64.8 }, difficulty: 6 },
  ],
  "2nde-statistiques-p11-s1": [
    { title: r`Calculer $15\,\%$ d'une quantité`, prompt: r`Pour calculer $15\,\%$ d'une quantité $A$, on calcule :`, type: "qcm", options: [r`$A \times \frac{100}{15}$`, r`$A + \frac{15}{100}$`, r`$A \times \frac{15}{100}$`, r`$A \div \frac{15}{100}$`], answer: { type: "qcm", correct: [2] }, difficulty: 1 },
    { title: r`$20\,\%$ de $240$`, prompt: r`Calculer $20\,\%$ de $240$.`, type: "numeric", answer: { type: "numeric", value: 48 }, difficulty: 1 },
    { title: r`Proportion de filles dans une classe`, prompt: r`Dans une classe de $30$ élèves, il y a $18$ filles. Quelle est la proportion de filles, exprimée en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 60 }, difficulty: 1 },
    { title: r`$12\,\%$ de $250$`, prompt: r`Quel est le montant obtenu en prenant $12\,\%$ de $250$ ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["30"] }, difficulty: 1 },
    { title: r`Propriétés des proportions et pourcentages`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Une proportion est toujours comprise entre $0$ et $1$.`, r`Prendre $30\,\%$ d'une quantité revient à la multiplier par $0{,}3$.`, r`Une proportion de proportion s'obtient en additionnant les deux proportions.`, r`Calculer $40\,\%$ de $80$ revient à calculer $80 \times \frac{40}{100}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Proportion de filles faisant du latin`, prompt: r`Dans un lycée, $60\,\%$ des élèves sont des filles et $25\,\%$ des filles font du latin. Quelle proportion de l'ensemble des élèves du lycée les filles qui font du latin représentent-elles ? Exprimer le résultat en pourcentage.`, type: "numeric", answer: { type: "numeric", value: 15 }, difficulty: 2 },
    { title: r`Proportion de rugbymen dans un lycée`, prompt: r`Dans un lycée, $40\,\%$ des élèves sont des garçons ; parmi eux, $30\,\%$ font du rugby. Quelle proportion de l'ensemble des élèves du lycée font du rugby ?`, type: "qcm", options: [r`$0{,}12$`, r`$0{,}7$`, r`$0{,}58$`, r`$0{,}012$`], answer: { type: "qcm", correct: [0] }, difficulty: 2 },
    { title: r`$35\,\%$ de $480$`, prompt: r`Calculer $35\,\%$ de $480$.`, type: "numeric", answer: { type: "numeric", value: 168 }, difficulty: 2 },
    { title: r`Article soldé à $65\,\%$ de son prix`, prompt: r`Un article coûte $80$ €. On le solde à $65\,\%$ de son prix initial. Quel est son prix soldé en euros ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["52"] }, difficulty: 3 },
    { title: r`Proportion de proportion fausse`, prompt: r`Dans une classe, $50\,\%$ des élèves sont des filles et, parmi les filles, $40\,\%$ font du latin. La proportion d'élèves de la classe qui sont des filles faisant du latin est-elle égale à $90\,\%$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Étudiants en licence dans une association`, prompt: r`Dans une association de $150$ membres, $30\,\%$ sont des étudiants ; parmi les étudiants, $40\,\%$ sont en licence. Combien de membres sont des étudiants en licence ?`, type: "qcm", options: [r`$45$`, r`$60$`, r`$12$`, r`$18$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Proportion d'élèves venant à vélo`, prompt: r`Dans un collège de $800$ élèves, $45\,\%$ sont des garçons. $20\,\%$ des garçons et $10\,\%$ des filles viennent à vélo. Quelle proportion de l'ensemble des élèves du collège vient à vélo ? Exprimer le résultat en pourcentage.`, type: "numeric", answer: { type: "numeric", value: 14.5 }, difficulty: 3 },
    { title: r`Filles et garçons venant à vélo`, prompt: r`Dans un collège, $55\,\%$ des élèves sont des filles. $40\,\%$ des filles et $30\,\%$ des garçons viennent à vélo. Quelles affirmations sont vraies ?`, type: "multi", options: [r`La proportion d'élèves venant à vélo est $0{,}55 \times 0{,}4 + 0{,}45 \times 0{,}3$.`, r`La proportion d'élèves venant à vélo vaut $0{,}355$.`, r`La proportion d'élèves venant à vélo vaut $0{,}7$.`, r`Les filles venant à vélo représentent $22\,\%$ de l'ensemble des élèves.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 4 },
    { title: r`Clients payant par carte et demandant un reçu`, prompt: r`Dans un magasin, $25\,\%$ des clients paient par carte et, parmi eux, $20\,\%$ demandent un reçu. Quelle proportion de l'ensemble des clients paie par carte et demande un reçu ? Donner un pourcentage.`, type: "short", answer: { type: "short", accepted: ["5"] }, difficulty: 4 },
    { title: r`Reconnaître des pourcentages équivalents`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`$0{,}045 = 4{,}5\,\%$.`, r`Prendre $30\,\%$ d'une quantité, c'est prendre $\frac{30}{100}$ de cette quantité.`, r`Multiplier une quantité par $1{,}2$ revient à lui ajouter $20\,\%$.`, r`Une proportion de proportion s'obtient en additionnant les deux proportions.`], answer: { type: "multi", correct: [0, 1, 2] }, difficulty: 4 },
    { title: r`Nombre d'élèves faisant de l'espagnol`, prompt: r`Dans un lycée de $1200$ élèves, $60\,\%$ sont des filles. $35\,\%$ des filles et $25\,\%$ des garçons font de l'espagnol. Combien d'élèves font de l'espagnol ?`, type: "numeric", answer: { type: "numeric", value: 372 }, difficulty: 4 },
    { title: r`Retrouver le prix initial après une remise de $30\,\%$`, prompt: r`Après une remise de $30\,\%$, un article coûte $56$ €. Quel était son prix initial ?`, type: "qcm", options: [r`$72{,}80$ €`, r`$80$ €`, r`$84$ €`, r`$72$ €`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Effectif total à partir d'une proportion de proportion`, prompt: r`Dans une entreprise, $40\,\%$ des salariés ont plus de $40$ ans et, parmi eux, $25\,\%$ sont cadres. Les cadres de plus de $40$ ans sont au nombre de $12$. Combien y a-t-il de salariés dans l'entreprise ?`, type: "numeric", answer: { type: "numeric", value: 120 }, difficulty: 5 },
    { title: r`Deux réductions successives`, prompt: r`Un magasin applique une réduction de $20\,\%$ sur le prix d'un article, puis une réduction supplémentaire de $10\,\%$ sur le prix déjà réduit. L'article coûtait initialement $150$ €. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Après la première réduction, le prix est $120$ €.`, r`La réduction totale est de $30\,\%$ du prix initial.`, r`Le prix final est $108$ €.`, r`La réduction totale est de $28\,\%$ du prix initial.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Effectif d'une classe à partir des lecteurs`, prompt: r`Dans une classe, $60\,\%$ des élèves sont des filles. $75\,\%$ des filles et $50\,\%$ des garçons ont lu au moins un livre pendant les vacances. En tout, $52$ élèves ont lu au moins un livre. Combien y a-t-il d'élèves dans la classe ?`, type: "numeric", answer: { type: "numeric", value: 80 }, difficulty: 6 },
  ],
  "2nde-statistiques-p11-s3": [
    { title: r`Coefficient multiplicateur d'une hausse de $25\,\%$`, prompt: r`Le coefficient multiplicateur associé à une hausse de $25\,\%$ est :`, type: "qcm", options: [r`$1{,}25$`, r`$0{,}75$`, r`$1{,}025$`, r`$25$`], answer: { type: "qcm", correct: [0] }, difficulty: 1 },
    { title: r`Taux d'évolution de $80$ à $100$`, prompt: r`Une grandeur passe de $80$ à $100$. Calculer son taux d'évolution, exprimé en pourcentage.`, type: "numeric", answer: { type: "numeric", value: 25 }, difficulty: 1 },
    { title: r`Coefficient multiplicateur d'une baisse de $30\,\%$`, prompt: r`Quel est le coefficient multiplicateur associé à une baisse de $30\,\%$ ?`, type: "numeric", answer: { type: "numeric", value: 0.7 }, difficulty: 1 },
    { title: r`Coefficient multiplicateur d'une hausse de $20\,\%$`, prompt: r`Un article augmente de $20\,\%$. Son coefficient multiplicateur est-il égal à $1{,}2$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 1 },
    { title: r`Propriétés des taux d'évolution`, prompt: r`Quelles affirmations sont vraies ?`, type: "multi", options: [r`Si $CM=1{,}08$, le taux d'évolution est $8\,\%$.`, r`Une baisse de $15\,\%$ a pour coefficient multiplicateur $0{,}85$.`, r`Une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ ramène au prix initial.`, r`Le taux d'évolution se calcule par $t=\frac{V_1-V_0}{V_0}$.`], answer: { type: "multi", correct: [0, 1, 3] }, difficulty: 2 },
    { title: r`Taux d'évolution de $250$ à $300$`, prompt: r`Une grandeur passe de $250$ à $300$. Calculer son taux d'évolution, exprimé en pourcentage.`, type: "numeric", answer: { type: "numeric", value: 20 }, difficulty: 2 },
    { title: r`Taux d'évolution d'un prix de $120$ € à $90$ €`, prompt: r`Un article coûtait $120$ € ; son prix passe à $90$ €. Le taux d'évolution est :`, type: "qcm", options: [r`une baisse de $33{,}3\,\%$`, r`une hausse de $25\,\%$`, r`une baisse de $25\,\%$`, r`une hausse de $33{,}3\,\%$`], answer: { type: "qcm", correct: [2] }, difficulty: 2 },
    { title: r`Prix après une hausse de $15\,\%$`, prompt: r`Un prix de $60$ € subit une hausse de $15\,\%$. Quel est son nouveau prix en euros ?`, type: "numeric", answer: { type: "numeric", value: 69 }, difficulty: 2 },
    { title: r`Prix après une baisse de $12\,\%$`, prompt: r`Un article coûte $200$ €. Après une baisse de $12\,\%$, quel est son nouveau prix en euros ? Répondre par un nombre.`, type: "short", answer: { type: "short", accepted: ["176"] }, difficulty: 3 },
    { title: r`Interpréter un coefficient multiplicateur de $0{,}96$`, prompt: r`Le coefficient multiplicateur d'une évolution est $0{,}96$. Cette évolution est-elle une hausse de $4\,\%$ ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["non"] }, difficulty: 3 },
    { title: r`Hausse de $20\,\%$ puis hausse de $10\,\%$`, prompt: r`Un article augmente de $20\,\%$, puis augmente à nouveau de $10\,\%$. Quel est le taux d'évolution global ?`, type: "qcm", options: [r`$30\,\%$`, r`$20\,\%$`, r`$10\,\%$`, r`$32\,\%$`], answer: { type: "qcm", correct: [3] }, difficulty: 3 },
    { title: r`Hausse de $25\,\%$ puis baisse de $20\,\%$`, prompt: r`Un prix augmente de $25\,\%$, puis baisse de $20\,\%$. Quel est le coefficient multiplicateur global ?`, type: "numeric", answer: { type: "numeric", value: 1 }, difficulty: 3 },
    { title: r`Hausse de $10\,\%$ puis baisse de $10\,\%$`, prompt: r`Un article augmente de $10\,\%$, puis baisse de $10\,\%$. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global est $1$.`, r`Le prix final est inférieur au prix initial.`, r`Le taux d'évolution global est $-1\,\%$.`, r`Le prix final représente $99\,\%$ du prix initial.`], answer: { type: "multi", correct: [1, 2, 3] }, difficulty: 4 },
    { title: r`Hausse de $25\,\%$ puis baisse de $20\,\%$ : retour au prix initial`, prompt: r`Un article augmente de $25\,\%$, puis baisse de $20\,\%$. Le prix final est-il égal au prix initial ? Répondre par « oui » ou par « non ».`, type: "short", answer: { type: "short", accepted: ["oui"] }, difficulty: 4 },
    { title: r`Évolution réciproque d'une hausse de $25\,\%$`, prompt: r`Une grandeur a augmenté de $25\,\%$. Quelles affirmations sont vraies à propos de l'évolution réciproque qui permet de revenir à la valeur initiale ?`, type: "multi", options: [r`Si une grandeur augmente de $25\,\%$, le coefficient multiplicateur réciproque est $\frac{1}{1{,}25}=0{,}8$.`, r`Après une hausse de $25\,\%$, une baisse de $25\,\%$ ramène à la valeur initiale.`, r`Le taux réciproque d'une hausse de $25\,\%$ correspond à une baisse de $20\,\%$.`, r`Le taux réciproque est toujours l'opposé du taux initial.`], answer: { type: "multi", correct: [0, 2] }, difficulty: 4 },
    { title: r`Prix initial après une hausse de $20\,\%$`, prompt: r`Un article coûte $150$ € après une hausse de $20\,\%$. Quel était son prix initial en euros ?`, type: "numeric", answer: { type: "numeric", value: 125 }, difficulty: 4 },
    { title: r`Prix initial après une baisse de $20\,\%$`, prompt: r`Après une baisse de $20\,\%$, un article coûte $96$ €. Quel était son prix initial ?`, type: "qcm", options: [r`$115{,}20$ €`, r`$120$ €`, r`$124$ €`, r`$76{,}80$ €`], answer: { type: "qcm", correct: [1] }, difficulty: 5 },
    { title: r`Prix initial après une hausse de $30\,\%$ puis une baisse de $20\,\%$`, prompt: r`Un prix augmente de $30\,\%$, puis baisse de $20\,\%$. Le prix final est $104$ €. Quel était le prix initial en euros ?`, type: "numeric", answer: { type: "numeric", value: 100 }, difficulty: 5 },
    { title: r`Taux de baisse compensant une hausse de $20\,\%$`, prompt: r`Un prix a subi une hausse de $20\,\%$. On cherche le taux de baisse qui permet de revenir au prix initial. Quelles affirmations sont vraies ?`, type: "multi", options: [r`Le coefficient multiplicateur global vaut $1$.`, r`La baisse compensatrice est de $20\,\%$.`, r`La baisse compensatrice vérifie $1{,}2 \times CM_2 = 1$.`, r`La baisse compensatrice est d'environ $16{,}7\,\%$.`], answer: { type: "multi", correct: [0, 2, 3] }, difficulty: 6 },
    { title: r`Trois évolutions successives`, prompt: r`Un prix augmente de $10\,\%$, puis baisse de $10\,\%$, puis augmente de $20\,\%$. Quel est le taux d'évolution global, exprimé en pourcentage ?`, type: "numeric", answer: { type: "numeric", value: 18.8 }, difficulty: 6 },
  ],
};

export const solutions: Record<string, string[]> = {
  "2nde-statistiques-p2-s0": [
    r`**Étape 1 — Identifier la partie et le tout.**
La partie est l'effectif des élèves qui font espagnol : $n = 12$. La population totale est l'effectif de la classe : $N = 30$.

**Étape 2 — Calculer la proportion.**
La proportion vaut $p = \frac{n}{N} = \frac{12}{30} = 0{,}4$. Cela signifie que $40\,\%$ des élèves font espagnol.

**Étape 3 — Choisir la proposition.**
La proportion est $0{,}4$, ce qui correspond à la proposition A. B $0{,}12$ est l'effectif, C $0{,}3$ est l'inverse du rapport, D $0{,}25$ correspondrait à $1$ élève sur $4$.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}4$ ».`,
    r`**Étape 1 — Repérer les effectifs.**
La partie étudiée est l'effectif des abonnés : $n = 75$. La population totale est l'effectif des personnes interrogées : $N = 250$.

**Étape 2 — Calculer le quotient.**
On a $p = \frac{75}{250}$. En simplifiant par $25$, on obtient $p = \frac{3}{10} = 0{,}3$.

**Étape 3 — Vérifier.**
$0{,}3 = 30\,\%$, et $30\,\%$ de $250$ vaut $250 \times 0{,}3 = 75$. Le calcul est cohérent avec les données.

> **Conclusion.** La réponse est $\boxed{0.3}$.`,
    r`**Étape 1 — Rappeler la conversion.**
Pour passer d'une proportion à un pourcentage, on multiplie par $100$ et on ajoute le symbole $\%$. Le nombre $15\,\%$ signifie $15$ pour cent, soit $\frac{15}{100} = 0{,}15$.

**Étape 2 — Effectuer la conversion.**
$0{,}15 \times 100 = 15$. La proportion $0{,}15$ correspond donc à $15\,\%$.

**Étape 3 — Répondre.**
La réponse attendue est le nombre $15$ suivi du symbole $\%$, soit $15\,\%$.

> **Conclusion.** La réponse est « 15% ».`,
    r`**Étape 1 — Traduire le pourcentage.**
Calculer $20\,\%$ de $80$, c'est multiplier $80$ par $\frac{20}{100}$, c'est-à-dire par $0{,}2$.

**Étape 2 — Calculer.**
$80 \times 0{,}2 = 16$. Donc $20\,\%$ de $80$ vaut $16$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $16$. A $20$ reprend le taux sans calcul, C $60$ correspond à une baisse de $25\,\%$, D $4$ correspondrait à $5\,\%$ de $80$.

> **Conclusion.** La bonne réponse est la proposition B : « $16$ ».`,
    r`**Étape 1 — Identifier la quantité et le taux.**
L'effectif total est $N = 600$ élèves. La proportion d'externes est $45\,\% = 0{,}45$. L'effectif cherché est donc $n = 600 \times \frac{45}{100}$.

**Étape 2 — Calculer.**
$600 \times 0{,}45 = 600 \times \frac{45}{100} = 6 \times 45 = 270$. Il y a donc $270$ élèves externes.

**Étape 3 — Vérifier.**
La proportion d'externes est bien $\frac{270}{600} = 0{,}45 = 45\,\%$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{270}$.`,
    r`**Étape 1 — Calculer le montant de la hausse.**
Une augmentation de $15\,\%$ de $60$ € représente $60 \times \frac{15}{100} = 60 \times 0{,}15 = 9$ €.

**Étape 2 — Ajouter la hausse au prix initial.**
Le nouveau prix vaut $60 + 9 = 69$ €. On peut aussi calculer directement $60 \times 1{,}15 = 69$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $69$. A $75$ correspondrait à une hausse de $25\,\%$, B $51$ à une baisse, D $90$ à une hausse de $50\,\%$.

> **Conclusion.** La bonne réponse est la proposition C : « $69$ ».`,
    r`**Étape 1 — Identifier la partie et le tout.**
La partie est l'effectif des personnes qui préfèrent le thé : $n = 130$. La population totale est $N = 400$. La proportion vaut donc $p = \frac{130}{400}$.

**Étape 2 — Convertir en pourcentage.**
On a $\frac{130}{400} = 0{,}325$. En multipliant par $100$, on obtient $32{,}5\,\%$.

**Étape 3 — Vérifier.**
$32{,}5\,\%$ de $400$ vaut $400 \times 0{,}325 = 130$. On retrouve bien l'effectif de départ.

> **Conclusion.** La réponse est $\boxed{32.5}$.`,
    r`**Étape 1 — Rappeler la conversion.**
Pour exprimer une proportion décimale en pourcentage, on la multiplie par $100$. Ainsi $0{,}28$ correspond à $0{,}28 \times 100 = 28$ pour cent.

**Étape 2 — Répondre.**
La proportion $0{,}28$ représente donc $28\,\%$. La réponse attendue est le nombre $28$ suivi du symbole $\%$.

**Étape 3 — Vérifier.**
$28\,\% = \frac{28}{100} = 0{,}28$. La conversion est correcte et cohérente avec la proportion de départ.

> **Conclusion.** La réponse est « 28% ».`,
    r`**Étape 1 — Traduire le pourcentage en décimal.**
La proportion $40\,\%$ s'écrit $0{,}4$. L'effectif cherché s'obtient en multipliant l'effectif total $250$ par cette proportion.

**Étape 2 — Calculer.**
$250 \times 0{,}4 = 100$. Il y a donc $100$ individus qui présentent le caractère.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $100$. B $40$ est le taux, C $62{,}5$ correspondrait à $25\,\%$ de $250$, D $210$ est l'effectif qui ne présente pas le caractère.

> **Conclusion.** La bonne réponse est la proposition A : « $100$ ».`,
    r`**Étape 1 — Vérifier A.**
A : une proportion peut s'écrire $\frac{n}{N}$, sous forme décimale ou en pourcentage. Ce sont trois écritures d'un même nombre. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : prendre $t\,\%$ de $A$, c'est prendre la fraction $\frac{t}{100}$ de $A$, soit $A \times \frac{t}{100}$. B est vraie. C est fausse : comme la partie est incluse dans la population, on a $0 \le n \le N$, donc $0 \le p \le 1$. Une proportion ne peut pas dépasser $1$.

**Étape 3 — Vérifier D.**
D : $7\,\% = \frac{7}{100} = 0{,}07$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Une proportion peut s'écrire sous forme de fraction, de nombre décimal ou de pourcentage », la proposition B : « Calculer $t\,\%$ d'une quantité $A$, c'est calculer $A \times \frac{t}{100}$ » et la proposition D : « $0{,}07$ correspond à $7\,\%$ ».`,
    r`**Étape 1 — Calculer la proportion décimale.**
Dans le collège, $n = 180$ élèves sont en quatrième sur $N = 480$ élèves. Donc $p = \frac{180}{480}$. En simplifiant par $60$, $p = \frac{3}{8} = 0{,}375$.

**Étape 2 — Convertir en pourcentage.**
$0{,}375 \times 100 = 37{,}5$. La proportion vaut donc $37{,}5\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $37{,}5\,\%$. B $27{,}5\,\%$ et C $42{,}5\,\%$ sont faux, D $36\,\%$ donnerait $480 \times 0{,}36 = 172{,}8$ élèves, ce qui ne correspond pas à l'effectif $180$.

> **Conclusion.** La bonne réponse est la proposition A : « $37{,}5\,\%$ ».`,
    r`**Étape 1 — Traduire la remise en proportion.**
Une remise de $30\,\%$ sur $250$ € correspond à $250 \times \frac{30}{100} = 250 \times 0{,}3$.

**Étape 2 — Calculer.**
$250 \times 0{,}3 = 75$. Le montant de la remise est donc $75$ €.

**Étape 3 — Vérifier.**
Le prix soldé serait $250 - 75 = 175$ €, soit $70\,\%$ du prix initial. La remise de $75$ € correspond bien à $30\,\%$ de $250$ €.

> **Conclusion.** La réponse est $\boxed{75}$.`,
    r`**Étape 1 — Identifier l'effectif total.**
L'association compte $125$ adhérents. La proportion d'adhérents ayant moins de $30$ ans est $64\,\% = 0{,}64$. L'effectif cherché est donc $125 \times 0{,}64$.

**Étape 2 — Calculer.**
$125 \times 0{,}64 = 125 \times \frac{64}{100} = 1{,}25 \times 64 = 80$. Il y a donc $80$ adhérents de moins de $30$ ans.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $80$. A $64$ est le taux en pourcentage, C $45$ et D $61$ ne correspondent à aucun calcul cohérent.

> **Conclusion.** La bonne réponse est la proposition B : « $80$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : $25$ individus sur $100$ donnent $\frac{25}{100} = 0{,}25 = 25\,\%$. A convient. B : $1$ individu sur $4$ donne $\frac{1}{4} = 0{,}25 = 25\,\%$. B convient.

**Étape 2 — Vérifier C.**
C : $3$ individus sur $12$ donnent $\frac{3}{12} = \frac{1}{4} = 0{,}25 = 25\,\%$. C convient.

**Étape 3 — Réfuter D.**
D : $2$ individus sur $5$ donnent $\frac{2}{5} = 0{,}4 = 40\,\%$, et non $25\,\%$. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $25$ individus sur $100$ », la proposition B : « $1$ individu sur $4$ » et la proposition C : « $3$ individus sur $12$ ».`,
    r`**Étape 1 — Traduire le pourcentage.**
Calculer $35\,\%$ de $A = 80$, c'est multiplier $80$ par $\frac{35}{100}$, soit par $0{,}35$.

**Étape 2 — Calculer.**
$80 \times 0{,}35 = 80 \times \frac{35}{100} = 0{,}8 \times 35 = 28$. Donc $35\,\%$ de $80$ vaut $28$.

**Étape 3 — Choisir la proposition.**
C'est la proposition D : $28$. A $24{,}5$ est faux, B $35$ reprend le taux, C $52$ correspondrait à $65\,\%$ de $80$.

> **Conclusion.** La bonne réponse est la proposition D : « $28$ ».`,
    r`**Étape 1 — Calculer la proportion de seniors.**
La proportion d'habitants ayant plus de $65$ ans est $18\,\% = 0{,}18$. L'effectif cherché est donc $25\,000 \times 0{,}18$.

**Étape 2 — Calculer.**
$25\,000 \times 0{,}18 = 25\,000 \times \frac{18}{100} = 250 \times 18 = 4\,500$. Il y a $4\,500$ habitants de plus de $65$ ans.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $4\,500$. B $450$ est dix fois trop petit, C $1\,800$ correspondrait à $7{,}2\,\%$, D $18\,000$ à $72\,\%$.

> **Conclusion.** La bonne réponse est la proposition A : « $4\,500$ ».`,
    r`**Étape 1 — Calculer la remise.**
Une remise de $25\,\%$ sur $80$ € vaut $80 \times \frac{25}{100} = 80 \times 0{,}25 = 20$ €.

**Étape 2 — Calculer le nouveau prix.**
On retranche la remise du prix initial : $80 - 20 = 60$ €. On peut aussi multiplier directement par $0{,}75$ : $80 \times 0{,}75 = 60$.

**Étape 3 — Vérifier.**
Le prix final représente $75\,\%$ du prix initial, ce qui correspond bien à une baisse de $25\,\%$. Le prix final est $60$ €.

> **Conclusion.** La réponse est $\boxed{60}$.`,
    r`**Étape 1 — Traduire le pourcentage.**
$35\,\%$ s'écrit $0{,}35 = \frac{35}{100}$. Prendre $35\,\%$ du nombre $x$ d'adhérents, c'est multiplier $x$ par $0{,}35$.

**Étape 2 — Écrire l'expression.**
Le nombre d'adhérents mineurs est donc $0{,}35 \times x$, ce qui s'écrit simplement $0{,}35x$.

**Étape 3 — Vérifier.**
Si $x = 200$, l'expression donne $0{,}35 \times 200 = 70$. Or $35\,\%$ de $200$ vaut bien $70$. L'expression est correcte.

> **Conclusion.** La réponse est $\boxed{0.35x}$.`,
    r`**Étape 1 — Vérifier A.**
A : $150 \times \frac{12}{100}$ est exactement la définition de $12\,\%$ de $150$. A convient.

**Étape 2 — Vérifier B et réfuter C.**
B : $12\,\% = 0{,}12$, donc $150 \times 0{,}12$ donne aussi $12\,\%$ de $150$. B convient. C : $150 \times 1{,}2$ correspond à $120\,\%$ de $150$, et non à $12\,\%$. C ne convient pas.

**Étape 3 — Vérifier D.**
D : $\frac{150 \times 12}{100}$ est une autre écriture de $150 \times \frac{12}{100}$, donc de $12\,\%$ de $150$. D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $150 \times \frac{12}{100}$ », la proposition B : « $150 \times 0{,}12$ » et la proposition D : « $\frac{150 \times 12}{100}$ ».`,
    r`**Étape 1 — Appliquer la hausse de $25\,\%$.**
Augmenter de $25\,\%$ revient à multiplier par $1 + 0{,}25 = 1{,}25$. Le prix après hausse vaut $80 \times 1{,}25 = 100$ €. La hausse est donc de $20$ €.

**Étape 2 — Appliquer la baisse de $20\,\%$.**
Diminuer de $20\,\%$ revient à multiplier par $1 - 0{,}20 = 0{,}80$. Le prix final vaut $100 \times 0{,}80 = 80$ €.

**Étape 3 — Vérifier.**
Le prix final est égal au prix initial : $80$ €. Les deux pourcentages s'appliquent à des montants différents, ce qui explique que la hausse de $25\,\%$ et la baisse de $20\,\%$ se compensent ici.

> **Conclusion.** La réponse est $\boxed{80}$.`,
  ],
  "2nde-statistiques-p2-s1": [
    r`**Étape 1 — Identifier les deux proportions.**
La proportion de garçons dans le lycée est $p_1 = 40\,\% = 0{,}4$. Parmi ces garçons, la proportion d'externes est $p_2 = 60\,\% = 0{,}6$.

**Étape 2 — Multiplier les proportions.**
La proportion de garçons externes dans le lycée est $p = p_1 \times p_2 = 0{,}4 \times 0{,}6 = 0{,}24 = 24\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $24\,\%$. B $100\,\%$ vient d'une addition $40+60$, C $48\,\%$ est faux, D $20\,\%$ ne correspond pas au produit.

> **Conclusion.** La bonne réponse est la proposition A : « $24\,\%$ ».`,
    r`**Étape 1 — Traduire les pourcentages en décimaux.**
La proportion de nageurs est $0{,}6$ et, parmi les nageurs, la proportion de femmes est $0{,}5$. La proportion cherchée est le produit de ces deux nombres.

**Étape 2 — Calculer.**
$0{,}6 \times 0{,}5 = 0{,}3$. La proportion d'adhérents qui sont des nageuses est donc $0{,}3$.

**Étape 3 — Vérifier.**
$0{,}3 = 30\,\%$. Sur $100$ adhérents, $60$ nagent et $50\,\%$ de ces $60$, soit $30$, sont des femmes : cela correspond bien à $30\,\%$.

> **Conclusion.** La réponse est $\boxed{0.3}$.`,
    r`**Étape 1 — Rappeler la règle du cours.**
Si une proportion $p_1$ de la population présente un premier caractère et qu'une proportion $p_2$ de ces individus présente un second caractère, on prend la fraction $p_2$ de la fraction $p_1$. Cela correspond à une multiplication.

**Étape 2 — Répondre.**
La proportion du second caractère dans la population totale est $p_1 \times p_2$. Il faut donc multiplier les deux proportions, et non les additionner.

**Étape 3 — Vérifier sur l'exemple type.**
Si $40\,\%$ des élèves sont des garçons et que $60\,\%$ d'entre eux sont externes, le calcul est $0{,}4 \times 0{,}6 = 0{,}24$, soit $24\,\%$. L'addition $40+60 = 100$ ne convient pas.

> **Conclusion.** La réponse est « multiplier ».`,
    r`**Étape 1 — Identifier les proportions.**
La proportion d'articles soldés est $p_1 = 25\,\% = 0{,}25$. Parmi les articles soldés, la proportion de livres est $p_2 = 20\,\% = 0{,}2$.

**Étape 2 — Multiplier.**
La proportion de livres soldés parmi tous les articles est $p = 0{,}25 \times 0{,}2 = 0{,}05 = 5\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $5\,\%$. B $45\,\%$ vient d'une addition, C $20\,\%$ et D $25\,\%$ reprennent une seule des proportions sans effectuer le produit.

> **Conclusion.** La bonne réponse est la proposition A : « $5\,\%$ ».`,
    r`**Étape 1 — Écrire le produit des proportions.**
La proportion d'élèves qui déjeunent à la cantine est $0{,}7$. Parmi eux, la proportion de sixièmes est $0{,}4$. La proportion cherchée est $0{,}7 \times 0{,}4$.

**Étape 2 — Calculer et convertir.**
$0{,}7 \times 0{,}4 = 0{,}28$. En multipliant par $100$, on obtient $28\,\%$.

**Étape 3 — Vérifier.**
Sur $100$ élèves, $70$ déjeunent à la cantine et $40\,\%$ de $70$ valent $28$. La proportion de sixièmes à la cantine est donc bien de $28\,\%$.

> **Conclusion.** La réponse est $\boxed{28}$.`,
    r`**Étape 1 — Identifier les deux proportions.**
La proportion de salariés à temps plein est $p_1 = 80\,\% = 0{,}8$. Parmi eux, la proportion de cadres est $p_2 = 35\,\% = 0{,}35$.

**Étape 2 — Multiplier.**
La proportion de cadres à temps plein parmi tous les salariés est $p = 0{,}8 \times 0{,}35 = 0{,}28 = 28\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $28\,\%$. A $35\,\%$ oublie la première proportion, C $43{,}75\,\%$ et D $115\,\%$ ne correspondent pas au produit.

> **Conclusion.** La bonne réponse est la proposition B : « $28\,\%$ ».`,
    r`**Étape 1 — Traduire les données en décimaux.**
La proportion de personnes de plus de $50$ ans est $0{,}45$. Parmi elles, la proportion de sportifs est $0{,}2$. La proportion cherchée est le produit $0{,}45 \times 0{,}2$.

**Étape 2 — Calculer.**
$0{,}45 \times 0{,}2 = 0{,}09$. La proportion décimale est donc $0{,}09$.

**Étape 3 — Vérifier.**
$0{,}09 = 9\,\%$. Sur $100$ individus, $45$ ont plus de $50$ ans et $20\,\%$ de $45$ valent $9$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{0.09}$.`,
    r`**Étape 1 — Poser le calcul.**
La proportion de billes rouges est $0{,}5$. Parmi ces billes rouges, la proportion de billes rayées est $0{,}5$. La proportion de billes rouges rayées est donc $0{,}5 \times 0{,}5$.

**Étape 2 — Calculer.**
$0{,}5 \times 0{,}5 = 0{,}25 = 25\,\%$. La proportion cherchée est donc $25\,\%$.

**Étape 3 — Répondre.**
La réponse attendue est $25\,\%$. La valeur $100\,\%$ viendrait d'une addition $50+50$, qui ne correspond pas à une proportion de proportion.

> **Conclusion.** La réponse est « 25% ».`,
    r`**Étape 1 — Écrire les proportions.**
Un tiers des élèves sont en seconde, soit $p_1 = \frac{1}{3}$. Parmi eux, un quart sont internes, soit $p_2 = \frac{1}{4}$. La proportion cherchée est le produit $p_1 \times p_2$.

**Étape 2 — Multiplier les fractions.**
$\frac{1}{3} \times \frac{1}{4} = \frac{1}{12}$. La proportion d'internes de seconde est donc $\frac{1}{12}$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $\frac{1}{12}$. A $\frac{7}{12}$ vient de l'addition $\frac{1}{3}+\frac{1}{4}$, C $\frac{1}{7}$ d'une addition des numérateurs et dénominateurs, D $\frac{1}{3}$ oublie la seconde proportion.

> **Conclusion.** La bonne réponse est la proposition B : « $\frac{1}{12}$ ».`,
    r`**Étape 1 — Vérifier A.**
A : lorsque $p_2$ est la proportion du second caractère parmi ceux qui présentent le premier, la proportion dans la population totale s'obtient en prenant $p_2$ de $p_1$, soit $p_1 \times p_2$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B est fausse : il faut multiplier et non additionner, sinon on peut obtenir une proportion supérieure à $1$. C : comme $0 \le p_1 \le 1$ et $0 \le p_2 \le 1$, leur produit vérifie $p_1 p_2 \le p_1$ et $p_1 p_2 \le p_2$. C est vraie.

**Étape 3 — Vérifier D.**
D : $30\,\%$ des élèves sont externes et $50\,\%$ de ces externes sont en seconde. La proportion d'externes en seconde est $0{,}3 \times 0{,}5 = 0{,}15 = 15\,\%$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si $p_1$ est la proportion d'un premier caractère et $p_2$ la proportion du second parmi ceux qui présentent le premier, la proportion du second dans la population totale est $p_1 \times p_2$ », la proposition C : « Une proportion de proportion est toujours inférieure ou égale à chacune des deux proportions » et la proposition D : « Si $30\,\%$ des élèves sont externes et que $50\,\%$ des externes sont en seconde, alors $15\,\%$ des élèves sont externes en seconde ».`,
    r`**Étape 1 — Identifier les deux proportions.**
La proportion d'habitants qui possèdent un vélo est $p_1 = 65\,\% = 0{,}65$. Parmi eux, la proportion qui l'utilisent quotidiennement est $p_2 = 40\,\% = 0{,}4$.

**Étape 2 — Multiplier.**
La proportion cherchée est $0{,}65 \times 0{,}4 = 0{,}26 = 26\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $26\,\%$. A $40\,\%$ et D $65\,\%$ reprennent une seule proportion, B $105\,\%$ vient d'une addition et dépasse $100\,\%$.

> **Conclusion.** La bonne réponse est la proposition C : « $26\,\%$ ».`,
    r`**Étape 1 — Traduire les pourcentages.**
La proportion d'élèves en première est $0{,}3$. Parmi eux, la proportion ayant choisi la spécialité mathématiques est $0{,}6$. La proportion cherchée est $0{,}3 \times 0{,}6$.

**Étape 2 — Calculer.**
$0{,}3 \times 0{,}6 = 0{,}18$. En multipliant par $100$, on obtient $18\,\%$.

**Étape 3 — Vérifier.**
Sur $100$ élèves, $30$ sont en première et $60\,\%$ de $30$ valent $18$. La proportion de premières avec spécialité maths est donc bien $18\,\%$.

> **Conclusion.** La réponse est $\boxed{18}$.`,
    r`**Étape 1 — Écrire les proportions.**
La proportion de clients qui paient par carte est $0{,}4$. Parmi eux, la proportion de clients de plus de $60$ ans est $0{,}25$. La proportion cherchée est le produit $0{,}4 \times 0{,}25$.

**Étape 2 — Calculer.**
$0{,}4 \times 0{,}25 = 0{,}1$. En pourcentage, cela donne $10\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $10\,\%$. A $65\,\%$ vient d'une addition, C $32{,}5\,\%$ et D $16\,\%$ ne correspondent pas au produit des deux proportions.

> **Conclusion.** La bonne réponse est la proposition B : « $10\,\%$ ».`,
    r`**Étape 1 — Vérifier A.**
A : la proportion de filles latinistes dans la classe est $0{,}5 \times 0{,}3 = 0{,}15 = 15\,\%$. A est vraie.

**Étape 2 — Vérifier B et C.**
B : $15\,\%$ de $40$ élèves vaut $40 \times 0{,}15 = 6$. Il y a donc $6$ filles latinistes. B est vraie. C : $50\,\%$ de $40$ vaut $40 \times 0{,}5 = 20$. Il y a $20$ filles dans la classe. C est vraie.

**Étape 3 — Réfuter D.**
D est fausse : $30\,\%$ est la proportion de latinistes parmi les filles, pas parmi tous les élèves. La proportion dans la classe est $15\,\%$, comme calculé en A.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $15\,\%$ des élèves de la classe sont des filles latinistes », la proposition B : « $6$ filles font du latin » et la proposition C : « Il y a $20$ filles dans la classe ».`,
    r`**Étape 1 — Identifier les proportions.**
La proportion d'enfants dans le village est $0{,}2$. Parmi ces enfants, la proportion scolarisée à l'école du village est $0{,}6$. La proportion cherchée est $0{,}2 \times 0{,}6$.

**Étape 2 — Calculer.**
$0{,}2 \times 0{,}6 = 0{,}12 = 12\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $12\,\%$. A $80\,\%$ est le complément de $20\,\%$, B $40\,\%$ est le complément de $60\,\%$, D $6\,\%$ est faux.

> **Conclusion.** La bonne réponse est la proposition C : « $12\,\%$ ».`,
    r`**Étape 1 — Identifier les deux proportions.**
La proportion de patients guéris est $0{,}8$. Parmi ces patients guéris, la proportion ayant eu des effets secondaires est $0{,}25$. La proportion cherchée est le produit $0{,}8 \times 0{,}25$.

**Étape 2 — Calculer.**
$0{,}8 \times 0{,}25 = 0{,}2$, soit $20\,\%$.

**Étape 3 — Choisir la proposition.**
C'est la proposition D : $20\,\%$. A $105\,\%$ vient d'une addition, B $60\,\%$ et C $25\,\%$ ne correspondent pas au produit.

> **Conclusion.** La bonne réponse est la proposition D : « $20\,\%$ ».`,
    r`**Étape 1 — Traduire les pourcentages en décimaux.**
La proportion de pièces fabriquées par A est $0{,}64$. Parmi elles, la proportion de pièces défectueuses est $1{,}5\,\% = 0{,}015$. La proportion cherchée est $0{,}64 \times 0{,}015$.

**Étape 2 — Calculer.**
$0{,}64 \times 0{,}015 = 0{,}0096$. En multipliant par $100$, on obtient $0{,}96\,\%$.

**Étape 3 — Vérifier.**
Sur $10\,000$ pièces, $64\,\%$ valent $6\,400$ pièces fabriquées par A. $1{,}5\,\%$ de $6\,400$ vaut $96$ pièces défectueuses, soit $0{,}96\,\%$ des $10\,000$ pièces. Le calcul est cohérent.

> **Conclusion.** La réponse est $\boxed{0.96}$.`,
    r`**Étape 1 — Calculer la proportion de garçons externes.**
La proportion de garçons est $45\,\% = 0{,}45$. Parmi eux, la proportion d'externes est $20\,\% = 0{,}2$. La proportion de garçons externes dans le lycée vaut $0{,}45 \times 0{,}2 = 0{,}09$.

**Étape 2 — Multiplier par l'effectif total.**
Le nombre de garçons externes est donc $0{,}09 \times x$, ce qui s'écrit $0{,}09x$.

**Étape 3 — Vérifier.**
Si $x = 1\,000$, le lycée compte $45\,\% \times 1\,000 = 450$ garçons, dont $20\,\%$ d'externes, soit $90$. L'expression donne $0{,}09 \times 1\,000 = 90$. Le résultat est correct.

> **Conclusion.** La réponse est $\boxed{0.09x}$.`,
    r`**Étape 1 — Vérifier A.**
A : $30\,\% \times 60\,\% = 0{,}3 \times 0{,}6 = 0{,}18 = 18\,\%$. A convient.

**Étape 2 — Vérifier B et C.**
B : $20\,\% \times 90\,\% = 0{,}2 \times 0{,}9 = 0{,}18 = 18\,\%$. B convient. C : $50\,\% \times 36\,\% = 0{,}5 \times 0{,}36 = 0{,}18 = 18\,\%$. C convient.

**Étape 3 — Réfuter D.**
D : $40\,\% \times 50\,\% = 0{,}4 \times 0{,}5 = 0{,}2 = 20\,\%$, et non $18\,\%$. D ne convient pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $30\,\%$ puis $60\,\%$ », la proposition B : « $20\,\%$ puis $90\,\%$ » et la proposition C : « $50\,\%$ puis $36\,\%$ ».`,
    r`**Étape 1 — Identifier les proportions.**
La proportion d'individus de moins de $20$ ans est $0{,}25$. Parmi eux, la proportion de scolarisés est $0{,}8$. La proportion cherchée est le produit $0{,}25 \times 0{,}8$.

**Étape 2 — Calculer.**
$0{,}25 \times 0{,}8 = 0{,}2$. En multipliant par $100$, on obtient $20\,\%$.

**Étape 3 — Vérifier.**
Sur $100$ individus, $25$ ont moins de $20$ ans et $80\,\%$ de $25$ valent $20$. La proportion cherchée est donc bien $20\,\%$.

> **Conclusion.** La réponse est $\boxed{20}$.`,
  ],
  "2nde-statistiques-p2-s2": [
    r`**Étape 1 — Calculer la somme pondérée.**
On multiplie chaque note par son coefficient : $12 \times 2 = 24$ et $15 \times 3 = 45$. La somme pondérée vaut $24+45 = 69$.

**Étape 2 — Diviser par la somme des coefficients.**
La somme des coefficients est $2+3 = 5$. La moyenne vaut donc $\bar{x} = \frac{69}{5} = 13{,}8$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $13{,}8$. B $13{,}5$ serait la moyenne simple de $12$ et $15$, C $13$ et D $14$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition A : « $13{,}8$ ».`,
    r`**Étape 1 — Calculer la somme pondérée.**
On a $8 \times 1 = 8$, $12 \times 2 = 24$ et $16 \times 1 = 16$. La somme des produits vaut $8+24+16 = 48$.

**Étape 2 — Diviser par la somme des coefficients.**
La somme des coefficients est $1+2+1 = 4$. La moyenne est donc $\bar{x} = \frac{48}{4} = 12$.

**Étape 3 — Vérifier.**
La note $12$ a le coefficient le plus grand, et les notes $8$ et $16$ sont symétriques autour de $12$ avec le même coefficient $1$. La moyenne $12$ est cohérente.

> **Conclusion.** La réponse est $\boxed{12}$.`,
    r`**Étape 1 — Rappeler la formule.**
La moyenne pondérée est $\bar{x} = \frac{n_1x_1+\cdots+n_px_p}{n_1+\cdots+n_p}$. Au numérateur, on additionne les produits des valeurs par leurs effectifs ; au dénominateur, on additionne les effectifs.

**Étape 2 — Répondre.**
On divise donc par la somme des effectifs $n_i$, et non par la somme des valeurs $x_i$. Le mot attendu est « effectifs ».

**Étape 3 — Vérifier sur un exemple.**
Pour $12$ au coefficient $2$ et $15$ au coefficient $3$, on divise par $2+3 = 5$ et non par $12+15 = 27$. La moyenne vaut $\frac{69}{5} = 13{,}8$.

> **Conclusion.** La réponse est « effectifs ».`,
    r`**Étape 1 — Additionner les valeurs.**
Les cinq âges sont $10$, $12$, $14$, $16$ et $18$. Leur somme vaut $10+12+14+16+18 = 70$.

**Étape 2 — Diviser par l'effectif.**
Il y a $5$ personnes, donc la moyenne est $\bar{x} = \frac{70}{5} = 14$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $14$. B $15$, C $13$ et D $16$ ne correspondent pas à la somme divisée par $5$.

> **Conclusion.** La bonne réponse est la proposition A : « $14$ ».`,
    r`**Étape 1 — Calculer la dépense totale.**
Les $3$ stylos à $2$ € coûtent $3 \times 2 = 6$ € et les $2$ stylos à $3$ € coûtent $2 \times 3 = 6$ €. La dépense totale est $6+6 = 12$ €.

**Étape 2 — Diviser par le nombre total de stylos.**
Il y a $3+2 = 5$ stylos. Le prix moyen est donc $\frac{12}{5} = 2{,}4$ €.

**Étape 3 — Vérifier.**
La moyenne simple $\frac{2+3}{2} = 2{,}5$ serait fausse car il n'y a pas le même nombre de stylos à chaque prix. Le prix moyen pondéré est bien $2{,}4$ €.

> **Conclusion.** La réponse est $\boxed{2.4}$.`,
    r`**Étape 1 — Calculer la somme pondérée.**
On multiplie chaque note par son coefficient : $10 \times 2 = 20$, $14 \times 3 = 42$ et $16 \times 5 = 80$. La somme vaut $20+42+80 = 142$.

**Étape 2 — Diviser par la somme des coefficients.**
La somme des coefficients est $2+3+5 = 10$. La moyenne est donc $\bar{x} = \frac{142}{10} = 14{,}2$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $14{,}2$. A $13{,}33$ correspondrait à une moyenne simple, C $14$ et D $15$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $14{,}2$ ».`,
    r`**Étape 1 — Calculer le montant total.**
$4$ kg à $3$ € le kilogramme coûtent $4 \times 3 = 12$ €. $6$ kg à $5$ € le kilogramme coûtent $6 \times 5 = 30$ €. Le montant total est $12+30 = 42$ €.

**Étape 2 — Diviser par la masse totale.**
La masse totale est $4+6 = 10$ kg. Le prix moyen est donc $\frac{42}{10} = 4{,}2$ € par kilogramme.

**Étape 3 — Vérifier.**
La moyenne simple $\frac{3+5}{2} = 4$ serait fausse car les quantités sont différentes. Le prix moyen pondéré est bien $4{,}2$ €.

> **Conclusion.** La réponse est $\boxed{4.2}$.`,
    r`**Étape 1 — Calculer la moyenne pondérée.**
On a $10$ au coefficient $1$ et $14$ au coefficient $3$. La moyenne pondérée vaut $\frac{10 \times 1 + 14 \times 3}{1+3} = \frac{10+42}{4}$.

**Étape 2 — Effectuer le calcul.**
$\frac{10+42}{4} = \frac{52}{4} = 13$. La moyenne pondérée est $13$.

**Étape 3 — Comparer à $12$.**
La moyenne simple vaut $12$, tandis que la moyenne pondérée vaut $13$. Comme $13 > 12$, la moyenne pondérée est supérieure à $12$.

> **Conclusion.** La réponse est « supérieure ».`,
    r`**Étape 1 — Utiliser la formule des fréquences.**
La moyenne d'une série donnée par ses fréquences est $\bar{x} = \sum f_i x_i$, car la somme des fréquences vaut $1$. Ici $\bar{x} = 0 \times 0{,}2 + 10 \times 0{,}5 + 20 \times 0{,}3$.

**Étape 2 — Calculer.**
$0 \times 0{,}2 = 0$, $10 \times 0{,}5 = 5$ et $20 \times 0{,}3 = 6$. Donc $\bar{x} = 0+5+6 = 11$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $11$. A $10$, B $12$ et D $15$ ne correspondent pas à la somme pondérée par les fréquences.

> **Conclusion.** La bonne réponse est la proposition C : « $11$ ».`,
    r`**Étape 1 — Vérifier A.**
A : dans la formule $\bar{x} = \frac{\sum n_i x_i}{\sum n_i}$, le dénominateur est la somme des effectifs, et non le nombre de valeurs distinctes. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : si $\sum f_i = 1$, alors $\bar{x} = \sum f_i x_i$ ; c'est la moyenne pondérée par les fréquences. B est vraie. C est fausse : les coefficients ou effectifs modifient le poids de chaque valeur, on ne peut pas les ignorer.

**Étape 3 — Vérifier D.**
D : une moyenne pondérée est une moyenne des valeurs, donc elle est comprise entre la plus petite et la plus grande d'entre elles. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La moyenne pondérée divise par la somme des effectifs et non par le nombre de valeurs distinctes », la proposition B : « Si les fréquences $f_i$ vérifient $\sum f_i = 1$, la moyenne vaut $\sum f_i x_i$ » et la proposition D : « Une moyenne pondérée est comprise entre la plus petite et la plus grande des valeurs ».`,
    r`**Étape 1 — Calculer la somme pondérée.**
On a $11 \times 2 = 22$, $13 \times 3 = 39$ et $17 \times 5 = 85$. La somme vaut $22+39+85 = 146$.

**Étape 2 — Diviser par la somme des coefficients.**
La somme des coefficients est $2+3+5 = 10$. La moyenne vaut donc $\frac{146}{10} = 14{,}6$.

**Étape 3 — Choisir la proposition.**
C'est la proposition D : $14{,}6$. A $13{,}67$ est la moyenne simple, B $14$ et C $15$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition D : « $14{,}6$ ».`,
    r`**Étape 1 — Calculer la valeur totale.**
Les $5$ timbres à $0{,}80$ € valent $5 \times 0{,}80 = 4$ €. Les $3$ timbres à $1{,}50$ € valent $3 \times 1{,}50 = 4{,}50$ €. La valeur totale est $4+4{,}50 = 8{,}50$ €.

**Étape 2 — Diviser par le nombre de timbres.**
Le carnet contient $5+3 = 8$ timbres. La valeur moyenne d'un timbre est donc $\frac{8{,}50}{8} = 1{,}0625$ €.

**Étape 3 — Vérifier.**
La moyenne se situe bien entre $0{,}80$ € et $1{,}50$ €, plus proche de $0{,}80$ € car il y a davantage de timbres à ce prix. Le résultat $1{,}0625$ € est cohérent.

> **Conclusion.** La réponse est $\boxed{1.0625}$.`,
    r`**Étape 1 — Calculer la somme pondérée.**
On multiplie chaque valeur par son effectif : $5 \times 2 = 10$, $10 \times 3 = 30$ et $15 \times 5 = 75$. La somme vaut $10+30+75 = 115$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $2+3+5 = 10$. La moyenne vaut donc $\frac{115}{10} = 11{,}5$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $11{,}5$. A $10$, C $12$ et D $11$ ne correspondent pas au quotient $115$ par $10$.

> **Conclusion.** La bonne réponse est la proposition B : « $11{,}5$ ».`,
    r`**Étape 1 — Vérifier A.**
A : l'effectif total est $4+6 = 10$ élèves. A est vraie.

**Étape 2 — Vérifier B et C.**
B : la somme des notes vaut $4 \times 8 + 6 \times 12 = 32+72 = 104$. B est vraie. C : la moyenne vaut $\frac{104}{10} = 10{,}4$. C est vraie.

**Étape 3 — Réfuter D.**
D est fausse : la moyenne simple $\frac{8+12}{2} = 10$ ignorerait les effectifs $4$ et $6$, qui sont différents. La moyenne exacte est $10{,}4$, pas $10$.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'effectif total est $10$ élèves », la proposition B : « La somme des notes est $104$ » et la proposition C : « La moyenne est $10{,}4$ ».`,
    r`**Étape 1 — Calculer la recette totale.**
$12$ articles à $4$ € rapportent $12 \times 4 = 48$ €. $8$ articles à $6$ € rapportent $8 \times 6 = 48$ €. $5$ articles à $10$ € rapportent $5 \times 10 = 50$ €. Le total est $48+48+50 = 146$ €.

**Étape 2 — Diviser par le nombre d'articles.**
Le nombre total d'articles est $12+8+5 = 25$. Le prix moyen vaut $\frac{146}{25} = 5{,}84$ €.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $5{,}84$. B $6{,}67$ serait la moyenne simple des trois prix, C $6$ et D $5{,}5$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition A : « $5{,}84$ ».`,
    r`**Étape 1 — Écrire l'équation de la moyenne.**
Soit $x$ la note cherchée, de coefficient $5$. La somme pondérée vaut $9 \times 2 + 14 \times 3 + 5x = 18+42+5x = 60+5x$. La somme des coefficients est $2+3+5 = 10$.

**Étape 2 — Imposer une moyenne égale à $12$.**
On veut $\frac{60+5x}{10} = 12$, donc $60+5x = 120$, puis $5x = 60$, d'où $x = 12$.

**Étape 3 — Vérifier et choisir.**
Pour $x = 12$, la somme pondérée vaut $60+5 \times 12 = 120$ et la moyenne vaut $\frac{120}{10} = 12$. La proposition A est donc correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $12$ ».`,
    r`**Étape 1 — Calculer la somme des notes.**
Les $10$ élèves qui ont $11$ totalisent $10 \times 11 = 110$. Les $15$ élèves qui ont $14$ totalisent $15 \times 14 = 210$. La somme totale vaut $110+210 = 320$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $10+15 = 25$ élèves. La moyenne de la classe est donc $\frac{320}{25} = 12{,}8$.

**Étape 3 — Vérifier.**
La moyenne se situe entre $11$ et $14$, plus proche de $14$ car les élèves ayant $14$ sont plus nombreux. Le résultat $12{,}8$ est cohérent.

> **Conclusion.** La réponse est $\boxed{12.8}$.`,
    r`**Étape 1 — Écrire la somme pondérée.**
La note $10$ a pour coefficient $2$ et la note $x$ a pour coefficient $3$. La somme pondérée vaut $10 \times 2 + x \times 3 = 20+3x$. La somme des coefficients est $2+3 = 5$.

**Étape 2 — Former la moyenne.**
La moyenne est $\bar{x} = \frac{20+3x}{5} = \frac{20}{5} + \frac{3x}{5} = 4 + 0{,}6x$, soit $0{,}6x+4$.

**Étape 3 — Vérifier.**
Si $x = 10$, la moyenne vaut $0{,}6 \times 10 + 4 = 10$. C'est logique puisque les deux notes sont alors égales à $10$. L'expression est correcte.

> **Conclusion.** La réponse est $\boxed{0.6x+4}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : des notes affectées de coefficients différents se moyennent en tenant compte de ces coefficients : c'est une moyenne pondérée. A convient. B : pour des fruits achetés en quantités différentes, le prix moyen est la dépense totale divisée par la quantité totale : c'est une moyenne pondérée par les quantités. B convient.

**Étape 2 — Réfuter C.**
C est fausse : si les deux groupes ont des effectifs différents, la moyenne simple de leurs moyennes donne le même poids aux deux groupes, ce qui est incorrect. Il faut pondérer par les effectifs.

**Étape 3 — Vérifier D.**
D : la moyenne d'une série statistique tenant compte des effectifs est $\frac{\sum n_i x_i}{\sum n_i}$, c'est une moyenne pondérée. D convient.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La moyenne de notes affectées de coefficients différents », la proposition B : « Le prix moyen de fruits achetés en quantités différentes » et la proposition D : « La moyenne d'une série statistique en tenant compte des effectifs de chaque valeur ».`,
    r`**Étape 1 — Calculer la somme pondérée déjà acquise.**
Les quatre notes de coefficient $1$ ont pour moyenne $10$, donc leur somme vaut $4 \times 10 = 40$. Soit $x$ la note cherchée, de coefficient $6$ : la somme pondérée totale est $40+6x$.

**Étape 2 — Écrire l'équation de la moyenne.**
La somme des coefficients est $4+6 = 10$. On veut $\frac{40+6x}{10} = 13$, donc $40+6x = 130$, puis $6x = 90$, d'où $x = 15$.

**Étape 3 — Vérifier.**
Pour $x = 15$, la somme pondérée vaut $40+6 \times 15 = 130$ et la moyenne vaut $\frac{130}{10} = 13$. La note cherchée est bien $15$.

> **Conclusion.** La réponse est $\boxed{15}$.`,
  ],
  "2nde-statistiques-p2-s3": [
    r`**Étape 1 — Calculer les sommes de chaque groupe.**
Le premier groupe totalise $20 \times 10 = 200$ et le second $30 \times 15 = 450$. La somme des deux sommes vaut $200+450 = 650$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $20+30 = 50$. La moyenne de l'ensemble vaut donc $\frac{650}{50} = 13$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $13$. A $12{,}5$ est la moyenne simple des deux moyennes sans pondération, C $13{,}5$ et D $14$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $13$ ».`,
    r`**Étape 1 — Calculer la somme de chaque groupe.**
Les $10$ garçons totalisent $10 \times 12 = 120$ et les $20$ filles totalisent $20 \times 15 = 300$. La somme totale vaut $120+300 = 420$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $10+20 = 30$. La moyenne de l'ensemble est donc $\frac{420}{30} = 14$.

**Étape 3 — Vérifier.**
Les filles sont plus nombreuses et leur moyenne est $15$, donc la moyenne de l'ensemble doit être plus proche de $15$ que de $12$. La valeur $14$ est bien cohérente.

> **Conclusion.** La réponse est $\boxed{14}$.`,
    r`**Étape 1 — Rappeler la propriété.**
Pour deux sous-populations d'effectifs $N_1$ et $N_2$ et de moyennes $\bar{x}_1$ et $\bar{x}_2$, la moyenne de la population réunie est $\frac{N_1\bar{x}_1+N_2\bar{x}_2}{N_1+N_2}$.

**Étape 2 — Répondre.**
Chaque moyenne est multipliée par l'effectif de son groupe, puis on divise par l'effectif total. Il s'agit donc de la moyenne pondérée par les effectifs.

**Étape 3 — Vérifier sur l'énoncé.**
Ici $10 \times 12 + 30 \times 16 = 120+480 = 600$, et $600$ divisé par $40$ vaut $15$, alors que la moyenne simple $\frac{12+16}{2} = 14$ serait fausse. La pondération est indispensable.

> **Conclusion.** La réponse est « pondérée ».`,
    r`**Étape 1 — Calculer les sommes.**
Le groupe de $2$ élèves totalise $2 \times 8 = 16$ et le groupe de $3$ élèves totalise $3 \times 13 = 39$. La somme totale vaut $16+39 = 55$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $2+3 = 5$. La moyenne de l'ensemble vaut $\frac{55}{5} = 11$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $11$. B $10{,}5$ est la moyenne simple $\frac{8+13}{2}$, C $10$ et D $12$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition A : « $11$ ».`,
    r`**Étape 1 — Calculer les sommes.**
Les $30$ personnes totalisent $30 \times 25 = 750$ et les $20$ personnes totalisent $20 \times 30 = 600$. La somme totale vaut $750+600 = 1\,350$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $30+20 = 50$. L'âge moyen de l'ensemble est donc $\frac{1\,350}{50} = 27$ ans.

**Étape 3 — Vérifier.**
La valeur $27$ est comprise entre $25$ et $30$, plus proche de $25$ car le groupe de $30$ personnes est le plus nombreux. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{27}$.`,
    r`**Étape 1 — Calculer les sommes.**
Les $25$ garçons totalisent $25 \times 11 = 275$ et les $15$ filles totalisent $15 \times 15 = 225$. La somme totale vaut $275+225 = 500$.

**Étape 2 — Diviser par l'effectif total.**
La classe compte $25+15 = 40$ élèves. La moyenne de la classe est donc $\frac{500}{40} = 12{,}5$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $12{,}5$. A $13$ est la moyenne simple $\frac{11+15}{2}$, C $12$ et D $13{,}5$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition B : « $12{,}5$ ».`,
    r`**Étape 1 — Calculer les sommes.**
Les $40$ licenciés totalisent $40 \times 12 = 480$ et les $10$ masters totalisent $10 \times 16 = 160$. La somme totale vaut $480+160 = 640$.

**Étape 2 — Diviser par l'effectif total.**
L'ensemble compte $40+10 = 50$ étudiants. La moyenne est donc $\frac{640}{50} = 12{,}8$.

**Étape 3 — Vérifier.**
La valeur $12{,}8$ est comprise entre $12$ et $16$, et plus proche de $12$ car les licenciés sont beaucoup plus nombreux. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{12.8}$.`,
    r`**Étape 1 — Calculer les sommes.**
Le premier groupe totalise $10 \times 12 = 120$ et le second $20 \times 12 = 240$. La somme totale vaut $120+240 = 360$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $10+20 = 30$. La moyenne de l'ensemble vaut $\frac{360}{30} = 12$.

**Étape 3 — Conclure.**
Les deux groupes ont la même moyenne $12$ : la moyenne pondérée reste égale à $12$, quel que soit le poids de chaque groupe. La réponse est donc oui.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Calculer les sommes.**
Les $12$ hommes totalisent $12 \times 40 = 480$ et les $18$ femmes totalisent $18 \times 30 = 540$. La somme totale vaut $480+540 = 1\,020$.

**Étape 2 — Diviser par l'effectif total.**
L'ensemble compte $12+18 = 30$ personnes. L'âge moyen est donc $\frac{1\,020}{30} = 34$ ans.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $34$. A $35$ est la moyenne simple $\frac{40+30}{2}$, B $33$ et D $36$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition C : « $34$ ».`,
    r`**Étape 1 — Vérifier A.**
A : la moyenne réunie $\frac{N_1\bar{x}_1+N_2\bar{x}_2}{N_1+N_2}$ est un barycentre des deux moyennes affecté des effectifs positifs : elle est donc comprise entre $\bar{x}_1$ et $\bar{x}_2$. A est vraie.

**Étape 2 — Réfuter B et vérifier C.**
B est fausse : si les effectifs diffèrent, la moyenne simple ignore les poids. Par exemple, $24$ élèves à $12$ et $16$ élèves à $15$ donnent $13{,}2$ et non $13{,}5$. C : si $N_1 = N_2 = N$, la formule devient $\frac{N(\bar{x}_1+\bar{x}_2)}{2N} = \frac{\bar{x}_1+\bar{x}_2}{2}$. C est vraie.

**Étape 3 — Vérifier D.**
D : la formule multiplie chaque moyenne par l'effectif du groupe, c'est-à-dire pondère par les effectifs. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La moyenne de la population réunie est comprise entre les moyennes des deux sous-populations », la proposition C : « Si les deux sous-populations ont le même effectif, la moyenne réunie est la moyenne simple des deux moyennes » et la proposition D : « Pour réunir deux groupes, il faut pondérer les moyennes par les effectifs ».`,
    r`**Étape 1 — Calculer les sommes des trois groupes.**
Le premier totalise $10 \times 8 = 80$, le deuxième $20 \times 12 = 240$ et le troisième $30 \times 16 = 480$. La somme totale vaut $80+240+480 = 800$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $10+20+30 = 60$. La moyenne de l'ensemble vaut $\frac{800}{60} = \frac{40}{3} \approx 13{,}33$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $13{,}33$. A $12$ est la moyenne simple $\frac{8+12+16}{3}$, C $13{,}5$ et D $14$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition B : « $13{,}33$ ».`,
    r`**Étape 1 — Calculer la somme totale de la classe.**
La classe compte $30$ élèves de moyenne $13$, donc la somme des notes vaut $30 \times 13 = 390$.

**Étape 2 — Retrancher la somme du premier groupe.**
Les $20$ premiers élèves totalisent $20 \times 12 = 240$. La somme des $10$ autres élèves vaut donc $390-240 = 150$.

**Étape 3 — Diviser par l'effectif restant.**
La moyenne des $10$ autres élèves est $\frac{150}{10} = 15$. On vérifie : $\frac{20 \times 12 + 10 \times 15}{30} = \frac{390}{30} = 13$.

> **Conclusion.** La réponse est $\boxed{15}$.`,
    r`**Étape 1 — Écrire l'équation.**
Soit $N_1$ et $N_2$ les effectifs des deux groupes. La moyenne de l'ensemble vaut $\frac{11N_1+15N_2}{N_1+N_2}$, et elle est égale à $13$.

**Étape 2 — Résoudre.**
On a $11N_1+15N_2 = 13(N_1+N_2)$, soit $11N_1+15N_2 = 13N_1+13N_2$. En regroupant, $2N_2 = 2N_1$, donc $N_1 = N_2$.

**Étape 3 — Choisir la proposition.**
La moyenne $13$ est exactement le milieu de $11$ et $15$ : les deux effectifs doivent être égaux. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « Les effectifs des deux groupes sont égaux ».`,
    r`**Étape 1 — Vérifier A et B.**
A : la moyenne réunie est un barycentre des moyennes pesé par les effectifs ; elle est donc plus proche de la moyenne du groupe ayant le plus grand effectif. A est vraie. B : c'est la définition même de la moyenne pondérée : chaque moyenne est affectée de son effectif. B est vraie.

**Étape 2 — Calculer la valeur exacte.**
On a $24 \times 12 = 288$ et $16 \times 15 = 240$. La somme vaut $288+240 = 528$ pour un effectif total de $24+16 = 40$. La moyenne de l'ensemble vaut $\frac{528}{40} = 13{,}2$.

**Étape 3 — Conclure sur C et D.**
La valeur exacte est $13{,}2$ : C est fausse ( $13{,}5$ est la moyenne simple ) et D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La moyenne de la population réunie est toujours plus proche de la moyenne du sous-groupe ayant le plus grand effectif », la proposition B : « La moyenne de la population réunie est un barycentre des moyennes des sous-populations affecté des effectifs » et la proposition D : « Si $N_1 = 24$, $\bar{x}_1 = 12$, $N_2 = 16$ et $\bar{x}_2 = 15$, alors la moyenne de l'ensemble vaut $13{,}2$ ».`,
    r`**Étape 1 — Calculer les sommes.**
Le groupe de $12$ personnes totalise $12 \times 14 = 168$ et le groupe de $8$ personnes totalise $8 \times 9 = 72$. La somme totale vaut $168+72 = 240$.

**Étape 2 — Diviser par l'effectif total.**
L'effectif total est $12+8 = 20$. La moyenne de l'ensemble est donc $\frac{240}{20} = 12$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $12$. A $11{,}5$ est la moyenne simple $\frac{14+9}{2}$, B $11$ et D $13$ ne correspondent pas au calcul pondéré.

> **Conclusion.** La bonne réponse est la proposition C : « $12$ ».`,
    r`**Étape 1 — Écrire l'équation de la moyenne.**
La somme des valeurs vaut $10x+20 \times 16 = 10x+320$. L'effectif total est $x+20$. La moyenne vaut $14$, donc $\frac{10x+320}{x+20} = 14$.

**Étape 2 — Résoudre l'équation.**
On multiplie par $x+20$ : $10x+320 = 14x+280$, soit $320-280 = 14x-10x$, donc $40 = 4x$ et $x = 10$.

**Étape 3 — Vérifier.**
Pour $x = 10$, la somme vaut $10 \times 10 + 320 = 420$ pour un effectif de $30$, et $\frac{420}{30} = 14$. C'est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $10$ ».`,
    r`**Étape 1 — Calculer la somme totale.**
La classe compte $30$ élèves de moyenne $13$, donc la somme des notes vaut $30 \times 13 = 390$.

**Étape 2 — Calculer la somme des garçons.**
Les $18$ filles totalisent $18 \times 12 = 216$. La somme des notes des garçons vaut donc $390-216 = 174$. Il y a $30-18 = 12$ garçons.

**Étape 3 — Diviser par l'effectif des garçons.**
La moyenne des garçons est $\frac{174}{12} = 14{,}5$. On vérifie : $\frac{216+174}{30} = \frac{390}{30} = 13$.

> **Conclusion.** La réponse est $\boxed{14.5}$.`,
    r`**Étape 1 — Calculer la somme pondérée.**
Les $15$ élèves de moyenne $x$ totalisent $15x$ et les $10$ autres totalisent $10 \times 12 = 120$. La somme totale vaut $15x+120$.

**Étape 2 — Diviser par l'effectif total.**
La classe compte $25$ élèves. La moyenne vaut donc $\frac{15x+120}{25} = \frac{15x}{25}+\frac{120}{25} = 0{,}6x+4{,}8$.

**Étape 3 — Vérifier.**
Si $x = 12$, la moyenne vaut $0{,}6 \times 12 + 4{,}8 = 7{,}2+4{,}8 = 12$, ce qui est logique puisque tous les élèves ont alors la moyenne $12$. L'expression est correcte.

> **Conclusion.** La réponse est $\boxed{0.6x+4.8}$.`,
    r`**Étape 1 — Vérifier A et C.**
A : pour trois sous-populations, la moyenne réunie est la somme des produits $N_i\bar{x}_i$ divisée par la somme des effectifs, ce qui généralise la formule à deux groupes. A est vraie. C : une moyenne pondérée par des effectifs positifs est toujours comprise entre la plus petite et la plus grande des valeurs moyennées. C est vraie.

**Étape 2 — Réfuter B et vérifier D.**
B est fausse : la moyenne réunie est un barycentre, elle n'est égale à la moyenne du groupe le plus nombreux que dans des cas particuliers. D : si les effectifs sont égaux à $N$, la formule donne $\frac{N\bar{x}_1+N\bar{x}_2}{2N} = \frac{\bar{x}_1+\bar{x}_2}{2}$. D est vraie.

**Étape 3 — Conclure.**
Les assertions vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Pour trois sous-populations, la moyenne réunie vaut $\frac{N_1\bar{x}_1+N_2\bar{x}_2+N_3\bar{x}_3}{N_1+N_2+N_3}$ », la proposition C : « La moyenne réunie est comprise entre la plus petite et la plus grande des moyennes des sous-populations » et la proposition D : « Si les effectifs de deux sous-populations sont égaux, la moyenne réunie est la moyenne simple des deux moyennes ».`,
    r`**Étape 1 — Calculer les sommes des trois groupes.**
Les premières totalisent $40 \times 11 = 440$, les terminales $30 \times 14 = 420$ et les secondes $30 \times 10 = 300$. La somme totale vaut $440+420+300 = 1\,160$.

**Étape 2 — Diviser par l'effectif total.**
L'ensemble compte $40+30+30 = 100$ élèves. La moyenne de l'ensemble est donc $\frac{1\,160}{100} = 11{,}6$.

**Étape 3 — Vérifier.**
La valeur $11{,}6$ est comprise entre $10$ et $14$, et proche de la moyenne des deux groupes les plus nombreux. Le résultat est cohérent avec les effectifs.

> **Conclusion.** La réponse est $\boxed{11.6}$.`,
  ],
  "2nde-statistiques-p2-s4": [
    r`**Étape 1 — Appliquer la linéarité de la moyenne.**
Si chaque valeur $x_i$ devient $x_i+3$, la nouvelle moyenne vaut $\bar{x}+3$. On ajoute donc simplement $3$ à la moyenne initiale.

**Étape 2 — Calculer.**
La moyenne initiale est $12$, donc la nouvelle moyenne vaut $12+3 = 15$.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $15$. A $12$ oublie l'augmentation, C $9$ retranche $3$, D $36$ multiplie la moyenne par $3$ au lieu d'ajouter $3$.

> **Conclusion.** La bonne réponse est la proposition B : « $15$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
Si chaque valeur $x_i$ est multipliée par $5$, la nouvelle moyenne est multipliée par $5$ : elle vaut $5\bar{x}$.

**Étape 2 — Calculer.**
La moyenne initiale est $8$, donc la nouvelle moyenne vaut $5 \times 8 = 40$.

**Étape 3 — Vérifier.**
Par exemple, la série $6$ et $10$ a pour moyenne $8$. Après multiplication par $5$, elle devient $30$ et $50$, de moyenne $\frac{30+50}{2} = 40$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{40}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
Ajouter $4$ à chaque valeur revient à transformer $x_i$ en $x_i+4$, c'est-à-dire $a = 1$ et $b = 4$. La nouvelle moyenne vaut donc $\bar{x}+4$.

**Étape 2 — Conclure.**
La moyenne augmente bien de $4$. La réponse est oui.

**Étape 3 — Vérifier.**
Si une série a pour moyenne $10$, après avoir ajouté $4$ à chaque valeur sa moyenne vaut $14 = 10+4$. L'affirmation est donc vraie pour toute série.

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Appliquer la linéarité.**
Si chaque valeur $x_i$ devient $x_i-5$, la nouvelle moyenne vaut $\bar{x}-5$. On retranche donc $5$ à la moyenne initiale.

**Étape 2 — Calculer.**
La moyenne initiale est $20$, donc la nouvelle moyenne vaut $20-5 = 15$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $15$. B $25$ ajoute $5$ au lieu de retrancher, C $20$ ne change rien, D $100$ multiplie par $5$ au lieu de retrancher.

> **Conclusion.** La bonne réponse est la proposition A : « $15$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
La transformation $x \mapsto 2x+1$ correspond à $a = 2$ et $b = 1$. La nouvelle moyenne vaut donc $2\bar{x}+1$.

**Étape 2 — Calculer.**
La moyenne initiale est $7$, donc la nouvelle moyenne vaut $2 \times 7+1 = 14+1 = 15$.

**Étape 3 — Vérifier.**
La série $6$ et $8$ a pour moyenne $7$. Après la transformation, elle devient $13$ et $17$, de moyenne $\frac{13+17}{2} = 15$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{15}$.`,
    r`**Étape 1 — Composer la transformation.**
Ajouter $2$ à chaque valeur donne $x+2$, puis multiplier par $3$ donne $3(x+2) = 3x+6$. C'est une transformation affine avec $a = 3$ et $b = 6$.

**Étape 2 — Appliquer la linéarité.**
La nouvelle moyenne vaut $3\bar{x}+6$, soit $3 \times 10+6 = 30+6 = 36$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $36$. A $30$ oublie d'ajouter $6$, B $32$ et D $26$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $36$ ».`,
    r`**Étape 1 — Reconnaître une transformation affine.**
La conversion $F = 1{,}8C+32$ est de la forme $aC+b$ avec $a = 1{,}8$ et $b = 32$. La moyenne des températures en degrés Fahrenheit vaut donc $1{,}8\bar{C}+32$.

**Étape 2 — Calculer.**
La moyenne en degrés Celsius est $20$, donc la moyenne en degrés Fahrenheit vaut $1{,}8 \times 20+32 = 36+32 = 68$.

**Étape 3 — Vérifier.**
Deux températures $10$ et $30$ ont pour moyenne $20$. Elles deviennent $50$ et $86$ en degrés Fahrenheit, de moyenne $\frac{50+86}{2} = 68$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{68}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
Si chaque valeur $x_i$ est multipliée par $3$, la nouvelle moyenne est aussi multipliée par $3$ : elle vaut $3\bar{x}$.

**Étape 2 — Répondre.**
La moyenne est donc multipliée par $3$. La réponse attendue est le nombre $3$.

**Étape 3 — Vérifier.**
Par exemple, une série de moyenne $5$ devient après multiplication par $3$ une série de moyenne $15 = 3 \times 5$. Le facteur est bien $3$.

> **Conclusion.** La réponse est « 3 ».`,
    r`**Étape 1 — Appliquer la linéarité.**
La transformation $x \mapsto 4x-6$ correspond à $a = 4$ et $b = -6$. La nouvelle moyenne vaut donc $4\bar{x}-6$.

**Étape 2 — Calculer.**
La moyenne initiale est $14$, donc la nouvelle moyenne vaut $4 \times 14-6 = 56-6 = 50$.

**Étape 3 — Choisir la proposition.**
C'est la proposition D : $50$. A $56$ oublie de retrancher $6$, B $44$ et C $42$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition D : « $50$ ».`,
    r`**Étape 1 — Vérifier A et B.**
A : ajouter $5$ à chaque valeur ajoute $5$ à la moyenne, par linéarité avec $a = 1$ et $b = 5$. A est vraie. B : multiplier chaque valeur par $2$ multiplie la moyenne par $2$. B est vraie.

**Étape 2 — Réfuter C.**
C est fausse : si chaque valeur devient $x_i+3$, la nouvelle moyenne vaut $\bar{x}+3$, et non $\bar{x}$. La moyenne augmente de $3$.

**Étape 3 — Vérifier D.**
D : en posant $y_i = a x_i+b$, la moyenne des $y_i$ vaut $\frac{1}{N}\sum (a x_i+b) = a\bar{x}+b$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si chaque valeur est augmentée de $5$, la moyenne augmente de $5$ », la proposition B : « Si chaque valeur est multipliée par $2$, la moyenne est multipliée par $2$ » et la proposition D : « Si chaque valeur devient $a x_i+b$, la nouvelle moyenne vaut $a\bar{x}+b$ ».`,
    r`**Étape 1 — Traduire l'augmentation en transformation.**
Augmenter chaque salaire de $3\,\%$ revient à le multiplier par $1+\frac{3}{100} = 1{,}03$. C'est une transformation affine avec $a = 1{,}03$ et $b = 0$.

**Étape 2 — Appliquer la linéarité.**
Le nouveau salaire moyen vaut $1{,}03 \times 1\,500 = 1\,545$ €.

**Étape 3 — Choisir la proposition.**
C'est la proposition B : $1\,545$. A $1\,503$ ajoute $3$ € seulement, C $1\,455$ correspond à une baisse et D $1\,800$ à une hausse de $20\,\%$.

> **Conclusion.** La bonne réponse est la proposition B : « $1\,545$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
La transformation $x \mapsto 5x-10$ correspond à $a = 5$ et $b = -10$. La nouvelle moyenne vaut donc $5\bar{x}-10$.

**Étape 2 — Calculer.**
La moyenne initiale est $24$, donc la nouvelle moyenne vaut $5 \times 24-10 = 120-10 = 110$.

**Étape 3 — Vérifier.**
La série $20$ et $28$ a pour moyenne $24$. Après la transformation, elle devient $90$ et $130$, de moyenne $\frac{90+130}{2} = 110$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{110}$.`,
    r`**Étape 1 — Écrire la relation entre les moyennes.**
La transformation est $x \mapsto 2x+b$, de paramètres $a = 2$ et $b$ à déterminer. La nouvelle moyenne vaut $2 \times 13+b = 26+b$.

**Étape 2 — Résoudre.**
Cette nouvelle moyenne est égale à $29$, donc $26+b = 29$, d'où $b = 29-26 = 3$.

**Étape 3 — Choisir la proposition.**
C'est la proposition A : $3$. B $-3$ donnerait $23$ et non $29$, C $16$ et D $5$ ne correspondent pas au calcul. Avec $b = 3$, la nouvelle moyenne vaut bien $2 \times 13+3 = 29$.

> **Conclusion.** La bonne réponse est la proposition A : « $3$ ».`,
    r`**Étape 1 — Vérifier A.**
A : la conversion $F = 1{,}8C+32$ est affine, donc la moyenne des températures en degrés Fahrenheit vaut $1{,}8\bar{C}+32$ par linéarité. A est vraie.

**Étape 2 — Vérifier B et réfuter C.**
B : ajouter $10\,\%$ à chaque valeur revient à multiplier chaque valeur par $1{,}1$ ; la moyenne est donc multipliée par $1{,}1$, ce qui correspond à une augmentation de $10\,\%$. B est vraie. C : avec $y = -x+5$, la nouvelle moyenne vaut $-12+5 = -7$, et non $7$. C est fausse.

**Étape 3 — Vérifier D.**
D : si chaque valeur devient $x_i+4$, la nouvelle moyenne vaut $\bar{x}+4$. Augmenter chaque valeur de $4$ revient donc à ajouter $4$ à la moyenne. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si chaque température en degrés Celsius est convertie par $F=1{,}8C+32$, la moyenne en degrés Fahrenheit vaut $1{,}8\bar{C}+32$ », la proposition B : « Si on ajoute $10\,\%$ à chaque valeur d'une série, la moyenne augmente de $10\,\%$ » et la proposition D : « Augmenter chaque valeur de $4$ revient à ajouter $4$ à la moyenne ».`,
    r`**Étape 1 — Appliquer la linéarité.**
La transformation $x \mapsto \frac{x}{3}+2$ correspond à $a = \frac{1}{3}$ et $b = 2$. La nouvelle moyenne vaut donc $\frac{1}{3}\bar{x}+2$.

**Étape 2 — Calculer.**
La moyenne initiale est $18$, donc la nouvelle moyenne vaut $\frac{18}{3}+2 = 6+2 = 8$.

**Étape 3 — Choisir la proposition.**
C'est la proposition C : $8$. A $6$ oublie d'ajouter $2$ après la division, B $10$ et D $12$ ne correspondent pas au calcul.

> **Conclusion.** La bonne réponse est la proposition C : « $8$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
La transformation $x \mapsto 3x-4$ correspond à $a = 3$ et $b = -4$. La nouvelle moyenne vaut donc $3\bar{x}-4$.

**Étape 2 — Calculer.**
La moyenne initiale est $15$, donc la nouvelle moyenne vaut $3 \times 15-4 = 45-4 = 41$.

**Étape 3 — Choisir la proposition.**
C'est la proposition D : $41$. A $45$ oublie de retrancher $4$, B $37$ et C $11$ ne correspondent pas au calcul. Le nombre $20$ de valeurs n'intervient pas dans la moyenne.

> **Conclusion.** La bonne réponse est la proposition D : « $41$ ».`,
    r`**Étape 1 — Appliquer la linéarité.**
La transformation $x \mapsto -2x+9$ correspond à $a = -2$ et $b = 9$. La nouvelle moyenne vaut donc $-2\bar{x}+9$.

**Étape 2 — Calculer.**
La moyenne initiale est $6$, donc la nouvelle moyenne vaut $-2 \times 6+9 = -12+9 = -3$.

**Étape 3 — Vérifier.**
La série $5$ et $7$ a pour moyenne $6$. Après la transformation, elle devient $-1$ et $-5$, de moyenne $\frac{-1-5}{2} = -3$. Le résultat est cohérent.

> **Conclusion.** La réponse est $\boxed{-3}$.`,
    r`**Étape 1 — Appliquer la linéarité.**
Multiplier chaque valeur par $5$ puis diminuer de $3$ transforme chaque valeur en $5x_i-3$, avec $a = 5$ et $b = -3$. La nouvelle moyenne vaut donc $5\bar{x}-3$.

**Étape 2 — En déduire l'expression.**
La moyenne initiale est $x$, donc la nouvelle moyenne est $5x-3$. L'expression développée et réduite est $5x-3$.

**Étape 3 — Vérifier.**
Si $x = 4$, la nouvelle moyenne vaut $5 \times 4-3 = 17$. La série $2$ et $6$, de moyenne $4$, devient $7$ et $27$, de moyenne $\frac{7+27}{2} = 17$. L'expression est correcte.

> **Conclusion.** La réponse est $\boxed{5x-3}$.`,
    r`**Étape 1 — Vérifier A et B.**
A : en posant $y_i = a x_i+b$, la moyenne des $y_i$ vaut $\frac{1}{N}\sum (a x_i+b) = a\bar{x}+b$. A est vraie. B : diviser chaque valeur par $4$ revient à multiplier par $\frac{1}{4}$ ; la moyenne est aussi divisée par $4$. B est vraie.

**Étape 2 — Réfuter C.**
C est fausse : ajouter $7$ à chaque valeur augmente la moyenne de $7$, elle ne la divise pas par $7$.

**Étape 3 — Vérifier D.**
D : la nouvelle moyenne vaut $2 \times 5+3 = 10+3 = 13$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Si chaque valeur $x_i$ devient $a x_i+b$, la nouvelle moyenne vaut $a\bar{x}+b$ », la proposition B : « Si chaque valeur est divisée par $4$, la moyenne est divisée par $4$ » et la proposition D : « Si chaque valeur devient $2x_i+3$ et que la moyenne initiale vaut $5$, la nouvelle moyenne vaut $13$ ».`,
    r`**Étape 1 — Écrire la relation.**
Soit $m$ la moyenne initiale. Multiplier chaque valeur par $4$ puis retrancher $6$ donne une nouvelle moyenne égale à $4m-6$.

**Étape 2 — Résoudre l'équation.**
La nouvelle moyenne vaut $30$, donc $4m-6 = 30$, puis $4m = 36$, d'où $m = 9$.

**Étape 3 — Vérifier.**
Si la moyenne initiale vaut $9$, la nouvelle moyenne vaut $4 \times 9-6 = 36-6 = 30$. La valeur $9$ est donc la bonne moyenne initiale.

> **Conclusion.** La réponse est $\boxed{9}$.`,
  ],
  "2nde-statistiques-p3-s0": [
    r`**Étape 1 — Repérer les valeurs initiale et finale.**
Ici la valeur initiale est $V_0=200$ et la valeur finale est $V_1=250$.
**Étape 2 — Appliquer la formule du taux d'évolution.**
$$t=\frac{V_1-V_0}{V_0}=\frac{250-200}{200}=\frac{50}{200}=0.25.$$
**Étape 3 — Convertir en pourcentage et choisir.**
Un taux de $0.25$ correspond à une hausse de $25\,\%$, puisque $0.25\times100=25$. La proposition A est correcte. Les choix $20\,\%$ et $50\,\%$ ne correspondent pas au quotient calculé.

> **Conclusion.** La bonne réponse est la proposition A : « $25\,\%$ ».`,
    r`**Étape 1 — Écrire la formule.**
Pour une valeur initiale $V_0>0$ et une valeur finale $V_1$, le taux d'évolution est
$$t=\frac{V_1-V_0}{V_0}.$$
**Étape 2 — Remplacer les données.**
Ici $V_0=400$ et $V_1=460$, donc
$$t=\frac{460-400}{400}=\frac{60}{400}=0.15.$$
**Étape 3 — Vérifier.**
On peut contrôler que $400\times(1+0.15)=400\times1.15=460$. Le taux d'évolution est donc bien $0.15$, ce qui correspond à une hausse de $15\,\%$.

> **Conclusion.** Le taux d'évolution vaut $\boxed{0.15}$.`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0=100$ et la valeur finale est $V_1=90$.
**Étape 2 — Calculer le taux.**
$$t=\frac{V_1-V_0}{V_0}=\frac{90-100}{100}=\frac{-10}{100}=-0.10.$$
**Étape 3 — Conclure.**
Le taux d'évolution vaut bien $-0.10$, ce qui correspond à une baisse de $10\,\%$. La variation absolue est $-10$, tandis que le taux est un nombre sans unité. L'affirmation proposée est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer la variation absolue.**
La valeur initiale vaut $V_0=50$ et la valeur finale vaut $V_1=40$. La variation absolue est
$$V_1-V_0=40-50=-10.$$
**Étape 2 — Calculer le taux d'évolution.**
$$t=\frac{V_1-V_0}{V_0}=\frac{-10}{50}=-0.2.$$
**Étape 3 — Exprimer en pourcentage.**
On multiplie par $100$ : $-0.2\times100=-20$. Le taux d'évolution en pourcentage est donc $-20\,\%$, ce qui traduit une baisse de $20\,\%$.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{-20}$.`,
    r`**Étape 1 — Rappeler le critère d'une hausse.**
Il y a hausse lorsque la valeur finale est strictement supérieure à la valeur initiale, c'est-à-dire lorsque $V_1-V_0>0$.
**Étape 2 — Tester chaque situation.**
Pour $V_0=100$ et $V_1=120$ : $120-100=20>0$, donc c'est une hausse. Pour $V_0=200$ et $V_1=150$ : $150-200=-50<0$, donc c'est une baisse. Pour $V_0=80$ et $V_1=100$ : $100-80=20>0$, donc c'est une hausse. Pour $V_0=500$ et $V_1=450$ : $450-500=-50<0$, donc c'est une baisse.
**Étape 3 — Conclure.**
Les situations qui correspondent à une hausse sont celles des propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $V_0=100$ et $V_1=120$ » et la proposition C : « $V_0=80$ et $V_1=100$ ».`,
    r`**Étape 1 — Calculer la variation absolue.**
Ici $V_0=250$ et $V_1=200$, donc
$$V_1-V_0=200-250=-50.$$
La grandeur diminue puisque la variation absolue est négative.
**Étape 2 — Calculer le taux d'évolution.**
$$t=\frac{-50}{250}=-0.2.$$
**Étape 3 — Interpréter et choisir.**
Un taux de $-0.2$ correspond à une baisse de $20\,\%$, car $-0.2\times100=-20$. La proposition B est donc correcte ; le taux de baisse ne se calcule pas par rapport à la valeur finale.

> **Conclusion.** La bonne réponse est la proposition B : « elle baisse de $20\,\%$ ».`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0=1200$ et la valeur finale est $V_1=1500$.
**Étape 2 — Appliquer la formule.**
$$t=\frac{V_1-V_0}{V_0}=\frac{1500-1200}{1200}=\frac{300}{1200}.$$
**Étape 3 — Simplifier.**
En divisant par $300$, on obtient $\dfrac{300}{1200}=\dfrac14=0.25$. On vérifie que $1200\times1.25=1500$. Le taux d'évolution est donc $0.25$, soit une hausse de $25\,\%$.

> **Conclusion.** Le taux d'évolution vaut $\boxed{0.25}$.`,
    r`**Étape 1 — Calculer la variation absolue.**
Le prix initial est $V_0=80$ € et le prix final est $V_1=68$ €. La variation absolue vaut
$$V_1-V_0=68-80=-12.$$
**Étape 2 — Calculer le taux.**
$$t=\frac{-12}{80}=-0.15.$$
**Étape 3 — Exprimer en pourcentage.**
On multiplie par $100$ : $-0.15\times100=-15$. Le taux d'évolution est donc $-15\,\%$, ce qui correspond à une baisse de $15\,\%$. On vérifie que $80\times(1-0.15)=80\times0.85=68$.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{-15}$.`,
    r`**Étape 1 — Analyser la formule du taux.**
Le taux d'évolution est $t=\dfrac{V_1-V_0}{V_0}$. Si l'on change d'unité, la valeur initiale et la valeur finale sont toutes les deux multipliées par le même nombre $k>0$.
**Étape 2 — Montrer l'invariance.**
Avec la nouvelle unité, le taux devient
$$\frac{kV_1-kV_0}{kV_0}=\frac{k(V_1-V_0)}{kV_0}=\frac{V_1-V_0}{V_0}=t.$$
Le facteur $k$ s'élimine.
**Étape 3 — Conclure.**
Le taux d'évolution ne dépend pas des unités : c'est un nombre sans unité. En revanche, la variation absolue $V_1-V_0$ dépend des unités. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, la variation absolue est $V_1-V_0$ : A est vraie. Le taux d'évolution est le rapport de cette variation à la valeur initiale, soit $\dfrac{V_1-V_0}{V_0}$ : B est vraie.
**Étape 2 — Vérifier C et réfuter D.**
Un taux de $0.08$ signifie que la grandeur a augmenté de $0.08$ fois sa valeur initiale, soit $8\,\%$ : C est vraie. Un taux de $-0.05$ correspond à une baisse de $5\,\%$, et non à une hausse : D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La variation absolue vaut $V_1-V_0$. », la proposition B : « Le taux d'évolution vaut $\dfrac{V_1-V_0}{V_0}$. » et la proposition C : « Un taux d'évolution de $0.08$ correspond à une hausse de $8\,\%$. ».`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0=600$ et la valeur finale est $V_1=750$.
**Étape 2 — Calculer le taux.**
$$t=\frac{750-600}{600}=\frac{150}{600}=\frac14=0.25.$$
**Étape 3 — Convertir et choisir.**
Un taux de $0.25$ correspond à une hausse de $25\,\%$. La proposition C est donc correcte. On peut vérifier que $600\times1.25=750$.

> **Conclusion.** La bonne réponse est la proposition C : « $25\,\%$ ».`,
    r`**Étape 1 — Traduire la hausse de $25\,\%$.**
Une hausse de $25\,\%$ correspond à un taux $t=0.25$, donc à un coefficient multiplicateur
$$1+t=1+0.25=1.25.$$
**Étape 2 — Écrire la relation entre les valeurs.**
Le prix final est $250$ €, donc $V_1=1.25\,V_0$. On en déduit
$$V_0=\frac{250}{1.25}=200.$$
**Étape 3 — Vérifier.**
On contrôle que $200\times1.25=250$. Le prix initial était donc $200$ €. On ne pouvait pas obtenir ce résultat en retranchant simplement $25\,\%$ de $250$ €.

> **Conclusion.** Le prix initial était $\boxed{200}$ €.`,
    r`**Étape 1 — Passer du pourcentage au taux.**
Une hausse de $12.5\,\%$ correspond au taux $t=0.125$, donc au coefficient multiplicateur
$$1+t=1.125.$$
**Étape 2 — Exprimer la valeur finale.**
Si $V_0$ est la valeur initiale, alors $V_1=1.125\,V_0$. Comme $V_1=360$, on a
$$V_0=\frac{360}{1.125}.$$
**Étape 3 — Calculer et vérifier.**
On obtient $V_0=320$, car $320\times1.125=360$. La valeur initiale cherchée est donc $320$ €.

> **Conclusion.** La valeur initiale était $\boxed{320}$ €.`,
    r`**Étape 1 — Relier le taux aux valeurs.**
Par définition, $t=\dfrac{V_1-V_0}{V_0}=\dfrac{V_1}{V_0}-1$. Donc $\dfrac{V_1}{V_0}=1+t$.
**Étape 2 — Remplacer $t$ par $0.08$.**
On obtient $\dfrac{V_1}{V_0}=1+0.08=1.08$, puis, en multipliant par $V_0$,
$$V_1=1.08\,V_0.$$
**Étape 3 — Choisir la proposition.**
La relation correcte est $V_1=1.08\,V_0$, ce qui correspond à la proposition C. Les autres propositions traduisent une multiplication par $0.08$, une baisse de $8\,\%$ ou une inversion de la relation.

> **Conclusion.** La bonne réponse est la proposition C : « $V_1=1.08\,V_0$ ».`,
    r`**Étape 1 — Calculer la variation absolue.**
Le prix initial est $150$ € et le prix final est $120$ €. Donc
$$V_1-V_0=120-150=-30.$$
La variation absolue vaut bien $-30$ €, ce qui correspond à une baisse : A est vraie.
**Étape 2 — Calculer le taux d'évolution.**
$$t=\frac{-30}{150}=-0.2.$$
B est vraie. Un taux de $-0.2$ correspond à une baisse de $20\,\%$ : C est vraie.
**Étape 3 — Réfuter D.**
La baisse est de $20\,\%$ et non de $30\,\%$ : le taux se calcule par rapport à la valeur initiale $150$, pas par rapport à la variation absolue. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La variation absolue vaut $-30$ €. », la proposition B : « Le taux d'évolution vaut $-0.2$. » et la proposition C : « Le prix a baissé de $20\,\%$. ».`,
    r`**Étape 1 — Calculer le taux de l'évolution de référence.**
La grandeur passe de $80$ à $100$, donc
$$t=\frac{100-80}{80}=\frac{20}{80}=0.25.$$
Il s'agit d'une hausse de $25\,\%$.
**Étape 2 — Calculer les taux des propositions.**
De $200$ à $225$ : $\dfrac{25}{200}=0.125$. De $200$ à $220$ : $\dfrac{20}{200}=0.1$. De $200$ à $240$ : $\dfrac{40}{200}=0.2$. De $200$ à $250$ : $\dfrac{50}{200}=0.25$.
**Étape 3 — Comparer et choisir.**
Seule l'évolution de $200$ à $250$ a le même taux $0.25$. La proposition D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « de $200$ à $250$ ».`,
    r`**Étape 1 — Traduire la hausse de $15\,\%$.**
Le taux est $t=0.15$, donc le coefficient multiplicateur est
$$1+t=1.15.$$
**Étape 2 — Écrire la relation.**
Si $V_0$ désigne la valeur initiale, la valeur finale vérifie $253=1.15\,V_0$. Donc
$$V_0=\frac{253}{1.15}.$$
**Étape 3 — Calculer et contrôler.**
On trouve $V_0=220$, car $220\times1.15=253$. La valeur initiale est donc $220$ €. Une soustraction de $15\,\%$ du prix final n'aurait pas donné le bon résultat.

> **Conclusion.** La valeur initiale était $\boxed{220}$ €.`,
    r`**Étape 1 — Calculer la variation absolue.**
Le prix initial est $90$ € et le prix final est $72$ €. La variation absolue vaut
$$72-90=-18.$$
**Étape 2 — Calculer le taux d'évolution.**
$$t=\frac{-18}{90}=-0.2.$$
**Étape 3 — Exprimer en pourcentage et choisir.**
On a $-0.2\times100=-20$, donc le taux d'évolution est $-20\,\%$. Le prix a baissé de $20\,\%$. La proposition B est correcte ; le choix $-25\,\%$ viendrait d'un calcul par rapport à la valeur finale.

> **Conclusion.** La bonne réponse est la proposition B : « $-20\,\%$ ».`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0=150$ et la valeur finale est $V_1=180$.
**Étape 2 — Appliquer la formule.**
$$t=\frac{V_1-V_0}{V_0}=\frac{180-150}{150}=\frac{30}{150}.$$
**Étape 3 — Simplifier et convertir.**
On a $\dfrac{30}{150}=\dfrac15=0.2$, donc $t=0.2$. En pourcentage, cela donne $0.2\times100=20\,\%$. On vérifie que $150\times1.20=180$.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{20}$.`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, le taux d'évolution est $t=\dfrac{V_1-V_0}{V_0}$ : A est vraie. En séparant les deux termes du quotient, on obtient $t=\dfrac{V_1}{V_0}-\dfrac{V_0}{V_0}=\dfrac{V_1}{V_0}-1$ : B est vraie.
**Étape 2 — Vérifier C.**
De $t=\dfrac{V_1}{V_0}-1$, on déduit $\dfrac{V_1}{V_0}=1+t$, puis, en multipliant par $V_0$, $V_1=(1+t)V_0$ : C est vraie.
**Étape 3 — Réfuter D.**
Si $t=-0.25$, alors $V_1=(1-0.25)V_0=0.75\,V_0$ et non $0.25\,V_0$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $t=\dfrac{V_1-V_0}{V_0}$ », la proposition B : « $t=\dfrac{V_1}{V_0}-1$ » et la proposition C : « $V_1=(1+t)V_0$ ».`,
  ],
  "2nde-statistiques-p3-s1": [
    r`**Étape 1 — Passer du pourcentage au taux.**
Une hausse de $15\,\%$ correspond au taux d'évolution $t=\dfrac{15}{100}=0.15$.
**Étape 2 — Appliquer la formule du coefficient.**
Le coefficient multiplicateur vaut $CM=1+t=1+0.15=1.15$. Augmenter de $15\,\%$ revient donc à multiplier la grandeur par $1.15$.
**Étape 3 — Choisir la proposition.**
La valeur correcte est $1.15$, ce qui correspond à la proposition A. Les nombres $0.15$ et $0.85$ ne traduisent pas cette hausse.

> **Conclusion.** La bonne réponse est la proposition A : « $1.15$ ».`,
    r`**Étape 1 — Déterminer le coefficient multiplicateur.**
Une hausse de $15\,\%$ correspond au taux $t=0.15$, donc au coefficient
$$CM=1+t=1.15.$$
**Étape 2 — Calculer le nouveau prix.**
Le prix initial est $80$ €. Le prix final s'obtient en multipliant par $CM$ :
$$80\times1.15=92.$$
**Étape 3 — Vérifier.**
La hausse en euros vaut $92-80=12$ €. Or $12$ est bien $15\,\%$ de $80$, puisque $80\times0.15=12$. Le nouveau prix est donc cohérent et vaut $92$ €.

> **Conclusion.** Le nouveau prix est $\boxed{92}$ €.`,
    r`**Étape 1 — Traduire la baisse en taux.**
Diminuer de $30\,\%$ correspond à un taux d'évolution $t=-\dfrac{30}{100}=-0.30$.
**Étape 2 — Calculer le coefficient.**
Le coefficient multiplicateur vaut
$$CM=1+t=1-0.30=0.70.$$
**Étape 3 — Vérifier sur un exemple.**
Par exemple, un article à $100$ € coûte après la baisse $100\times0.70=70$ €, soit une baisse de $30$ €. Le coefficient est bien $0.70$, l'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Identifier le taux.**
Une baisse de $20\,\%$ correspond au taux $t=-\dfrac{20}{100}=-0.20$.
**Étape 2 — Calculer le coefficient multiplicateur.**
$$CM=1+t=1-0.20=0.80.$$
**Étape 3 — Interpréter.**
Ainsi, diminuer une grandeur de $20\,\%$ revient à la multiplier par $0.80$. Par exemple, $100\times0.80=80$, ce qui correspond bien à une baisse de $20$ € sur $100$ €. Le coefficient cherché est donc $0.8$.

> **Conclusion.** Le coefficient multiplicateur vaut $\boxed{0.8}$.`,
    r`**Étape 1 — Rappeler le lien entre coefficient et variation.**
Un coefficient multiplicateur $CM$ correspond à une hausse si et seulement si $CM>1$. En effet, $CM=1+t$ et une hausse signifie $t>0$.
**Étape 2 — Tester chaque coefficient.**
Pour $1.2$, on a $1.2>1$ : c'est une hausse de $20\,\%$. Pour $0.9$, on a $0.9<1$ : c'est une baisse de $10\,\%$. Pour $1.05$, on a $1.05>1$ : c'est une hausse de $5\,\%$. Pour $0.99$, on a $0.99<1$ : c'est une baisse de $1\,\%$.
**Étape 3 — Conclure.**
Les coefficients qui correspondent à une hausse sont $1.2$ et $1.05$, soit les propositions A et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $1.2$ » et la proposition C : « $1.05$ ».`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0=80$ € et la valeur finale est $V_1=56$ €.
**Étape 2 — Calculer le coefficient multiplicateur.**
$$CM=\frac{V_1}{V_0}=\frac{56}{80}=0.7.$$
**Étape 3 — Choisir la proposition.**
Le coefficient multiplicateur vaut $0.7$, ce qui correspond à la proposition B. On peut vérifier que $80\times0.7=56$. Le taux d'évolution associé est $t=0.7-1=-0.3$, soit une baisse de $30\,\%$.

> **Conclusion.** La bonne réponse est la proposition B : « $0.7$ ».`,
    r`**Étape 1 — Identifier les valeurs.**
Le prix initial est $V_0=80$ € et le prix final est $V_1=92$ €.
**Étape 2 — Appliquer la formule du coefficient.**
$$CM=\frac{V_1}{V_0}=\frac{92}{80}.$$
**Étape 3 — Simplifier.**
En divisant le numérateur et le dénominateur par $4$, on obtient $\dfrac{92}{80}=\dfrac{23}{20}=1.15$. On vérifie que $80\times1.15=92$. Le coefficient multiplicateur est donc $1.15$, ce qui correspond à une hausse de $15\,\%$.

> **Conclusion.** Le coefficient multiplicateur vaut $\boxed{1.15}$.`,
    r`**Étape 1 — Utiliser la relation $t=CM-1$.**
Le coefficient multiplicateur vaut $CM=1.25$. Le taux d'évolution est donc
$$t=CM-1=1.25-1=0.25.$$
**Étape 2 — Exprimer en pourcentage.**
On multiplie le taux par $100$ : $0.25\times100=25$. Le taux d'évolution en pourcentage est donc $25\,\%$.
**Étape 3 — Vérifier.**
Un coefficient de $1.25$ signifie que la valeur finale vaut $1.25$ fois la valeur initiale. Par exemple, $100$ devient $125$, soit une hausse de $25\,\%$. Le résultat est cohérent.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{25}$.`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $15\,\%$ correspond au coefficient $CM_1=1+0.15=1.15$.
**Étape 2 — Calculer le coefficient de la baisse.**
Une baisse de $15\,\%$ correspond au coefficient $CM_2=1-0.15=0.85$.
**Étape 3 — Composer les deux évolutions.**
Le coefficient global vaut $CM_1\times CM_2=1.15\times0.85=0.9775$. Comme $0.9775<1$, la valeur finale est inférieure à la valeur initiale : le prix a globalement baissé de $2.25\,\%$. Il ne revient donc pas à sa valeur initiale, l'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier A et B.**
Par définition, le coefficient multiplicateur est $CM=\dfrac{V_1}{V_0}$ : A est vraie. Le taux d'évolution vaut $t=\dfrac{V_1-V_0}{V_0}=\dfrac{V_1}{V_0}-1=CM-1$, donc $CM=1+t$ : B est vraie.
**Étape 2 — Vérifier C.**
Si $CM=0.8$, alors $t=0.8-1=-0.2$, ce qui correspond à une baisse de $20\,\%$ : C est vraie.
**Étape 3 — Réfuter D.**
Si $CM=1.2$, alors $t=1.2-1=0.2$, ce qui correspond à une hausse de $20\,\%$ et non à une baisse. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $CM=\dfrac{V_1}{V_0}$ », la proposition B : « $CM=1+t$ » et la proposition C : « Si $CM=0.8$, alors la grandeur a baissé de $20\,\%$. ».`,
    r`**Étape 1 — Déterminer le coefficient multiplicateur.**
Une hausse de $20\,\%$ correspond au taux $t=0.20$, donc au coefficient
$$CM=1+0.20=1.20.$$
**Étape 2 — Calculer le nouveau prix.**
Le prix initial est $150$ €. Donc le nouveau prix vaut
$$150\times1.20=180.$$
**Étape 3 — Vérifier et choisir.**
La hausse en euros est $180-150=30$ €, ce qui représente bien $20\,\%$ de $150$. Le nouveau prix est $180$ €, ce qui correspond à la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $180$ € ».`,
    r`**Étape 1 — Traduire la baisse.**
Une baisse de $12\,\%$ correspond au taux $t=-0.12$ et au coefficient multiplicateur
$$CM=1-0.12=0.88.$$
**Étape 2 — Calculer le nouveau prix.**
Le prix initial est $250$ €. Le prix final vaut
$$250\times0.88=220.$$
**Étape 3 — Vérifier.**
La baisse en euros vaut $250-220=30$ €. Or $30$ est bien $12\,\%$ de $250$, puisque $250\times0.12=30$. Le nouveau prix est donc cohérent et vaut $220$ €.

> **Conclusion.** Le nouveau prix est $\boxed{220}$ €.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
Le prix initial est $V_0=120$ € et le prix final est $V_1=150$ €. Donc
$$CM=\frac{150}{120}=1.25.$$
**Étape 2 — En déduire le taux d'évolution.**
On sait que $t=CM-1$. Ainsi
$$t=1.25-1=0.25.$$
**Étape 3 — Convertir en pourcentage.**
On multiplie par $100$ : $0.25\times100=25$. Le taux d'évolution est donc $25\,\%$. On vérifie que $120\times1.25=150$.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{25}$.`,
    r`**Étape 1 — Utiliser la relation entre taux et coefficient.**
On a $CM=1+t$, donc $t=CM-1$. Ici $CM=0.92$.
**Étape 2 — Calculer le taux.**
$$t=0.92-1=-0.08.$$
**Étape 3 — Exprimer en pourcentage et choisir.**
On multiplie par $100$ : $-0.08\times100=-8$. Le taux d'évolution est donc $-8\,\%$, ce qui correspond à la proposition A. Il s'agit bien d'une baisse de $8\,\%$ et non d'une baisse de $92\,\%$.

> **Conclusion.** La bonne réponse est la proposition A : « $-8\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
Avec $V_0=80$ € et $V_1=56$ €, on a
$$CM=\frac{56}{80}=0.7.$$
A est donc vraie.
**Étape 2 — Calculer le taux d'évolution.**
On a $t=CM-1=0.7-1=-0.3$ : B est vraie. Un taux de $-0.3$ correspond à une baisse de $30\,\%$, puisque $-0.3\times100=-30$ : C est vraie.
**Étape 3 — Réfuter D.**
La baisse est de $30\,\%$ et non de $25\,\%$. En effet, $25\,\%$ de $80$ vaut $20$ €, ce qui donnerait un prix final de $60$ € et non $56$ €. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur vaut $0.7$. », la proposition B : « Le taux d'évolution vaut $-0.3$. » et la proposition C : « Le prix a baissé de $30\,\%$. ».`,
    r`**Étape 1 — Déterminer chaque coefficient.**
Une hausse de $15\,\%$ correspond à $CM_1=1+0.15=1.15$. Une baisse de $15\,\%$ correspond à $CM_2=1-0.15=0.85$.
**Étape 2 — Multiplier les coefficients.**
Le coefficient global est
$$CM_{\text{global}}=CM_1\times CM_2=1.15\times0.85=0.9775.$$
**Étape 3 — Choisir la proposition.**
Le coefficient global vaut $0.9775$, ce qui correspond à la proposition D. Il est strictement inférieur à $1$ : la hausse de $15\,\%$ suivie de la baisse de $15\,\%$ ne compense pas exactement.

> **Conclusion.** La bonne réponse est la proposition D : « $0.9775$ ».`,
    r`**Étape 1 — Déterminer le coefficient multiplicateur.**
Une hausse de $8\,\%$ correspond au taux $t=0.08$, donc au coefficient
$$CM=1+0.08=1.08.$$
**Étape 2 — Écrire la relation entre les prix.**
Le prix final vaut $324$ €. Si $V_0$ est le prix initial, alors $324=1.08\,V_0$, donc
$$V_0=\frac{324}{1.08}.$$
**Étape 3 — Calculer et vérifier.**
On obtient $V_0=300$, car $300\times1.08=324$. Le prix initial était donc $300$ €. On vérifie que la hausse vaut $24$ €, soit bien $8\,\%$ de $300$ €.

> **Conclusion.** Le prix initial était $\boxed{300}$ €.`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0=250$ € et la valeur finale est $V_1=210$ €.
**Étape 2 — Calculer le coefficient multiplicateur.**
$$CM=\frac{V_1}{V_0}=\frac{210}{250}.$$
**Étape 3 — Simplifier et choisir.**
En multipliant numérateur et dénominateur par $4$, on obtient $\dfrac{210}{250}=\dfrac{840}{1000}=0.84$. On vérifie que $250\times0.84=210$. La proposition C est correcte ; le coefficient $0.16$ correspondrait à la baisse relative $1-0.84$.

> **Conclusion.** La bonne réponse est la proposition C : « $0.84$ ».`,
    r`**Étape 1 — Traduire la hausse de $40\,\%$.**
Le taux d'évolution est $t=0.40$, donc le coefficient multiplicateur vaut
$$CM=1+0.40=1.40.$$
**Étape 2 — Exprimer le prix initial.**
Le prix final est $350$ €. On a $350=1.40\,V_0$, donc
$$V_0=\frac{350}{1.40}.$$
**Étape 3 — Calculer et vérifier.**
On obtient $V_0=250$, car $250\times1.40=350$. La hausse est bien de $100$ €, ce qui représente $40\,\%$ de $250$ €. Le prix initial était donc $250$ €.

> **Conclusion.** Le prix initial était $\boxed{250}$ €.`,
    r`**Étape 1 — Calculer le coefficient global.**
La hausse de $30\,\%$ donne $CM_1=1.30$ et la baisse de $20\,\%$ donne $CM_2=0.80$. Donc
$$CM_{\text{global}}=1.30\times0.80=1.04.$$
La proposition A est vraie.
**Étape 2 — Calculer le prix final et le taux global.**
Le prix final vaut $200\times1.04=208$ € : B est vraie. Le taux global est $t=1.04-1=0.04$, soit $4\,\%$ : C est vraie.
**Étape 3 — Réfuter D.**
Le prix final est $208$ € et non $200$ € : les deux évolutions ne se compensent pas. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global vaut $1.04$. », la proposition B : « Le prix final vaut $208$ €. » et la proposition C : « Le taux d'évolution global vaut $4\,\%$. ».`,
  ],
  "2nde-statistiques-p3-s2": [
    r`**Étape 1 — Déterminer chaque coefficient multiplicateur.**
Une hausse de $10\,\%$ correspond au coefficient $CM_1=1+0.10=1.10$. La seconde hausse de $10\,\%$ correspond au même coefficient $CM_2=1.10$.
**Étape 2 — Composer par multiplication.**
Le coefficient global vaut
$$CM_{\text{global}}=CM_1\times CM_2=1.10\times1.10=1.21.$$
**Étape 3 — Choisir la proposition.**
Augmenter de $10\,\%$ deux fois de suite revient à multiplier par $1.21$, ce qui correspond à la proposition A. On observe que le taux global vaut $1.21-1=0.21$, soit $21\,\%$, et non $20\,\%$.

> **Conclusion.** La bonne réponse est la proposition A : « $1.21$ ».`,
    r`**Étape 1 — Calculer les coefficients.**
Une hausse de $20\,\%$ donne $CM_1=1.20$. Une hausse de $10\,\%$ donne $CM_2=1.10$.
**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1.20\times1.10=1.32.$$
**Étape 3 — En déduire le taux global.**
Le taux d'évolution global vaut
$$t_{\text{global}}=CM_{\text{global}}-1=1.32-1=0.32.$$
En pourcentage, cela donne $0.32\times100=32\,\%$. Les taux ne s'additionnent pas : on n'obtient pas $20+10=30\,\%$.

> **Conclusion.** Le taux d'évolution global est $\boxed{32}$.`,
    r`**Étape 1 — Calculer le coefficient d'une hausse de $10\,\%$.**
Une hausse de $10\,\%$ correspond au coefficient $CM=1+0.10=1.10$.
**Étape 2 — Composer deux hausses successives.**
Le coefficient global vaut
$$1.10\times1.10=1.21.$$
Le taux d'évolution global est donc $1.21-1=0.21$, soit une hausse de $21\,\%$.
**Étape 3 — Comparer avec l'affirmation.**
L'affirmation proposée annonce une hausse de $20\,\%$, ce qui correspondrait à l'addition $10+10$. Or les taux ne s'additionnent pas : la hausse réelle est de $21\,\%$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Traduire la hausse puis la baisse.**
Une hausse de $20\,\%$ correspond à $CM_1=1+0.20=1.20$. Une baisse de $10\,\%$ correspond à $CM_2=1-0.10=0.90$.
**Étape 2 — Multiplier les coefficients.**
Le coefficient multiplicateur global vaut
$$CM_{\text{global}}=1.20\times0.90=1.08.$$
**Étape 3 — Interpréter.**
Comme $1.08>1$, le prix a globalement augmenté. Le taux global est $t=1.08-1=0.08$, soit une hausse de $8\,\%$. Le coefficient demandé est donc $1.08$.

> **Conclusion.** Le coefficient multiplicateur global vaut $\boxed{1.08}$.`,
    r`**Étape 1 — Vérifier la règle de composition.**
Si une grandeur subit une évolution de coefficient $CM_1$ puis une évolution de coefficient $CM_2$, la valeur finale est obtenue en multipliant successivement par $CM_1$ puis par $CM_2$. Donc $CM_{\text{global}}=CM_1\times CM_2$ : la proposition A est vraie.
**Étape 2 — Réfuter B et C.**
Les taux d'évolution ne s'additionnent pas et ne se multiplient pas entre eux : il faut d'abord les transformer en coefficients multiplicateurs. B et C sont donc fausses.
**Étape 3 — Vérifier D.**
Deux hausses de $10\,\%$ donnent $CM=1.1\times1.1=1.21$, soit un taux global de $0.21=21\,\%$. D est vraie. Les affirmations vraies sont A et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $CM_{\text{global}}=CM_1\times CM_2$ » et la proposition D : « Une hausse de $10\,\%$ suivie d'une hausse de $10\,\%$ donne une hausse globale de $21\,\%$. ».`,
    r`**Étape 1 — Transformer chaque évolution en coefficient.**
La hausse de $20\,\%$ donne $CM_1=1.20$. La baisse de $10\,\%$ donne $CM_2=0.90$.
**Étape 2 — Calculer le coefficient puis le taux global.**
$$CM_{\text{global}}=1.20\times0.90=1.08.$$
Donc
$$t_{\text{global}}=1.08-1=0.08.$$
**Étape 3 — Convertir et choisir.**
Un taux de $0.08$ correspond à une hausse de $8\,\%$. La proposition B est correcte. On n'obtient pas $20-10=10\,\%$, car les taux ne s'additionnent pas.

> **Conclusion.** La bonne réponse est la proposition B : « $+8\,\%$ ».`,
    r`**Étape 1 — Déterminer les coefficients.**
La hausse de $15\,\%$ correspond à $CM_1=1.15$. La hausse de $20\,\%$ correspond à $CM_2=1.20$.
**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=CM_1\times CM_2=1.15\times1.20.$$
On a $1.15\times1.20=1.38$.
**Étape 3 — Vérifier.**
Le taux global correspondant est $1.38-1=0.38$, soit une hausse de $38\,\%$. On vérifie que ce n'est pas $15+20=35\,\%$, ce qui confirme que la composition se fait par multiplication des coefficients.

> **Conclusion.** Le coefficient multiplicateur global vaut $\boxed{1.38}$.`,
    r`**Étape 1 — Calculer le coefficient global.**
La hausse de $20\,\%$ donne $CM_1=1.20$ et la baisse de $10\,\%$ donne $CM_2=0.90$. Ainsi
$$CM_{\text{global}}=1.20\times0.90=1.08.$$
**Étape 2 — Calculer le prix final.**
Le prix initial est $150$ €. Le prix final vaut
$$150\times1.08=162.$$
**Étape 3 — Vérifier.**
On peut aussi calculer étape par étape : $150\times1.20=180$, puis $180\times0.90=162$. Les deux méthodes donnent bien $162$ €. Le prix final est donc $162$ €.

> **Conclusion.** Le prix final est $\boxed{162}$ €.`,
    r`**Étape 1 — Déterminer les coefficients.**
Une hausse de $10\,\%$ correspond à $CM_1=1.10$. Une baisse de $10\,\%$ correspond à $CM_2=0.90$.
**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1.10\times0.90=0.99.$$
**Étape 3 — En déduire le taux global.**
Le taux d'évolution global est
$$t_{\text{global}}=0.99-1=-0.01.$$
Cela correspond à une baisse de $1\,\%$. Le prix ne revient donc pas à sa valeur initiale : il a globalement baissé de $1\,\%$. L'affirmation est vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le coefficient global.**
On a $CM_1=1.20$ pour la hausse et $CM_2=0.90$ pour la baisse. Donc
$$CM_{\text{global}}=1.20\times0.90=1.08.$$
La proposition A est vraie.
**Étape 2 — Calculer le taux global.**
$$t_{\text{global}}=CM_{\text{global}}-1=1.08-1=0.08.$$
B est vraie. Un taux de $0.08$ correspond à une hausse de $8\,\%$ : C est vraie.
**Étape 3 — Réfuter D.**
Comme le coefficient global vaut $1.08$ et non $1$, le prix final n'est pas égal au prix initial : il a augmenté de $8\,\%$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global vaut $1.08$. », la proposition B : « Le taux d'évolution global vaut $0.08$. » et la proposition C : « La hausse globale est de $8\,\%$. ».`,
    r`**Étape 1 — Déterminer les coefficients.**
La hausse de $25\,\%$ correspond à $CM_1=1.25$. La baisse de $20\,\%$ correspond à $CM_2=1-0.20=0.80$.
**Étape 2 — Multiplier les coefficients.**
$$CM_{\text{global}}=1.25\times0.80=1.$$
**Étape 3 — Choisir la proposition.**
Le coefficient global vaut $1$, ce qui correspond à la proposition C. Le taux global est $1-1=0$, donc le prix revient exactement à sa valeur initiale : une hausse de $25\,\%$ est compensée par une baisse de $20\,\%$.

> **Conclusion.** La bonne réponse est la proposition C : « $1$ ».`,
    r`**Étape 1 — Calculer le coefficient global.**
La hausse de $30\,\%$ donne $CM_1=1.30$ et la baisse de $20\,\%$ donne $CM_2=0.80$. Donc
$$CM_{\text{global}}=1.30\times0.80=1.04.$$
**Étape 2 — En déduire le taux global.**
$$t_{\text{global}}=1.04-1=0.04.$$
**Étape 3 — Exprimer en pourcentage.**
On multiplie par $100$ : $0.04\times100=4$. Le taux d'évolution global est donc $4\,\%$, soit une hausse globale de $4\,\%$. On vérifie que ce n'est pas $30-20=10\,\%$.

> **Conclusion.** Le taux d'évolution global en pourcentage est $\boxed{4}$.`,
    r`**Étape 1 — Déterminer le coefficient global.**
Chaque hausse de $10\,\%$ correspond au coefficient $1.10$. Après deux hausses successives, le coefficient global vaut
$$CM_{\text{global}}=1.10\times1.10=1.21.$$
**Étape 2 — Calculer le prix final.**
Le prix initial est $250$ €. Donc le prix final vaut
$$250\times1.21=302.5.$$
**Étape 3 — Vérifier.**
Étape par étape : $250\times1.10=275$, puis $275\times1.10=302.5$. Le résultat est cohérent. Le prix final est donc $302.5$ €, soit $302{,}50$ €.

> **Conclusion.** Le prix final est $\boxed{302.5}$ €.`,
    r`**Étape 1 — Transformer les évolutions en coefficients.**
La hausse de $10\,\%$ donne $CM_1=1.10$ et la baisse de $10\,\%$ donne $CM_2=0.90$.
**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1.10\times0.90=0.99.$$
**Étape 3 — Interpréter et choisir.**
Le taux d'évolution global est $0.99-1=-0.01$, ce qui correspond à une baisse de $1\,\%$ par rapport au prix initial. La proposition D est correcte. Le prix final n'est donc ni inchangé, ni en hausse, ni en baisse de $10\,\%$.

> **Conclusion.** La bonne réponse est la proposition D : « baisse de $1\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient global.**
Deux hausses successives de $10\,\%$ donnent
$$CM_{\text{global}}=1.10\times1.10=1.21.$$
La proposition A est vraie.
**Étape 2 — Calculer le taux global.**
$$t_{\text{global}}=1.21-1=0.21,$$
soit $21\,\%$ : B est vraie et D est fausse.
**Étape 3 — Vérifier C.**
Le prix final s'obtient en multipliant le prix initial par le coefficient global $1.21$ : C est vraie. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global vaut $1.21$. », la proposition B : « Le taux d'évolution global vaut $21\,\%$. » et la proposition C : « Le prix final vaut le prix initial multiplié par $1.21$. ».`,
    r`**Étape 1 — Calculer le coefficient global.**
La hausse de $40\,\%$ correspond à $CM_1=1.40$ et la baisse de $25\,\%$ correspond à $CM_2=0.75$. Donc
$$CM_{\text{global}}=1.40\times0.75=1.05.$$
**Étape 2 — En déduire le taux global.**
$$t_{\text{global}}=1.05-1=0.05,$$
ce qui correspond à une hausse de $5\,\%$.
**Étape 3 — Choisir la proposition.**
Le prix final est supérieur au prix initial de $5\,\%$. La proposition C est correcte. Les évolutions ne se compensent pas, car $40\,\%$ et $25\,\%$ ne portent pas sur la même valeur.

> **Conclusion.** La bonne réponse est la proposition C : « augmente de $5\,\%$ ».`,
    r`**Étape 1 — Traduire la première évolution.**
La hausse de $20\,\%$ correspond au coefficient $CM_1=1+0.20=1.20$.
**Étape 2 — Utiliser le coefficient global.**
Si $CM_2$ est le coefficient de la seconde évolution, alors
$$CM_{\text{global}}=CM_1\times CM_2=1.20\times CM_2=1.5.$$
Donc
$$CM_2=\frac{1.5}{1.20}=1.25.$$
**Étape 3 — En déduire le taux.**
Le taux de la seconde évolution vaut $t_2=CM_2-1=1.25-1=0.25$, soit $25\,\%$. La seconde évolution est donc une hausse de $25\,\%$, ce qui donne bien $1.20\times1.25=1.5$.

> **Conclusion.** Le taux de la seconde évolution est $\boxed{25}$.`,
    r`**Étape 1 — Déterminer les coefficients.**
La hausse de $25\,\%$ correspond à $CM_1=1+0.25=1.25$. La baisse de $20\,\%$ correspond à $CM_2=1-0.20=0.80$.
**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1.25\times0.80=1.$$
**Étape 3 — Calculer le taux global et choisir.**
Le taux d'évolution global vaut
$$t_{\text{global}}=1-1=0.$$
Cela correspond à $0\,\%$ : le prix final est égal au prix initial. La proposition B est correcte. Une hausse de $25\,\%$ compense exactement une baisse de $20\,\%$.

> **Conclusion.** La bonne réponse est la proposition B : « $0\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient global.**
La hausse de $20\,\%$ donne $CM_1=1.20$ et la hausse de $5\,\%$ donne $CM_2=1.05$. Donc
$$CM_{\text{global}}=1.20\times1.05=1.26.$$
**Étape 2 — Exprimer le prix initial.**
Le prix final est $378$ €. Si $V_0$ est le prix initial, alors $378=1.26\,V_0$, donc
$$V_0=\frac{378}{1.26}.$$
**Étape 3 — Calculer et vérifier.**
On obtient $V_0=300$, car $300\times1.26=378$. Étape par étape : $300\times1.20=360$, puis $360\times1.05=378$. Le prix initial était donc $300$ €.

> **Conclusion.** Le prix initial était $\boxed{300}$ €.`,
    r`**Étape 1 — Calculer le coefficient global.**
La hausse de $20\,\%$ donne $CM_1=1.20$ et la baisse de $25\,\%$ donne $CM_2=0.75$. Donc
$$CM_{\text{global}}=1.20\times0.75=0.90.$$
La proposition A est vraie.
**Étape 2 — Calculer le taux global.**
$$t_{\text{global}}=0.90-1=-0.1.$$
B est vraie. Un coefficient de $0.90$ signifie que le prix final vaut $0.9$ fois le prix initial : C est vraie.
**Étape 3 — Réfuter D.**
Comme $0.90<1$, le prix final est inférieur au prix initial, et non supérieur : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global vaut $0.9$. », la proposition B : « Le taux d'évolution global vaut $-0.1$. » et la proposition C : « Le prix final vaut $0.9$ fois le prix initial. ».`,
  ],
  "2nde-statistiques-p3-s3": [
    r`**Étape 1 — Traduire l'évolution initiale.**
Après une évolution de coefficient $CM$, la valeur finale $V_1$ vérifie $V_1=CM\times V_0$, où $V_0$ est la valeur initiale.
**Étape 2 — Chercher le coefficient de retour.**
Pour revenir à $V_0$, on cherche un coefficient $CM'$ tel que $CM'\times V_1=V_0$. En remplaçant $V_1$ par $CM\times V_0$, on obtient $CM'\times CM\times V_0=V_0$.
**Étape 3 — Conclure.**
Comme $V_0>0$, on peut diviser par $V_0$ : $CM'\times CM=1$, donc $CM'=\dfrac{1}{CM}$. La proposition C est correcte.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{1}{CM}$ ».`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $25\,\%$ correspond au taux $t=0.25$, donc au coefficient
$$CM=1+0.25=1.25.$$
**Étape 2 — Prendre le coefficient réciproque.**
Pour revenir au prix initial, il faut multiplier par
$$CM'=\frac{1}{CM}=\frac{1}{1.25}=0.8.$$
**Étape 3 — Vérifier.**
Un article à $100$ € passe à $100\times1.25=125$ €, puis revient à $125\times0.8=100$ €. Le coefficient de retour est bien $0.8$, ce qui correspond à une baisse de $20\,\%$.

> **Conclusion.** Le coefficient de retour est $\boxed{0.8}$.`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $20\,\%$ correspond au coefficient $CM=1+0.20=1.20$.
**Étape 2 — Déterminer le coefficient réciproque.**
Pour revenir au prix initial, il faut multiplier par
$$CM'=\frac{1}{1.20}=\frac{5}{6}.$$
Le taux de l'évolution réciproque est donc $t'=\dfrac56-1=-\dfrac16$, ce qui correspond à une baisse d'environ $16.7\,\%$.
**Étape 3 — Conclure.**
Il faut une baisse d'environ $16.7\,\%$ et non une baisse de $20\,\%$. L'affirmation proposée est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Déterminer le coefficient de la baisse.**
Une baisse de $20\,\%$ correspond au coefficient
$$CM=1-0.20=0.80.$$
**Étape 2 — Calculer le coefficient réciproque.**
Le coefficient de l'évolution réciproque vaut
$$CM'=\frac{1}{CM}=\frac{1}{0.80}=1.25.$$
**Étape 3 — Interpréter.**
Le coefficient réciproque $1.25$ correspond à une hausse de $25\,\%$. On vérifie que $0.80\times1.25=1$. Pour compenser une baisse de $20\,\%$, il faut donc une hausse de $25\,\%$.

> **Conclusion.** Le coefficient réciproque vaut $\boxed{1.25}$.`,
    r`**Étape 1 — Vérifier A et B.**
Pour revenir à la valeur initiale, on multiplie par le coefficient réciproque $CM'=\dfrac{1}{CM}$ : A est vraie. On a alors $CM\times CM'=CM\times\dfrac{1}{CM}=1$ : B est vraie.
**Étape 2 — Réfuter C.**
Le taux réciproque n'est pas l'opposé du taux initial. Par exemple, après une hausse de $25\,\%$, le coefficient réciproque est $0.8$, soit une baisse de $20\,\%$ et non de $25\,\%$ : C est fausse.
**Étape 3 — Vérifier D.**
Le coefficient de la hausse est $1.25$ ; son réciproque vaut $\dfrac{1}{1.25}=0.8$ : D est vraie. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient de l'évolution réciproque vaut $\dfrac{1}{CM}$. », la proposition B : « Le coefficient initial et le coefficient réciproque ont pour produit $1$. » et la proposition D : « Après une hausse de $25\,\%$, le coefficient réciproque vaut $0.8$. ».`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
La hausse de $25\,\%$ correspond à $CM=1+0.25=1.25$.
**Étape 2 — Calculer le coefficient réciproque.**
Pour revenir au prix initial, il faut multiplier par
$$CM'=\frac{1}{1.25}=\frac{1}{\frac54}=\frac45=0.8.$$
**Étape 3 — En déduire la baisse et choisir.**
Un coefficient de $0.8$ correspond au taux $t'=0.8-1=-0.2$, soit une baisse de $20\,\%$. La proposition B est correcte. Une baisse de $25\,\%$ ne compenserait pas la hausse.

> **Conclusion.** La bonne réponse est la proposition B : « une baisse de $20\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $60\,\%$ correspond à
$$CM=1+0.60=1.6.$$
**Étape 2 — Calculer le coefficient réciproque.**
$$CM'=\frac{1}{CM}=\frac{1}{1.6}=\frac{10}{16}=0.625.$$
**Étape 3 — Vérifier.**
On contrôle que $1.6\times0.625=1$. Le coefficient réciproque $0.625$ correspond à une baisse de $37.5\,\%$, puisque $0.625-1=-0.375$. Le coefficient demandé est bien $0.625$.

> **Conclusion.** Le coefficient réciproque vaut $\boxed{0.625}$.`,
    r`**Étape 1 — Calculer le coefficient de la baisse.**
Une baisse de $50\,\%$ correspond au coefficient
$$CM=1-0.50=0.5.$$
**Étape 2 — Calculer le coefficient réciproque.**
$$CM'=\frac{1}{0.5}=2.$$
**Étape 3 — En déduire la hausse.**
Le taux de l'évolution réciproque vaut $t'=CM'-1=2-1=1$, soit $100\,\%$. Il faut donc une hausse de $100\,\%$ pour revenir à la valeur initiale. Par exemple, $100$ € deviennent $50$ € puis $100$ €. La hausse demandée est bien $100\,\%$.

> **Conclusion.** La hausse réciproque est de $\boxed{100}\,\%$.`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $25\,\%$ correspond au coefficient $CM=1.25$.
**Étape 2 — Calculer le coefficient réciproque.**
$$CM'=\frac{1}{1.25}=\frac{1}{\frac54}=\frac45=0.8.$$
**Étape 3 — Conclure.**
Le taux de l'évolution réciproque vaut $t'=0.8-1=-0.2$, soit une baisse de $20\,\%$. L'évolution réciproque n'est donc pas une baisse de $25\,\%$ : le taux réciproque n'est pas l'opposé du taux initial. L'affirmation est fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Vérifier A.**
La hausse de $25\,\%$ correspond au coefficient $CM=1+0.25=1.25$ : A est vraie.
**Étape 2 — Vérifier B.**
Le coefficient réciproque vaut $CM'=\dfrac{1}{1.25}=0.8$ : B est vraie.
**Étape 3 — Vérifier C et réfuter D.**
Le taux réciproque est $t'=0.8-1=-0.2$, soit une baisse de $20\,\%$ : C est vraie. Ce n'est pas une baisse de $25\,\%$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur de la hausse vaut $1.25$. », la proposition B : « Le coefficient de l'évolution réciproque vaut $0.8$. » et la proposition C : « L'évolution réciproque est une baisse de $20\,\%$. ».`,
    r`**Étape 1 — Calculer le coefficient de la baisse.**
Une baisse de $20\,\%$ correspond au coefficient
$$CM=1-0.20=0.80.$$
**Étape 2 — Calculer le coefficient réciproque.**
Pour revenir au prix initial, il faut multiplier par
$$CM'=\frac{1}{0.80}=1.25.$$
**Étape 3 — En déduire la hausse et choisir.**
Le taux réciproque vaut $t'=1.25-1=0.25$, soit une hausse de $25\,\%$. La proposition B est correcte. Une hausse de $20\,\%$ ne compenserait pas la baisse de $20\,\%$.

> **Conclusion.** La bonne réponse est la proposition B : « $25\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
La hausse de $28\,\%$ correspond au coefficient
$$CM=1+0.28=1.28.$$
**Étape 2 — Calculer le coefficient réciproque.**
$$CM'=\frac{1}{1.28}=\frac{1}{\frac{128}{100}}=\frac{100}{128}=\frac{25}{32}.$$
**Étape 3 — Écrire en décimal.**
En calculant $25\div32$, on obtient $0.78125$. On vérifie que $1.28\times0.78125=1$. Le coefficient réciproque est donc $0.78125$, ce qui correspond à une baisse de $21.875\,\%$.

> **Conclusion.** Le coefficient réciproque vaut $\boxed{0.78125}$.`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $25\,\%$ correspond à $CM=1+0.25=1.25$. Le prix final vérifie donc $125=1.25\times V_0$, où $V_0$ est le prix initial.
**Étape 2 — Calculer le prix initial.**
On peut diviser par $1.25$, ce qui revient à multiplier par le coefficient réciproque $0.8$ :
$$V_0=125\times0.8=100.$$
**Étape 3 — Vérifier.**
On contrôle que $100\times1.25=125$. Le prix initial était donc $100$ €. Le coefficient $0.8$ est bien le coefficient réciproque de $1.25$.

> **Conclusion.** Le prix initial était $\boxed{100}$ €.`,
    r`**Étape 1 — Identifier le coefficient réciproque.**
Une multiplication par $1.25$ a pour réciproque la multiplication par
$$CM'=\frac{1}{1.25}=0.8.$$
**Étape 2 — Calculer le taux réciproque.**
Le taux de l'évolution réciproque vaut
$$t'=CM'-1=0.8-1=-0.2.$$
**Étape 3 — Exprimer en pourcentage et choisir.**
On multiplie par $100$ : $-0.2\times100=-20$. Le taux est donc $-20\,\%$, ce qui correspond à la proposition D. Il s'agit d'une baisse de $20\,\%$ et non de $25\,\%$.

> **Conclusion.** La bonne réponse est la proposition D : « $-20\,\%$ ».`,
    r`**Étape 1 — Vérifier A et B.**
La hausse de $60\,\%$ correspond au coefficient $CM=1+0.60=1.6$ : A est vraie. Le coefficient réciproque vaut $CM'=\dfrac{1}{1.6}=0.625$ : B est vraie.
**Étape 2 — Calculer le taux réciproque.**
$$t'=CM'-1=0.625-1=-0.375.$$
En pourcentage, cela donne $-37.5\,\%$, soit une baisse de $37.5\,\%$ : C est vraie.
**Étape 3 — Réfuter D.**
Le taux réciproque n'est pas $-60\,\%$ mais $-37.5\,\%$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur de la hausse vaut $1.6$. », la proposition B : « Le coefficient réciproque vaut $0.625$. » et la proposition C : « L'évolution réciproque est une baisse de $37.5\,\%$. ».`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
Une hausse de $50\,\%$ correspond à
$$CM=1+0.50=1.5.$$
**Étape 2 — Calculer le coefficient réciproque.**
$$CM'=\frac{1}{1.5}=\frac{2}{3}.$$
**Étape 3 — En déduire le taux réciproque.**
Le taux vaut $t'=\dfrac23-1=-\dfrac13\approx-0.333$, soit une baisse d'environ $33.3\,\%$. La proposition A est correcte. Une baisse de $50\,\%$ ramènerait le prix à la moitié de sa valeur initiale, ce qui ne convient pas.

> **Conclusion.** La bonne réponse est la proposition A : « une baisse d'environ $33.3\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient de la hausse.**
La hausse de $60\,\%$ correspond au coefficient
$$CM=1+0.60=1.6.$$
**Étape 2 — Calculer le coefficient réciproque.**
$$CM'=\frac{1}{1.6}=0.625.$$
**Étape 3 — En déduire la baisse.**
Le taux réciproque est $t'=0.625-1=-0.375$. En pourcentage, cela donne $-37.5\,\%$. Il faut donc appliquer une baisse de $37.5\,\%$ pour revenir à la valeur initiale. On vérifie que $1.6\times0.625=1$.

> **Conclusion.** La baisse réciproque est de $\boxed{37.5}\,\%$.`,
    r`**Étape 1 — Exprimer le coefficient initial.**
Si le taux d'évolution est $t$, alors le coefficient multiplicateur vaut $CM=1+t$.
**Étape 2 — Exprimer le coefficient réciproque.**
Le coefficient de l'évolution réciproque est
$$CM'=\frac{1}{CM}=\frac{1}{1+t}.$$
**Étape 3 — En déduire le taux.**
Le taux réciproque est $t'=CM'-1=\dfrac{1}{1+t}-1$. On peut aussi l'écrire $t'=-\dfrac{t}{1+t}$, ce qui montre que $t'$ n'est pas égal à $-t$ en général. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « $\dfrac{1}{1+t}-1$ ».`,
    r`**Étape 1 — Utiliser l'effet de l'évolution réciproque.**
La première évolution est une hausse de $25\,\%$, de coefficient $CM=1.25$. L'évolution réciproque a pour coefficient $CM'=\dfrac{1}{1.25}=0.8$.
**Étape 2 — Interpréter le prix final.**
Le prix final, après les deux évolutions, est le prix initial : $CM\times CM'=1.25\times0.8=1$. Le prix final vaut donc $96$ €, ce qui signifie que le prix initial était aussi $96$ €.
**Étape 3 — Calculer le prix après la hausse.**
Le prix juste après la hausse vaut
$$96\times1.25=120.$$
On vérifie que $120\times0.8=96$. Le prix intermédiaire était donc $120$ €.

> **Conclusion.** Le prix juste après la hausse était $\boxed{120}$ €.`,
    r`**Étape 1 — Vérifier A, B et C.**
Le coefficient réciproque est par définition $CM'=\dfrac{1}{CM}$ : A est vraie. On a ensuite $CM\times CM'=CM\times\dfrac{1}{CM}=1$ : B est vraie. Si $CM=1.25$, alors $CM'=\dfrac{1}{1.25}=0.8$ : C est vraie.
**Étape 2 — Réfuter D.**
Le taux réciproque n'est pas toujours l'opposé du taux initial. Par exemple, pour $CM=1.25$, le taux initial est $0.25$ et le taux réciproque vaut $0.8-1=-0.2$, soit $-20\,\%$ et non $-25\,\%$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $CM'=\dfrac{1}{CM}$ », la proposition B : « $CM\times CM'=1$ » et la proposition C : « Si $CM=1.25$, alors $CM'=0.8$. ».`,
  ],
  "2nde-statistiques-p3-s4": [
    r`**Étape 1 — Écrire la formule de l'indice.**
Pour une valeur de référence $V_0$ d'indice $100$, l'indice d'une valeur $V$ est
$$I=100\times\frac{V}{V_0}.$$
**Étape 2 — Calculer l'indice final.**
Ici $V_0=200$ et $V=240$, donc
$$I=100\times\frac{240}{200}=100\times1.2=120.$$
**Étape 3 — Choisir la proposition.**
L'indice final vaut $120$. La proposition A est correcte. On vérifie que le quotient $240/200$ vaut $1.2$, ce qui correspond à une hausse de $20\,\%$, cohérente avec un indice passant de $100$ à $120$.

> **Conclusion.** La bonne réponse est la proposition A : « $120$ ».`,
    r`**Étape 1 — Relier l'indice au coefficient multiplicateur.**
Un indice de base $100$ est proportionnel à la valeur : si l'indice passe de $100$ à $125$, alors le coefficient multiplicateur est
$$CM=\frac{125}{100}=1.25.$$
**Étape 2 — Calculer le taux d'évolution.**
On sait que $t=CM-1$. Donc
$$t=1.25-1=0.25.$$
**Étape 3 — Exprimer en pourcentage.**
On multiplie le taux par $100$ : $0.25\times100=25$. Le taux d'évolution est donc $25\,\%$, ce qui traduit une hausse de $25\,\%$. On vérifie que $100\times1.25=125$.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{25}$.`,
    r`**Étape 1 — Passer de la hausse au coefficient multiplicateur.**
Une hausse de $8\,\%$ correspond au taux $t=0.08$, donc au coefficient multiplicateur
$$CM=1+t=1+0.08=1.08.$$
**Étape 2 — Calculer l'indice correspondant.**
L'indice est obtenu en multipliant le coefficient multiplicateur par $100$ :
$$I=100\times CM=100\times1.08=108.$$
**Étape 3 — Vérifier et conclure.**
Une hausse de $8\,\%$ fait bien passer l'indice de $100$ à $108$. L'affirmation proposée est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Écrire la formule de l'indice.**
Si $V_0$ est la valeur de référence d'indice $100$, l'indice d'une valeur $V_1$ est
$$I=100\times\frac{V_1}{V_0}.$$
**Étape 2 — Remplacer les valeurs.**
Ici $V_0=50$ et $V_1=60$, donc
$$I=100\times\frac{60}{50}=100\times1.2=120.$$
**Étape 3 — Contrôler le résultat.**
La valeur a augmenté de $10$ sur $50$, soit une hausse de $20\,\%$. Il est donc cohérent que l'indice passe de $100$ à $120$. L'indice demandé est bien $120$.

> **Conclusion.** L'indice de la valeur $V_1=60$ est $\boxed{120}$.`,
    r`**Étape 1 — Vérifier les propositions A et B.**
Pour un indice $I$, le coefficient multiplicateur vaut $CM=\dfrac{I}{100}$ et le taux d'évolution $t=CM-1$. Pour $I=115$, $CM=1.15$ et $t=0.15$, soit une hausse de $15\,\%$ : A est vraie. Pour $I=90$, $CM=0.90$ et $t=-0.10$, soit une baisse de $10\,\%$ : B est vraie.
**Étape 2 — Vérifier la proposition C.**
Par définition, l'indice d'une valeur $V$ par rapport à une valeur de référence $V_{\text{réf}}$ d'indice $100$ vaut $I=100\times\dfrac{V}{V_{\text{réf}}}$ : C est vraie.
**Étape 3 — Réfuter la proposition D.**
Pour $I=105$, on a $CM=1.05$ et $t=0.05$, soit une hausse de $5\,\%$ et non une baisse. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Un indice de $115$ correspond à une hausse de $15\,\%$. », la proposition B : « Un indice de $90$ correspond à une baisse de $10\,\%$. » et la proposition C : « Un indice se calcule par $I=100\times\dfrac{V}{V_{\text{réf}}}$. ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
L'indice passe de $100$ à $92$. Le coefficient multiplicateur associé est donc
$$CM=\frac{92}{100}=0.92.$$
**Étape 2 — Calculer le taux d'évolution.**
On a $t=CM-1=0.92-1=-0.08$.
**Étape 3 — Exprimer en pourcentage et choisir.**
On multiplie par $100$ : $-0.08\times100=-8$. Le taux d'évolution est donc $-8\,\%$, ce qui correspond à une baisse de $8\,\%$. La proposition B est correcte ; le nombre $-92$ serait le résultat d'un calcul erroné par rapport à l'indice final.

> **Conclusion.** La bonne réponse est la proposition B : « $-8\,\%$ ».`,
    r`**Étape 1 — Relier l'indice au coefficient multiplicateur.**
L'indice passe de $100$ à $132$, donc le coefficient multiplicateur vaut
$$CM=\frac{132}{100}=1.32.$$
**Étape 2 — Calculer le taux d'évolution.**
Le taux d'évolution est
$$t=CM-1=1.32-1=0.32.$$
**Étape 3 — Exprimer en pourcentage.**
On multiplie par $100$ : $0.32\times100=32$. Le taux d'évolution est donc $32\,\%$, ce qui correspond à une hausse de $32\,\%$. On vérifie que $100\times1.32=132$.

> **Conclusion.** Le taux d'évolution en pourcentage est $\boxed{32}$.`,
    r`**Étape 1 — Traduire la hausse en coefficient multiplicateur.**
Une hausse de $20\,\%$ correspond au taux $t=0.20$, donc au coefficient
$$CM=1+t=1.20.$$
**Étape 2 — Calculer l'indice.**
L'indice final vaut le coefficient multiplicateur multiplié par l'indice de départ :
$$I=100\times CM=100\times1.20=120.$$
**Étape 3 — Vérifier.**
Une hausse de $20\,\%$ fait passer l'indice de $100$ à $120$, car $20\,\%$ de $100$ vaut $20$. Le résultat est cohérent et l'indice demandé est $120$.

> **Conclusion.** L'indice est $\boxed{120}$.`,
    r`**Étape 1 — Traduire l'indice final en coefficient multiplicateur.**
L'indice passe de $100$ à $80$, donc
$$CM=\frac{80}{100}=0.80.$$
**Étape 2 — Calculer le taux d'évolution.**
On a
$$t=CM-1=0.80-1=-0.20.$$
**Étape 3 — Exprimer en pourcentage.**
On multiplie par $100$ : $-0.20\times100=-20$. Le taux d'évolution est donc $-20\,\%$, ce qui correspond bien à une baisse de $20\,\%$. L'affirmation proposée est donc vraie.

> **Conclusion.** L'affirmation est vraie : la réponse est « vrai ».`,
    r`**Étape 1 — Calculer le coefficient et le taux.**
Pour l'indice $125$, le coefficient multiplicateur vaut
$$CM=\frac{125}{100}=1.25.$$
Le taux d'évolution est alors $t=CM-1=1.25-1=0.25$. Les propositions A, B et C sont donc vraies, car un taux de $0.25$ correspond à une hausse de $25\,\%$.
**Étape 2 — Réfuter la proposition D.**
Une hausse de $125\,\%$ correspondrait à un coefficient multiplicateur de $1+1.25=2.25$, donc à un indice $225$, et non à l'indice $125$. D est fausse.
**Étape 3 — Conclure.**
Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le prix a augmenté de $25\,\%$. », la proposition B : « Le coefficient multiplicateur vaut $1.25$. » et la proposition C : « Le taux d'évolution vaut $0.25$. ».`,
    r`**Étape 1 — Passer de l'indice au coefficient multiplicateur.**
L'indice final est $135$ pour une base $100$, donc le coefficient multiplicateur vaut
$$CM=\frac{135}{100}=1.35.$$
**Étape 2 — Calculer le nouveau prix.**
Le prix de référence est $80$ €. Le nouveau prix s'obtient en multipliant par $1.35$ :
$$80\times1.35=108.$$
**Étape 3 — Vérifier et choisir.**
Le prix a augmenté de $108-80=28$ €. Or $28$ est bien $35\,\%$ de $80$, puisque $80\times0.35=28$. Le nouveau prix est donc $108$ €, ce qui correspond à la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $108$ € ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
L'indice passe de $100$ à $118$, donc le coefficient multiplicateur est
$$CM=\frac{118}{100}=1.18.$$
**Étape 2 — Calculer le nouveau prix.**
Le prix de référence est $250$ €. Le nouveau prix vaut
$$250\times1.18=295.$$
**Étape 3 — Contrôler.**
La hausse est de $295-250=45$ €. Or $45=250\times0.18$, ce qui correspond bien à une hausse de $18\,\%$. Le nouveau prix est donc $295$ €.

> **Conclusion.** Le nouveau prix est $\boxed{295}$ €.`,
    r`**Étape 1 — Écrire la formule de l'indice final.**
Si l'indice initial est $100$, l'indice final est donné par
$$I=100\times\frac{V_1}{V_0}.$$
**Étape 2 — Remplacer les valeurs.**
Ici $V_0=180$ € et $V_1=153$ €, donc
$$I=100\times\frac{153}{180}=100\times0.85=85.$$
**Étape 3 — Interpréter et vérifier.**
Le prix a baissé de $180-153=27$ €, soit $15\,\%$ de $180$ €. Un indice passant de $100$ à $85$ traduit bien une baisse de $15\,\%$. L'indice final est donc $85$.

> **Conclusion.** L'indice final vaut $\boxed{85}$.`,
    r`**Étape 1 — Relier l'indice au coefficient multiplicateur.**
Pour un indice $I$ rapporté à une base $100$, le coefficient multiplicateur est
$$CM=\frac{I}{100}.$$
**Étape 2 — Calculer le coefficient.**
Ici $I=140$, donc
$$CM=\frac{140}{100}=1.4.$$
**Étape 3 — Choisir la proposition.**
Le coefficient multiplicateur vaut $1.4$, ce qui correspond à la proposition D. Le nombre $0.4$ est le taux d'évolution $t=1.4-1$, et non le coefficient multiplicateur. La proposition D est donc correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $1.4$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
La valeur de référence est $V_0=200$ € et la valeur finale est $V_1=250$ €. Donc
$$CM=\frac{250}{200}=1.25.$$
La proposition B est vraie.
**Étape 2 — Calculer l'indice et le taux.**
L'indice final vaut $I=100\times CM=100\times1.25=125$ : A est vraie. Le taux d'évolution vaut $t=CM-1=1.25-1=0.25$, soit $25\,\%$ : C est vraie.
**Étape 3 — Réfuter D.**
L'indice final est $125$ et non $110$ : D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'indice final vaut $125$. », la proposition B : « Le coefficient multiplicateur vaut $1.25$. » et la proposition C : « Le taux d'évolution vaut $25\,\%$. ».`,
    r`**Étape 1 — Déterminer les coefficients multiplicateurs.**
Une hausse de $20\,\%$ correspond à $CM_1=1+0.20=1.20$. Une hausse de $10\,\%$ correspond à $CM_2=1+0.10=1.10$.
**Étape 2 — Calculer le coefficient global.**
Les évolutions se composent par multiplication :
$$CM_{\text{global}}=1.20\times1.10=1.32.$$
**Étape 3 — En déduire l'indice final et choisir.**
L'indice final vaut $100\times1.32=132$. La proposition B est correcte. On n'obtient pas $130$, car les taux ne s'additionnent pas : $20\,\%+10\,\%$ ne donne pas le taux global.

> **Conclusion.** La bonne réponse est la proposition B : « $132$ ».`,
    r`**Étape 1 — Exprimer le rapport des valeurs à partir des indices.**
Les deux indices sont rapportés à la même base $100$ en 2015. Si $V_{\text{réf}}$ désigne la valeur de référence, alors
$$V_{2020}=\frac{80}{100}V_{\text{réf}},\qquad V_{2022}=\frac{128}{100}V_{\text{réf}}.$$
**Étape 2 — Calculer le coefficient multiplicateur entre 2020 et 2022.**
En divisant les deux égalités, on obtient
$$CM=\frac{V_{2022}}{V_{2020}}=\frac{128/100}{80/100}=\frac{128}{80}=1.6.$$
**Étape 3 — En déduire le taux d'évolution.**
On a $t=CM-1=1.6-1=0.6$, donc $t=60\,\%$. Entre 2020 et 2022, le prix a augmenté de $60\,\%$.

> **Conclusion.** Le taux d'évolution entre 2020 et 2022 est $\boxed{60}\,\%$.`,
    r`**Étape 1 — Passer de l'indice au coefficient multiplicateur.**
Un indice de $150$ par rapport à une base $100$ correspond au coefficient multiplicateur
$$CM=\frac{150}{100}=1.5.$$
**Étape 2 — Chercher le coefficient réciproque.**
Pour revenir à la valeur de référence, il faut multiplier par le coefficient réciproque
$$CM'=\frac{1}{CM}=\frac{1}{1.5}=\frac{2}{3}\approx0.667.$$
**Étape 3 — Choisir la proposition.**
Le nombre cherché est $\dfrac{2}{3}\approx0.667$, ce qui correspond à la proposition C. On vérifie que $1.5\times\dfrac{2}{3}=1$. Il s'agit d'une baisse d'environ $33.3\,\%$ et non de $50\,\%$.

> **Conclusion.** La bonne réponse est la proposition C : « $\dfrac{2}{3}\approx0.667$ ».`,
    r`**Étape 1 — Traduire la hausse.**
Une hausse de $20\,\%$ correspond au coefficient multiplicateur
$$CM_1=1+0.20=1.20.$$
L'indice passe donc de $100$ à $100\times1.20=120$.
**Étape 2 — Traduire la baisse.**
Une baisse de $20\,\%$ correspond au coefficient multiplicateur
$$CM_2=1-0.20=0.80.$$
L'indice final vaut alors $120\times0.80=96$.
**Étape 3 — Vérifier et conclure.**
Le coefficient global est $1.20\times0.80=0.96$, donc l'indice final est $100\times0.96=96$. La hausse et la baisse de $20\,\%$ ne se compensent pas : l'indice final est bien $96$.

> **Conclusion.** L'indice final vaut $\boxed{96}$.`,
    r`**Étape 1 — Vérifier les propositions A et C.**
Entre 2020 et 2022, le coefficient multiplicateur est le rapport des indices :
$$CM=\frac{150}{120}=1.25.$$
Le taux d'évolution correspondant est $t=1.25-1=0.25$, soit une hausse de $25\,\%$. A et C sont donc vraies.
**Étape 2 — Vérifier la proposition B.**
L'indice est passé de $120$ à $150$, soit une augmentation de $150-120=30$ points : B est vraie.
**Étape 3 — Réfuter la proposition D.**
La hausse entre 2020 et 2022 est de $25\,\%$ et non de $30\,\%$. En effet, $30\,\%$ de $120$ vaudrait $36$ et donnerait un indice $156$, et non $150$. D est fausse. Les affirmations vraies sont A, B et C.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Entre 2020 et 2022, le prix a augmenté de $25\,\%$. », la proposition B : « L'indice a augmenté de $30$ points. » et la proposition C : « Entre 2020 et 2022, le taux d'évolution vaut $0.25$. ».`,
  ],
  "2nde-pourcentages-p2-s0": [
    r`**Étape 1 — Associer à chaque évolution son coefficient multiplicateur.**
Une hausse de $25\,\%$ donne $CM_1=1+0{,}25=1{,}25$ ; une baisse de $20\,\%$ donne $CM_2=1-0{,}20=0{,}80$ ; une hausse de $10\,\%$ donne $CM_3=1+0{,}10=1{,}10$.

**Étape 2 — Multiplier les coefficients.**
Le coefficient multiplicateur global est le produit des trois coefficients :
$$CM_{\text{global}}=1{,}25\times0{,}80\times1{,}10=1\times1{,}10=1{,}1.$$

**Étape 3 — Interpréter et vérifier.**
Le taux d'évolution global vaut $1{,}1-1=0{,}1$, soit une hausse globale de $10\,\%$. Vérification sur un prix de $100$ € : $100\times1{,}25=125$, puis $125\times0{,}80=100$, puis $100\times1{,}10=110$. On obtient bien le coefficient $1{,}1$.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{1.1}$.`,
    r`**Étape 1 — Traduire les deux hausses en coefficients.**
Une hausse de $20\,\%$ correspond à $CM_1=1{,}20$ et une hausse de $10\,\%$ à $CM_2=1{,}10$.

**Étape 2 — Calculer le coefficient global puis le taux global.**
$$CM_{\text{global}}=1{,}20\times1{,}10=1{,}32.$$
Le taux d'évolution global est $t_{\text{global}}=1{,}32-1=0{,}32$, soit $32\,\%$.

**Étape 3 — Éliminer les autres propositions.**
A ($30\,\%$) additionne les deux taux, ce qui est interdit. C ($132\,\%$) confond le coefficient multiplicateur $1{,}32$ avec un pourcentage. D ($22\,\%$) correspond à un produit erroné $1{,}20\times1{,}10=1{,}22$ au lieu de $1{,}32$. La bonne réponse est donc la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $32\,\%$ ».`,
    r`**Étape 1 — Traduire les évolutions en coefficients.**
La hausse de $20\,\%$ donne $CM_1=1+0{,}20=1{,}20$ et la baisse de $20\,\%$ donne $CM_2=1-0{,}20=0{,}80$.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1{,}20\times0{,}80=0{,}96.$$
Le taux d'évolution global est $0{,}96-1=-0{,}04$, soit une baisse globale de $4\,\%$.

**Étape 3 — Conclure sur l'affirmation.**
Un prix de $100$ € devient $120$ € après la hausse, puis $120\times0{,}80=96$ € après la baisse : il ne retrouve pas sa valeur initiale. Les taux ne s'additionnent pas, car la baisse de $20\,\%$ s'applique au prix déjà augmenté.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Déterminer le coefficient multiplicateur global.**
La hausse de $15\,\%$ donne $CM_1=1{,}15$ et la baisse de $25\,\%$ donne $CM_2=1-0{,}25=0{,}75$. Ainsi
$$CM_{\text{global}}=1{,}15\times0{,}75=0{,}8625.$$

**Étape 2 — Calculer le prix final.**
Le prix initial est $400$ €, donc le prix final vaut
$$V_f=400\times0{,}8625=345.$$

**Étape 3 — Vérifier étape par étape.**
$400\times1{,}15=460$ €, puis $460\times0{,}75=345$ €. Les deux méthodes donnent le même résultat : le prix final est bien $345$ €.

> **Conclusion.** Le prix final est $\boxed{345}$ €.`,
    r`**Étape 1 — Rappeler la règle de composition.**
Pour des évolutions successives de coefficients $CM_1,\ldots,CM_n$, on a $CM_{\text{global}}=CM_1\times\cdots\times CM_n$, $V_n=V_0\times CM_{\text{global}}$ et $t_{\text{global}}=CM_{\text{global}}-1$.

**Étape 2 — Analyser la proposition A et la proposition D.**
A est vraie : le coefficient global est le produit des coefficients de chaque évolution. D est vraie aussi : $CM_{\text{global}}$ est le nombre par lequel on multiplie $V_0$ pour obtenir $V_n$, donc il ne dépend que de $V_0$ et de $V_n$.

**Étape 3 — Réfuter B et C.**
B est fausse : les taux ne s'additionnent jamais. Par exemple, deux hausses de $10\,\%$ donnent $1{,}10\times1{,}10=1{,}21$, soit $21\,\%$ et non $20\,\%$. C est fausse : la multiplication est commutative, donc permuter deux évolutions ne change pas le produit des coefficients, ni le coefficient global.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global est le produit des coefficients multiplicateurs de chaque évolution. » et la proposition D : « Le coefficient multiplicateur global dépend uniquement de la valeur initiale et de la valeur finale. ».`,
    r`**Étape 1 — Identifier une répétition d'évolutions identiques.**
Chaque hausse de $10\,\%$ correspond au coefficient $CM=1+0{,}10=1{,}10$. Il y a $n=3$ évolutions identiques successives.

**Étape 2 — Appliquer la formule de la puissance.**
Le coefficient global est
$$CM_{\text{global}}=CM^3=1{,}10^3.$$
Or $1{,}10^2=1{,}21$ et $1{,}10^3=1{,}21\times1{,}10=1{,}331$.

**Étape 3 — Interpréter.**
Le taux d'évolution global est $1{,}331-1=0{,}331$, soit une hausse globale de $33{,}1\,\%$, et non de $30\,\%$.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{1.331}$.`,
    r`**Étape 1 — Écrire les trois coefficients.**
La hausse de $10\,\%$ donne $CM_1=1{,}10$, la baisse de $10\,\%$ donne $CM_2=0{,}90$ et la dernière hausse donne $CM_3=1{,}10$.

**Étape 2 — Calculer le coefficient global et le taux global.**
$$CM_{\text{global}}=1{,}10\times0{,}90\times1{,}10=0{,}99\times1{,}10=1{,}089.$$
Le taux d'évolution global est $1{,}089-1=0{,}089$, soit $+8{,}9\,\%$.

**Étape 3 — Éliminer les autres propositions.**
A ($+10\,\%$) additionne les taux $10-10+10$. B ($-1\,\%$) oublie la dernière hausse : $1{,}10\times0{,}90=0{,}99$, soit $-1\,\%$. D ($+33{,}1\,\%$) correspond à trois hausses de $10\,\%$ ($1{,}10^3=1{,}331$). Seule la proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $+8{,}9\,\%$ ».`,
    r`**Étape 1 — Traduire chaque évolution en coefficient.**
Une hausse de $x\,\%$ correspond au coefficient $CM_1=1+\dfrac{x}{100}$. Une hausse de $50\,\%$ correspond à $CM_2=1+0{,}50=1{,}50$.

**Étape 2 — Multiplier les deux coefficients.**
Le coefficient multiplicateur global vaut
$$CM_{\text{global}}=\left(1+\frac{x}{100}\right)\times1{,}5=1{,}5+\frac{1{,}5x}{100}=1{,}5+0{,}015x.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x=20$, le coefficient vaut $1{,}2\times1{,}5=1{,}8$ ; la formule donne $1{,}5+0{,}015\times20=1{,}5+0{,}3=1{,}8$. Les deux résultats coïncident.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{1.5+0.015x}$.`,
    r`**Étape 1 — Utiliser le développement du produit.**
Pour deux taux $t_1$ et $t_2$, on a $CM_{\text{global}}=(1+t_1)(1+t_2)=1+t_1+t_2+t_1t_2$. Ici $t_1=0{,}20$ et $t_2=0{,}15$.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1+0{,}20+0{,}15+0{,}20\times0{,}15=1+0{,}20+0{,}15+0{,}03=1{,}38.$$
On vérifie directement : $1{,}20\times1{,}15=1{,}38$.

**Étape 3 — Éliminer les autres propositions.**
B oublie le terme croisé $t_1t_2$ et donne $1{,}35$, ce qui correspondrait à une hausse de $35\,\%$ au lieu de $38\,\%$. C ne garde que le terme croisé $0{,}03$. D multiplie $1{,}20$ par $0{,}15$ au lieu de $1{,}15$. La proposition A est la seule correcte.

> **Conclusion.** La bonne réponse est la proposition A : « $1+0{,}20+0{,}15+0{,}20\times0{,}15$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
La hausse de $20\,\%$ donne $CM_1=1{,}20$ et la baisse de $10\,\%$ donne $CM_2=0{,}90$. Donc
$$CM_{\text{global}}=1{,}20\times0{,}90=1{,}08.$$

**Étape 2 — Isoler le prix initial.**
Si $V_0$ est le prix initial, alors $V_f=V_0\times1{,}08=270$, donc
$$V_0=\frac{270}{1{,}08}=250.$$

**Étape 3 — Vérifier.**
À partir de $250$ € : $250\times1{,}20=300$ €, puis $300\times0{,}90=270$ €. Le prix initial était bien $250$ €.

> **Conclusion.** Le prix initial était $\boxed{250}$ €.`,
    r`**Étape 1 — Traduire la hausse par un coefficient.**
Une hausse de $60\,\%$ correspond à $CM_1=1+0{,}60=1{,}60$. Notons $CM_2$ le coefficient de la baisse cherchée.

**Étape 2 — Écrire la condition de retour au prix initial.**
Pour retrouver la valeur de départ, le coefficient global doit valoir $1$ :
$$1{,}60\times CM_2=1 \quad\text{donc}\quad CM_2=\frac{1}{1{,}60}=0{,}625.$$

**Étape 3 — En déduire le taux de baisse.**
Le taux associé est $t_2=CM_2-1=0{,}625-1=-0{,}375$, soit une baisse de $37{,}5\,\%$. Vérification sur $100$ € : $100\times1{,}6=160$, puis $160\times0{,}625=100$. La baisse n'est donc pas de $60\,\%$, car elle porte sur le prix déjà augmenté.

> **Conclusion.** La réponse est « 37,5 » : la baisse à appliquer est de $37{,}5\,\%$.`,
    r`**Étape 1 — Reconnaître des évolutions identiques.**
Chaque hausse annuelle de $5\,\%$ correspond au coefficient $CM=1+0{,}05=1{,}05$. Il y a $n=4$ évolutions identiques successives.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=CM^4=1{,}05^4.$$
On calcule par étapes : $1{,}05^2=1{,}1025$, puis
$$1{,}05^4=1{,}1025^2=1{,}21550625.$$

**Étape 3 — En déduire le taux global arrondi.**
$t_{\text{global}}=1{,}21550625-1=0{,}21550625$, soit $21{,}550625\,\%$. Arrondi au centième, cela donne $21{,}55\,\%$. Attention : $4\times5=20$, donc une hausse de $20\,\%$ serait une erreur, car les taux ne s'additionnent pas.

> **Conclusion.** Le taux d'évolution global est $\boxed{21.55}$ $\%$.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Les trois évolutions ont pour coefficients $1{,}20$, $0{,}75$ (baisse de $25\,\%$) et $1{,}10$. Donc
$$CM_{\text{global}}=1{,}20\times0{,}75\times1{,}10=0{,}90\times1{,}10=0{,}99.$$
La proposition A est vraie.

**Étape 2 — Calculer le prix final.**
Le prix initial est $200$ €, donc le prix final vaut $200\times0{,}99=198$ €. La proposition B est vraie.

**Étape 3 — Analyser les deux dernières propositions.**
Le taux global est $0{,}99-1=-0{,}01$, soit une baisse de $1\,\%$ : le prix final est inférieur au prix initial, donc D est fausse. La valeur $5\,\%$ de C vient de l'addition $20-25+10$, or les taux ne s'additionnent pas : C est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global vaut $0{,}99$. » et la proposition B : « Le prix final est de $198$ €. ».`,
    r`**Étape 1 — Calculer le nouveau prix.**
Après la hausse de $10\,\%$, le prix passe de $100$ € à $100\times1{,}10=110$ €. La hausse vaut bien $10$ €.

**Étape 2 — Calculer le taux de baisse sur le nouveau prix.**
Pour que la baisse vaille exactement $10$ €, elle doit représenter la fraction $\dfrac{10}{110}$ du prix de $110$ € :
$$t=\frac{10}{110}=\frac{1}{11}\approx0{,}090909,$$
soit environ $9{,}0909\,\%$.

**Étape 3 — Arrondir et vérifier.**
Arrondi au centième, le taux de baisse est $9{,}09\,\%$. Vérification : $110\times0{,}0909\approx9{,}999$, soit bien $10$ € à l'arrondi près. Le piège serait de répondre $10\,\%$, car $10\,\%$ de $110$ € vaut $11$ €.

> **Conclusion.** Le taux de baisse à appliquer est $\boxed{9.09}$ $\%$.`,
    r`**Étape 1 — Écrire les coefficients des trois évolutions.**
Une hausse de $20\,\%$ donne $1{,}20$, une baisse de $20\,\%$ donne $0{,}80$, et la dernière hausse donne $1{,}20$.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}}=1{,}20\times0{,}80\times1{,}20=0{,}96\times1{,}20=1{,}152.$$
Le taux d'évolution global vaut $1{,}152-1=0{,}152$, soit $+15{,}2\,\%$.

**Étape 3 — Éliminer les autres propositions.**
A ($+20\,\%$) additionne les taux $20-20+20$. B ($-4\,\%$) oublie la troisième évolution : $1{,}20\times0{,}80=0{,}96$, soit $-4\,\%$. C ($+16\,\%$) additionne par erreur $0{,}96$ et $0{,}20$ au lieu de multiplier. La seule réponse exacte est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $+15{,}2\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient des deux premières évolutions.**
La hausse de $20\,\%$ donne $CM_1=1{,}20$ et la baisse de $25\,\%$ donne $CM_2=0{,}75$. Leur produit vaut
$$CM_1\times CM_2=1{,}20\times0{,}75=0{,}9.$$

**Étape 2 — Traduire la hausse globale et isoler la troisième évolution.**
Le prix final dépasse le prix initial de $8\,\%$, donc $CM_{\text{global}}=1+0{,}08=1{,}08$. Si $c$ est le coefficient de la troisième évolution, alors
$$0{,}9\times c=1{,}08 \quad\text{d'où}\quad c=\frac{1{,}08}{0{,}9}=1{,}2.$$

**Étape 3 — En déduire le taux et vérifier.**
Le taux de la troisième évolution est $c-1=1{,}2-1=0{,}2$, soit une hausse de $20\,\%$. Vérification sur $100$ € : $100\times1{,}20=120$, puis $120\times0{,}75=90$, puis $90\times1{,}20=108$, ce qui correspond bien à une hausse globale de $8\,\%$.

> **Conclusion.** Le taux de la troisième évolution est $\boxed{20}$ $\%$.`,
    r`**Étape 1 — Écrire les coefficients des deux évolutions.**
Une hausse de taux $t$ correspond au coefficient $1+t$ ; une baisse de taux $t$, c'est-à-dire une évolution de taux $-t$, correspond au coefficient $1-t$.

**Étape 2 — Développer le coefficient global.**
$$CM_{\text{global}}=(1+t)(1-t)=1-t^2.$$
Le taux d'évolution global est donc
$$t_{\text{global}}=CM_{\text{global}}-1=(1-t^2)-1=-t^2.$$

**Étape 3 — Éliminer les autres propositions.**
A ($0$) revient à additionner les taux $t+(-t)=0$, ce qui est faux. B ($t^2$) est l'opposé du bon résultat : comme $1-t^2<1$, l'évolution globale est une baisse. D ($-2t$) surestime la baisse : pour $0<t<1$, on a $t^2<2t$, donc la baisse réelle $-t^2$ est moins forte que $-2t$. La proposition C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « $-t^2$ ».`,
    r`**Étape 1 — Traduire les deux évolutions en coefficients.**
Une hausse de $x\,\%$ correspond au coefficient $1+\dfrac{x}{100}$ et une baisse de $x\,\%$ au coefficient $1-\dfrac{x}{100}$.

**Étape 2 — Calculer le coefficient global.**
En utilisant l'identité remarquable $(a+b)(a-b)=a^2-b^2$ :
$$CM_{\text{global}}=\left(1+\frac{x}{100}\right)\left(1-\frac{x}{100}\right)=1-\frac{x^2}{10000}=1-0{,}0001x^2.$$

**Étape 3 — En déduire le taux global et vérifier.**
Le taux d'évolution global vaut
$$t_{\text{global}}=CM_{\text{global}}-1=-0{,}0001x^2.$$
Pour $x=10$, on trouve $-0{,}0001\times100=-0{,}01$, soit une baisse de $1\,\%$ : c'est cohérent avec $1{,}1\times0{,}9=0{,}99$. Pour $x\neq0$, le taux global est toujours strictement négatif : la baisse l'emporte toujours sur la hausse.

> **Conclusion.** Le taux d'évolution global est $\boxed{-0.0001x^2}$.`,
    r`**Étape 1 — Calculer le coefficient global du placement A.**
Le placement A rapporte $3\,\%$ puis $5\,\%$, donc
$$CM_A=1{,}03\times1{,}05=1{,}0815.$$
La proposition A est vraie (le taux global de A est $8{,}15\,\%$).

**Étape 2 — Calculer le coefficient global du placement B.**
Le placement B rapporte $4\,\%$ chaque année pendant deux ans, donc
$$CM_B=1{,}04^2=1{,}0816.$$
La proposition B est vraie (le taux global de B est $8{,}16\,\%$).

**Étape 3 — Comparer les deux placements.**
Comme $1{,}0816>1{,}0815$, le placement B rapporte légèrement plus que le placement A : D est vraie et C est fausse. Pour un capital de $1000$ €, B donne $1081{,}60$ € et A donne $1081{,}50$ €, soit $0{,}10$ € d'écart.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global du placement A vaut $1{,}0815$. », la proposition B : « Le coefficient multiplicateur global du placement B vaut $1{,}0816$. » et la proposition D : « Le placement B est légèrement plus avantageux que le placement A. ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
La hausse de $20\,\%$ donne $CM_1=1{,}20$ et celle de $25\,\%$ donne $CM_2=1{,}25$. Ainsi
$$CM_{\text{global}}=1{,}20\times1{,}25=1{,}5.$$

**Étape 2 — Déterminer le coefficient de la baisse unique.**
Pour ramener le prix à sa valeur initiale, il faut un coefficient $c$ tel que $1{,}5\times c=1$, donc
$$c=\frac{1}{1{,}5}=\frac{2}{3}.$$

**Étape 3 — En déduire le taux de baisse et arrondir.**
Le taux de baisse est $1-\dfrac{2}{3}=\dfrac{1}{3}\approx0{,}333333$, soit environ $33{,}3333\,\%$. Arrondi au centième, cela donne $33{,}33\,\%$. Vérification sur $100$ € : $100\times1{,}2=120$, puis $120\times1{,}25=150$, et $150\times\left(1-\dfrac{1}{3}\right)=150\times\dfrac{2}{3}=100$.

> **Conclusion.** Le taux de baisse unique est $\boxed{33.33}$ $\%$.`,
  ],
  "2nde-pourcentages-p2-s1": [
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Entre 2020 et 2022, la population passe de $V_0=2\,500$ à $V_2=3\,600$. Le coefficient multiplicateur global vaut
$$CM_{\text{global}}=\frac{V_2}{V_0}=\frac{3\,600}{2\,500}=1{,}44.$$

**Étape 2 — Prendre la racine carrée.**
L'évolution se fait en $n=2$ étapes, donc
$$CM_{\text{moyen}}=\sqrt{CM_{\text{global}}}=\sqrt{1{,}44}=1{,}2.$$
Le taux d'évolution annuel moyen est alors $t_{\text{moyen}}=1{,}2-1=0{,}2=20\,\%$.

**Étape 3 — Éliminer les autres propositions et vérifier.**
$44\,\%$ est le taux global (A) ; $22\,\%$ est la moitié de ce taux global (B) ; $10\,\%$ donnerait seulement $1{,}1^2=1{,}21$ (D). Vérification : $2\,500\times1{,}2^2=2\,500\times1{,}44=3\,600$.

> **Conclusion.** La bonne réponse est la proposition C : « $20\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Le chiffre d'affaires passe de $125\,000$ € à $216\,000$ € en trois ans, donc
$$CM_{\text{global}}=\frac{216\,000}{125\,000}=1{,}728.$$

**Étape 2 — Prendre la racine cubique.**
L'évolution se fait en $n=3$ étapes :
$$CM_{\text{moyen}}=\sqrt[3]{1{,}728}=1{,}2 \quad\text{car}\quad 1{,}2^3=1{,}728.$$
Ainsi $t_{\text{moyen}}=1{,}2-1=0{,}2=20\,\%$.

**Étape 3 — Vérifier.**
$125\,000\times1{,}2^3=125\,000\times1{,}728=216\,000$. Le taux d'évolution annuel moyen est donc bien $20\,\%$.

> **Conclusion.** Le taux d'évolution annuel moyen est $\boxed{20}$ %.`,
    r`**Étape 1 — Calculer le taux d'évolution global.**
Le prix passe de $100$ € à $121$ € en deux ans. Le coefficient multiplicateur global vaut $\frac{121}{100}=1{,}21$, donc le taux global est $21\,\%$. La moitié de ce taux vaut $10{,}5\,\%$.

**Étape 2 — Calculer le taux d'évolution annuel moyen.**
En $n=2$ étapes, $CM_{\text{moyen}}=\sqrt{1{,}21}=1{,}1$, donc $t_{\text{moyen}}=1{,}1-1=0{,}1=10\,\%$.

**Étape 3 — Comparer.**
On a $10\,\%<10{,}5\,\%$. Le taux moyen n'est pas la moitié du taux global : il faut prendre la racine carrée du coefficient multiplicateur, et non diviser le taux global par $2$.

> **Conclusion.** Le taux d'évolution annuel moyen est « inférieur » à la moitié du taux d'évolution global.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
La valeur passe de $20\,000$ € à $16\,200$ € en deux ans :
$$CM_{\text{global}}=\frac{16\,200}{20\,000}=0{,}81.$$
Le taux global est $0{,}81-1=-0{,}19=-19\,\%$.

**Étape 2 — Prendre la racine carrée.**
Comme $n=2$, $CM_{\text{moyen}}=\sqrt{0{,}81}=0{,}9$. Le coefficient est positif et inférieur à $1$, donc la valeur baisse en moyenne :
$$t_{\text{moyen}}=0{,}9-1=-0{,}1=-10\,\%.$$

**Étape 3 — Éliminer les autres propositions et vérifier.**
$-19\,\%$ est le taux global (B) ; $-9{,}5\,\%$ est la moitié du taux global (C) ; $-5\,\%$ donnerait $0{,}95^2=0{,}9025$ (D). Vérification : $20\,000\times0{,}9^2=20\,000\times0{,}81=16\,200$.

> **Conclusion.** La bonne réponse est la proposition A : « $-10\,\%$ ».`,
    r`**Étape 1 — Rappeler la définition du coefficient multiplicateur moyen.**
Le coefficient multiplicateur moyen est l'unique nombre positif $CM_{\text{moyen}}$ tel que
$$(CM_{\text{moyen}})^n=\frac{V_n}{V_0}=CM_{\text{global}}.$$
La proposition A est donc vraie.

**Étape 2 — Exprimer le taux moyen.**
On en déduit $CM_{\text{moyen}}=\left(\frac{V_n}{V_0}\right)^{1/n}$, puis
$$t_{\text{moyen}}=CM_{\text{moyen}}-1=\left(\frac{V_n}{V_0}\right)^{1/n}-1.$$
La proposition B a oublié le $-1$ : elle est fausse.

**Étape 3 — Examiner le cas $n=2$ et la baisse globale.**
Pour $n=2$, $CM_{\text{moyen}}=\sqrt{\frac{V_2}{V_0}}$ : la proposition C est vraie. Si $V_n<V_0$, alors $CM_{\text{global}}<1$, donc sa racine $n$-ième est aussi inférieure à $1$ : la proposition D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $(CM_{\text{moyen}})^n = \dfrac{V_n}{V_0}$ », la proposition C : « Pour $n=2$, $CM_{\text{moyen}} = \sqrt{\dfrac{V_2}{V_0}}$ » et la proposition D : « Si $V_n < V_0$, alors $CM_{\text{moyen}} < 1$ ».`,
    r`**Étape 1 — Traduire le taux moyen en coefficient multiplicateur.**
Un taux annuel moyen de $20\,\%$ correspond à un coefficient multiplicateur moyen de $1+0{,}20=1{,}20$ par an.

**Étape 2 — Répéter ce coefficient pendant trois ans.**
Sur trois ans, la valeur est multipliée par
$$(CM_{\text{moyen}})^3=1{,}2^3=1{,}728.$$
La valeur finale est donc
$$V_3=50\times1{,}728=86{,}4.$$

**Étape 3 — Interpréter.**
Le taux moyen est le taux constant qui, répété trois fois, donne la même valeur finale que les trois évolutions réelles. L'action vaut donc $86{,}40$ € au bout de trois ans.

> **Conclusion.** La valeur de l'action au bout de trois ans est $\boxed{86.4}$ €.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Une hausse de $15\,\%$ donne $CM_1=1{,}15$ et une hausse de $25\,\%$ donne $CM_2=1{,}25$. Comme les évolutions se composent par multiplication :
$$CM_{\text{global}}=1{,}15\times1{,}25=1{,}4375.$$

**Étape 2 — Prendre la racine carrée.**
En $n=2$ étapes,
$$CM_{\text{moyen}}=\sqrt{1{,}4375}\approx1{,}19896,$$
donc $t_{\text{moyen}}\approx0{,}19896=19{,}896\,\%$.

**Étape 3 — Arrondir et vérifier.**
Au dixième de pourcentage, $t_{\text{moyen}}\approx19{,}9\,\%$. Vérification : $1{,}199^2\approx1{,}4376$. Attention, la moyenne arithmétique $\frac{15+25}{2}=20\,\%$ n'est pas le taux moyen.

> **Conclusion.** Le taux d'évolution annuel moyen est $\boxed{19.9}$ %.`,
    r`**Étape 1 — Exprimer le coefficient multiplicateur global.**
Une hausse globale de $x\,\%$ en deux ans correspond au coefficient multiplicateur
$$CM_{\text{global}}=1+\frac{x}{100}.$$

**Étape 2 — Prendre la racine carrée.**
L'évolution se fait en $n=2$ étapes, donc le coefficient multiplicateur moyen annuel est
$$CM_{\text{moyen}}=\sqrt{CM_{\text{global}}}=\sqrt{1+\frac{x}{100}}.$$
La condition $x>-100$ garantit $1+\frac{x}{100}>0$, donc la racine est bien définie.

**Étape 3 — Vérification sur un exemple.**
Pour $x=44$, on obtient $\sqrt{1+0{,}44}=\sqrt{1{,}44}=1{,}2$ : un taux moyen de $20\,\%$ par an, ce qui correspond bien à $+44\,\%$ en deux ans.

> **Conclusion.** Le coefficient multiplicateur moyen annuel est $\boxed{\sqrt{1+x/100}}$.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
On traduit chaque évolution par un coefficient : $1+0{,}20=1{,}2$ pour la hausse de $20\,\%$, $1-0{,}10=0{,}9$ pour la baisse de $10\,\%$ et $1+0{,}60=1{,}6$ pour la hausse de $60\,\%$. Ainsi
$$CM_{\text{global}}=1{,}2\times0{,}9\times1{,}6=1{,}728.$$

**Étape 2 — Prendre la racine cubique.**
Il y a $n=3$ étapes, donc
$$CM_{\text{moyen}}=\sqrt[3]{1{,}728}=1{,}2 \quad\text{car}\quad 1{,}2^3=1{,}728.$$
Le taux moyen par étape vaut $t_{\text{moyen}}=1{,}2-1=0{,}2=20\,\%$.

**Étape 3 — Éliminer les autres propositions.**
$23{,}3\,\%$ est la moyenne arithmétique des taux $\frac{20-10+60}{3}$ (A) ; $24{,}3\,\%$ vient de $\frac{72{,}8}{3}$ (B) ; $72{,}8\,\%$ est le taux global (D). Aucune de ces valeurs n'est le taux moyen.

> **Conclusion.** La bonne réponse est la proposition C : « $20\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Une hausse de $20\,\%$ donne $CM_1=1{,}2$ et une hausse de $5\,\%$ donne $CM_2=1{,}05$. Donc
$$CM_{\text{global}}=1{,}2\times1{,}05=1{,}26,$$
soit un taux d'évolution global de $26\,\%$. Les propositions A et D sont vraies.

**Étape 2 — Calculer le taux d'évolution moyen.**
En $n=2$ étapes, $CM_{\text{moyen}}=\sqrt{1{,}26}\approx1{,}1225$, d'où $t_{\text{moyen}}\approx12{,}25\,\%$.

**Étape 3 — Comparer à $12{,}5\,\%$ et conclure.**
$12{,}5\,\%$ est la moyenne arithmétique $\frac{20+5}{2}$ : la proposition B est fausse. On peut vérifier sans calculatrice que $1{,}125^2=1{,}265625>1{,}26$, donc $\sqrt{1{,}26}<1{,}125$, soit $t_{\text{moyen}}<12{,}5\,\%$ : la proposition C est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global vaut $1{,}26$ », la proposition C : « Le taux d'évolution moyen annuel est strictement inférieur à $12{,}5\,\%$ » et la proposition D : « Le taux d'évolution global vaut $26\,\%$ ».`,
    r`**Étape 1 — Traduire la hausse moyenne.**
Une hausse moyenne de $10\,\%$ par an correspond à un coefficient multiplicateur moyen de $CM_{\text{moyen}}=1+0{,}10=1{,}1$. Sur trois ans, la population est donc multipliée par
$$(CM_{\text{moyen}})^3=1{,}1^3=1{,}331.$$

**Étape 2 — Retrouver l'effectif initial.**
On note $V_0$ l'effectif trois ans plus tôt. On a $V_0\times1{,}331=1\,331$, donc
$$V_0=\frac{1\,331}{1{,}331}=1\,000.$$

**Étape 3 — Vérifier.**
$1\,000\times1{,}1^3=1\,000\times1{,}331=1\,331$. L'entreprise comptait bien $1\,000$ salariés trois ans plus tôt.

> **Conclusion.** L'entreprise comptait $\boxed{1000}$ salariés trois ans plus tôt.`,
    r`**Étape 1 — Écrire le coefficient multiplicateur global.**
Les deux évolutions successives ont pour coefficients $1+a$ et $1+b$. Le coefficient global vaut donc
$$CM_{\text{global}}=(1+a)(1+b).$$

**Étape 2 — Utiliser la définition du taux moyen.**
Le taux moyen $t$ vérifie $(1+t)^2=CM_{\text{global}}$, c'est-à-dire $(1+t)^2=(1+a)(1+b)$ : la proposition D est vraie.

**Étape 3 — Éliminer les autres propositions.**
A et B confondent taux moyen et moyenne arithmétique : avec $a=0{,}2$ et $b=0{,}4$, la moyenne vaut $30\,\%$ alors que $t=\sqrt{1{,}2\times1{,}4}-1=\sqrt{1{,}68}-1\approx29{,}6\,\%$, donc $t<30\,\%$. C utilise la moyenne des coefficients au lieu de leur produit. Enfin, si $a=b$, alors $t=a$, ce qui contredit B.

> **Conclusion.** La bonne réponse est la proposition D : « $(1+t)^2 = (1+a)(1+b)$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Une hausse de $20\,\%$ donne $CM_1=1{,}2$ et une baisse de $20\,\%$ donne $CM_2=0{,}8$. Ainsi
$$CM_{\text{global}}=1{,}2\times0{,}8=0{,}96.$$
Le prix a donc globalement baissé de $4\,\%$.

**Étape 2 — Prendre la racine carrée.**
Sur $n=2$ étapes,
$$CM_{\text{moyen}}=\sqrt{0{,}96}\approx0{,}979796,$$
donc $t_{\text{moyen}}\approx0{,}979796-1=-0{,}020204=-2{,}0204\,\%$.

**Étape 3 — Arrondir et interpréter.**
Au centième de pourcentage, $t_{\text{moyen}}\approx-2{,}02\,\%$. Le taux moyen est négatif : une hausse et une baisse du même taux ne se compensent pas, car la baisse s'applique à une valeur déjà augmentée.

> **Conclusion.** Le taux d'évolution annuel moyen est $\boxed{-2.02}$ %.`,
    r`**Étape 1 — Calculer le taux moyen du placement A.**
En deux ans, le placement A est multiplié par $1{,}21$. Donc
$$CM_{\text{moyen},A}=\sqrt{1{,}21}=1{,}1,$$
soit un taux annuel moyen de $10\,\%$.

**Étape 2 — Calculer le taux moyen du placement B.**
Le placement B est multiplié par $1{,}10\times1{,}11=1{,}221$. Donc
$$CM_{\text{moyen},B}=\sqrt{1{,}221}\approx1{,}10499,$$
soit un taux annuel moyen d'environ $10{,}50\,\%$.

**Étape 3 — Comparer et éliminer les autres propositions.**
Comme $10{,}50\,\%>10\,\%$, le placement B a le meilleur taux moyen. A est fausse (mauvais placement), C attribue le taux de B à A, D additionne les taux ($10+11=21$) au lieu de multiplier les coefficients, ce qui est faux puisque $1{,}1\times1{,}11=1{,}221\neq1{,}21$.

> **Conclusion.** La bonne réponse est la proposition B : « Le placement B, avec un taux moyen d'environ $10{,}50\,\%$ ».`,
    r`**Étape 1 — Traduire la hausse moyenne.**
Une hausse moyenne de $10\,\%$ par an correspond à $CM_{\text{moyen}}=1{,}1$. Après $n$ années, le prix est multiplié par $1{,}1^n$. On cherche le plus petit entier $n$ tel que $1{,}1^n>2$.

**Étape 2 — Calculer les puissances successives.**
On a $1{,}1^2=1{,}21$, puis $1{,}1^4=1{,}21^2=1{,}4641$, puis
$$1{,}1^8=1{,}4641^2\approx2{,}1436>2.$$
De plus $1{,}1^7=\frac{1{,}1^8}{1{,}1}\approx1{,}9487<2$.

**Étape 3 — Conclure et éliminer les autres propositions.**
Après $7$ ans le prix n'a pas encore doublé (A), après $8$ ans il a dépassé le double (B) : c'est la première fois. Les valeurs $9$ et $10$ (C et D) sont trop grandes.

> **Conclusion.** La bonne réponse est la proposition B : « $8$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
La première année, la grandeur est multipliée par $1+\frac{x}{100}$ ; la deuxième année, par $1+0{,}50=1{,}5$. Donc
$$CM_{\text{global}}=\left(1+\frac{x}{100}\right)\times1{,}5.$$

**Étape 2 — Prendre la racine carrée.**
Sur $n=2$ étapes,
$$CM_{\text{moyen}}=\sqrt{CM_{\text{global}}}=\sqrt{\left(1+\frac{x}{100}\right)\times1{,}5}.$$
La condition $x>-100$ assure que $1+\frac{x}{100}>0$, donc que l'expression sous la racine est bien positive.

**Étape 3 — Vérification sur un exemple.**
Pour $x=0$, $CM_{\text{moyen}}=\sqrt{1{,}5}\approx1{,}225$, soit un taux moyen d'environ $22{,}5\,\%$ : deux hausses de $22{,}5\,\%$ environ équivalent à $0\,\%$ puis $50\,\%$.

> **Conclusion.** Le coefficient multiplicateur moyen annuel est $\boxed{\sqrt{(1+x/100)\times 1.5}}$.`,
    r`**Étape 1 — Traduire le taux moyen.**
Un taux d'évolution annuel moyen de $20\,\%$ signifie que $CM_{\text{moyen}}=1{,}2$. Sur deux ans, le coefficient multiplicateur global vaut donc
$$CM_{\text{global}}=(CM_{\text{moyen}})^2=1{,}2^2=1{,}44.$$
Attention : cela correspond à un taux global de $44\,\%$, et non de $20\,\%$.

**Étape 2 — Isoler la deuxième évolution.**
La première année donne $CM_1=1+0{,}50=1{,}5$. Comme $CM_1\times CM_2=CM_{\text{global}}$,
$$CM_2=\frac{1{,}44}{1{,}5}=0{,}96.$$
Ainsi $t_2=0{,}96-1=-0{,}04=-4\,\%$.

**Étape 3 — Vérifier.**
$1{,}5\times0{,}96=1{,}44=1{,}2^2$. Le prix a bien augmenté de $50\,\%$ puis baissé de $4\,\%$.

> **Conclusion.** Le taux d'évolution du prix la deuxième année a été de $\boxed{-4}$ %.`,
    r`**Étape 1 — Traduire l'objectif.**
Doubler le chiffre d'affaires signifie le multiplier par $2$ en $n=3$ ans. Le coefficient multiplicateur moyen annuel vérifie donc
$$(CM_{\text{moyen}})^3=2.$$

**Étape 2 — Prendre la racine cubique.**
On obtient
$$CM_{\text{moyen}}=\sqrt[3]{2}=2^{1/3}\approx1{,}259921.$$
Le taux d'évolution annuel moyen vaut alors
$$t_{\text{moyen}}\approx1{,}259921-1=0{,}259921\approx25{,}992\,\%.$$

**Étape 3 — Arrondir et vérifier.**
Au dixième de pourcentage, $t_{\text{moyen}}\approx26{,}0\,\%$. Vérification : $1{,}26^3=2{,}000376\approx2$. Une hausse de $33{,}3\,\%$ par an (soit $100\,\%$ divisé par $3$) serait excessive.

> **Conclusion.** Le taux d'évolution annuel moyen à atteindre est d'environ $\boxed{26.0}$ %.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Les trois évolutions successives donnent
$$CM_{\text{global}}=1{,}2\times1{,}5\times0{,}96=1{,}728.$$
On vérifie le chiffre d'affaires de 2023 : $200\,000\times1{,}728=345\,600$ €, soit une hausse globale de $72{,}8\,\%$.

**Étape 2 — Prendre la racine cubique.**
Entre 2020 et 2023, il y a $n=3$ étapes :
$$CM_{\text{moyen}}=\sqrt[3]{1{,}728}=1{,}2 \quad\text{car}\quad 1{,}2^3=1{,}728.$$

**Étape 3 — En déduire le taux moyen et vérifier.**
$t_{\text{moyen}}=1{,}2-1=0{,}2=20\,\%$. Vérification : $200\,000\times1{,}2^3=200\,000\times1{,}728=345\,600$. Attention, le taux global $72{,}8\,\%$ divisé par $3$ donne environ $24{,}3\,\%$, qui n'est pas le taux moyen.

> **Conclusion.** Le taux d'évolution annuel moyen entre 2020 et 2023 est $\boxed{20}$ %.`,
    r`**Étape 1 — Étudier le magasin A.**
Le magasin A a globalement augmenté de $21\,\%$ en deux ans, donc $CM_{\text{global},A}=1{,}21$ et
$$CM_{\text{moyen},A}=\sqrt{1{,}21}=1{,}1,$$
soit un taux annuel moyen de $10\,\%$. La proposition A est vraie.

**Étape 2 — Étudier le magasin B.**
Le magasin B a été multiplié par $1{,}1\times1{,}1=1{,}21$, soit une hausse globale de $21\,\%$ : la proposition D est vraie. Son coefficient moyen vaut $\sqrt{1{,}21}=1{,}1$, donc son taux annuel moyen est aussi $10\,\%$ : la proposition B est vraie.

**Étape 3 — Éliminer la proposition C.**
Les deux magasins ont le même taux annuel moyen ($10\,\%$) et le même taux global ($21\,\%$). Comparer $21$ à $10$ n'a pas de sens ici : $21\,\%$ est un taux global sur deux ans, $10\,\%$ un taux annuel moyen.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le taux d'évolution annuel moyen de A est de $10\,\%$ », la proposition B : « Le taux d'évolution annuel moyen de B est de $10\,\%$ » et la proposition D : « Le taux d'évolution global de B entre 2021 et 2023 est de $21\,\%$ ».`,
  ],
  "2nde-pourcentages-p2-s2": [
    r`**Étape 1 — Rappeler la définition.**
Deux successions d'évolutions sont équivalentes lorsqu'elles ont le même coefficient multiplicateur global : appliquées à une même valeur de départ, elles conduisent à la même valeur finale. On compose les évolutions uniquement en multipliant leurs coefficients multiplicateurs, sans additionner les taux.

**Étape 2 — Éliminer les autres propositions.**
A est faux : le nombre d'étapes n'intervient pas dans l'équivalence. B est faux : les taux ne s'additionnent pas. Par exemple, une hausse de $20\,\%$ suivie d'une hausse de $10\,\%$ donne $1{,}2 \times 1{,}1 = 1{,}32$, soit $+32\,\%$ et non $20 + 10 = 30\,\%$. D est faux : deux successions équivalentes ne coïncident pas nécessairement étape par étape, seul le produit des coefficients compte.

> **Conclusion.** La bonne réponse est la proposition C : « elles ont le même coefficient multiplicateur global. »`,
    r`**Étape 1 — Traduire les évolutions en coefficients.**
La première hausse de $25\,\%$ donne $CM_1 = 1 + \dfrac{25}{100} = 1{,}25$. La hausse globale de $50\,\%$ donne $CM_{\text{global}} = 1 + \dfrac{50}{100} = 1{,}50$.

**Étape 2 — Isoler le coefficient inconnu.**
Les évolutions se composent par multiplication : $1{,}25 \times (1 + t_2) = 1{,}50$. Donc
$$1 + t_2 = \frac{1{,}50}{1{,}25} = 1{,}2.$$

**Étape 3 — En déduire le taux et vérifier.**
On obtient $t_2 = 1{,}2 - 1 = 0{,}2$, soit $20\,\%$. Vérification : $1{,}25 \times 1{,}2 = 1{,}5$, ce qui correspond bien à une hausse globale de $50\,\%$. De plus $1 + t_2 = 1{,}2 > 0$ : le taux est acceptable.

> **Conclusion.** Le taux de la seconde évolution est $\boxed{20}$ %.`,
    r`**Étape 1 — Écrire les coefficients multiplicateurs.**
Une hausse de $50\,\%$ correspond à $CM_1 = 1 + 0{,}50 = 1{,}50$. Une baisse de $20\,\%$ correspond à $CM_2 = 1 - 0{,}20 = 0{,}80$.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}50 \times 0{,}80 = 1{,}20.$$
Le taux d'évolution global vaut donc $t = 1{,}20 - 1 = 0{,}20$, soit une hausse de $20\,\%$.

**Étape 3 — Éliminer les distracteurs.**
La proposition A vient de l'addition $50 - 20 = 30$, qui est fausse car les taux ne s'additionnent pas. Les propositions B et C sont exclues puisque le coefficient global $1{,}20$ est supérieur à $1$ : le prix augmente globalement. Seule la hausse de $20\,\%$ est équivalente.

> **Conclusion.** La bonne réponse est la proposition D : « une hausse de $20\,\%$ ».`,
    r`**Étape 1 — Coefficient global.**
Une hausse globale de $21\,\%$ correspond à $CM_{\text{global}} = 1 + \dfrac{21}{100} = 1{,}21$.

**Étape 2 — Passer au coefficient annuel moyen.**
Sur deux années, le coefficient annuel moyen $CM_{\text{moyen}}$ vérifie $CM_{\text{moyen}}^2 = 1{,}21$, donc
$$CM_{\text{moyen}} = \sqrt{1{,}21} = 1{,}1,$$
car un coefficient multiplicateur est toujours strictement positif et $1{,}1^2 = 1{,}21$.

**Étape 3 — En déduire le taux moyen.**
Le taux annuel moyen vaut $t_{\text{moyen}} = 1{,}1 - 1 = 0{,}1$, soit $10\,\%$ par an. On vérifie que $1{,}1 \times 1{,}1 = 1{,}21$. Il ne faut pas diviser le taux global par $2$ : $10{,}5\,\%$ par an donnerait $1{,}105^2 = 1{,}221025$, soit environ $22{,}1\,\%$ et non $21\,\%$.

> **Conclusion.** Le taux d'évolution annuel moyen est $\boxed{10}$ %.`,
    r`**Étape 1 — Coefficients connus.**
La baisse de $25\,\%$ donne $CM_1 = 1 - 0{,}25 = 0{,}75$. La hausse globale de $20\,\%$ donne $CM_{\text{global}} = 1{,}20$.

**Étape 2 — Résoudre l'équation des coefficients.**
On a $0{,}75 \times (1 + t_2) = 1{,}20$, donc
$$1 + t_2 = \frac{1{,}20}{0{,}75} = 1{,}6.$$

**Étape 3 — Conclure et vérifier.**
Ainsi $t_2 = 1{,}6 - 1 = 0{,}6$, soit une hausse de $60\,\%$. Vérification : $0{,}75 \times 1{,}6 = 1{,}20$. On a bien $1 + t_2 = 1{,}6 > 0$, donc le taux est acceptable. Attention, une simple hausse de $25\,\%$ ne compenserait pas la baisse ($0{,}75 \times 1{,}25 = 0{,}9375$) : la seconde évolution doit aussi produire la hausse globale de $20\,\%$.

> **Conclusion.** Le taux de la seconde évolution est $\boxed{60}$ %.`,
    r`**Étape 1 — Coefficient global.**
Une hausse de $69\,\%$ en deux ans correspond à $CM_{\text{global}} = 1 + 0{,}69 = 1{,}69$.

**Étape 2 — Calculer le coefficient annuel moyen.**
Si le prix était multiplié chaque année par le même coefficient $CM_{\text{moyen}}$, alors $CM_{\text{moyen}}^2 = 1{,}69$. Comme un coefficient est strictement positif et que $1{,}3^2 = 1{,}69$, on a $CM_{\text{moyen}} = \sqrt{1{,}69} = 1{,}3$.

**Étape 3 — En déduire le taux et conclure.**
Le taux annuel moyen vaut $1{,}3 - 1 = 0{,}3$, soit $30\,\%$ par an, et non $34{,}5\,\%$. La méthode du vendeur revient à diviser le taux global par $2$ : or $1{,}345^2 = 1{,}809025 \neq 1{,}69$. L'affirmation est donc fausse.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Coefficient global des deux hausses.**
Chaque hausse de $12\,\%$ correspond au coefficient $1 + 0{,}12 = 1{,}12$. Pour deux hausses successives,
$$CM_{\text{global}} = 1{,}12 \times 1{,}12 = 1{,}12^2 = 1{,}2544.$$

**Étape 2 — Taux global.**
Le taux d'évolution global vaut $t_{\text{global}} = 1{,}2544 - 1 = 0{,}2544$, soit une hausse de $25{,}44\,\%$.

**Étape 3 — Calculer le dépassement.**
Une hausse unique de $24\,\%$ donne un taux de $24\,\%$. L'écart vaut $25{,}44 - 24 = 1{,}44$ point de pourcentage. On retrouve le cours : pour $x > 0$, $(1+x)^2 = 1 + 2x + x^2 > 1 + 2x$. Ici $x = 0{,}12$, donc $x^2 = 0{,}0144$, soit $1{,}44$ point de pourcentage.

> **Conclusion.** Le taux global dépasse la hausse unique de $24\,\%$ de $\boxed{1{,}44}$ point de pourcentage.`,
    r`**Étape 1 — Coefficient de référence.**
Une hausse unique de $44\,\%$ correspond au coefficient multiplicateur $CM = 1 + 0{,}44 = 1{,}44$. Une succession est équivalente si et seulement si son coefficient global vaut $1{,}44$.

**Étape 2 — Calculer chaque coefficient global.**
A : $1{,}20 \times 1{,}20 = 1{,}44$, donc A est équivalente.
B : $1{,}10 \times 1{,}30 = 1{,}43 \neq 1{,}44$, donc B ne convient pas.
C : $0{,}80 \times 1{,}80 = 1{,}44$, donc C est équivalente.
D : $1{,}22 \times 1{,}22 = 1{,}4884 \neq 1{,}44$, donc D ne convient pas.

**Étape 3 — Conclure.**
Les seules successions équivalentes à une hausse de $44\,\%$ sont A et C. On remarque que $22 + 22 = 44$ ne suffit pas : les taux ne s'additionnent pas.

> **Conclusion.** Les bonnes réponses sont la proposition A : « une hausse de $20\,\%$ suivie d'une hausse de $20\,\%$ » et la proposition C : « une baisse de $20\,\%$ suivie d'une hausse de $80\,\%$ ».`,
    r`**Étape 1 — Coefficient des deux premières évolutions.**
La hausse de $20\,\%$ donne $1{,}20$ et la baisse de $10\,\%$ donne $0{,}90$. Leur produit vaut
$$1{,}20 \times 0{,}90 = 1{,}08.$$

**Étape 2 — Coefficient global visé.**
La hausse globale de $62\,\%$ correspond à $CM_{\text{global}} = 1 + 0{,}62 = 1{,}62$.

**Étape 3 — Isoler le coefficient inconnu.**
On a $1{,}08 \times (1 + t_3) = 1{,}62$, donc
$$1 + t_3 = \frac{1{,}62}{1{,}08} = 1{,}5.$$

**Étape 4 — En déduire le taux et vérifier.**
Ainsi $t_3 = 1{,}5 - 1 = 0{,}5$, soit une hausse de $50\,\%$. Vérification : $1{,}20 \times 0{,}90 \times 1{,}5 = 1{,}08 \times 1{,}5 = 1{,}62$, c'est-à-dire $+62\,\%$. On a bien $1 + t_3 = 1{,}5 > 0$.

> **Conclusion.** Le taux de la troisième évolution est $\boxed{50}$ %.`,
    r`**Étape 1 — Coefficients connus.**
La hausse de $60\,\%$ donne $CM_1 = 1{,}60$. La baisse globale de $20\,\%$ donne $CM_{\text{global}} = 1 - 0{,}20 = 0{,}80$.

**Étape 2 — Calculer le coefficient de la seconde évolution.**
$$1 + t_2 = \frac{CM_{\text{global}}}{CM_1} = \frac{0{,}80}{1{,}60} = 0{,}5.$$
Donc $t_2 = 0{,}5 - 1 = -0{,}5$, soit une baisse de $50\,\%$. Le coefficient $0{,}5$ est strictement positif : le taux est acceptable.

**Étape 3 — Éliminer les distracteurs et vérifier.**
A additionne les taux ($-20 - 60 = -80$) ; C utilise par erreur $1{,}80 / 1{,}60 = 1{,}125$, en confondant baisse et hausse globales ; D oublie le signe de la baisse. Vérification : $1{,}60 \times 0{,}5 = 0{,}80$.

> **Conclusion.** La bonne réponse est la proposition B : « une baisse de $50\,\%$ ».`,
    r`**Étape 1 — Traduire l'hypothèse en coefficients.**
La hausse de $20\,\%$ correspond à $CM_1 = 1 + 0{,}20 = 1{,}20$. Une baisse globale de $100\,\%$ correspondrait à $CM_{\text{global}} = 1 - 1 = 0$.

**Étape 2 — Résoudre l'équation des coefficients.**
On devrait avoir $1{,}20 \times (1 + t_2) = 0$, soit
$$1 + t_2 = \frac{0}{1{,}20} = 0, \qquad \text{donc} \qquad t_2 = -1,$$
c'est-à-dire une baisse de $100\,\%$ lors de la seconde évolution.

**Étape 3 — Vérifier la condition de validité.**
Un coefficient multiplicateur est toujours strictement positif : une baisse de $100\,\%$ donnerait un coefficient nul, ce qui n'est pas un taux d'évolution acceptable. La condition $1 + t_2 > 0$ n'est pas respectée.

> **Conclusion.** Une telle évolution est impossible : la réponse est « non ».`,
    r`**Étape 1 — Coefficient d'une hausse de taux x.**
Le taux $x$ est ici un nombre décimal : une hausse de taux $x$ multiplie le prix par $1 + x$.

**Étape 2 — Composer les deux hausses.**
Après deux hausses successives de taux $x$, le coefficient multiplicateur global vaut $(1 + x)^2$. Le taux d'évolution global est donc
$$t = (1 + x)^2 - 1.$$

**Étape 3 — Développer et comparer.**
On développe : $(1 + x)^2 = 1 + 2x + x^2$, donc $t = 1 + 2x + x^2 - 1 = 2x + x^2$. Comme $x > 0$, on a $x^2 > 0$, donc $2x + x^2 > 2x$ : deux hausses de $x$ dépassent toujours une hausse unique de $2x$. Exemple avec $x = 0{,}15$ : $t = 0{,}30 + 0{,}0225 = 0{,}3225$, soit $32{,}25\,\%$, au-delà de $30\,\%$.

> **Conclusion.** Le taux d'évolution global s'écrit $\boxed{2x+x^2}$.`,
    r`**Étape 1 — Traduire chaque évolution.**
Une hausse de $x\,\%$ donne le coefficient $1 + \dfrac{x}{100}$ ; une baisse de $x\,\%$ donne le coefficient $1 - \dfrac{x}{100}$.

**Étape 2 — Multiplier les coefficients.**
Le coefficient global est
$$CM_{\text{global}} = \left(1 + \frac{x}{100}\right)\left(1 - \frac{x}{100}\right).$$
C'est une identité remarquable $(a+b)(a-b) = a^2 - b^2$ avec $a = 1$ et $b = \dfrac{x}{100}$.

**Étape 3 — Développer et interpréter.**
On obtient $CM_{\text{global}} = 1 - \dfrac{x^2}{10000}$. Comme $x^2 \ge 0$, ce coefficient est inférieur ou égal à $1$ : une hausse et une baisse du même taux ne se compensent jamais exactement, sauf pour $x = 0$. Par exemple, pour $x = 10$ : $1 - \dfrac{100}{10000} = 0{,}99$, soit une baisse globale de $1\,\%$.

> **Conclusion.** Le coefficient multiplicateur global vaut $\boxed{1-x^2/10000}$.`,
    r`**Étape 1 — Coefficient global.**
Une hausse globale de $102{,}8\,\%$ correspond à $CM_{\text{global}} = 1 + 1{,}028 = 2{,}028$.

**Étape 2 — Isoler les deux années identiques.**
La première année donne le coefficient $1 + 0{,}20 = 1{,}20$. Les deux années suivantes donnent chacune le coefficient $1 + \dfrac{t}{100}$, donc
$$\left(1 + \frac{t}{100}\right)^2 = \frac{2{,}028}{1{,}20} = 1{,}69.$$

**Étape 3 — Prendre la racine carrée.**
Comme $1{,}3^2 = 1{,}69$ et qu'un coefficient est strictement positif, $1 + \dfrac{t}{100} = \sqrt{1{,}69} = 1{,}3$. Donc $\dfrac{t}{100} = 0{,}3$, d'où $t = 30$.

**Étape 4 — Vérifier.**
$1{,}20 \times 1{,}3 \times 1{,}3 = 1{,}20 \times 1{,}69 = 2{,}028$, soit une hausse de $102{,}8\,\%$. Le taux cherché est bien $30\,\%$.

> **Conclusion.** Le taux annuel $t$ est $\boxed{30}$ %.`,
    r`**Étape 1 — Exprimer le coefficient global.**
Une hausse de $x\,\%$ donne $1 + \dfrac{x}{100}$ et une baisse de $x\,\%$ donne $1 - \dfrac{x}{100}$. Le coefficient global vaut donc
$$\left(1 + \frac{x}{100}\right)\left(1 - \frac{x}{100}\right) = 1 - \frac{x^2}{10000}.$$

**Étape 2 — Traduire la baisse globale de 25 %.**
La baisse globale de $25\,\%$ correspond au coefficient $1 - 0{,}25 = 0{,}75$. On obtient donc
$$1 - \frac{x^2}{10000} = 0{,}75, \qquad \text{soit} \qquad \frac{x^2}{10000} = 0{,}25, \qquad x^2 = 2500.$$

**Étape 3 — Résoudre et vérifier.**
Comme $x > 0$, $x = \sqrt{2500} = 50$. Vérification : $1{,}50 \times 0{,}50 = 0{,}75$, soit une baisse globale de $25\,\%$. Avec $x = 25$, on aurait $1 - 625/10000 = 0{,}9375$ seulement.

> **Conclusion.** La bonne réponse est la proposition A : « $50$ ».`,
    r`**Étape 1 — Vérifier A.**
Deux hausses de $10\,\%$ donnent $1{,}10 \times 1{,}10 = 1{,}21$, soit un taux global de $1{,}21 - 1 = 0{,}21$, donc $21\,\%$. A est vraie.

**Étape 2 — Vérifier B.**
Une baisse de $50\,\%$ donne le coefficient $0{,}50$ et une hausse de $100\,\%$ donne le coefficient $2$. Le coefficient global vaut $0{,}50 \times 2 = 1$ : le prix revient à sa valeur initiale. B est vraie.

**Étape 3 — Vérifier C.**
$1{,}30 \times 0{,}70 = 0{,}91$, soit une baisse globale de $1 - 0{,}91 = 0{,}09$, donc $9\,\%$. C est vraie.

**Étape 4 — Vérifier D.**
$1{,}50 \times 0{,}50 = 0{,}75$ : le prix a baissé de $25\,\%$ et ne revient pas au prix initial. Il faudrait une hausse de coefficient $\dfrac{1}{0{,}75} = \dfrac{4}{3}$, soit environ $33{,}3\,\%$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Deux hausses successives de $10\,\%$ équivalent à une hausse unique de $21\,\%$. », la proposition B : « Une baisse de $50\,\%$ suivie d'une hausse de $100\,\%$ redonne le prix initial. » et la proposition C : « Une hausse de $30\,\%$ suivie d'une baisse de $30\,\%$ donne une baisse globale de $9\,\%$. ».`,
    r`**Étape 1 — Coefficient de la hausse.**
La hausse de $x\,\%$ multiplie le prix par $1 + \dfrac{x}{100}$.

**Étape 2 — Écrire la condition de retour au prix initial.**
Après la hausse puis la baisse de coefficient $k$, le prix est multiplié par $\left(1 + \dfrac{x}{100}\right) \times k$. Pour retrouver exactement le prix initial, ce produit doit valoir $1$ :
$$\left(1 + \frac{x}{100}\right) \times k = 1.$$

**Étape 3 — Isoler k et simplifier.**
On a $k = \dfrac{1}{1 + \frac{x}{100}}$. En multipliant numérateur et dénominateur par $100$, on obtient $k = \dfrac{100}{100 + x}$. Comme $x > 0$, $0 < k < 1$ : c'est bien une baisse. Exemple avec $x = 25$ : $k = \dfrac{100}{125} = 0{,}8$, soit une baisse de $20\,\%$, et $1{,}25 \times 0{,}8 = 1$.

> **Conclusion.** Le coefficient de la baisse est $\boxed{100/(100+x)}$.`,
    r`**Étape 1 — Tester A et B.**
Pour A : $1{,}20 \times 0{,}80 = 0{,}96$, le prix a globalement baissé de $4\,\%$ : A est fausse. Pour B : $1{,}25 \times 0{,}80 = 1$, le prix revient exactement à son prix initial : B est vraie.

**Étape 2 — Tester C.**
Une hausse de $36\,\%$ en deux ans donne $CM_{\text{global}} = 1{,}36$. Le coefficient annuel moyen est $\sqrt{1{,}36} \approx 1{,}166$, soit un taux d'environ $16{,}6\,\%$ et non $18\,\%$. En effet, $1{,}18^2 = 1{,}3924 \neq 1{,}36$. C est fausse.

**Étape 3 — Tester D.**
Une hausse de $44\,\%$ en deux ans donne $CM_{\text{moyen}} = \sqrt{1{,}44} = 1{,}2$, donc un taux annuel moyen de $20\,\%$. D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Si un prix augmente de $25\,\%$ puis baisse de $20\,\%$, il revient à son prix initial. » et la proposition D : « Si un prix augmente de $44\,\%$ en deux ans, son taux d'augmentation annuel moyen est de $20\,\%$. ».`,
    r`**Étape 1 — Coefficient des deux premiers mois.**
Janvier : $1 + 0{,}20 = 1{,}20$. Février : $1 - 0{,}10 = 0{,}90$. Leur produit vaut $1{,}20 \times 0{,}90 = 1{,}08$.

**Étape 2 — Coefficient global du trimestre.**
La hausse globale de $51{,}2\,\%$ correspond à $CM_{\text{global}} = 1 + 0{,}512 = 1{,}512$.

**Étape 3 — Isoler mars.**
On a $1{,}08 \times \left(1 + \dfrac{x}{100}\right) = 1{,}512$, donc
$$1 + \frac{x}{100} = \frac{1{,}512}{1{,}08} = 1{,}4.$$

**Étape 4 — Conclure et vérifier.**
Ainsi $\dfrac{x}{100} = 0{,}4$, donc $x = 40$. Vérification : $1{,}20 \times 0{,}90 \times 1{,}40 = 1{,}08 \times 1{,}40 = 1{,}512$, soit $+51{,}2\,\%$. Le taux de mars est bien de $40\,\%$.

> **Conclusion.** Le taux $x$ est $\boxed{40}$ %.`,
    r`**Étape 1 — Coefficients annuels.**
Première année : $1 + 0{,}50 = 1{,}50$. Deuxième année : $1 - 0{,}04 = 0{,}96$. Troisième année : $1 + 0{,}20 = 1{,}20$.

**Étape 2 — Coefficient global sur trois ans.**
$$CM_{\text{global}} = 1{,}50 \times 0{,}96 \times 1{,}20 = 1{,}44 \times 1{,}20 = 1{,}728.$$
Le taux global est donc $72{,}8\,\%$.

**Étape 3 — Calculer le coefficient annuel moyen.**
Le coefficient annuel moyen vérifie $CM_{\text{moyen}}^3 = 1{,}728$. Or $1{,}2^3 = 1{,}44 \times 1{,}2 = 1{,}728$, donc $CM_{\text{moyen}} = 1{,}2$. Le taux annuel moyen vaut $1{,}2 - 1 = 0{,}2$, soit $20\,\%$.

**Étape 4 — Éliminer les distracteurs.**
A divise le taux global par $3$ ($72{,}8 \div 3 \approx 24{,}27\,\%$) et D fait la moyenne arithmétique des trois taux ($(50 - 4 + 20)/3 = 22\,\%$) : ces méthodes sont fausses. C confond taux global et taux moyen.

> **Conclusion.** La bonne réponse est la proposition B : « $20\,\%$ ».`,
  ],
  "2nde-pourcentages-p3-s0": [
    r`**Étape 1 — Identifier les deux proportions.**
Le taux de participation passe de $p_1 = 54\,\%$ à $p_2 = 61\,\%$. La variation en points de pourcentage est la différence $\Delta p = p_2 - p_1$.

**Étape 2 — Calculer l'écart.**
$$\Delta p = 61 - 54 = 7.$$
Le taux de participation a donc augmenté de $7$ points de pourcentage.

**Étape 3 — Écarter les distracteurs.**
$12{,}96$ est l'évolution relative $\frac{7}{54} \approx 0{,}1296$, exprimée en pourcentage mais présentée à tort en points de pourcentage. $0{,}07$ est le quotient $\frac{7}{100}$. Enfin, $7\,\%$ confond points de pourcentage et pour cent relatif : l'évolution relative vaut environ $12{,}96\,\%$, pas $7\,\%$.

> **Conclusion.** La bonne réponse est la proposition A : « $7$ points de pourcentage ».`,
    r`**Étape 1 — Calculer l'écart en points de pourcentage.**
$$\Delta p = 72 - 64 = 8.$$
Le taux de réussite a augmenté de $8$ points de pourcentage.

**Étape 2 — Appliquer la formule de l'évolution relative.**
Pour une proportion qui passe de $p_1$ à $p_2$, le taux d'évolution relatif est $t = \frac{p_2-p_1}{p_1}$. Ici, la référence est la valeur de départ $64\,\%$ :
$$t = \frac{72-64}{64} = \frac{8}{64} = 0{,}125.$$

**Étape 3 — Exprimer en pourcentage et vérifier.**
On multiplie par $100$ : $t = 12{,}5\,\%$. On vérifie que $64 \times (1 + 0{,}125) = 64 \times 1{,}125 = 72$.

> **Conclusion.** Le taux d'évolution relatif est $\boxed{12.5}$ %.`,
    r`**Étape 1 — Calculer l'écart en points de pourcentage.**
$$50 - 40 = 10.$$
La proportion augmente donc de $10$ points de pourcentage.

**Étape 2 — Calculer l'évolution relative.**
La référence est la proportion initiale $40\,\%$ :
$$t = \frac{50-40}{40} = \frac{10}{40} = 0{,}25 = 25\,\%.$$
La hausse relative est de $25\,\%$, et non de $10\,\%$.

**Étape 3 — Interpréter l'erreur.**
L'affirmation remplace les points de pourcentage par des pour cent relatifs : $+10$ points de pourcentage ne signifie pas $+10\,\%$ en relatif, car les deux nombres ne se rapportent pas à la même référence.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Calculer la baisse en points de pourcentage.**
$$\Delta p = 7{,}2 - 9 = -1{,}8.$$
Le taux de chômage a baissé de $1{,}8$ point de pourcentage : cette variation s'exprime en points.

**Étape 2 — Calculer la baisse relative.**
$$t = \frac{7{,}2-9}{9} = \frac{-1{,}8}{9} = -0{,}2 = -20\,\%.$$
La baisse relative est donc de $20\,\%$ : la proposition C est correcte.

**Étape 3 — Écarter les autres propositions.**
A inverse les deux nombres ($20$ et $1{,}8$) ; B et D oublient de diviser par la valeur initiale $9$ et confondent points de pourcentage et pour cent relatif.

> **Conclusion.** La bonne réponse est la proposition C : « Il a baissé de $1{,}8$ point de pourcentage, soit une baisse relative de $20\,\%$. ».`,
    r`**Étape 1 — Calculer l'écart en points de pourcentage.**
$$\Delta p = 45 - 18 = 27.$$
La proportion a augmenté de $27$ points de pourcentage entre 2015 et 2020.

**Étape 2 — Diviser par la valeur initiale.**
Le taux d'évolution relatif se rapporte à la proportion de départ $18\,\%$ :
$$t = \frac{45-18}{18} = \frac{27}{18} = 1{,}5.$$

**Étape 3 — Exprimer en pourcentage et vérifier.**
$t = 1{,}5$ correspond à $1{,}5 \times 100 = 150\,\%$. On vérifie que $18 \times (1 + 1{,}5) = 18 \times 2{,}5 = 45$. La proportion a été multipliée par $2{,}5$, soit une hausse relative de $150\,\%$.

> **Conclusion.** Le taux d'évolution relatif est $\boxed{150}$ %.`,
    r`**Étape 1 — Calculer la baisse en points de pourcentage.**
$$\Delta p = 17 - 20 = -3.$$
La part a baissé de $3$ points de pourcentage. Le journaliste a donc lu cette variation en points comme un pourcentage.

**Étape 2 — Calculer la baisse relative.**
$$t = \frac{17-20}{20} = \frac{-3}{20} = -0{,}15 = -15\,\%.$$
La baisse relative est de $15\,\%$ : la proposition D est correcte.

**Étape 3 — Écarter les autres propositions.**
A inverse les rôles de $3$ et $15$ ; B et C confondent $3$ points de pourcentage avec $3\,\%$ en relatif.

> **Conclusion.** La bonne réponse est la proposition D : « La baisse est de $3$ points de pourcentage, ce qui correspond à une baisse relative de $15\,\%$. ».`,
    r`**Étape 1 — Calculer la variation en points.**
$$30 - 25 = 5.$$
La proportion a augmenté de $5$ points de pourcentage : A est vraie.

**Étape 2 — Calculer le taux d'évolution relatif.**
$$t = \frac{30-25}{25} = \frac{5}{25} = 0{,}2.$$
Le taux relatif vaut $0{,}2$, soit $20\,\%$ : C et D sont vraies.

**Étape 3 — Réfuter B.**
L'augmentation relative est de $20\,\%$ et non de $5\,\%$ : B confond points de pourcentage et pour cent relatif, elle est fausse. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La proportion de filles a augmenté de $5$ points de pourcentage. », la proposition C : « Le taux d'évolution relatif de la proportion vaut $0{,}2$. » et la proposition D : « La proportion de filles a augmenté de $20\,\%$ en relatif. ».`,
    r`**Étape 1 — Calculer le nouveau taux de réussite.**
Une hausse de $6$ points de pourcentage donne
$$p_2 = 75 + 6 = 81,$$
soit un taux de réussite de $81\,\%$ cette année.

**Étape 2 — Calculer l'évolution relative.**
La référence est le taux initial $75\,\%$ :
$$t = \frac{81-75}{75} = \frac{6}{75} = 0{,}08.$$

**Étape 3 — Exprimer en pourcentage.**
$t = 0{,}08 = 8\,\%$. Attention : la hausse est de $6$ points de pourcentage, mais de $8\,\%$ en relatif ; les deux nombres ne mesurent pas la même chose.

> **Conclusion.** Le taux d'évolution relatif est $\boxed{8}$ %.`,
    r`**Étape 1 — Rappeler la définition d'une proportion.**
Une proportion est un nombre sans unité compris entre $0$ et $1$, ou de façon équivalente un pourcentage compris entre $0\,\%$ et $100\,\%$. Un pourcentage supérieur à $100\,\%$ correspond donc à un nombre supérieur à $1$.

**Étape 2 — Tester chaque nombre.**
$0{,}72$ est compris entre $0$ et $1$ : c'est une proportion possible (A). $1{,}15$ est supérieur à $1$ : ce n'est pas une proportion (B). $\frac{3}{4} = 0{,}75$ est compris entre $0$ et $1$ : c'est une proportion possible (C). $105\,\% = 1{,}05$ est supérieur à $1$ : ce n'est pas une proportion (D).

**Étape 3 — Conclure.**
Seuls $0{,}72$ et $\frac{3}{4}$ peuvent être des proportions. Les nombres $1{,}15$ et $105\,\%$ peuvent être des taux d'évolution, mais pas des proportions.

> **Conclusion.** Les bonnes réponses sont la proposition A : « $0{,}72$ » et la proposition C : « $\dfrac{3}{4}$ ».`,
    r`**Étape 1 — Calculer le taux d'abstention du second tour.**
Une hausse de $6$ points de pourcentage donne
$$40 + 6 = 46,$$
soit un taux d'abstention de $46\,\%$ au second tour.

**Étape 2 — Appliquer la baisse relative de $25\,\%$.**
Une baisse de $25\,\%$ en relatif correspond au coefficient multiplicateur $1 - 0{,}25 = 0{,}75$. Le taux prévu vaut
$$46 \times 0{,}75 = 34{,}5,$$
soit $34{,}5\,\%$.

**Étape 3 — Vérifier et interpréter.**
La baisse relative est calculée à partir du taux du second tour : $46 - 34{,}5 = 11{,}5$ points, et $\frac{11{,}5}{46} = 0{,}25 = 25\,\%$. Le taux prévu est bien $34{,}5\,\%$.

> **Conclusion.** Le taux d'abstention prévu est $\boxed{34.5}$ %.`,
    r`**Étape 1 — Calculer la baisse relative.**
De $10\,\%$ à $8\,\%$, l'écart est de $-2$ points et la référence est $10\,\%$ :
$$t_{\text{baisse}} = \frac{8-10}{10} = -0{,}2 = -20\,\%.$$

**Étape 2 — Calculer la hausse relative.**
De $8\,\%$ à $10\,\%$, l'écart est de $+2$ points mais la référence devient $8\,\%$ :
$$t_{\text{hausse}} = \frac{10-8}{8} = 0{,}25 = 25\,\%.$$

**Étape 3 — Comparer et choisir.**
Les deux variations valent $2$ points de pourcentage, mais les évolutions relatives diffèrent car la valeur de référence n'est pas la même : $-20\,\%$ puis $+25\,\%$. La proposition B est correcte.

> **Conclusion.** La bonne réponse est la proposition B : « La baisse relative vaut $20\,\%$ et la hausse relative vaut $25\,\%$. ».`,
    r`**Étape 1 — Retrouver le taux de l'an dernier.**
Le taux a augmenté de $10$ points pour atteindre $55\,\%$, donc il valait
$$55 - 10 = 45\,\%,$$
soit $p_1 = 45\,\%$.

**Étape 2 — Calculer le taux d'évolution relatif.**
$$t = \frac{55-45}{45} = \frac{10}{45} = \frac{2}{9} \approx 0{,}2222.$$

**Étape 3 — Exprimer en pourcentage et arrondir.**
$t \approx 22{,}222\,\%$. Arrondi au centième, le taux d'évolution relatif est $22{,}22\,\%$. On vérifie que $45 \times 1{,}2222 \approx 55$.

> **Conclusion.** Le taux d'évolution relatif, arrondi au centième, est $\boxed{22.22}$ %.`,
    r`**Étape 1 — Identifier $p_1$ et $p_2$.**
La proportion initiale est $p_1 = x\,\%$ et la proportion finale est $p_2 = 60\,\%$. Les pour cent se simplifient dans le quotient : on peut travailler avec les nombres $x$ et $60$.

**Étape 2 — Appliquer la formule du taux d'évolution relatif.**
$$t = \frac{p_2-p_1}{p_1} = \frac{60-x}{x}.$$

**Étape 3 — Vérifier sur un exemple.**
Pour $x = 40$, la formule donne $\frac{60-40}{40} = \frac{20}{40} = 0{,}5$, soit une hausse relative de $50\,\%$ : en passant de $40\,\%$ à $60\,\%$, on gagne $20$ points, et $\frac{20}{40} = 0{,}5$. La formule est cohérente. On peut aussi écrire $t = \frac{60}{x} - 1$.

> **Conclusion.** Le taux d'évolution relatif est $\boxed{(60-x)/x}$.`,
    r`**Étape 1 — Calculer la proportion en 2021.**
Une baisse de $10\,\%$ en relatif correspond à un coefficient multiplicateur de $1 - 0{,}10 = 0{,}90$ :
$$8 \times 0{,}90 = 7{,}2.$$
En 2021, la proportion vaut $7{,}2\,\%$.

**Étape 2 — Calculer la proportion en 2022.**
Une hausse de $10\,\%$ en relatif correspond à un coefficient de $1 + 0{,}10 = 1{,}10$ :
$$7{,}2 \times 1{,}10 = 7{,}92.$$
En 2022, la proportion vaut $7{,}92\,\%$.

**Étape 3 — Calculer la baisse en points de pourcentage.**
$$8 - 7{,}92 = 0{,}08.$$
La proportion n'est pas revenue à $8\,\%$ : elle a baissé de $0{,}08$ point de pourcentage entre 2020 et 2022, ce qui correspond à une baisse relative de $\frac{0{,}08}{8} = 1\,\%$.

> **Conclusion.** La proportion a baissé de $\boxed{0.08}$ point de pourcentage entre 2020 et 2022.`,
    r`**Étape 1 — Calculer les écarts en points.**
Lycée A : $69 - 60 = 9$ points. Lycée B : $84 - 75 = 9$ points. Les deux taux ont donc augmenté de $9$ points de pourcentage : A est vraie.

**Étape 2 — Calculer les évolutions relatives.**
Lycée A : $\frac{69-60}{60} = \frac{9}{60} = 0{,}15 = 15\,\%$. Lycée B : $\frac{84-75}{75} = \frac{9}{75} = 0{,}12 = 12\,\%$. C et D sont vraies.

**Étape 3 — Réfuter B.**
Les deux hausses relatives valent $15\,\%$ et $12\,\%$, et non $9\,\%$ : B confond points de pourcentage et pour cent relatif. Les affirmations vraies sont A, C et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Les deux taux ont augmenté de $9$ points de pourcentage. », la proposition C : « La hausse relative du lycée A est de $15\,\%$. » et la proposition D : « La hausse relative du lycée B est de $12\,\%$. ».`,
    r`**Étape 1 — Traduire l'énoncé en équation.**
Notons $p$ la proportion en 2019, exprimée en pourcentage. La hausse de $6$ points donne une proportion finale $p + 6$. L'augmentation relative de $25\,\%$ signifie que l'écart de $6$ points représente $25\,\%$ de la proportion initiale :
$$0{,}25 \times p = 6.$$

**Étape 2 — Résoudre l'équation.**
$$p = \frac{6}{0{,}25} = 6 \times 4 = 24.$$
La proportion initiale était donc de $24\,\%$.

**Étape 3 — Vérifier.**
En 2019 : $24\,\%$. En 2022 : $24 + 6 = 30\,\%$. La hausse relative vaut $\frac{30-24}{24} = \frac{6}{24} = 0{,}25 = 25\,\%$, ce qui correspond bien à l'énoncé.

> **Conclusion.** La proportion de salariés en télétravail en 2019 était de $\boxed{24}$ %.`,
    r`**Étape 1 — Exprimer la proportion après la hausse en points.**
La proportion initiale est $p\,\%$ (avec $0 \le p \le 90$ pour que $p+10 \le 100$). Après une hausse de $10$ points de pourcentage, elle vaut $(p + 10)\,\%$.

**Étape 2 — Appliquer la baisse relative de $10\,\%$.**
Une baisse de $10\,\%$ en relatif revient à multiplier par $1 - 0{,}10 = 0{,}90$. La proportion finale est donc
$$0{,}90 \times (p + 10) \quad\text{(en pourcentage)}.$$

**Étape 3 — Traduire le retour à la valeur initiale.**
La proportion finale est égale à $p$, donc
$$0{,}90(p + 10) = p \iff 0{,}90p + 9 = p \iff 9 = 0{,}10p \iff p = 90.$$

**Étape 4 — Vérifier.**
Pour $p = 90$ : $90\,\%$ augmente de $10$ points et devient $100\,\%$, puis baisse de $10\,\%$ en relatif : $100 \times 0{,}90 = 90\,\%$. On retrouve bien la proportion initiale.

> **Conclusion.** La proportion initiale est $p = \boxed{90}$ %.`,
    r`**Étape 1 — Modéliser la baisse par un coefficient multiplicateur.**
Baisser de $20\,\%$ en relatif revient à multiplier la proportion par
$$1 - 0{,}20 = 0{,}80.$$
Si la proportion initiale vaut $p$, la proportion après baisse vaut $0{,}80\,p$.

**Étape 2 — Chercher le coefficient de la hausse inverse.**
Pour retrouver $p$ à partir de $0{,}80\,p$, il faut multiplier par le coefficient $CM$ tel que $0{,}80 \times CM = 1$, soit
$$CM = \frac{1}{0{,}80} = 1{,}25.$$

**Étape 3 — En déduire le pourcentage relatif.**
Le taux d'évolution cherché est $CM - 1 = 0{,}25$, soit une hausse de $25\,\%$. On vérifie que $0{,}80 \times 1{,}25 = 1$. La proposition C est correcte ; $20\,\%$ viendrait d'une fausse symétrie « baisse de 20, hausse de 20 ».

> **Conclusion.** La bonne réponse est la proposition C : « $25\,\%$ ».`,
    r`**Étape 1 — Calculer la variation en points de pourcentage.**
$$3{,}2 - 2{,}5 = 0{,}7.$$
La part a augmenté de $0{,}7$ point de pourcentage : A est vraie.

**Étape 2 — Calculer le taux d'évolution relatif entre 2020 et 2023.**
$$t = \frac{3{,}2-2{,}5}{2{,}5} = \frac{0{,}7}{2{,}5} = 0{,}28 = 28\,\%.$$
C est vraie ; B confond $0{,}7$ point avec $0{,}7\,\%$ relatif et est fausse.

**Étape 3 — Tester l'annonce sur l'année suivante.**
Si la part augmente encore de $0{,}7$ point, elle passe de $3{,}2\,\%$ à $3{,}9\,\%$. La nouvelle hausse relative vaut alors $\frac{0{,}7}{3{,}2} = 0{,}21875 = 21{,}875\,\%$, et non $28\,\%$, car la référence est désormais $3{,}2\,\%$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La part a augmenté de $0{,}7$ point de pourcentage. » et la proposition C : « Le taux d'évolution relatif de cette part est de $28\,\%$. ».`,
    r`**Étape 1 — Calculer le taux de chômage fin 2020.**
Une hausse de $2$ points de pourcentage donne
$$8 + 2 = 10,$$
soit un taux de chômage de $10\,\%$ fin 2020.

**Étape 2 — Appliquer les deux baisses relatives.**
Une baisse de $10\,\%$ en relatif correspond à un coefficient multiplicateur de $1 - 0{,}10 = 0{,}90$. Fin 2021 : $10 \times 0{,}90 = 9\,\%$. Fin 2022 : $9 \times 0{,}90 = 8{,}1\,\%$.

**Étape 3 — Calculer l'écart en points entre le début 2020 et la fin 2022.**
$$8{,}1 - 8 = 0{,}1.$$
Le taux de chômage a donc augmenté de $0{,}1$ point de pourcentage sur la période (soit une hausse relative de $\frac{0{,}1}{8} = 1{,}25\,\%$). Les deux baisses de $10\,\%$ ne compensent pas la hausse de $2$ points, car elles s'appliquent à des valeurs de référence différentes.

> **Conclusion.** Le taux de chômage a augmenté de $\boxed{0.1}$ point de pourcentage entre le début 2020 et la fin 2022.`,
  ],
  "2nde-pourcentages-p3-s1": [
    r`**Étape 1 — Comparer les variations absolues.**
L'article A augmente de $16$ € et l'article B de $45$ €. Comme $45 > 16$, c'est l'article B qui augmente le plus en valeur absolue.

**Étape 2 — Calculer les taux d'évolution.**
Pour chaque article, on divise la variation absolue par le prix de départ :
$$t_A = \frac{16}{80} = 0{,}2 = 20\,\%, \qquad t_B = \frac{45}{500} = 0{,}09 = 9\,\%.$$
Comme $20\,\% > 9\,\%$, c'est l'article A qui augmente le plus en pourcentage.

**Étape 3 — Éliminer les autres propositions.**
A et D affirment que B augmente le plus en pourcentage : c'est faux. B inverse les deux conclusions : c'est faux aussi. Seule C est exacte.

> **Conclusion.** La bonne réponse est la proposition C : « B augmente le plus en valeur absolue, mais A le plus en pourcentage. »`,
    r`**Étape 1 — Identifier la variation absolue et la valeur de départ.**
L'abonnement coûtait $150$ € et augmente de $18$ €. La variation absolue vaut donc $+18$ € pour une valeur de départ de $150$ €.

**Étape 2 — Appliquer la formule du taux d'évolution.**
Le taux d'évolution est la variation absolue divisée par la valeur de départ :
$$t = \frac{V_1 - V_0}{V_0} = \frac{18}{150} = 0{,}12.$$

**Étape 3 — Convertir en pourcentage et vérifier.**
Multiplier par $100$ donne $t = 12\,\%$. On vérifie que $150 \times 1{,}12 = 168 = 150 + 18$.

> **Conclusion.** Le taux d'évolution de l'abonnement est $\boxed{12}$ %.`,
    r`**Étape 1 — Rappeler le critère de lecture.**
Un coefficient multiplicateur global $CM$ se compare à $1$ : si $CM > 1$, la grandeur augmente globalement ; si $CM < 1$, elle diminue ; si $CM = 1$, elle revient à sa valeur initiale.

**Étape 2 — Interpréter chaque coefficient.**
Pour la première évolution, $CM_1 = 1{,}15 > 1$ : c'est une hausse globale de $15\,\%$. Pour la seconde, $CM_2 = 0{,}92 < 1$ : c'est une baisse globale de $8\,\%$.

**Étape 3 — Éliminer les autres propositions.**
B et D sont fausses puisque les deux évolutions ne vont pas dans le même sens. C inverse les rôles : la hausse est la première, pas la seconde. Seule A est exacte.

> **Conclusion.** La bonne réponse est la proposition A : « La première est une hausse globale et la seconde une baisse globale. »`,
    r`**Étape 1 — Rappeler la règle de comparaison.**
Pour deux évolutions portant sur la même grandeur de départ, la plus forte est celle dont le coefficient multiplicateur global est le plus grand.

**Étape 2 — Comparer les coefficients.**
On a $CM_1 = 1{,}18$ pour le premier magasin et $CM_2 = 1{,}21$ pour le second. Comme $1{,}21 > 1{,}18$, le second magasin applique la multiplication la plus forte.

**Étape 3 — Vérifier sur un exemple.**
Pour un prix initial de $100$ €, le premier magasin affiche $100 \times 1{,}18 = 118$ € et le second $100 \times 1{,}21 = 121$ €. Le second obtient bien le prix final le plus élevé.

> **Conclusion.** Le magasin qui obtient le prix final le plus élevé est le second.`,
    r`**Étape 1 — Calculer le coefficient global de la commune A.**
Deux hausses successives de $10\,\%$ correspondent à
$$CM_A = 1{,}10 \times 1{,}10 = 1{,}21.$$
La population de A a donc augmenté de $21\,\%$.

**Étape 2 — Calculer le coefficient global de la commune B.**
Une hausse unique de $21\,\%$ correspond à $CM_B = 1 + 0{,}21 = 1{,}21$.

**Étape 3 — Comparer et éliminer les autres propositions.**
Comme $CM_A = CM_B = 1{,}21$, les deux populations ont augmenté dans la même proportion. A et C sont fausses car aucune n'a davantage augmenté que l'autre ; D est fausse car les coefficients permettent justement la comparaison.

> **Conclusion.** La bonne réponse est la proposition B : « Les deux populations ont augmenté dans exactement la même proportion. »`,
    r`**Étape 1 — Traduire chaque évolution par un coefficient.**
La hausse de $8\,\%$ donne $CM_1 = 1 + 0{,}08 = 1{,}08$ et celle de $15\,\%$ donne $CM_2 = 1 + 0{,}15 = 1{,}15$.

**Étape 2 — Calculer le coefficient multiplicateur global.**
On multiplie les coefficients successifs :
$$CM_{\text{global}} = 1{,}08 \times 1{,}15 = 1{,}242.$$

**Étape 3 — Passer au taux d'évolution global.**
Le taux global est $t = CM_{\text{global}} - 1 = 1{,}242 - 1 = 0{,}242$, soit $24{,}2\,\%$. On vérifie que $100 \times 1{,}08 \times 1{,}15 = 124{,}2$.

> **Conclusion.** Le taux d'évolution global de la population est $\boxed{24{,}2}$ %.`,
    r`**Étape 1 — Coefficient global de l'évolution 1.**
Chaque hausse est une multiplication : $15\,\%$ donne $1{,}15$ et $10\,\%$ donne $1{,}10$, donc
$$CM_1 = 1{,}15 \times 1{,}10 = 1{,}265.$$
L'affirmation A est vraie.

**Étape 2 — Coefficient global de l'évolution 2.**
Une hausse unique de $25\,\%$ donne $CM_2 = 1 + 0{,}25 = 1{,}25$. L'affirmation B est vraie.

**Étape 3 — Comparer les prix finaux.**
Comme $1{,}265 > 1{,}25$, le prix obtenu par l'évolution 1 est plus élevé que celui obtenu par l'évolution 2. Donc D est vraie et C est fausse. Les affirmations vraies sont A, B et D.

> **Conclusion.** Les bonnes réponses sont la proposition A : « L'évolution 1 a pour coefficient multiplicateur global $1{,}265$. », la proposition B : « L'évolution 2 a pour coefficient multiplicateur global $1{,}25$. » et la proposition D : « L'évolution 1 conduit au prix final le plus élevé. ».`,
    r`**Étape 1 — Comprendre ce que mesure une variation absolue.**
Une variation absolue de $+30$ € ou de $+45$ € est une différence de prix. Elle ne tient pas compte du prix de départ de l'article.

**Étape 2 — Donner un contre-exemple.**
Imaginons que le premier article coûte $100$ € : son taux d'évolution est $\frac{30}{100} = 30\,\%$. Si le second article coûte $900$ €, son taux est $\frac{45}{900} = 5\,\%$. Le premier a alors un taux bien plus grand que le second, malgré une hausse en euros plus petite.

**Étape 3 — Conclure.**
Comme le taux d'évolution dépend aussi de la valeur de départ, on ne peut pas conclure à partir des seules variations absolues. L'affirmation est donc fausse.

> **Conclusion.** Il faut répondre « faux » : une variation absolue plus petite ne donne pas nécessairement un taux d'évolution plus petit.`,
    r`**Étape 1 — Calculer le coefficient global de chaque offre.**
Offre A : $1{,}30 \times 0{,}90 = 1{,}17$, soit une hausse de $17\,\%$.
Offre B : $1{,}12 \times 1{,}12 = 1{,}2544$, soit une hausse de $25{,}44\,\%$.
Offre C : $1{,}25 \times 0{,}98 = 1{,}225$, soit une hausse de $22{,}5\,\%$.

**Étape 2 — Comparer les coefficients globaux.**
On a $1{,}2544 > 1{,}225 > 1{,}17$. L'offre la plus avantageuse est donc l'offre B.

**Étape 3 — Donner le taux global de la meilleure offre.**
Pour l'offre B, le taux d'évolution global vaut $1{,}2544 - 1 = 0{,}2544$, soit $25{,}44\,\%$.

> **Conclusion.** Le taux d'évolution global de l'offre la plus avantageuse est $\boxed{25{,}44}$ %.`,
    r`**Étape 1 — Calculer le coefficient global de l'entreprise A.**
L'entreprise A subit une hausse de $20\,\%$ puis une baisse de $10\,\%$ :
$$CM_A = 1{,}20 \times 0{,}90 = 1{,}08.$$
Son chiffre d'affaires a donc augmenté de $8\,\%$ entre 2023 et 2025.

**Étape 2 — Calculer le coefficient global de l'entreprise B.**
L'entreprise B augmente de $8\,\%$ : $CM_B = 1 + 0{,}08 = 1{,}08$. Les deux entreprises ont donc la même progression relative, soit $8\,\%$.

**Étape 3 — Éliminer les autres propositions et vérifier.**
A et B sont fausses puisque les taux sont égaux. C est fausse : les taux d'évolution sont sans unité et se comparent directement, même si les valeurs de départ diffèrent. En valeurs absolues, A passe de $200\,000$ € à $216\,000$ € et B de $150\,000$ € à $162\,000$ €, ce qui confirme D.

> **Conclusion.** La bonne réponse est la proposition D : « Les deux entreprises ont connu la même progression relative, soit $8\,\%$. »`,
    r`**Étape 1 — Comparer des variations absolues.**
Deux variations absolues peuvent être comparées directement si elles sont exprimées dans la même unité, par exemple en euros. L'affirmation A est vraie.

**Étape 2 — Comparer des taux d'évolution.**
Un taux d'évolution est le quotient de la variation absolue par la valeur de départ : c'est un nombre sans unité, qui peut se comparer directement. L'affirmation B est vraie.

**Étape 3 — Comparer des successions d'évolutions.**
Pour deux suites d'évolutions, on compare les coefficients multiplicateurs globaux $CM = 1 + t$ : le plus grand correspond à la plus forte évolution globale. C est vraie. En revanche, une variation absolue plus grande ne donne pas toujours un taux plus grand, car tout dépend de la valeur de départ : D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « On peut comparer les variations absolues lorsqu'elles sont exprimées dans la même unité. », la proposition B : « On peut comparer les taux d'évolution, qui sont des nombres sans unité. » et la proposition C : « Pour comparer deux successions d'évolutions, on peut comparer les coefficients multiplicateurs globaux. ».`,
    r`**Étape 1 — Retrouver le prix initial de l'article A.**
Une hausse de $18$ € représente $12\,\%$ du prix initial $P_A$, donc
$$P_A = \frac{18}{0{,}12} = 150.$$
L'article A coûtait $150$ €.

**Étape 2 — Retrouver le prix initial de l'article B.**
De même, $21$ € représentent $7\,\%$ du prix initial $P_B$ :
$$P_B = \frac{21}{0{,}07} = 300.$$
L'article B coûtait $300$ €.

**Étape 3 — Comparer et vérifier.**
Comme $300 > 150$, l'article le plus cher avant la hausse est l'article B, et son prix initial est $300$ €. On vérifie : $150 \times 0{,}12 = 18$ et $300 \times 0{,}07 = 21$.

> **Conclusion.** Le prix initial de l'article le plus cher est $\boxed{300}$ €.`,
    r`**Étape 1 — Traduire la première succession.**
Une hausse de $25\,\%$ correspond à $1{,}25$. Si la baisse est de $t\,\%$, son coefficient est $1 - \frac{t}{100}$. Le coefficient global est donc
$$CM_1 = 1{,}25\left(1 - \frac{t}{100}\right).$$

**Étape 2 — Traduire la seconde évolution.**
Une hausse unique de $10\,\%$ correspond à $CM_2 = 1 + 0{,}10 = 1{,}10$.

**Étape 3 — Résoudre l'équation.**
Pour que les deux prix finaux soient égaux, on impose $CM_1 = CM_2$ :
$$1{,}25\left(1 - \frac{t}{100}\right) = 1{,}10 \iff 1 - \frac{t}{100} = \frac{1{,}10}{1{,}25} = 0{,}88.$$
Donc $\frac{t}{100} = 0{,}12$, soit $t = 12$.

**Étape 4 — Vérifier.**
$1{,}25 \times 0{,}88 = 1{,}10$ : les deux évolutions globales sont bien identiques.

> **Conclusion.** La valeur cherchée est $\boxed{12}$ %.`,
    r`**Étape 1 — Coefficient global du placement A.**
$$CM_A = 1{,}08 \times 1{,}08 = 1{,}1664,$$
soit un taux global de $16{,}64\,\%$.

**Étape 2 — Coefficients globaux des placements B et C.**
$$CM_B = 1{,}15 \times 1{,}01 = 1{,}1615, \qquad CM_C = 1{,}10 \times 1{,}06 = 1{,}166.$$
Soit $16{,}15\,\%$ pour B et $16{,}6\,\%$ pour C.

**Étape 3 — Comparer les placements.**
On a $1{,}1664 > 1{,}166 > 1{,}1615$. Le placement le plus rentable est donc A, avec un taux d'évolution global de $16{,}64\,\%$. Attention, C est très proche de A : il faut calculer les trois coefficients pour trancher.

> **Conclusion.** Le taux d'évolution global du placement le plus rentable est $\boxed{16{,}64}$ %.`,
    r`**Étape 1 — Calculer le coefficient global de M. Martin.**
M. Martin subit une hausse de $30\,\%$ puis une baisse de $15\,\%$ :
$$CM_M = 1{,}30 \times 0{,}85 = 1{,}105.$$
Son action a progressé de $10{,}5\,\%$.

**Étape 2 — Calculer le coefficient global de Mme Petit.**
Mme Petit subit une baisse de $10\,\%$ puis une hausse de $20\,\%$ :
$$CM_P = 0{,}90 \times 1{,}20 = 1{,}08.$$
Son action a progressé de $8\,\%$.

**Étape 3 — Comparer et éliminer les autres propositions.**
Comme $1{,}105 > 1{,}08$, M. Martin obtient le meilleur résultat, avec une hausse globale de $10{,}5\,\%$ et non $15\,\%$. A et C sont donc fausses, D aussi (le taux global n'est pas $15\,\%$). Seule B est exacte.

> **Conclusion.** La bonne réponse est la proposition B : « M. Martin obtient le meilleur résultat, avec une hausse globale de $10{,}5\,\%$. »`,
    r`**Étape 1 — Coefficient global de l'aîné.**
L'aîné subit une hausse de $18\,\%$ puis une baisse de $6\,\%$ :
$$CM_1 = 1{,}18 \times 0{,}94 = 1{,}1092.$$
L'affirmation A est vraie.

**Étape 2 — Coefficient global du cadet.**
Le cadet subit deux hausses successives de $6\,\%$ :
$$CM_2 = 1{,}06 \times 1{,}06 = 1{,}1236.$$

**Étape 3 — Comparer les sommes finales.**
Comme $1{,}1236 > 1{,}1092$, le cadet obtient la plus grande somme finale : B est vraie et C est fausse. Pour $2\,000$ € placés, l'aîné obtient $2\,000 \times 1{,}1092 = 2\,218{,}40$ € et le cadet $2\,000 \times 1{,}1236 = 2\,247{,}20$ €. L'écart vaut $2\,247{,}20 - 2\,218{,}40 = 28{,}80$ € : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Le coefficient multiplicateur global de l'aîné vaut $1{,}1092$. », la proposition B : « Le cadet obtient la plus grande somme finale. » et la proposition D : « L'écart entre les deux sommes finales est de $28{,}80$ €. ».`,
    r`**Étape 1 — Traduire les deux placements.**
Le placement à $5\,\%$ par an est multiplié par $1{,}05$ chaque année : au bout de $n$ années, son coefficient est $1{,}05^n$. Le placement à hausse unique de $20\,\%$ a pour coefficient $1{,}20$.

**Étape 2 — Calculer les puissances successives de $1{,}05$.**
$$1{,}05^2 = 1{,}1025, \qquad 1{,}05^3 = 1{,}157625, \qquad 1{,}05^4 = 1{,}21550625.$$
On observe que $1{,}05^3 < 1{,}20$ mais que $1{,}05^4 > 1{,}20$ : au bout de $3$ ans, le premier placement reste en dessous du second.

**Étape 3 — Conclure.**
Le placement à $5\,\%$ par an dépasse donc pour la première fois la hausse unique de $20\,\%$ au bout de $4$ années.

> **Conclusion.** Le premier placement dépasse le second pour la première fois au bout de $\boxed{4}$ années.`,
    r`**Étape 1 — Traduire la hausse.**
Une hausse de $x\,\%$ correspond au coefficient multiplicateur $1 + \frac{x}{100}$.

**Étape 2 — Traduire la baisse.**
Une baisse de $x\,\%$ correspond au coefficient multiplicateur $1 - \frac{x}{100}$.

**Étape 3 — Multiplier et développer.**
Le coefficient global est le produit des deux coefficients :
$$CM(x) = \left(1 + \frac{x}{100}\right)\left(1 - \frac{x}{100}\right) = 1 - \left(\frac{x}{100}\right)^2 = 1 - \frac{x^2}{10\,000}.$$
On reconnaît l'identité $(a+b)(a-b) = a^2 - b^2$ avec $a = 1$ et $b = \frac{x}{100}$.

**Étape 4 — Interpréter.**
Pour tout $x > 0$, on a $CM(x) < 1$ : une hausse et une baisse du même pourcentage ne se compensent pas, elles donnent toujours une baisse globale.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{1-\dfrac{x^2}{10\,000}}$, soit $CM(x)=1-x^2/10000$.`,
    r`**Étape 1 — Chiffre d'affaires de l'entreprise A en 2025.**
Entre 2023 et 2025, le chiffre d'affaires de A est multiplié par
$$CM_A = 1{,}12 \times 0{,}95 = 1{,}064.$$
Son taux d'évolution global est donc de $+6{,}4\,\%$, et son chiffre d'affaires en 2025 vaut
$$250\,000 \times 1{,}064 = 266\,000.$$

**Étape 2 — Chiffre d'affaires de l'entreprise B en 2025.**
Deux hausses de $4\,\%$ donnent
$$CM_B = 1{,}04 \times 1{,}04 = 1{,}0816.$$
Le taux global de B est $+8{,}16\,\%$ et son chiffre d'affaires en 2025 vaut
$$280\,000 \times 1{,}0816 = 302\,848.$$

**Étape 3 — Comparer les taux globaux.**
Comme $1{,}0816 > 1{,}064$, soit $8{,}16\,\% > 6{,}4\,\%$, c'est l'entreprise B qui a connu la plus forte progression relative entre 2023 et 2025.

**Étape 4 — Calculer l'écart en euros.**
$$302\,848 - 266\,000 = 36\,848.$$

> **Conclusion.** L'écart entre les chiffres d'affaires des deux entreprises en 2025 est de $\boxed{36848}$ €.`,
    r`**Étape 1 — Prix payé avec la formule A.**
La formule A enchaîne deux remises de $15\,\%$ et $5\,\%$, de coefficients respectifs $0{,}85$ et $0{,}95$ :
$$CM_A = 0{,}85 \times 0{,}95 = 0{,}8075, \qquad 800 \times 0{,}8075 = 646.$$
Avec la formule A, l'ordinateur coûte $646$ €.

**Étape 2 — Prix payé avec la formule B.**
La remise unique de $20\,\%$ correspond à $CM_B = 0{,}80$ :
$$800 \times 0{,}80 = 640.$$
L'ordinateur coûte $640$ € avec la formule B.

**Étape 3 — Comparer les formules.**
Comme $640 < 646$, ou de façon équivalente $0{,}80 < 0{,}8075$, la formule B est la plus avantageuse pour l'acheteur.

**Étape 4 — Remise unique équivalente à la formule A.**
Le coefficient $0{,}8075$ correspond à une remise unique $t$ telle que $1 - t = 0{,}8075$, donc $t = 0{,}1925 = 19{,}25\,\%$. On vérifie : $800 \times (1 - 0{,}1925) = 646$.

> **Conclusion.** La remise unique donnant le même prix final que la formule A est de $\boxed{19{,}25}$ %.`,
  ],
  "2nde-pourcentages-p3-s2": [
    r`**Étape 1 — Identifier la valeur de référence et la valeur étudiée.**
La valeur de référence est celle de 2019 : $V_{\text{réf}} = 25\,000$. La valeur étudiée est celle de 2023 : $V = 27\,500$. L'indice se calcule par
$$I = 100 \times \frac{V}{V_{\text{réf}}}.$$

**Étape 2 — Effectuer le calcul.**
On a $\dfrac{27\,500}{25\,000} = 1{,}1$, donc
$$I = 100 \times 1{,}1 = 110.$$

**Étape 3 — Interpréter.**
L'indice vaut $110$, ce qui signifie que la population de 2023 représente $110\,\%$ de celle de 2019, soit une hausse de $10\,\%$.

> **Conclusion.** L'indice de la population en 2023 est $\boxed{110}$.`,
    r`**Étape 1 — Traduire l'indice en coefficient multiplicateur.**
L'année de référence 2015 a pour indice $100$. Entre 2015 et 2023, le coefficient multiplicateur est
$$CM = \frac{I_{2023}}{I_{2015}} = \frac{118}{100} = 1{,}18.$$

**Étape 2 — En déduire le taux d'évolution.**
Le taux d'évolution vaut $t = 1{,}18 - 1 = 0{,}18$, soit une hausse de $18\,\%$. La proposition A est donc vraie.

**Étape 3 — Éliminer les autres propositions.**
B est fausse : la grandeur est multipliée par $1{,}18$, et non par $118$. C est fausse : l'indice $118$ correspond à $+18\,\%$, pas à $+118\,\%$. D est fausse : comme $118 > 100$, il s'agit d'une hausse et non d'une baisse.

> **Conclusion.** La bonne réponse est la proposition A : « Le prix a augmenté de $18\,\%$ entre 2015 et 2023. »`,
    r`**Étape 1 — Appliquer la formule du taux d'évolution.**
Entre 2020 et 2023, le coefficient multiplicateur est le rapport des indices :
$$CM = \frac{I_{2023}}{I_{2020}} = \frac{119}{140}.$$

**Étape 2 — Calculer le coefficient puis le taux.**
On a $119 \div 140 = 0{,}85$, donc $CM = 0{,}85$, et
$$t = CM - 1 = 0{,}85 - 1 = -0{,}15.$$

**Étape 3 — Exprimer en pourcentage et vérifier.**
Le taux vaut $-0{,}15 \times 100 = -15\,\%$, soit une baisse de $15\,\%$. On vérifie que $140 \times 0{,}85 = 119$. Attention au piège : $119 - 140 = -21$ donnerait une baisse de $21$ points d'indice, et non de $21\,\%$.

> **Conclusion.** Le taux d'évolution entre 2020 et 2023 est $\boxed{-15}$ %.`,
    r`**Étape 1 — Relier indice et coefficient multiplicateur.**
Pour une base 100 en 2016, l'indice en 2024 vaut
$$I_{2024} = 100 \times \frac{V_{2024}}{V_{2016}}.$$
Comme $I_{2024} = 135$, on a $100 \times \dfrac{V_{2024}}{V_{2016}} = 135$.

**Étape 2 — Isoler le coefficient multiplicateur.**
On en déduit
$$\frac{V_{2024}}{V_{2016}} = \frac{135}{100} = 1{,}35.$$
Le prix de 2024 s'obtient donc en multipliant celui de 2016 par $1{,}35$.

**Étape 3 — Écarter les distracteurs.**
A donne $0{,}35$, qui est seulement la hausse et non le coefficient. C donne $1{,}135$ : l'indice $135$ ne se lit pas comme $1{,}135$. D donne $135$ : c'est la valeur de l'indice, pas le coefficient multiplicateur.

> **Conclusion.** La bonne réponse est la proposition B : « $1{,}35$ ».`,
    r`**Étape 1 — Traduire l'indice en coefficient multiplicateur.**
L'indice base 100 en 2019 vaut $115$ en 2022, donc
$$CM = \frac{I_{2022}}{I_{2019}} = \frac{115}{100} = 1{,}15.$$
Le chiffre d'affaires a donc été multiplié par $1{,}15$ entre 2019 et 2022.

**Étape 2 — Calculer le chiffre d'affaires de 2022.**
Le chiffre d'affaires de 2019 est $V_{2019} = 48\,000$ €, donc
$$V_{2022} = 48\,000 \times 1{,}15 = 55\,200.$$

**Étape 3 — Vérifier.**
On contrôle l'indice : $100 \times \dfrac{55\,200}{48\,000} = 100 \times 1{,}15 = 115$. Le résultat est cohérent.

> **Conclusion.** Le chiffre d'affaires en 2022 est $\boxed{55200}$ €.`,
    r`**Étape 1 — Écrire la relation entre indice et valeurs.**
L'indice base 100 en 2020 est défini par
$$I_{2023} = 100 \times \frac{V_{2023}}{V_{2020}}.$$
On sait que $I_{2023} = 130$ et que $V_{2023} = 65$ €.

**Étape 2 — Résoudre pour trouver le prix de 2020.**
On a $100 \times \dfrac{65}{V_{2020}} = 130$, soit $\dfrac{65}{V_{2020}} = 1{,}3$, d'où
$$V_{2020} = \frac{65}{1{,}3} = 50.$$
Le prix en 2020 était donc de $50$ €.

**Étape 3 — Vérifier et éliminer les distracteurs.**
$50 \times 1{,}3 = 65$ : le résultat est cohérent. B donne $84{,}5 = 65 \times 1{,}3$, on a multiplié au lieu de diviser. C donne $52 = 65 \times 0{,}8$, ce qui correspond à une baisse. A correspond à $65 - 20$, soustraction qui ne traduit pas la relation entre indice et valeur.

> **Conclusion.** La bonne réponse est la proposition D : « $50$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur de la hausse.**
Une hausse de $10\,\%$ correspond au coefficient multiplicateur
$$CM = 1 + \frac{10}{100} = 1{,}10.$$

**Étape 2 — Appliquer cette hausse à l'indice de 2021.**
En 2021, l'indice vaut $130$. Une hausse de $10\,\%$ de la grandeur multiplie aussi son indice par $1{,}10$ :
$$I_{2023} = 130 \times 1{,}10 = 143.$$

**Étape 3 — Écarter les distracteurs.**
A ($140$) additionne $10$ points d'indice au lieu de multiplier par $1{,}10$. B ($118{,}2$) divise par $1{,}10$ au lieu de multiplier. D ($157{,}3$) applique deux hausses de $10\,\%$ ($130 \times 1{,}21$). Seule la proposition C convient.

> **Conclusion.** La bonne réponse est la proposition C : « $143$ ».`,
    r`**Étape 1 — Étudier la période 2018–2019.**
Entre 2018 et 2019, le coefficient multiplicateur vaut
$$CM = \frac{I_{2019}}{I_{2018}} = \frac{120}{150} = 0{,}80.$$
Le taux est $0{,}80 - 1 = -0{,}20$, soit une baisse de $20\,\%$ : B est vraie, A est fausse (on ne soustrait pas les indices).

**Étape 2 — Étudier la période 2017–2018.**
$CM = \dfrac{150}{100} = 1{,}5$, donc $t = 0{,}5$, soit une hausse de $50\,\%$ : C est vraie.

**Étape 3 — Étudier la période 2017–2019.**
$CM = \dfrac{120}{100} = 1{,}2$, donc $t = 0{,}2$, soit une hausse de $20\,\%$ : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Entre 2018 et 2019, la grandeur a baissé de $20\,\%$. », la proposition C : « Entre 2017 et 2018, la grandeur a augmenté de $50\,\%$. » et la proposition D : « Entre 2017 et 2019, la grandeur a augmenté de $20\,\%$. »`,
    r`**Étape 1 — Traduire chaque indice en coefficient multiplicateur.**
De 2018 à 2019, l'indice base 100 en 2018 passe de $100$ à $120$ :
$$CM_1 = \frac{120}{100} = 1{,}20.$$
De 2019 à 2021, l'indice base 100 en 2019 passe de $100$ à $115$ :
$$CM_2 = \frac{115}{100} = 1{,}15.$$

**Étape 2 — Composer les deux évolutions.**
Les indices se composent par multiplication des rapports :
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}20 \times 1{,}15 = 1{,}38.$$
Le taux global est $t = 1{,}38 - 1 = 0{,}38$, soit $+38\,\%$.

**Étape 3 — Écarter les distracteurs.**
A ($+35\,\%$) additionne les taux. B ($+15\,\%$) oublie la première période. C ($138\,\%$) confond le coefficient $1{,}38$ avec un pourcentage. D est correcte.

> **Conclusion.** La bonne réponse est la proposition D : « $+38\,\%$ ».`,
    r`**Étape 1 — Traduire la période 2019–2021.**
L'indice base 100 en 2019 vaut $125$ en 2021, donc
$$CM_{2019 \to 2021} = \frac{125}{100} = 1{,}25.$$
La grandeur a donc été multipliée par $1{,}25$ entre 2019 et 2021.

**Étape 2 — Traduire la période 2021–2023.**
Un taux d'évolution $x$ en décimal correspond au coefficient multiplicateur $1 + x$. Entre 2021 et 2023, la grandeur est donc multipliée par $1 + x$.

**Étape 3 — Composer et convertir en taux.**
Le coefficient multiplicateur global entre 2019 et 2023 vaut
$$CM_{\text{global}} = 1{,}25 \times (1 + x) = 1{,}25 + 1{,}25x.$$
Le taux d'évolution global est donc
$$t = CM_{\text{global}} - 1 = 0{,}25 + 1{,}25x.$$

**Étape 4 — Vérifier sur un exemple.**
Pour $x = 0$, la grandeur ne change pas après 2021 : $t = 0{,}25$, soit $+25\,\%$, ce qui correspond bien à l'indice $125$.

> **Conclusion.** Le taux d'évolution global entre 2019 et 2023 est $\boxed{0.25+1.25x}$.`,
    r`**Étape 1 — Calculer l'évolution de l'entreprise A.**
Pour A, les deux indices sont dans la même base (base 100 en 2018) :
$$CM_A = \frac{I_{2022}}{I_{2020}} = \frac{132}{120} = 1{,}10.$$
A a donc progressé de $10\,\%$ entre 2020 et 2022.

**Étape 2 — Calculer l'évolution de l'entreprise B.**
Pour B, la base est 2020 :
$$CM_B = \frac{110}{100} = 1{,}10.$$
B a donc aussi progressé de $10\,\%$ entre 2020 et 2022.

**Étape 3 — Comparer et conclure.**
Les deux entreprises ont connu la même évolution relative : $+10\,\%$. Le fait que les indices n'aient pas la même base n'empêche pas de calculer chaque taux avec le rapport de deux indices d'une même série. C est correcte ; A, B et D sont fausses.

> **Conclusion.** La bonne réponse est la proposition C : « A et B ont progressé au même rythme, de $10\,\%$ chacune. »`,
    r`**Étape 1 — Calculer l'évolution des prix de l'alimentation.**
L'indice base 100 en 2019 de l'alimentation vaut $122$ en 2023, donc son coefficient multiplicateur entre 2019 et 2023 est
$$CM_A = \frac{122}{100} = 1{,}22,$$
soit un taux d'évolution de $+22\,\%$.

**Étape 2 — Calculer l'évolution des prix des transports.**
De 2019 à 2020, l'indice passe de $100$ à $110$ : $CM_1 = 1{,}10$. De 2020 à 2023, l'indice base 100 en 2020 passe de $100$ à $104$ : $CM_2 = 1{,}04$. Ainsi
$$CM_T = 1{,}10 \times 1{,}04 = 1{,}144,$$
soit un taux d'évolution de $+14{,}4\,\%$ entre 2019 et 2023.

**Étape 3 — Comparer les deux taux.**
La différence est $22 - 14{,}4 = 7{,}6$ points de pourcentage.

> **Conclusion.** Le taux d'évolution de l'alimentation dépasse celui des transports de $\boxed{7{,}6}$ points de pourcentage.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
L'indice passe de $100$ en 2018 à $121$ en 2020, donc
$$CM_{\text{global}} = \frac{121}{100} = 1{,}21.$$
La grandeur a donc été multipliée par $1{,}21$ en deux ans.

**Étape 2 — Utiliser l'égalité des deux taux annuels.**
Si le taux annuel est $t$, chaque année multiplie la grandeur par $1 + t$. Après deux années :
$$(1 + t)^2 = 1{,}21.$$
Comme $1 + t > 0$, on obtient
$$1 + t = \sqrt{1{,}21} = 1{,}1.$$

**Étape 3 — En déduire le pourcentage annuel.**
Ainsi $t = 1{,}1 - 1 = 0{,}1$, soit $10\,\%$. Vérification : $100 \times 1{,}1 = 110$, puis $110 \times 1{,}1 = 121$.

> **Conclusion.** Le pourcentage annuel d'augmentation est $\boxed{10}$ %.`,
    r`**Étape 1 — Analyser la baisse de 2020 à 2021.**
Entre 2020 et 2021, l'indice passe de $125$ à $100$ :
$$CM = \frac{100}{125} = 0{,}80.$$
Le taux est $0{,}80 - 1 = -0{,}20$, soit une baisse de $20\,\%$. A est vraie, B est fausse (une baisse de $25\,\%$ donnerait $125 \times 0{,}75 = 93{,}75$).

**Étape 2 — Analyser le retour au niveau de 2020.**
Pour passer de l'indice $100$ à l'indice $125$, il faut multiplier par $1{,}25$, soit une hausse de $25\,\%$ : C est vraie.

**Étape 3 — Comparer les deux taux.**
La hausse de 2019 à 2020 vaut $+25\,\%$ et la baisse de 2020 à 2021 vaut $-20\,\%$. Ces taux ne sont pas opposés. Pourtant, $1{,}25 \times 0{,}80 = 1$ : la baisse de $20\,\%$ compense exactement la hausse de $25\,\%$. D est fausse.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Entre 2020 et 2021, la grandeur a baissé de $20\,\%$. » et la proposition C : « Pour retrouver son niveau de 2020, la grandeur devrait ensuite augmenter de $25\,\%$. ».`,
    r`**Étape 1 — Traduire les deux indices en rapports de valeurs.**
Dans la base 100 en 2019 :
$$100 \times \frac{V_{2023}}{V_{2019}} = 140, \quad\text{donc}\quad \frac{V_{2023}}{V_{2019}} = 1{,}40.$$
Dans la base 100 en 2021 :
$$100 \times \frac{V_{2023}}{V_{2021}} = 112, \quad\text{donc}\quad \frac{V_{2023}}{V_{2021}} = 1{,}12.$$

**Étape 2 — Calculer le rapport entre 2019 et 2021.**
On divise les deux rapports :
$$\frac{V_{2021}}{V_{2019}} = \frac{V_{2023}/V_{2019}}{V_{2023}/V_{2021}} = \frac{1{,}40}{1{,}12} = 1{,}25.$$

**Étape 3 — Revenir à l'indice demandé.**
L'indice de 2021 dans la base 100 en 2019 vaut
$$I_{2021} = 100 \times \frac{V_{2021}}{V_{2019}} = 100 \times 1{,}25 = 125.$$
Vérification : $1{,}25 \times 1{,}12 = 1{,}40$.

> **Conclusion.** L'indice de la grandeur en 2021 dans la base 100 en 2019 est $\boxed{125}$.`,
    r`**Étape 1 — Calculer le chiffre d'affaires par salarié en 2018.**
En 2018, l'entreprise réalise $300\,000$ € avec $100$ salariés, soit
$$\frac{300\,000}{100} = 3\,000 \text{ euros par salarié}.$$

**Étape 2 — Calculer le chiffre d'affaires par salarié en 2021.**
En 2021, elle réalise $360\,000$ € avec $80$ salariés, soit
$$\frac{360\,000}{80} = 4\,500 \text{ euros par salarié}.$$

**Étape 3 — Calculer l'indice base 100 en 2018.**
$$I_{2021} = 100 \times \frac{4\,500}{3\,000} = 100 \times 1{,}5 = 150.$$
On peut vérifier autrement : le chiffre d'affaires a pour indice $120$ et l'effectif a pour indice $80$, donc le rapport a pour indice $100 \times \dfrac{120}{80} = 150$.

> **Conclusion.** L'indice base 100 en 2018 du chiffre d'affaires par salarié en 2021 est $\boxed{150}$.`,
    r`**Étape 1 — Traduire les deux évolutions en coefficients multiplicateurs.**
Une hausse de $x\,\%$ correspond au coefficient $1 + \dfrac{x}{100}$ et une baisse de $x\,\%$ au coefficient $1 - \dfrac{x}{100}$. L'indice passe de $100$ à $96$, donc le coefficient multiplicateur global vaut
$$CM = \frac{96}{100} = 0{,}96.$$

**Étape 2 — Écrire l'équation.**
On a donc
$$\left(1 + \frac{x}{100}\right)\left(1 - \frac{x}{100}\right) = 0{,}96.$$
En utilisant $(a+b)(a-b) = a^2 - b^2$ :
$$1 - \frac{x^2}{10\,000} = 0{,}96, \quad\text{soit}\quad \frac{x^2}{10\,000} = 0{,}04.$$

**Étape 3 — Résoudre.**
Ainsi $x^2 = 0{,}04 \times 10\,000 = 400$. Comme $x > 0$, on obtient $x = \sqrt{400} = 20$.

**Étape 4 — Vérifier.**
$100 \times 1{,}2 = 120$, puis $120 \times 0{,}8 = 96$ : l'indice final est bien $96$.

> **Conclusion.** La valeur de $x$ est $\boxed{20}$.`,
    r`**Étape 1 — Traduire l'énoncé en équation.**
La première année, la grandeur est multipliée par $1 + \dfrac{t}{100}$ ; la seconde, par $1 + \dfrac{2t}{100}$. L'indice passant de $100$ à $132$, le coefficient global vaut $1{,}32$ :
$$\left(1 + \frac{t}{100}\right)\left(1 + \frac{2t}{100}\right) = 1{,}32.$$

**Étape 2 — Développer et poser une inconnue auxiliaire.**
Posons $u = \dfrac{t}{100}$. L'équation devient
$$(1 + u)(1 + 2u) = 1{,}32 \iff 1 + 3u + 2u^2 = 1{,}32 \iff 2u^2 + 3u - 0{,}32 = 0.$$

**Étape 3 — Résoudre l'équation du second degré.**
Le discriminant vaut
$$\Delta = 3^2 - 4 \times 2 \times (-0{,}32) = 9 + 2{,}56 = 11{,}56.$$
Comme $\sqrt{11{,}56} = 3{,}4$, les solutions sont
$$u_1 = \frac{-3 + 3{,}4}{4} = 0{,}1 \qquad\text{et}\qquad u_2 = \frac{-3 - 3{,}4}{4} = -1{,}6.$$
On rejette $u_2$ car $t$ doit être positif, donc $u = 0{,}1$ et $t = 100u = 10$.

**Étape 4 — Vérifier.**
Une hausse de $10\,\%$ suivie d'une hausse de $20\,\%$ donne $1{,}10 \times 1{,}20 = 1{,}32$, soit un indice $132$. Le résultat convient.

> **Conclusion.** La valeur de $t$ est $\boxed{10}$.`,
    r`**Étape 1 — Étudier le billet de train entre 2021 et 2023.**
$$CM_{\text{train}} = \frac{I_{2023}}{I_{2021}} = \frac{126}{120} = 1{,}05.$$
Le prix du billet de train a donc augmenté de $5\,\%$ : A est vraie.

**Étape 2 — Étudier le billet de train entre 2019 et 2023.**
$$CM = \frac{126}{100} = 1{,}26,$$
soit une hausse de $26\,\%$ : B est vraie.

**Étape 3 — Comparer avec le billet de bus entre 2021 et 2023.**
Pour le bus, $CM = \dfrac{105}{100} = 1{,}05$, soit $+5\,\%$. Train et bus augmentent donc au même rythme : C est fausse.

**Étape 4 — Étudier la période 2019–2023 pour le bus.**
L'indice du bus est en base 100 en 2021 : il ne donne aucune information sur les prix avant 2021. On ne peut donc pas connaître l'évolution du billet de bus entre 2019 et 2023 : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « Entre 2021 et 2023, le prix du billet de train a augmenté de $5\,\%$. », la proposition B : « Entre 2019 et 2023, le prix du billet de train a augmenté de $26\,\%$. » et la proposition D : « On ne peut pas connaître l'évolution du prix du billet de bus entre 2019 et 2023. »`,
    r`**Étape 1 — Calculer l'évolution de la recette entre 2021 et 2023.**
Les deux indices de la recette sont dans la base 100 en 2019 :
$$CM_{\text{recette}} = \frac{130}{125} = 1{,}04.$$
La recette a donc augmenté de $4\,\%$ entre 2021 et 2023.

**Étape 2 — Calculer l'évolution du nombre d'adhérents.**
Les deux indices du nombre d'adhérents sont dans la base 100 en 2021 :
$$CM_{\text{adhérents}} = \frac{104}{100} = 1{,}04.$$
Le nombre d'adhérents a donc augmenté de $4\,\%$ entre 2021 et 2023.

**Étape 3 — En déduire l'évolution de la recette par adhérent.**
La recette par adhérent est le quotient de la recette par le nombre d'adhérents. Son coefficient multiplicateur entre 2021 et 2023 vaut
$$\frac{1{,}04}{1{,}04} = 1.$$
La recette par adhérent est donc restée inchangée : elle n'a pas augmenté.

> **Conclusion.** La recette par adhérent n'a pas augmenté : la réponse est « non ».`,
  ],
  "2nde-pourcentages-p3-s3": [
    r`**Étape 1 — Identifier la valeur de référence.**
Le prix de départ $P$ est la valeur de référence. Une remise de $20\,\%$ se traduit par le coefficient multiplicateur $1 - 0{,}20 = 0{,}80$.

**Étape 2 — Écrire la relation.**
Le prix affiché vérifie $P \times 0{,}80 = 144$, donc
$$P = \frac{144}{0{,}80} = 180.$$

**Étape 3 — Vérifier.**
$180 \times 0{,}80 = 144$ €. Une remise de $20\,\%$ sur $180$ € donne bien $36$ € de remise et un prix de $144$ €.

> **Conclusion.** Le prix de départ était $\boxed{180}$ €.`,
    r`**Étape 1 — Traduire la TVA en coefficient.**
Ajouter une TVA de $20\,\%$ revient à multiplier le prix hors taxes par $1 + 0{,}20 = 1{,}20$.

**Étape 2 — Calculer le prix TTC.**
$$150 \times 1{,}20 = 180.$$
Le prix TTC est donc $180$ €.

**Étape 3 — Écarter les distracteurs.**
$170$ € correspond à une addition $150 + 20$ ; $120$ € à l'application du taux sur le prix lui-même ; $300$ € correspondrait au double. Le montant de la TVA est $180 - 150 = 30$ €.

> **Conclusion.** La bonne réponse est la proposition A : « $180$ € ».`,
    r`**Étape 1 — Poser la relation.**
Soit $P$ le prix initial. Une remise de $30\,\%$ correspond au coefficient $1 - 0{,}30 = 0{,}70$. Le prix final vérifie
$$P \times 0{,}70 = 56.$$

**Étape 2 — Résoudre.**
$$P = \frac{56}{0{,}70} = \frac{560}{7} = 80.$$

**Étape 3 — Vérifier.**
$80 \times 0{,}70 = 56$ €. La remise était de $24$ €, soit bien $30\,\%$ de $80$ €. On vérifie aussi l'ordre de grandeur : le prix initial doit être supérieur au prix remisé, ce qui est le cas.

> **Conclusion.** Le prix initial était $\boxed{80}$ €.`,
    r`**Étape 1 — Calculer le coefficient.**
Une remise de $30\,\%$ correspond à $1 - 0{,}30 = 0{,}70$.

**Étape 2 — Calculer le prix final.**
$$80 \times 0{,}70 = 56.$$
Le prix final est $56$ €, et non $50$ € (qui correspondrait à une remise de $30$ € en valeur absolue).

**Étape 3 — Conclure.**
L'affirmation est donc fausse : il faut bien passer par un coefficient multiplicateur et non soustraire $30$ au prix.

> **Conclusion.** L'affirmation est fausse : la réponse est « faux ».`,
    r`**Étape 1 — Traduire la TVA.**
La TVA de $20\,\%$ correspond au coefficient multiplicateur $1{,}20$.

**Étape 2 — Calculer le prix TTC.**
$$250 \times 1{,}20 = 300.$$
Le montant de la TVA est $300 - 250 = 50$ €, soit $20\,\%$ de $250$ €.

**Étape 3 — Écarter les distracteurs.**
$270$ € (addition $250 + 20$), $320$ € et $305$ € ne correspondent pas au calcul. Le prix TTC est bien $300$ €.

> **Conclusion.** La bonne réponse est la proposition B : « $300$ € ».`,
    r`**Étape 1 — Traduire la remise.**
Une remise de $30\,\%$ donne le coefficient $1 - 0{,}30 = 0{,}70$.

**Étape 2 — Retrouver le prix de départ.**
Si $P$ est le prix de départ, alors $P \times 0{,}70 = 126$, donc
$$P = \frac{126}{0{,}70} = 180.$$

**Étape 3 — Vérifier.**
$180 \times 0{,}70 = 126$ €. La remise vaut $54$ €, soit $30\,\%$ de $180$ €. Le prix de départ est logiquement supérieur au prix affiché après remise.

> **Conclusion.** Le prix de départ était $\boxed{180}$ €.`,
    r`**Étape 1 — Identifier le coefficient de TVA.**
Le prix TTC s'obtient en multipliant le prix hors taxes par $1{,}20$.

**Étape 2 — Retrouver le prix hors taxes.**
Si $HT$ est le prix hors taxes, alors $HT \times 1{,}20 = 180$, donc
$$HT = \frac{180}{1{,}20} = 150.$$

**Étape 3 — Vérifier.**
$150 \times 1{,}20 = 180$ €. La TVA représente $30$ €, soit $20\,\%$ de $150$ €.

> **Conclusion.** Le prix hors taxes est $\boxed{150}$ €.`,
    r`**Étape 1 — Analyser B et C.**
Une remise de $20\,\%$ puis une TVA de $20\,\%$ donnent $0{,}80 \times 1{,}20 = 0{,}96$ : B est vraie. L'ordre des multiplications n'importe pas : $0{,}80 \times 1{,}20 = 1{,}20 \times 0{,}80 = 0{,}96$, donc une hausse puis une baisse de $20\,\%$ donnent le même prix final qu'une baisse puis une hausse : C est vraie.

**Étape 2 — Réfuter A et D.**
A et D affirment qu'une hausse et une baisse de $20\,\%$ se compensent. Or $1{,}20 \times 0{,}80 = 0{,}96 \neq 1$ : le prix final est $0{,}96$ fois le prix initial, soit une baisse de $4\,\%$. A et D sont fausses.

**Étape 3 — Conclure.**
Seules B et C sont vraies.

> **Conclusion.** Les bonnes réponses sont la proposition B : « Appliquer une remise de $20\,\%$ puis une TVA de $20\,\%$ revient à multiplier le prix par $0{,}96$. » et la proposition C : « Une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ donne le même prix final qu'une baisse de $20\,\%$ suivie d'une hausse de $20\,\%$. ».`,
    r`**Étape 1 — Traduire la TVA.**
Le prix TTC est le prix hors taxes multiplié par $1{,}20$.

**Étape 2 — Diviser par le coefficient.**
Si $HT$ désigne le prix hors taxes,
$$HT = \frac{246}{1{,}20} = 205.$$

**Étape 3 — Vérifier et écarter.**
$205 \times 1{,}20 = 246$ €. $196{,}80$ € correspondrait à $246 \times 0{,}80$ (confusion entre remise et TVA), $200$ € et $225$ € ne vérifient pas la relation.

> **Conclusion.** La bonne réponse est la proposition C : « $205$ € ».`,
    r`**Étape 1 — Calculer la variation absolue.**
La baisse est de $80 - 60 = 20$ €.

**Étape 2 — Rapporter à la valeur de référence.**
La valeur de référence est le prix initial $80$ €. Le taux de remise est
$$t = \frac{20}{80} = 0{,}25.$$

**Étape 3 — Convertir en pourcentage.**
$t = 0{,}25$ correspond à une remise de $25\,\%$. Vérification : $80 \times 0{,}75 = 60$ €.

> **Conclusion.** Le pourcentage de remise est $\boxed{25}$ %.`,
    r`**Étape 1 — Composer les deux évolutions.**
La hausse de $20\,\%$ donne le coefficient $1{,}20$. La baisse de $20\,\%$ appliquée ensuite donne le coefficient $0{,}80$. Le coefficient global vaut
$$1{,}20 \times 0{,}80 = 0{,}96.$$

**Étape 2 — Interpréter.**
$t_{\text{global}} = 0{,}96 - 1 = -0{,}04$ : le prix final est inférieur de $4\,\%$ au prix initial.

**Étape 3 — Écarter les distracteurs.**
Le prix n'est pas inchangé car les taux ne s'additionnent pas ; la baisse de $20\,\%$ ou la hausse de $4\,\%$ ne correspondent pas au calcul. La bonne réponse est « inférieur de $4\,\%$ ».

> **Conclusion.** La bonne réponse est la proposition D : « inférieur de $4\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient global.**
Première remise de $10\,\%$ : coefficient $0{,}90$. Seconde remise de $20\,\%$ : coefficient $0{,}80$. Donc
$$CM_{\text{global}} = 0{,}90 \times 0{,}80 = 0{,}72.$$
La proposition C est vraie.

**Étape 2 — En déduire la remise globale.**
$t_{\text{global}} = 0{,}72 - 1 = -0{,}28$, soit une remise globale de $28\,\%$ : A est vraie, B est fausse.

**Étape 3 — Vérifier D.**
Une remise unique de $28\,\%$ sur le prix initial donne $0{,}72$ fois le prix initial, exactement comme les deux remises successives : D est vraie.

> **Conclusion.** Les bonnes réponses sont la proposition A : « La remise globale est de $28\,\%$. », la proposition C : « Le prix final est $0{,}72$ fois le prix initial. » et la proposition D : « Les deux remises donnent la même réduction qu'une remise unique de $28\,\%$ sur le prix initial. ».`,
    r`**Étape 1 — Appliquer la remise sur le prix HT.**
La remise de $15\,\%$ correspond au coefficient $0{,}85$. Le prix hors taxes remisé vaut
$$120 \times 0{,}85 = 102.$$

**Étape 2 — Ajouter la TVA.**
La TVA de $20\,\%$ s'applique au prix remisé : coefficient $1{,}20$. Le prix TTC vaut
$$102 \times 1{,}20 = 122{,}4.$$

**Étape 3 — Vérifier l'ordre des opérations.**
On peut aussi écrire $120 \times 0{,}85 \times 1{,}20 = 120 \times 1{,}02 = 122{,}4$ : le prix TTC a globalement augmenté de $2\,\%$ par rapport au prix HT initial.

> **Conclusion.** Le prix TTC est $\boxed{122.4}$ €.`,
    r`**Étape 1 — Traduire la hausse.**
Une hausse de $20\,\%$ correspond au coefficient $1{,}20$. Si $P$ est le prix initial, alors
$$P \times 1{,}20 = 90.$$

**Étape 2 — Diviser par le coefficient.**
$$P = \frac{90}{1{,}20} = 75.$$

**Étape 3 — Vérifier et écarter.**
$75 \times 1{,}20 = 90$ €. $70$ € ou $72$ € ne donnent pas $90$ après hausse ; $108$ € correspondrait à une multiplication par $1{,}20$ au lieu d'une division.

> **Conclusion.** La bonne réponse est la proposition C : « $75$ € ».`,
    r`**Étape 1 — Calculer le prix TTC remisé.**
Une remise de $10\,\%$ sur $200$ € TTC donne un prix TTC remisé de
$$200 \times 0{,}90 = 180.$$

**Étape 2 — Retrouver le prix HT remisé.**
La TVA est de $20\,\%$, donc le prix HT remisé vérifie $HT \times 1{,}20 = 180$, d'où
$$HT = \frac{180}{1{,}20} = 150.$$

**Étape 3 — Calculer la TVA.**
La TVA vaut $180 - 150 = 30$ €. On vérifie que $20\,\%$ de $150$ € font bien $30$ €.

> **Conclusion.** La bonne réponse est la proposition B : « $30$ € ».`,
    r`**Étape 1 — Traduire la remise.**
Une remise de $20\,\%$ sur le prix hors taxes correspond au coefficient $0{,}80$. Le prix hors taxes remisé est donc $0{,}80x$.

**Étape 2 — Appliquer la TVA.**
La TVA de $20\,\%$ multiplie ce prix par $1{,}20$. Le prix TTC vaut
$$0{,}80x \times 1{,}20 = 0{,}96x.$$

**Étape 3 — Interpréter.**
Le prix TTC final est $0{,}96$ fois le prix hors taxes initial : il a globalement baissé de $4\,\%$. La remise et la TVA ne se compensent pas.

> **Conclusion.** Le prix TTC est $\boxed{0.96x}$.`,
    r`**Étape 1 — Calculer le coefficient global.**
Première remise de $15\,\%$ : coefficient $0{,}85$. Deuxième remise de $10\,\%$ : coefficient $0{,}90$. Donc
$$CM_{\text{global}} = 0{,}85 \times 0{,}90 = 0{,}765.$$

**Étape 2 — Retrouver le prix initial.**
Si $P$ est le prix initial, alors $P \times 0{,}765 = 153$, donc
$$P = \frac{153}{0{,}765} = 200.$$

**Étape 3 — Vérifier.**
$200 \times 0{,}85 = 170$, puis $170 \times 0{,}90 = 153$. Le prix initial était bien $200$ €.

> **Conclusion.** Le prix initial était $\boxed{200}$ €.`,
    r`**Étape 1 — Calculer la remise en euros.**
Pour passer de $186$ € à $155$ €, la remise est de
$$186 - 155 = 31.$$

**Étape 2 — Rapport à la valeur de référence.**
La remise est un pourcentage du prix TTC initial $186$ € :
$$t = \frac{31}{186} = \frac{1}{6} \approx 0{,}166667.$$

**Étape 3 — Convertir et arrondir.**
$t \approx 16{,}6667\,\%$, soit $16{,}7\,\%$ arrondi au dixième. Vérification : $186 \times (1 - 0{,}167) \approx 155$ €.

> **Conclusion.** Le pourcentage de remise est d'environ $\boxed{16.7}$ %.`,
    r`**Étape 1 — Calculer le nouveau prix hors taxes.**
La hausse de $10\,\%$ donne le coefficient $1{,}10$ :
$$500 \times 1{,}10 = 550.$$

**Étape 2 — Appliquer le nouveau taux de TVA.**
Le taux passe à $10\,\%$, donc le coefficient de TVA est $1{,}10$. Le prix TTC final vaut
$$550 \times 1{,}10 = 605.$$

**Étape 3 — Vérifier.**
Globalement, le prix TTC a été multiplié par $1{,}10 \times 1{,}10 = 1{,}21$ : $500 \times 1{,}21 = 605$ €. Attention à ne pas appliquer l'ancienne TVA de $20\,\%$.

> **Conclusion.** Le prix TTC final est $\boxed{605}$ €.`,
    r`**Étape 1 — Traduire chaque évolution.**
Baisse de $25\,\%$ : $0{,}75$. Hausse de $20\,\%$ : $1{,}20$. Baisse de $10\,\%$ : $0{,}90$.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}} = 0{,}75 \times 1{,}20 \times 0{,}90 = 0{,}90 \times 0{,}90 = 0{,}81.$$

**Étape 3 — Calculer le cours final.**
$$80 \times 0{,}81 = 64{,}8.$$
Étape par étape : $80 \times 0{,}75 = 60$, puis $60 \times 1{,}20 = 72$, puis $72 \times 0{,}90 = 64{,}8$. Le cours final est bien $64{,}8$ €.

> **Conclusion.** Le cours final est $\boxed{64.8}$ €.`,
  ],
  "2nde-statistiques-p11-s1": [
    r`**Étape 1 — Rappeler la définition d'un pourcentage.**
Prendre $t\,\%$ d'une quantité $A$, c'est prendre la proportion $\frac{t}{100}$ de cette quantité :
$$A \times \frac{t}{100}.$$

**Étape 2 — Appliquer avec $t = 15$.**
Pour $15\,\%$, on multiplie donc $A$ par $\frac{15}{100} = 0{,}15$ : c'est la proposition C. Les propositions A, B et D correspondent à d'autres opérations.

**Étape 3 — Conclure.**
La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « $A \times \frac{15}{100}$ ».`,
    r`**Étape 1 — Traduire le pourcentage.**
Calculer $20\,\%$ de $240$, c'est calculer
$$240 \times \frac{20}{100} = 240 \times 0{,}2.$$

**Étape 2 — Effectuer le calcul.**
$$240 \times 0{,}2 = 48.$$

**Étape 3 — Vérifier.**
$20\,\%$ revient à prendre le cinquième : $\frac{240}{5} = 48$. On peut aussi décomposer : $10\,\%$ de $240$ vaut $24$, donc $20\,\%$ vaut $2 \times 24 = 48$. Le résultat est cohérent : $20\,\%$ de $240$ vaut $48$.

> **Conclusion.** $20\,\%$ de $240$ vaut $\boxed{48}$.`,
    r`**Étape 1 — Écrire la proportion.**
La proportion de filles est le quotient de l'effectif des filles par l'effectif total :
$$p = \frac{\text{effectif de la partie}}{\text{effectif total}} = \frac{18}{30}.$$

**Étape 2 — Simplifier.**
$$\frac{18}{30} = \frac{3}{5} = 0{,}6.$$

**Étape 3 — Exprimer en pourcentage.**
$$0{,}6 = 60\,\%.$$
La proportion de filles est donc $60\,\%$.

> **Conclusion.** La proportion de filles est $\boxed{60}$.`,
    r`**Étape 1 — Écrire le calcul.**
Prendre $12\,\%$ de $250$, c'est calculer
$$250 \times \frac{12}{100}.$$

**Étape 2 — Calculer.**
$$250 \times \frac{12}{100} = 250 \times 0{,}12 = 30.$$

**Étape 3 — Vérifier.**
$10\,\%$ de $250$ vaut $25$ et $2\,\%$ vaut $5$, donc $12\,\%$ vaut $25 + 5 = 30$. On peut aussi calculer $250 \times 0{,}12 = 30$, ou remarquer que $\frac{30}{250} = 0{,}12 = 12\,\%$. Le résultat est cohérent.

> **Conclusion.** Le montant obtenu est « 30 ».`,
    r`**Étape 1 — Justifier A et B.**
Une proportion est un quotient d'effectifs avec $0 \leqslant n_i \leqslant N$, donc $0 \leqslant p \leqslant 1$ : A est vraie. Prendre $30\,\%$ d'une quantité revient à la multiplier par $\frac{30}{100} = 0{,}3$ : B est vraie.

**Étape 2 — Réfuter C.**
Pour une proportion de proportion, on multiplie les proportions : $p_1 \times p_2$, et on n'additionne pas $p_1 + p_2$. C est fausse.

**Étape 3 — Justifier D et conclure.**
Calculer $40\,\%$ de $80$, c'est calculer $80 \times \frac{40}{100}$ : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Une proportion est toujours comprise entre $0$ et $1$. », B : « Prendre $30\,\%$ d'une quantité revient à la multiplier par $0{,}3$. » et D : « Calculer $40\,\%$ de $80$ revient à calculer $80 \times \frac{40}{100}$. ».`,
    r`**Étape 1 — Traduire les données en proportions.**
Les filles représentent $60\,\%$ de l'effectif total et $25\,\%$ d'entre elles font du latin. La proportion cherchée est le produit des deux proportions :
$$p = 0{,}60 \times 0{,}25.$$

**Étape 2 — Calculer.**
$$p = 0{,}15 = 15\,\%.$$

**Étape 3 — Vérifier.**
Sur $100$ élèves du lycée, il y aurait $60$ filles, dont $25\,\%$ font du latin, soit $15$ élèves. La proportion est bien $15\,\%$.

> **Conclusion.** La proportion cherchée est $\boxed{15}$ pour cent.`,
    r`**Étape 1 — Identifier les deux proportions.**
La proportion de garçons est $0{,}40$ et, parmi les garçons, la proportion de rugbymen est $0{,}30$.

**Étape 2 — Multiplier les proportions.**
La proportion de rugbymen dans l'ensemble du lycée vaut
$$0{,}40 \times 0{,}30 = 0{,}12.$$

**Étape 3 — Éliminer les autres propositions.**
$0{,}7$ et $0{,}58$ proviennent d'additions ou de soustractions incorrectes ; $0{,}012$ est une erreur de virgule. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $0{,}12$ ».`,
    r`**Étape 1 — Écrire le calcul.**
Calculer $35\,\%$ de $480$, c'est calculer
$$480 \times \frac{35}{100} = 480 \times 0{,}35.$$

**Étape 2 — Effectuer le calcul.**
$$480 \times 0{,}35 = 480 \times \frac{7}{20} = 24 \times 7 = 168.$$

**Étape 3 — Vérifier.**
$30\,\%$ de $480$ vaut $144$ et $5\,\%$ vaut $24$, donc $35\,\%$ vaut $144 + 24 = 168$. Le résultat est cohérent.

> **Conclusion.** $35\,\%$ de $480$ vaut $\boxed{168}$.`,
    r`**Étape 1 — Traduire « soldé à $65\,\%$ ».** 
Le prix soldé est égal à $65\,\%$ du prix initial :
$$P_{\text{soldé}} = 80 \times \frac{65}{100}.$$

**Étape 2 — Calculer.**
$$80 \times 0{,}65 = 52.$$

**Étape 3 — Vérifier.**
La remise est de $35\,\%$ de $80$, soit $28$ € ; et $80 - 28 = 52$ €. On a aussi $\frac{52}{80} = 0{,}65$ : le prix soldé représente bien $65\,\%$ du prix initial. Le prix soldé est bien $52$ €.

> **Conclusion.** Le prix soldé est « 52 » euros.`,
    r`**Étape 1 — Multiplier les deux proportions.**
La proportion d'élèves de la classe qui sont des filles faisant du latin est
$$0{,}50 \times 0{,}40 = 0{,}20 = 20\,\%.$$

**Étape 2 — Comparer à la valeur proposée.**
La valeur proposée, $90\,\%$, correspondrait à l'addition $50 + 40$ : c'est justement le piège de la proportion de proportion, qui se calcule par multiplication et non par addition.

**Étape 3 — Conclure.**
La proportion réelle est $20\,\%$, et non $90\,\%$ : la réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer l'effectif des étudiants.**
$30\,\%$ des $150$ membres sont des étudiants :
$$150 \times \frac{30}{100} = 150 \times 0{,}3 = 45.$$

**Étape 2 — Calculer l'effectif des étudiants en licence.**
Parmi ces $45$ étudiants, $40\,\%$ sont en licence :
$$45 \times \frac{40}{100} = 45 \times 0{,}4 = 18.$$

**Étape 3 — Vérifier.**
En une seule opération : $150 \times 0{,}3 \times 0{,}4 = 18$. La bonne réponse est la proposition D ; $45$ est l'effectif total des étudiants.

> **Conclusion.** La bonne réponse est la proposition D : « $18$ ».`,
    r`**Étape 1 — Calculer la part des garçons venant à vélo.**
Les garçons représentent $45\,\%$ des élèves et $20\,\%$ d'entre eux viennent à vélo :
$$0{,}45 \times 0{,}20 = 0{,}09, \quad \text{soit } 9\,\%.$$

**Étape 2 — Calculer la part des filles venant à vélo.**
Les filles représentent $100\,\% - 45\,\% = 55\,\%$ des élèves et $10\,\%$ d'entre elles viennent à vélo :
$$0{,}55 \times 0{,}10 = 0{,}055, \quad \text{soit } 5{,}5\,\%.$$

**Étape 3 — Additionner les deux parts.**
$$9\,\% + 5{,}5\,\% = 14{,}5\,\%.$$
La proportion d'élèves venant à vélo est donc $14{,}5\,\%$.

> **Conclusion.** La proportion cherchée est $\boxed{14.5}$ pour cent.`,
    r`**Étape 1 — Justifier A.**
Les filles venant à vélo représentent la proportion $0{,}55 \times 0{,}4$ et les garçons venant à vélo la proportion $0{,}45 \times 0{,}3$. Comme les deux groupes sont disjoints, on additionne : la proportion totale est $0{,}55 \times 0{,}4 + 0{,}45 \times 0{,}3$. A est vraie.

**Étape 2 — Justifier B et D.**
$$0{,}55 \times 0{,}4 = 0{,}22, \qquad 0{,}45 \times 0{,}3 = 0{,}135, \qquad 0{,}22 + 0{,}135 = 0{,}355.$$
B est vraie, et les filles venant à vélo représentent bien $0{,}22 = 22\,\%$ de l'ensemble : D est vraie.

**Étape 3 — Réfuter C et conclure.**
$0{,}7$ correspondrait à l'addition $0{,}4 + 0{,}3$, qui ne tient pas compte des proportions de filles et de garçons : C est fausse. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « La proportion d'élèves venant à vélo est $0{,}55 \times 0{,}4 + 0{,}45 \times 0{,}3$. », B : « La proportion d'élèves venant à vélo vaut $0{,}355$. » et D : « Les filles venant à vélo représentent $22\,\%$ de l'ensemble des élèves. ».`,
    r`**Étape 1 — Multiplier les deux proportions.**
La proportion de clients qui paient par carte et demandent un reçu est
$$0{,}25 \times 0{,}20 = 0{,}05.$$

**Étape 2 — Exprimer en pourcentage.**
$$0{,}05 = 5\,\%.$$

**Étape 3 — Vérifier.**
Sur $100$ clients, $25$ paient par carte et $20\,\%$ de ces $25$ clients, soit $5$ clients, demandent un reçu. La proportion est bien $5\,\%$.

> **Conclusion.** La proportion cherchée est « 5 » pour cent.`,
    r`**Étape 1 — Justifier A, B et C.**
$0{,}045 = \frac{4{,}5}{100} = 4{,}5\,\%$ : A est vraie. Prendre $30\,\%$ d'une quantité revient à la multiplier par $\frac{30}{100}$ : B est vraie. Multiplier par $1{,}2 = 1 + 0{,}2$ revient à ajouter $20\,\%$ de la quantité : C est vraie.

**Étape 2 — Réfuter D.**
Une proportion de proportion se calcule en multipliant les deux proportions, pas en les additionnant : D est fausse.

**Étape 3 — Conclure.**
Les affirmations correctes sont A, B et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « $0{,}045 = 4{,}5\,\%$. », B : « Prendre $30\,\%$ d'une quantité, c'est prendre $\frac{30}{100}$ de cette quantité. » et C : « Multiplier une quantité par $1{,}2$ revient à lui ajouter $20\,\%$. ».`,
    r`**Étape 1 — Calculer l'effectif des filles et des garçons.**
Dans le lycée de $1200$ élèves :
$$1200 \times 0{,}60 = 720 \text{ filles}, \qquad 1200 \times 0{,}40 = 480 \text{ garçons}.$$

**Étape 2 — Calculer les élèves faisant de l'espagnol dans chaque groupe.**
$$720 \times 0{,}35 = 252 \text{ filles}, \qquad 480 \times 0{,}25 = 120 \text{ garçons}.$$

**Étape 3 — Additionner.**
$$252 + 120 = 372.$$
Contrôle par les proportions : $0{,}60 \times 0{,}35 + 0{,}40 \times 0{,}25 = 0{,}21 + 0{,}10 = 0{,}31$, et $0{,}31 \times 1200 = 372$. Au total, $372$ élèves font de l'espagnol.

> **Conclusion.** Le nombre d'élèves faisant de l'espagnol est $\boxed{372}$.`,
    r`**Étape 1 — Traduire la remise.**
Après une remise de $30\,\%$, le prix payé représente $100\,\% - 30\,\% = 70\,\%$ du prix initial $P$ :
$$P \times 0{,}70 = 56.$$

**Étape 2 — Résoudre.**
$$P = \frac{56}{0{,}70} = 80.$$

**Étape 3 — Vérifier.**
$30\,\%$ de $80$ vaut $24$ € et $80 - 24 = 56$ € : le prix initial est bien $80$ €. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $80$ € ».`,
    r`**Étape 1 — Calculer la proportion des cadres de plus de $40$ ans.**
La proportion de salariés qui sont cadres et ont plus de $40$ ans est
$$0{,}40 \times 0{,}25 = 0{,}10.$$

**Étape 2 — Relier à l'effectif.**
Cette proportion $0{,}10$ correspond à $12$ personnes. Si $N$ est l'effectif total :
$$0{,}10 \times N = 12.$$

**Étape 3 — Calculer $N$.**
$$N = \frac{12}{0{,}10} = 120.$$
L'entreprise compte $120$ salariés.

> **Conclusion.** L'entreprise compte $\boxed{120}$ salariés.`,
    r`**Étape 1 — Calculer le prix après la première réduction.**
Une réduction de $20\,\%$ multiplie le prix par $0{,}80$ :
$$150 \times 0{,}80 = 120.$$
A est vraie.

**Étape 2 — Calculer le prix final.**
La seconde réduction de $10\,\%$ multiplie le prix réduit par $0{,}90$ :
$$120 \times 0{,}90 = 108.$$
C est vraie.

**Étape 3 — Calculer la réduction totale.**
Le coefficient global vaut $0{,}80 \times 0{,}90 = 0{,}72$ : le prix final représente $72\,\%$ du prix initial, donc la réduction totale est de $28\,\%$, et non de $30\,\%$. D est vraie, B est fausse. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Après la première réduction, le prix est $120$ €. », C : « Le prix final est $108$ €. » et D : « La réduction totale est de $28\,\%$ du prix initial. ».`,
    r`**Étape 1 — Calculer la proportion d'élèves ayant lu.**
Les filles représentent $60\,\%$ de la classe et $75\,\%$ d'entre elles ont lu : $0{,}60 \times 0{,}75 = 0{,}45$.
Les garçons représentent $40\,\%$ de la classe et $50\,\%$ d'entre eux ont lu : $0{,}40 \times 0{,}50 = 0{,}20$.
La proportion totale d'élèves ayant lu est donc
$$0{,}45 + 0{,}20 = 0{,}65.$$

**Étape 2 — Relier à l'effectif.**
Si $N$ est l'effectif de la classe, alors
$$0{,}65 \times N = 52.$$

**Étape 3 — Calculer $N$.**
$$N = \frac{52}{0{,}65} = 80.$$
La classe compte $80$ élèves.

> **Conclusion.** La classe compte $\boxed{80}$ élèves.`,
  ],
  "2nde-statistiques-p11-s3": [
    r`**Étape 1 — Relier hausse et coefficient multiplicateur.**
Une hausse de $t\,\%$ multiplie la valeur initiale par
$$CM = 1 + \frac{t}{100}.$$

**Étape 2 — Appliquer avec $t = 25$.**
$$CM = 1 + \frac{25}{100} = 1 + 0{,}25 = 1{,}25.$$

**Étape 3 — Écarter les autres propositions.**
$0{,}75$ correspondrait à une baisse de $25\,\%$, $1{,}025$ à une hausse de $2{,}5\,\%$ et $25$ est le pourcentage lui-même. La bonne réponse est la proposition A.

> **Conclusion.** La bonne réponse est la proposition A : « $1{,}25$ ».`,
    r`**Étape 1 — Identifier valeur initiale et valeur finale.**
Ici $V_0 = 80$ et $V_1 = 100$. Le taux d'évolution est
$$t = \frac{V_1 - V_0}{V_0}.$$

**Étape 2 — Calculer.**
$$t = \frac{100 - 80}{80} = \frac{20}{80} = 0{,}25.$$

**Étape 3 — Convertir en pourcentage et vérifier.**
$$t = 0{,}25 = 25\,\%.$$
On peut contrôler avec le coefficient multiplicateur : $\frac{100}{80} = 1{,}25$, et $1{,}25 - 1 = 0{,}25$, ce qui redonne bien $25\,\%$. La grandeur a augmenté de $25\,\%$.

> **Conclusion.** Le taux d'évolution est $\boxed{25}$ pour cent.`,
    r`**Étape 1 — Relier baisse et coefficient multiplicateur.**
Une baisse de $t\,\%$ multiplie la valeur initiale par
$$CM = 1 - \frac{t}{100}.$$

**Étape 2 — Appliquer avec $t = 30$.**
$$CM = 1 - \frac{30}{100} = 1 - 0{,}3 = 0{,}7.$$

**Étape 3 — Vérifier.**
Multiplier par $0{,}7$ revient à retirer $30\,\%$ de la valeur : $CM = 1 + t'$ avec $t' = -0{,}3 = -30\,\%$. Le coefficient multiplicateur est bien $0{,}7$.

> **Conclusion.** Le coefficient multiplicateur est $\boxed{0.7}$.`,
    r`**Étape 1 — Utiliser la formule du coefficient multiplicateur.**
Pour une hausse de $20\,\%$ :
$$CM = 1 + \frac{20}{100}.$$

**Étape 2 — Calculer.**
$$CM = 1 + 0{,}2 = 1{,}2.$$

**Étape 3 — Vérifier.**
Augmenter de $20\,\%$ revient à multiplier par $1{,}2$ : par exemple, $50$ devient $60$, et $\frac{60}{50} = 1{,}2$. Réciproquement, $CM = 1{,}2$ donne $t = 1{,}2 - 1 = 0{,}2 = 20\,\%$. Le coefficient multiplicateur est bien $1{,}2$, donc la réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et B.**
Si $CM = 1 + t$, alors $t = CM - 1 = 1{,}08 - 1 = 0{,}08 = 8\,\%$ : A est vraie. Une baisse de $15\,\%$ donne $CM = 1 - 0{,}15 = 0{,}85$ : B est vraie.

**Étape 2 — Réfuter C.**
Une hausse de $10\,\%$ donne $CM_1 = 1{,}1$ et une baisse de $10\,\%$ donne $CM_2 = 0{,}9$. Le coefficient global vaut $1{,}1 \times 0{,}9 = 0{,}99$, donc le prix final vaut $99\,\%$ du prix initial : il n'y a pas retour au prix initial. C est fausse.

**Étape 3 — Justifier D et conclure.**
La définition du taux d'évolution est $t = \frac{V_1 - V_0}{V_0}$ : D est vraie. Les affirmations correctes sont A, B et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si $CM=1{,}08$, le taux d'évolution est $8\,\%$. », B : « Une baisse de $15\,\%$ a pour coefficient multiplicateur $0{,}85$. » et D : « Le taux d'évolution se calcule par $t=\frac{V_1-V_0}{V_0}$. ».`,
    r`**Étape 1 — Écrire la formule du taux d'évolution.**
$$t = \frac{V_1 - V_0}{V_0}.$$

**Étape 2 — Calculer.**
Avec $V_0 = 250$ et $V_1 = 300$ :
$$t = \frac{300 - 250}{250} = \frac{50}{250} = 0{,}2.$$

**Étape 3 — Convertir en pourcentage et vérifier.**
$$t = 0{,}2 = 20\,\%.$$
Contrôle par le coefficient multiplicateur : $\frac{300}{250} = 1{,}2$, et $1{,}2 - 1 = 0{,}2 = 20\,\%$. La grandeur a augmenté de $20\,\%$.

> **Conclusion.** Le taux d'évolution est $\boxed{20}$ pour cent.`,
    r`**Étape 1 — Identifier les valeurs.**
La valeur initiale est $V_0 = 120$ et la valeur finale est $V_1 = 90$.

**Étape 2 — Calculer le taux d'évolution.**
$$t = \frac{V_1 - V_0}{V_0} = \frac{90 - 120}{120} = \frac{-30}{120} = -0{,}25.$$

**Étape 3 — Interpréter et éliminer les autres propositions.**
$t = -0{,}25 = -25\,\%$ : le prix a baissé de $25\,\%$. Les hausses et la baisse de $33{,}3\,\%$ correspondent à un calcul erroné, par exemple en divisant par la valeur finale. La bonne réponse est la proposition C.

> **Conclusion.** La bonne réponse est la proposition C : « une baisse de $25\,\%$ ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
Une hausse de $15\,\%$ donne
$$CM = 1 + \frac{15}{100} = 1{,}15.$$

**Étape 2 — Calculer le nouveau prix.**
$$V_1 = 60 \times 1{,}15 = 69.$$

**Étape 3 — Vérifier.**
La hausse vaut $15\,\%$ de $60$, soit $9$ €, et $60 + 9 = 69$ €. On peut aussi calculer le coefficient multiplicateur : $\frac{69}{60} = 1{,}15$, ce qui correspond bien à une hausse de $15\,\%$. Le nouveau prix est bien $69$ €.

> **Conclusion.** Le nouveau prix est $\boxed{69}$.`,
    r`**Étape 1 — Calculer le coefficient multiplicateur.**
Une baisse de $12\,\%$ donne
$$CM = 1 - \frac{12}{100} = 0{,}88.$$

**Étape 2 — Calculer le nouveau prix.**
$$V_1 = 200 \times 0{,}88 = 176.$$

**Étape 3 — Vérifier.**
La baisse vaut $12\,\%$ de $200$, soit $24$ €, et $200 - 24 = 176$ €. On peut aussi calculer le coefficient multiplicateur : $\frac{176}{200} = 0{,}88$, ce qui correspond bien à une baisse de $12\,\%$. Le nouveau prix est bien $176$ €.

> **Conclusion.** Le nouveau prix est « 176 » euros.`,
    r`**Étape 1 — Relier coefficient multiplicateur et taux.**
Pour tout coefficient multiplicateur $CM$, le taux d'évolution vaut
$$t = CM - 1.$$

**Étape 2 — Calculer le taux.**
$$t = 0{,}96 - 1 = -0{,}04 = -4\,\%.$$

**Étape 3 — Interpréter.**
Le coefficient $0{,}96$ correspond à une baisse de $4\,\%$, et non à une hausse de $4\,\%$ (qui aurait pour coefficient $1{,}04$). La réponse est « non ».

> **Conclusion.** La réponse est « non ».`,
    r`**Étape 1 — Calculer les coefficients multiplicateurs.**
Une hausse de $20\,\%$ donne $CM_1 = 1{,}2$ ; une hausse de $10\,\%$ donne $CM_2 = 1{,}1$.

**Étape 2 — Calculer le coefficient global.**
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}2 \times 1{,}1 = 1{,}32.$$

**Étape 3 — En déduire le taux global.**
$$t_{\text{global}} = CM_{\text{global}} - 1 = 0{,}32 = 32\,\%.$$
Le taux global n'est pas $30\,\%$ : les pourcentages ne s'additionnent pas. La bonne réponse est la proposition D.

> **Conclusion.** La bonne réponse est la proposition D : « $32\,\%$ ».`,
    r`**Étape 1 — Calculer les coefficients multiplicateurs.**
Une hausse de $25\,\%$ donne $CM_1 = 1{,}25$ ; une baisse de $20\,\%$ donne $CM_2 = 0{,}8$.

**Étape 2 — Multiplier les coefficients.**
$$CM_{\text{global}} = CM_1 \times CM_2 = 1{,}25 \times 0{,}8 = 1.$$

**Étape 3 — Interpréter.**
Un coefficient global égal à $1$ signifie que le prix final est égal au prix initial : la hausse de $25\,\%$ est exactement compensée par la baisse de $20\,\%$.

> **Conclusion.** Le coefficient multiplicateur global est $\boxed{1}$.`,
    r`**Étape 1 — Calculer le coefficient global et réfuter A.**
$$CM_{\text{global}} = 1{,}1 \times 0{,}9 = 0{,}99.$$
Le coefficient global n'est pas $1$ : A est fausse.

**Étape 2 — Justifier B, C et D.**
Comme $0{,}99 < 1$, le prix final est inférieur au prix initial : B est vraie. Le taux global vaut $0{,}99 - 1 = -0{,}01 = -1\,\%$ : C est vraie. Enfin, $0{,}99 = 99\,\%$ : le prix final représente $99\,\%$ du prix initial, D est vraie.

**Étape 3 — Conclure.**
Les affirmations correctes sont B, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions B : « Le prix final est inférieur au prix initial. », C : « Le taux d'évolution global est $-1\,\%$. » et D : « Le prix final représente $99\,\%$ du prix initial. ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Une hausse de $25\,\%$ donne $CM_1 = 1{,}25$ et une baisse de $20\,\%$ donne $CM_2 = 0{,}8$.

**Étape 2 — Multiplier.**
$$CM_{\text{global}} = 1{,}25 \times 0{,}8 = 1.$$

**Étape 3 — Conclure.**
Un coefficient global égal à $1$ signifie que le prix final est égal au prix initial. Par exemple, un article à $100$ € devient $125$ € après la hausse, puis $125 \times 0{,}8 = 100$ € après la baisse. La réponse est « oui ».

> **Conclusion.** La réponse est « oui ».`,
    r`**Étape 1 — Justifier A et C.**
Après une hausse de $25\,\%$, le coefficient multiplicateur est $1{,}25$. Le coefficient réciproque est donc
$$CM' = \frac{1}{1{,}25} = 0{,}8.$$
A est vraie. Le taux réciproque vaut $0{,}8 - 1 = -0{,}2 = -20\,\%$, soit une baisse de $20\,\%$ : C est vraie.

**Étape 2 — Réfuter B.**
Une hausse de $25\,\%$ suivie d'une baisse de $25\,\%$ donne $1{,}25 \times 0{,}75 = 0{,}9375 \neq 1$ : on ne revient pas à la valeur initiale. B est fausse.

**Étape 3 — Réfuter D et conclure.**
Le taux réciproque n'est pas l'opposé du taux initial : l'opposé de $+25\,\%$ serait $-25\,\%$, alors que le taux réciproque vaut $-20\,\%$. D est fausse. Les affirmations correctes sont A et C.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Si une grandeur augmente de $25\,\%$, le coefficient multiplicateur réciproque est $\frac{1}{1{,}25}=0{,}8$. » et C : « Le taux réciproque d'une hausse de $25\,\%$ correspond à une baisse de $20\,\%$. ».`,
    r`**Étape 1 — Traduire la hausse.**
Une hausse de $20\,\%$ correspond à un coefficient multiplicateur de $1{,}2$. Si $P$ est le prix initial :
$$P \times 1{,}2 = 150.$$

**Étape 2 — Résoudre.**
$$P = \frac{150}{1{,}2} = 125.$$

**Étape 3 — Vérifier.**
$20\,\%$ de $125$ vaut $25$ €, et $125 + 25 = 150$ €. On peut aussi calculer le coefficient multiplicateur : $\frac{150}{125} = 1{,}2$, ce qui correspond bien à une hausse de $20\,\%$. Le prix initial était bien $125$ €.

> **Conclusion.** Le prix initial était $\boxed{125}$ euros.`,
    r`**Étape 1 — Traduire la baisse.**
Une baisse de $20\,\%$ correspond à un coefficient multiplicateur de $1 - 0{,}2 = 0{,}8$. Si $P$ est le prix initial :
$$P \times 0{,}8 = 96.$$

**Étape 2 — Résoudre.**
$$P = \frac{96}{0{,}8} = 120.$$

**Étape 3 — Vérifier et éliminer les autres propositions.**
$20\,\%$ de $120$ vaut $24$ €, et $120 - 24 = 96$ € : le prix initial est $120$ €. $115{,}20$ correspondrait à une hausse de $20\,\%$ appliquée à $96$, et $76{,}80$ à une baisse supplémentaire. La bonne réponse est la proposition B.

> **Conclusion.** La bonne réponse est la proposition B : « $120$ € ».`,
    r`**Étape 1 — Calculer le coefficient multiplicateur global.**
Une hausse de $30\,\%$ donne $CM_1 = 1{,}3$ ; une baisse de $20\,\%$ donne $CM_2 = 0{,}8$. Donc
$$CM_{\text{global}} = 1{,}3 \times 0{,}8 = 1{,}04.$$

**Étape 2 — Écrire l'équation.**
Si $P$ est le prix initial, le prix final vaut $P \times 1{,}04 = 104$.

**Étape 3 — Résoudre et vérifier.**
$$P = \frac{104}{1{,}04} = 100.$$
Vérification : $100 \times 1{,}3 = 130$, puis $130 \times 0{,}8 = 104$. Le prix initial était $100$ €.

> **Conclusion.** Le prix initial était $\boxed{100}$ euros.`,
    r`**Étape 1 — Justifier A et C.**
Pour revenir au prix initial, le coefficient multiplicateur global doit valoir $1$ : A est vraie. Après la hausse de $20\,\%$, le coefficient est $1{,}2$, et celui de la baisse cherchée est $CM_2$. On doit donc avoir
$$1{,}2 \times CM_2 = 1.$$
C est vraie.

**Étape 2 — Calculer le coefficient réciproque.**
$$CM_2 = \frac{1}{1{,}2} = \frac{5}{6} \approx 0{,}833.$$

**Étape 3 — En déduire la baisse et réfuter B.**
Le taux de baisse est $CM_2 - 1 = \frac{5}{6} - 1 = -\frac{1}{6} \approx -16{,}7\,\%$ : la baisse est d'environ $16{,}7\,\%$, D est vraie. Une baisse de $20\,\%$ ne compense pas une hausse de $20\,\%$, car $1{,}2 \times 0{,}8 = 0{,}96 \neq 1$ : B est fausse. Les affirmations correctes sont A, C et D.

> **Conclusion.** Les bonnes réponses sont les propositions A : « Le coefficient multiplicateur global vaut $1$. », C : « La baisse compensatrice vérifie $1{,}2 \times CM_2 = 1$. » et D : « La baisse compensatrice est d'environ $16{,}7\,\%$. ».`,
    r`**Étape 1 — Calculer les coefficients multiplicateurs.**
Hausse de $10\,\%$ : $CM_1 = 1{,}1$. Baisse de $10\,\%$ : $CM_2 = 0{,}9$. Hausse de $20\,\%$ : $CM_3 = 1{,}2$.

**Étape 2 — Multiplier les coefficients.**
$$CM_{\text{global}} = 1{,}1 \times 0{,}9 \times 1{,}2 = 0{,}99 \times 1{,}2 = 1{,}188.$$

**Étape 3 — En déduire le taux global.**
$$t_{\text{global}} = 1{,}188 - 1 = 0{,}188 = 18{,}8\,\%.$$
Le taux d'évolution global est donc une hausse de $18{,}8\,\%$.

> **Conclusion.** Le taux d'évolution global est $\boxed{18.8}$ pour cent.`,
  ],
};
