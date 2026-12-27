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
