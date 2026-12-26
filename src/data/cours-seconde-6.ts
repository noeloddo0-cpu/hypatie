import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complets — Seconde, chapitres « Probabilités conditionnelles et arbres pondérés »
 * et « Algorithmique et programmation en Python ». Niveau grands lycées (LLG / Henry-IV).
 */
export const coursSeconde6: Record<string, CoursePack> = {
  "2nde-probabilites": {
    objectives: [
      "Modéliser une expérience aléatoire par un univers $\\Omega$ et une loi de probabilité",
      "Traduire un événement en langage ensembliste et calculer sa probabilité ($P(\\overline{A})$, $P(A\\cup B)$, $P(A\\cap B)$)",
      "Reconnaître une situation d'équiprobabilité et justifier son utilisation",
      "Calculer une probabilité conditionnelle $P_A(B)$ à partir de sa définition, d'un tableau ou d'un arbre",
      "Construire et exploiter un arbre pondéré pour calculer la probabilité d'un événement",
      "Appliquer la formule des probabilités totales et la formule de Bayes",
      "Tester l'indépendance de deux événements et distinguer indépendance et incompatibilité",
      "Interpréter un test de dépistage (sensibilité, spécificité, valeur prédictive) et rédiger une conclusion",
    ],
    sections: [
      {
        title: "Introduction : modéliser l'incertain",
        body: r`Les probabilités répondent à une question très concrète : comment **mesurer l'incertitude** et prendre une décision raisonnée face au hasard ? Un jeu de dés, un tirage de cartes, un test médical, une pièce défectueuse, un sondage : derrière chaque situation se cache une même démarche en quatre temps : décrire l'expérience, modéliser, calculer, interpréter.

Le programme de Seconde pose les fondations : univers, événements, loi de probabilité, situations d'équiprobabilité, réunion et événement contraire. Ce chapitre va plus loin en introduisant les **probabilités conditionnelles**, les **arbres pondérés**, l'**indépendance** et les **tableaux croisés**, outils devenus indispensables dès la Première et au lycée comme dans les études supérieures.

**Prérequis** : fractions et pourcentages, proportionnalité, opérations sur les ensembles (réunion, intersection, complémentaire), lecture d'un tableau à double entrée. On réinvestit aussi la rigueur de rédaction du chapitre de logique : hypothèses, calculs justifiés, conclusion.

**Attentes des grands lycées.** On y évalue moins la rapidité de calcul que la capacité à **nommer précisément les événements**, à justifier une équiprobabilité, à écrire une probabilité conditionnelle sans confondre $P_A(B)$ et $P_B(A)$, et à rédiger une interprétation en français. Un résultat numérique sans phrase de conclusion, ou une formule appliquée hors de ses hypothèses, est lourdement sanctionné.

**Conseil de lecture.** Avant chaque formule, demande-toi quelles sont ses hypothèses : univers fini, $P(A)>0$, partition de l'univers, indépendance. C'est ce réflexe qui fait la différence entre une copie qui récite et une copie qui démontre.`,
      },
      {
        title: "1. Expérience aléatoire, univers et événements",
        body: r`Une **expérience aléatoire** est une expérience dont le résultat ne peut pas être prévu avec certitude, mais dont on connaît l'ensemble des résultats possibles. Un résultat possible est appelé une **issue** ; l'ensemble de toutes les issues est l'**univers**, noté $\Omega$. Dans ce chapitre, $\Omega$ est fini.

**Exemples.**
- Lancer d'un dé cubique : $\Omega=\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$.
- Lancer de deux pièces : $\Omega=\{PP\,;\,PF\,;\,FP\,;\,FF\}$.
- Tirage d'une carte dans un jeu de $32$ cartes : $\Omega$ est l'ensemble des $32$ cartes.

Un **événement** $A$ est une partie de $\Omega$ : $A\subset\Omega$. Dire que $A$ est réalisé signifie que l'issue obtenue appartient à $A$. Un événement réduit à une seule issue est dit **élémentaire**. L'événement certain est $\Omega$ ; l'événement impossible est $\varnothing$.

**Opérations sur les événements.** Soit $A$ et $B$ deux événements.
- $A\cap B$ est l'événement « $A$ **et** $B$ » : les deux sont réalisés simultanément.
- $A\cup B$ est l'événement « $A$ **ou** $B$ » : l'un au moins est réalisé (le « ou » est inclusif).
- $\overline{A}$ est l'événement **contraire** de $A$ : $A$ n'est pas réalisé.
- $A$ et $B$ sont **incompatibles** lorsque $A\cap B=\varnothing$ : ils ne peuvent pas se réaliser en même temps.

**Lois utiles.** Pour toutes parties $A,B,C$ de $\Omega$ :
$$A\cap(B\cup C)=(A\cap B)\cup(A\cap C),\qquad \overline{A\cup B}=\overline{A}\cap\overline{B},\qquad \overline{A\cap B}=\overline{A}\cup\overline{B}.$$
Ces identités sont celles du chapitre de logique : « et » devient $\cap$, « ou » devient $\cup$, « non » devient le complémentaire.

**Exemple.** On lance un dé. Posons $A$ « obtenir un nombre pair » $=\{2\,;\,4\,;\,6\}$ et $B$ « obtenir un nombre au moins égal à $4$ » $=\{4\,;\,5\,;\,6\}$. Alors :
- $A\cap B=\{4\,;\,6\}$ : obtenir un nombre pair au moins égal à $4$ ;
- $A\cup B=\{2\,;\,4\,;\,5\,;\,6\}$ : obtenir un pair ou un nombre au moins égal à $4$ ;
- $\overline{A}=\{1\,;\,3\,;\,5\}$ : obtenir un impair ;
- $A\setminus B=\{2\}$ et $B\setminus A=\{5\}$.

En revanche, $A$ et $C=\{1\,;\,3\}$ sont incompatibles, car $A\cap C=\varnothing$.

> **Erreur classique.** « $A$ ou $B$ » n'est pas un « ou exclusif » : si l'issue appartient à $A\cap B$, l'événement $A\cup B$ est réalisé. De même, $\overline{A\cap B}$ n'est pas $\overline{A}\cap\overline{B}$ : le contraire de « les deux » est « au moins l'un des deux n'est pas réalisé ».`,
      },
      {
        title: "2. Loi de probabilité et équiprobabilité",
        body: r`Soit $\Omega=\{\omega_1\,;\,\omega_2\,;\,\dots\,;\,\omega_n\}$ un univers fini. Définir une **loi de probabilité** sur $\Omega$, c'est associer à chaque issue $\omega_i$ un nombre réel $p_i$ tel que :
$$p_i\ge 0\quad\text{pour tout }i,\qquad p_1+p_2+\cdots+p_n=1.$$
La probabilité d'un événement $A$ est alors la somme des probabilités des issues qui le composent :
$$P(A)=\sum_{\omega_i\in A}p_i.$$
On en déduit immédiatement $P(\varnothing)=0$ et $P(\Omega)=1$.

**Théorème (propriétés élémentaires).** Pour tous événements $A$ et $B$ :
$$0\le P(A)\le 1,\qquad P(\overline{A})=1-P(A),\qquad P(A\cup B)=P(A)+P(B)-P(A\cap B).$$
Si de plus $A$ et $B$ sont incompatibles, alors $P(A\cup B)=P(A)+P(B)$.

**Démonstration.** Les issues de $A$ et celles de $\overline{A}$ forment une partition de $\Omega$, donc $P(A)+P(\overline{A})=P(\Omega)=1$. Pour la réunion, écrivons
$$A\cup B=A\cup(B\setminus A),$$
réunion de deux événements incompatibles. Ainsi $P(A\cup B)=P(A)+P(B\setminus A)$. Par ailleurs $B=(A\cap B)\cup(B\setminus A)$ avec des événements incompatibles, donc $P(B\setminus A)=P(B)-P(A\cap B)$. En reportant, on obtient la formule annoncée.

**Équiprobabilité.** On dit qu'il y a **équiprobabilité** (ou que la loi est uniforme) lorsque toutes les issues ont la même probabilité $p$. La condition de somme donne $n\,p=1$, donc $p=\frac1n$, et pour tout événement $A$ :
$$P(A)=\frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}=\frac{|A|}{|\Omega|}.$$
Ici $|A|$ désigne le nombre d'éléments de $A$. L'équiprobabilité ne se décrète pas : elle se **justifie** par la symétrie ou par les conditions du tirage (dé équilibré, pièce équilibrée, boules indiscernables au toucher, cartes bien battues).

**Exemples.**
- Avec un dé équilibré : $P(\text{obtenir un pair})=\frac{3}{6}=\frac12$.
- Avec un dé pipé dont les issues ont pour probabilités $0{,}1$ ; $0{,}2$ ; $0{,}15$ ; $0{,}25$ ; $0{,}05$ ; $0{,}25$ (somme $1$), on a $P(\text{pair})=0{,}2+0{,}25+0{,}25=0{,}70$ et $P(\text{issue}\ge 5)=0{,}05+0{,}25=0{,}30$. Le dé n'est pas équilibré : compter les issues donnerait un faux résultat.

> **Contre-exemple important.** Avec deux dés équilibrés, les sommes $2\,;\,3\,;\,\dots\,;\,12$ ne sont pas équiprobables. La somme $7$ est obtenue par $6$ couples d'issues, la somme $2$ par un seul : $P(S=7)=\frac{6}{36}=\frac16$ alors que $P(S=2)=\frac{1}{36}$. De même, tirer une boule rouge ou une boule bleue dans une urne ne donne pas deux événements équiprobables si les boules ne sont pas en même nombre.`,
      },
      {
        title: "3. Calculer une probabilité : contraire, réunion, inclusion",
        body: r`**1) Passage au contraire.** Pour tout événement $A$, $P(\overline{A})=1-P(A)$. C'est la technique reine dès que l'énoncé contient « au moins un », « au moins une fois », « différent de ». Le contraire de « au moins un » est « aucun ».

*Exemple.* On lance deux dés équilibrés et on note $A$ « obtenir au moins un $6$ ». Alors $\overline{A}$ est « n'obtenir aucun $6$ ». Chacun des deux dés a une probabilité $\frac56$ de ne pas donner $6$, donc par indépendance des deux lancers (ou en comptant $5\times 5=25$ couples favorables sur $36$) :
$$P(\overline{A})=\frac{25}{36},\qquad P(A)=1-\frac{25}{36}=\frac{11}{36}.$$

**2) Réunion d'événements.** En général $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. On ne peut écrire $P(A\cup B)=P(A)+P(B)$ que si $A$ et $B$ sont incompatibles. On a aussi les inégalités utiles :
$$P(A\cup B)\le P(A)+P(B),\qquad P(A\cap B)\le \min(P(A),P(B)),\qquad P(A\cap B)\ge P(A)+P(B)-1.$$
La dernière provient de $P(A\cap B)=P(A)+P(B)-P(A\cup B)$ et de $P(A\cup B)\le 1$.

**3) Inclusion.** Si $A\subset B$, alors $P(A)\le P(B)$, et même $P(B\setminus A)=P(B)-P(A)$, car $B=A\cup(B\setminus A)$ avec $A\cap(B\setminus A)=\varnothing$.

**4) Décomposition en événements incompatibles.** Pour $A,B$ quelconques :
$$A=(A\cap B)\cup(A\cap\overline{B}),\qquad P(A)=P(A\cap B)+P(A\cap\overline{B}).$$
Plus généralement, si $A_1,\dots,A_n$ sont deux à deux incompatibles, alors
$$P(A_1\cup\cdots\cup A_n)=P(A_1)+\cdots+P(A_n).$$

**Exemple guidé.** Dans un lycée, $60\%$ des élèves aiment les mathématiques ($M$), $50\%$ aiment la physique ($P$), et $30\%$ aiment les deux. Alors :
$$P(M\cup P)=0{,}6+0{,}5-0{,}3=0{,}8.$$
La probabilité d'aimer au moins l'une des deux matières vaut $0{,}8$ ; celle de n'aimer ni l'une ni l'autre vaut $1-0{,}8=0{,}2$. La probabilité d'aimer exactement l'une des deux vaut
$$P(M\cap\overline P)+P(\overline M\cap P)=(0{,}6-0{,}3)+(0{,}5-0{,}3)=0{,}5.$$

**Comptage et arbre des possibles.** En situation d'équiprobabilité, on compte les issues. Pour deux expériences successives, on peut dessiner un arbre des possibles : chaque chemin correspond à une issue, et le nombre d'issues est le nombre de feuilles. Pour un tirage **sans remise**, les nombres de possibilités diminuent à l'étape suivante ; pour un tirage **avec remise**, ils restent identiques.

*Exemple.* On tire deux cartes simultanément dans un jeu de $32$ cartes, puis on les ordonne par tirage successif sans remise. La probabilité d'obtenir deux rois est
$$P=\frac{4}{32}\times\frac{3}{31}=\frac{12}{992}=\frac{3}{248}.$$
En effet, il y a $4$ rois sur $32$ cartes au premier tirage, puis $3$ rois sur les $31$ cartes restantes.

> **Méthode « au moins un ».** Dès qu'un énoncé demande la probabilité d'un événement contenant « au moins », calcule d'abord celle de son contraire (« aucun »), puis retranche de $1$. Pense à vérifier que ton contraire est exact : le contraire de « au moins un $6$ » est « aucun $6$ », pas « un seul $6$ ».`,
      },
      {
        title: "4. Probabilité conditionnelle",
        body: r`**Motivation.** On jette un dé équilibré et on apprend que le résultat est pair. Quelle est alors la probabilité que le résultat soit un $6$ ? L'information « le résultat est pair » réduit l'univers à $\{2\,;\,4\,;\,6\}$, et parmi ces trois issues une seule convient : la probabilité cherchée est $\frac13$, et non $\frac16$. On note cette probabilité $P_{\text{pair}}(6)$ ou $P(6\mid\text{pair})$.

**Définition.** Soit $A$ et $B$ deux événements avec $P(A)>0$. La **probabilité de $B$ sachant $A$** (ou conditionnelle à $A$) est
$$P_A(B)=\frac{P(A\cap B)}{P(A)}.$$
On lit « probabilité de $B$ sachant que $A$ est réalisé ». L'événement $A$ devient le nouvel univers de référence ; on divise par $P(A)$ pour que la somme des probabilités des issues de $A$ vaille $1$.

**Vocabulaire.** Si $P(A)>0$, $P_A(B)$ se note aussi $P(B\mid A)$. La barre verticale se lit « sachant ». L'écriture $P(A\cap B)$ désigne, elle, la probabilité que $A$ et $B$ se réalisent tous les deux dans l'expérience complète : ne pas confondre $P(A\cap B)$ et $P_A(B)$.

**Propriétés.** Pour $A$ fixé avec $P(A)>0$, l'application $B\mapsto P_A(B)$ est une loi de probabilité sur $\Omega$ :
$$P_A(\varnothing)=0,\qquad P_A(\Omega)=1,\qquad P_A(A)=1,\qquad P_A(\overline B)=1-P_A(B),$$
$$P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C).$$
Ces formules se déduisent de la définition en divisant par $P(A)$.

**Formules de multiplication.** Pour tous événements $A,B$ :
$$P(A\cap B)=P(A)\,P_A(B)\quad\text{si }P(A)>0,\qquad P(A\cap B)=P(B)\,P_B(A)\quad\text{si }P(B)>0.$$
Ainsi, connaître $P_A(B)$ et $P(A)$ redonne $P(A\cap B)$.

**Exemple 1 (dé).** $P(\text{pair})=P(\{2\,;\,4\,;\,6\})=\frac12$ et $P(\{6\}\cap\text{pair})=P(\{6\})=\frac16$, donc
$$P_{\text{pair}}(6)=\frac{1/6}{1/2}=\frac13.$$

**Exemple 2 (population).** Dans une classe de $40$ élèves, il y a $24$ filles, dont $15$ font de l'allemand ; parmi les $16$ garçons, $5$ font de l'allemand. On choisit un élève au hasard.
- $P(\text{fille})=\frac{24}{40}=0{,}6$ et $P(\text{allemand})=\frac{20}{40}=0{,}5$.
- La probabilité que l'élève fasse allemand sachant que c'est une fille est $P_{\text{fille}}(\text{allemand})=\frac{15}{24}=\frac58=0{,}625$.
- La probabilité que ce soit une fille sachant qu'il fait allemand est $P_{\text{allemand}}(\text{fille})=\frac{15}{20}=\frac34=0{,}75$.

Ces deux probabilités conditionnelles sont **différentes** : $P_A(B)\ne P_B(A)$ en général. L'ordre de l'information et le choix de l'univers de référence changent tout.

**Exemple 3 (tirage sans remise).** Une urne contient $3$ boules rouges et $2$ boules bleues. On tire deux boules successivement sans remise. La probabilité que la deuxième soit rouge sachant que la première est rouge est $\frac{2}{4}=\frac12$ : il reste $4$ boules dont $2$ rouges. On a bien
$$P(R_1\cap R_2)=P(R_1)\,P_{R_1}(R_2)=\frac35\times\frac12=\frac{3}{10}.$$

> **Point de vigilance.** On ne peut définir $P_A(B)$ que si $P(A)>0$. Conditionner par un événement de probabilité nulle n'a pas de sens dans ce cadre. Par ailleurs, $P_A(B)$ et $P_A(\overline B)$ sont complémentaires, mais $P_A(B)$ et $P_{\overline A}(B)$ ne le sont pas.`,
      },
      {
        title: "5. Arbres pondérés et formule du produit",
        body: r`Un **arbre pondéré** représente une expérience aléatoire à plusieurs étapes. Sur chaque branche issue d'un nœud, on écrit la probabilité de l'événement correspondant **sachant que les événements précédents sont réalisés**. Voici les règles de calcul, à connaître par cœur.

**Règle 1 (somme aux nœuds).** La somme des probabilités des branches issues d'un même nœud vaut $1$. Par exemple, si d'un nœud partent deux branches vers $B$ et $\overline B$, alors $P_A(B)+P_A(\overline B)=1$.

**Règle 2 (produit le long d'un chemin).** La probabilité d'un chemin est le produit des probabilités des branches qui le composent. Pour deux étapes :
$$P(A\cap B)=P(A)\times P_A(B).$$
Pour trois étapes, le long d'un chemin $A$ puis $B$ puis $C$, la probabilité vaut
$$P(A\cap B\cap C)=P(A)\times P_A(B)\times P_{A\cap B}(C),$$
où la dernière probabilité est conditionnée par les deux événements précédents.

**Règle 3 (somme des chemins).** La probabilité d'un événement est la somme des probabilités des chemins qui le réalisent, à condition que ces chemins correspondent à des événements incompatibles (ce qui est le cas pour des feuilles distinctes d'un arbre). La somme de toutes les probabilités des feuilles vaut $1$.

**Exemple 1 (deux étapes avec remise).** On tire une boule dans une urne contenant $3$ rouges et $2$ bleues, on la remet, puis on tire à nouveau. Les branches du premier niveau portent $\frac35$ et $\frac25$ ; celles du second niveau portent les mêmes valeurs, car le tirage est avec remise. Pour le chemin $RB$ :
$$P(R_1\cap B_2)=\frac35\times\frac25=\frac{6}{25}=0{,}24.$$
La probabilité d'obtenir deux boules de même couleur est
$$P(RR)+P(BB)=\frac35\times\frac35+\frac25\times\frac25=\frac{9}{25}+\frac{4}{25}=\frac{13}{25}=0{,}52.$$
Les quatre feuilles $RR,RB,BR,BB$ ont pour probabilités $\frac9{25},\frac6{25},\frac6{25},\frac4{25}$, de somme $1$.

**Exemple 2 (deux étapes sans remise).** Même urne, mais cette fois on ne remet pas la première boule. Les branches du second niveau dépendent de la première :
- après $R_1$ (probabilité $\frac35$), il reste $2$ rouges et $2$ bleues : $P_{R_1}(R_2)=\frac24=\frac12$ et $P_{R_1}(B_2)=\frac24=\frac12$ ;
- après $B_1$ (probabilité $\frac25$), il reste $3$ rouges et $1$ bleue : $P_{B_1}(R_2)=\frac34$ et $P_{B_1}(B_2)=\frac14$.

Les chemins $RR,RB,BR,BB$ ont alors pour probabilités :
$$P(RR)=\frac35\times\frac12=\frac{3}{10},\quad P(RB)=\frac35\times\frac12=\frac{3}{10},$$
$$P(BR)=\frac25\times\frac34=\frac{3}{10},\quad P(BB)=\frac25\times\frac14=\frac{1}{10}.$$
On vérifie $\frac{3}{10}+\frac{3}{10}+\frac{3}{10}+\frac{1}{10}=1$. La probabilité d'obtenir deux boules de même couleur vaut $\frac{3}{10}+\frac{1}{10}=\frac25=0{,}4$. Celle d'obtenir exactement une rouge vaut $\frac{3}{10}+\frac{3}{10}=\frac35$.

**Exemple 3 (arbre à trois niveaux).** L'arbre suivant modélise un contrôle qualité : une pièce provient d'une machine $M_1$ (probabilité $0{,}6$) ou $M_2$ ($0{,}4$) ; puis elle est défectueuse $D$ ou conforme $\overline D$. Après $M_1$, $P_{M_1}(D)=0{,}02$ ; après $M_2$, $P_{M_2}(D)=0{,}05$. Les feuilles ont pour probabilités :
$$P(M_1\cap D)=0{,}6\times 0{,}02=0{,}012,\qquad P(M_2\cap D)=0{,}4\times 0{,}05=0{,}020.$$
Donc $P(D)=0{,}012+0{,}020=0{,}032$. Les branches issues de $M_1$ portent $0{,}02$ et $0{,}98$ (somme $1$), celles issues de $M_2$ portent $0{,}05$ et $0{,}95$.

> **Piège classique.** Sur un arbre pondéré, les probabilités portées par les branches du deuxième niveau ne sont pas $P(B)$ mais $P_A(B)$ : elles dépendent du chemin parcouru. Confondre les deux conduit à multiplier deux fois par la même probabilité ou à utiliser une probabilité marginale au mauvais endroit. Vérifie toujours que la somme des branches issues d'un nœud vaut $1$.`,
      },
      {
        title: "6. Formule des probabilités totales et formule de Bayes",
        body: r`**Partition de l'univers.** On appelle **partition** de $\Omega$ une famille d'événements $A_1,A_2,\dots,A_n$ deux à deux incompatibles (donc $A_i\cap A_j=\varnothing$ pour $i\ne j$) dont la réunion est $\Omega$. Autrement dit, exactement l'un des $A_i$ est réalisé à chaque issue. Le cas le plus fréquent est la partition $(A,\overline A)$.

**Théorème (formule des probabilités totales).** Soit $A_1,\dots,A_n$ une partition de $\Omega$ telle que $P(A_i)>0$ pour tout $i$, et soit $B$ un événement. Alors
$$P(B)=P(A_1\cap B)+P(A_2\cap B)+\cdots+P(A_n\cap B)=\sum_{i=1}^n P(A_i)\,P_{A_i}(B).$$
En particulier, pour la partition $(A,\overline A)$ (avec $0<P(A)<1$) :
$$P(B)=P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B).$$

**Démonstration.** Les événements $B\cap A_1,\dots,B\cap A_n$ sont deux à deux incompatibles (car les $A_i$ le sont) et leur réunion est $B\cap\Omega=B$. Par additivité de la probabilité,
$$P(B)=\sum_{i=1}^n P(B\cap A_i).$$
La formule de multiplication $P(B\cap A_i)=P(A_i)\,P_{A_i}(B)$ dans chacun des termes donne la formule des probabilités totales. Dans le cas $n=2$, on peut aussi utiliser le fait que $B$ est la réunion disjointe de deux feuilles d'un arbre : « $A$ puis $B$ » et « $\overline A$ puis $B$ ».

**Interprétation sur l'arbre.** La probabilité de $B$ est la somme de toutes les probabilités des chemins qui aboutissent à $B$. C'est la règle 3 de la section précédente.

**Exemple 1 (contrôle qualité).** Reprenons l'exemple de la section 5 : $P(M_1)=0{,}6$, $P(M_2)=0{,}4$, $P_{M_1}(D)=0{,}02$, $P_{M_2}(D)=0{,}05$. Alors
$$P(D)=0{,}6\times 0{,}02+0{,}4\times 0{,}05=0{,}012+0{,}020=0{,}032.$$
La probabilité qu'une pièce soit défectueuse vaut $3{,}2\%$.

**Exemple 2 (tirage sans remise).** Dans l'urne à $3$ rouges et $2$ bleues, la probabilité que la deuxième boule tirée soit rouge se calcule avec la partition $(R_1,B_1)$ :
$$P(R_2)=P(R_1)\,P_{R_1}(R_2)+P(B_1)\,P_{B_1}(R_2)=\frac35\times\frac12+\frac25\times\frac34=\frac{3}{10}+\frac{3}{10}=\frac35.$$
On observe que $P(R_2)=P(R_1)=\frac35$ : la probabilité d'obtenir une rouge au deuxième tirage est la même qu'au premier, bien que les tirages ne soient pas indépendants. C'est un résultat souvent surprenant, utile pour vérifier ses calculs.

**Formule de Bayes.** Si $0<P(A)<1$ et $P(B)>0$, alors
$$P_B(A)=\frac{P(A\cap B)}{P(B)}=\frac{P(A)\,P_A(B)}{P(A)\,P_A(B)+P(\overline A)\,P_{\overline A}(B)}.$$
**Démonstration.** Par définition $P_B(A)=\frac{P(A\cap B)}{P(B)}$. Par la formule de multiplication $P(A\cap B)=P(A)P_A(B)$, et par les probabilités totales le dénominateur vaut $P(B)=P(A)P_A(B)+P(\overline A)P_{\overline A}(B)$. D'où la formule.

**Interprétation.** Bayes permet de **renverser** une probabilité conditionnelle : connaître $P_A(B)$ (par exemple la fiabilité d'un test sachant que la personne est malade) et vouloir $P_B(A)$ (la probabilité d'être malade sachant que le test est positif). Ce sont deux quantités très différentes, et c'est le cœur des tests de dépistage.

**Exemple 3 (contrôle qualité, suite).** La probabilité qu'une pièce défectueuse provienne de $M_1$ est
$$P_D(M_1)=\frac{P(M_1\cap D)}{P(D)}=\frac{0{,}012}{0{,}032}=\frac{12}{32}=\frac38=0{,}375.$$
Bien que $M_2$ produise moins de pièces et soit moins fiable, elle est responsable de $62{,}5\%$ des pièces défectueuses, car $P_D(M_2)=\frac{0{,}020}{0{,}032}=0{,}625$.

> **Hypothèses à vérifier.** La formule des probabilités totales exige une **partition** : événements deux à deux incompatibles et de réunion $\Omega$. Si les événements se chevauchent, on compte deux fois certaines issues ; s'ils ne recouvrent pas tout $\Omega$, on oublie une partie des issues. Dans le cas $n=2$, il faut que $A$ et $\overline A$ soient tous deux de probabilité non nulle pour écrire les conditionnelles sans se poser de question.`,
      },
      {
        title: "7. Indépendance de deux événements",
        body: r`**Définition.** Deux événements $A$ et $B$ sont **indépendants** lorsque
$$P(A\cap B)=P(A)\times P(B).$$
Cette définition est symétrique en $A$ et $B$ et valable même si $P(A)=0$ ou $P(B)=0$. L'interprétation est intuitive : la réalisation de l'un ne change rien à la probabilité de l'autre.

**Propriété (version conditionnelle).** Si $P(A)>0$, alors $A$ et $B$ sont indépendants si et seulement si $P_A(B)=P(B)$. De même, si $P(B)>0$, ils sont indépendants si et seulement si $P_B(A)=P(A)$.

**Démonstration.** Si $P(A)>0$, la définition donne $P_A(B)=\frac{P(A\cap B)}{P(A)}$. L'égalité $P_A(B)=P(B)$ équivaut donc à $P(A\cap B)=P(A)P(B)$. Le second énoncé s'obtient en échangeant $A$ et $B$.

**Propriété (complémentaires).** Si $A$ et $B$ sont indépendants, alors $\overline A$ et $B$ sont indépendants, $A$ et $\overline B$ sont indépendants, et $\overline A$ et $\overline B$ sont indépendants.

**Démonstration.** Montrons $P(A\cap\overline B)=P(A)P(\overline B)$. Comme $\overline B$ et $B$ partitionnent $\Omega$, $P(A)=P(A\cap B)+P(A\cap\overline B)$, donc
$$P(A\cap\overline B)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)(1-P(B))=P(A)P(\overline B).$$
Les autres formules s'obtiennent par symétrie ou en remplaçant $A$ par $\overline A$.

**Exemple 1 (dé).** On lance un dé équilibré. Soit $A=\{1\,;\,2\}$ « obtenir $1$ ou $2$ » et $B=\{2\,;\,4\,;\,6\}$ « obtenir un pair ». On a $P(A)=\frac13$, $P(B)=\frac12$, $A\cap B=\{2\}$ donc $P(A\cap B)=\frac16$. Or $P(A)P(B)=\frac13\times\frac12=\frac16$. Donc $A$ et $B$ sont indépendants. Pourtant ils ne sont pas incompatibles (ils ont l'issue $2$ en commun) : indépendance et incompatibilité sont deux notions différentes.

**Exemple 2 (cartes).** Dans un jeu de $32$ cartes, $A$ « tirer un roi » a pour probabilité $\frac4{32}=\frac18$, $B$ « tirer un trèfle » a pour probabilité $\frac8{32}=\frac14$. L'événement $A\cap B$ est « tirer le roi de trèfle », de probabilité $\frac1{32}$. Comme $\frac18\times\frac14=\frac1{32}$, $A$ et $B$ sont indépendants : le fait de savoir que la carte est un trèfle ne change rien à la probabilité d'avoir un roi.

**Exemple 3 (calculs).** Si $A$ et $B$ sont indépendants avec $P(A)=0{,}4$ et $P(B)=0{,}7$, alors
$$P(A\cap B)=0{,}4\times 0{,}7=0{,}28,\qquad P(A\cup B)=0{,}4+0{,}7-0{,}28=0{,}82,$$
$$P(A\cap\overline B)=0{,}4\times 0{,}3=0{,}12,\qquad P(\overline A\cap\overline B)=0{,}6\times 0{,}3=0{,}18.$$
On vérifie que $0{,}82+0{,}18=1$.

**Incompatibilité et indépendance.** Si $A$ et $B$ sont incompatibles, $P(A\cap B)=0$. Ils sont alors indépendants si et seulement si $P(A)P(B)=0$, c'est-à-dire si l'un des deux est de probabilité nulle. En particulier, deux événements incompatibles de probabilités strictement positives ne sont **jamais** indépendants. Savoir que $A$ est réalisé rend alors $B$ impossible : l'information change tout.

**Répétition d'expériences indépendantes.** Quand on répète une même expérience dans des conditions identiques et indépendantes (lancers de dé, tirages avec remise), la probabilité d'une suite d'issues est le produit des probabilités de chaque étape. Par exemple, avec une pièce équilibrée, la probabilité d'obtenir $PPF$ dans cet ordre est $\frac12\times\frac12\times\frac12=\frac18$.

**Attention : indépendance n'est pas synonyme de « sans lien logique ».** Deux événements portant sur des expériences séparées sont souvent indépendants par modélisation, mais l'indépendance se **vérifie par le calcul** $P(A\cap B)=P(A)P(B)$, ou se **justifie par les conditions de l'expérience** (tirages avec remise, expériences distinctes). Pour trois événements, l'indépendance deux à deux ne suffit pas pour parler d'indépendance mutuelle : voir l'approfondissement.`,
      },
      {
        title: "8. Tableaux croisés et tests de dépistage",
        body: r`**Tableau croisé d'effectifs.** Un tableau à double entrée croise deux caractères sur une population. Les effectifs en marge donnent les totaux par ligne et par colonne. Passer aux probabilités consiste à diviser chaque effectif par l'effectif total $N$.

**Exemple.** Dans un groupe de $200$ personnes, on relève la pratique d'un sport $S$ et le fait de fumer $F$ :
- $F$ et $S$ : $20$ personnes ; $F$ et $\overline S$ : $40$ personnes ; total fumeurs : $60$.
- $\overline F$ et $S$ : $80$ personnes ; $\overline F$ et $\overline S$ : $60$ personnes ; total non-fumeurs : $140$.
- Total sportifs : $100$ ; total non-sportifs : $100$ ; total général : $200$.

On choisit une personne au hasard dans ce groupe. Alors
$$P(F)=\frac{60}{200}=0{,}3,\qquad P(S)=\frac{100}{200}=0{,}5,\qquad P(F\cap S)=\frac{20}{200}=0{,}1.$$
Les probabilités conditionnelles se lisent en se restreignant à une ligne ou une colonne :
$$P_F(S)=\frac{\text{effectif de }F\cap S}{\text{effectif de }F}=\frac{20}{60}=\frac13,\qquad P_S(F)=\frac{20}{100}=\frac15.$$
De même $P_{\overline F}(S)=\frac{80}{140}=\frac47$. On observe que $P(F)P(S)=0{,}3\times 0{,}5=0{,}15\ne 0{,}1=P(F\cap S)$ : le tabagisme et la pratique du sport ne sont pas indépendants dans ce groupe.

**Règle de lecture.** Pour calculer $P_A(B)$ dans un tableau, on ne divise jamais par l'effectif total $N$ : on divise par l'effectif de $A$ (la ligne ou la colonne qui sert de condition). $P_A(B)$ est la part de $B$ parmi les $A$. Pour $P(A\cap B)$, on divise par $N$.

**Test de dépistage.** On teste une population pour une maladie $M$. On note $T^+$ l'événement « le test est positif » et $T^-$ l'événement « le test est négatif ». On définit :
- la **prévalence** $p=P(M)$, proportion de malades dans la population testée ;
- la **sensibilité** $Se=P_M(T^+)$, probabilité qu'un malade soit testé positif ;
- la **spécificité** $Sp=P_{\overline M}(T^-)$, probabilité qu'une personne saine soit testée négative ; donc $P_{\overline M}(T^+)=1-Sp$ est le taux de faux positifs ;
- la **valeur prédictive positive** $VPP=P_{T^+}(M)$, probabilité d'être réellement malade sachant que le test est positif ; c'est la quantité qui intéresse le patient ;
- la **valeur prédictive négative** $VPN=P_{T^-}(\overline M)$.

Un arbre pondéré à deux étapes (malade ou non, puis test positif ou négatif) et la formule de Bayes donnent :
$$P(T^+)=p\,Se+(1-p)(1-Sp),\qquad VPP=\frac{p\,Se}{p\,Se+(1-p)(1-Sp)}.$$

**Exemple numérique.** Une maladie touche $1\%$ de la population : $p=0{,}01$. Le test a une sensibilité de $90\%$ ($Se=0{,}90$) et une spécificité de $95\%$ ($Sp=0{,}95$), donc $1-Sp=0{,}05$. Alors
$$P(T^+)=0{,}01\times 0{,}90+0{,}99\times 0{,}05=0{,}009+0{,}0495=0{,}0585.$$
Et
$$VPP=\frac{0{,}009}{0{,}0585}=\frac{90}{585}=\frac{2}{13}\approx 0{,}1538.$$
Ainsi, moins de $16\%$ des personnes testées positives sont réellement malades. Sur $100\,000$ personnes testées, il y a environ $1\,000$ malades (dont $900$ testés positifs) et $99\,000$ bien portants (dont $4\,950$ faux positifs) : parmi les $5\,850$ positifs, $900$ seulement sont malades.

**Pourquoi ce résultat contre-intuitif ?** La maladie est rare, donc les bien portants sont beaucoup plus nombreux que les malades. Même un faible taux de faux positifs ($5\%$) produit alors beaucoup plus de faux positifs que de vrais positifs. Si la prévalence était de $10\%$, on aurait
$$P(T^+)=0{,}10\times 0{,}90+0{,}90\times 0{,}05=0{,}09+0{,}045=0{,}135,\qquad VPP=\frac{0{,}09}{0{,}135}=\frac23\approx 0{,}667.$$
La valeur prédictive dépend fortement de la prévalence : c'est le **biais de base**.

**Valeur prédictive négative.** Avec les données initiales, $P(T^-)=1-P(T^+)=0{,}9415$, et $P(T^-\cap\overline M)=0{,}99\times 0{,}95=0{,}9405$. Donc
$$VPN=\frac{0{,}9405}{0{,}9415}=\frac{9405}{9415}=\frac{1881}{1883}\approx 0{,}9989.$$
Un test négatif rassure donc beaucoup, même si $10\%$ des malades sont faussement rassurés.

**Indépendance dans un tableau.** Deux caractères sont indépendants si et seulement si pour chaque ligne et chaque colonne, $P_A(B)=P(B)$ (ou $P(A\cap B)=P(A)P(B)$). Dans un tableau croisé, l'indépendance se lit aussi par la proportionnalité des lignes (ou des colonnes) : les effectifs de chaque ligne sont proportionnels aux effectifs du total, aux arrondis près.

> **Erreur classique.** Confondre $P_M(T^+)$ (sensibilité, propriété du test) et $P_{T^+}(M)$ (valeur prédictive, qui dépend aussi de la prévalence). Ces deux nombres ne sont pas égaux et ne mesurent pas la même chose.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre $P_A(B)$ et $P_B(A)$.** Elles ne sont égales que par hasard. Dans l'exemple de la classe, $P_{\text{fille}}(\text{allemand})=0{,}625$ alors que $P_{\text{allemand}}(\text{fille})=0{,}75$. Toujours repérer l'univers de référence.
- **Croire que $P(A\cap B)=P(A)P(B)$ pour tous les événements.** Cette égalité définit l'indépendance ; elle est fausse en général. Par exemple, pour $A=\{1\,;\,2\}$ et $B=\{2\,;\,4\,;\,6\}$ on a bien l'égalité, mais pour $A=\{1\,;\,2\}$ et $C=\{1\,;\,3\}$ on a $P(A\cap C)=\frac16$ et $P(A)P(C)=\frac19$.
- **Décréter l'équiprobabilité sans la justifier.** Les sommes de deux dés, les couleurs de boules en nombre inégal, les tirages sans remise ne donnent pas directement des issues équiprobables. Vérifier ou justifier la symétrie.
- **Confondre indépendance et incompatibilité.** Deux événements incompatibles de probabilité non nulle sont dépendants (savoir que l'un est réalisé empêche l'autre). Deux événements indépendants de probabilité non nulle se réalisent ensemble avec probabilité strictement positive.
- **Oublier le terme $P(A\cap B)$ dans $P(A\cup B)$.** Écrire $P(A\cup B)=P(A)+P(B)$ n'est valable que pour des événements incompatibles. Sinon, on compte deux fois l'intersection.
- **Mauvais contraire pour « au moins un ».** Le contraire de « au moins un $6$ » est « aucun $6$ », pas « un seul $6$ ». Pour « au moins une fois », penser à $1-P(\text{aucune fois})$.
- **Oublier un chemin ou en ajouter un incompatible.** Sur un arbre, on somme les probabilités des chemins qui réalisent l'événement ; deux feuilles distinctes correspondent à des événements incompatibles, donc on additionne. Mais les probabilités d'un même chemin se multiplient.
- **Mal pondérer un arbre.** Les branches d'une étape donnée portent des probabilités conditionnelles par l'historique, pas les probabilités marginales. La somme des branches issues d'un même nœud doit être $1$ : c'est un contrôle immédiat.
- **Appliquer les probabilités totales hors partition.** Les événements $A_i$ doivent être deux à deux incompatibles et de réunion $\Omega$. Sinon, on compte certaines issues plusieurs fois ou on en oublie.
- **Conditionner par un événement de probabilité nulle.** $P_A(B)=\frac{P(A\cap B)}{P(A)}$ n'a de sens que si $P(A)>0$. De même, ne pas utiliser $P_A(B)$ quand $P(A)=1$ sans vérifier que $P(\overline A)=0$ (branche de probabilité nulle sur l'arbre).
- **Confondre effectif et probabilité dans un tableau.** $P_A(B)$ se calcule en divisant par l'effectif de $A$, pas par l'effectif total ; $P(A\cap B)$ se calcule en divisant par l'effectif total.
- **Confondre sensibilité et valeur prédictive.** $P_M(T^+)$ mesure le test chez les malades ; $P_{T^+}(M)$ mesure la probabilité d'être malade après un test positif. Oublier la prévalence fausse l'interprétation.
- **Arrondir trop tôt.** Garder les fractions exactes jusqu'au bout et n'arrondir qu'à la fin, avec un nombre de chiffres significatifs raisonnable. Par exemple $\frac{2}{13}\approx 0{,}1538$ et non $0{,}15$ si une précision de $0{,}0005$ est demandée.
- **Rédiger sans phrase de conclusion.** Après un calcul de probabilité, écrire une phrase en français qui interprète le résultat dans le contexte de l'énoncé.

> **Réflexe avant de rendre.** Pour chaque calcul, écris au brouillon : univers, événement, formule utilisée, hypothèses vérifiées. Pour chaque résultat, demande-toi s'il est entre $0$ et $1$, et s'il est cohérent avec l'énoncé.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous dépassent le programme strict de Seconde, mais sont régulièrement utilisés dans les DS des grands lycées, aux olympiades et plus tard en Première et Terminale. Ils doivent être compris et savoir se démontrer, pas seulement récités.

**A. Espace probabilisé et axiomes de Kolmogorov.** Pour un univers $\Omega$ quelconque (fini ou infini), une probabilité est une fonction $P$ définie sur les événements (les parties de $\Omega$ en cadre fini) telle que :
1. $P(A)\ge 0$ pour tout événement $A$ ;
2. $P(\Omega)=1$ ;
3. si $A_1,A_2,\dots$ sont deux à deux incompatibles, alors $P\left(\bigcup_{i\ge 1}A_i\right)=\sum_{i\ge 1}P(A_i)$ (additivité pour les réunions dénombrables).
Les propriétés du cours se déduisent de ces axiomes. Sur un univers infini, un événement peut être non vide et de probabilité nulle. *Exemple :* on tire un réel $x$ uniformément dans $[0\,;\,1]$. Pour chaque réel $a\in[0\,;\,1]$, l'événement $\{a\}$ a probabilité $0$, car pour tout $n$, $P(\{a\})\le P([a-\frac1n\,;\,a+\frac1n]\cap[0;1])\le\frac2n$, et on fait tendre $n$ vers l'infini ; pourtant $P([0\,;\,1])=1$. Ainsi « probabilité nulle » ne signifie pas « impossible » dans les modèles continus, et « probabilité $1$ » ne signifie pas « certain » au sens logique.

**B. Formule du crible pour trois événements.** Pour tous $A,B,C$ :
$$P(A\cup B\cup C)=P(A)+P(B)+P(C)-P(A\cap B)-P(A\cap C)-P(B\cap C)+P(A\cap B\cap C).$$
*Démonstration.* Posons $D=A\cup B$. Alors $P(A\cup B\cup C)=P(D\cup C)=P(D)+P(C)-P(D\cap C)$. Or $P(D)=P(A)+P(B)-P(A\cap B)$ et $D\cap C=(A\cap C)\cup(B\cap C)$, donc $P(D\cap C)=P(A\cap C)+P(B\cap C)-P(A\cap B\cap C)$. En reportant et en regroupant les termes, on obtient la formule. Plus généralement, pour $n$ événements, la formule du crible alterne sommes des intersections de $1,2,\dots,n$ événements.

**C. Indépendance deux à deux et indépendance mutuelle.** Trois événements $A,B,C$ sont **mutuellement indépendants** lorsque
$$P(A\cap B)=P(A)P(B),\quad P(A\cap C)=P(A)P(C),\quad P(B\cap C)=P(B)P(C),\quad P(A\cap B\cap C)=P(A)P(B)P(C).$$
L'indépendance deux à deux ne suffit pas. *Contre-exemple :* $\Omega=\{1\,;\,2\,;\,3\,;\,4\}$ muni de l'équiprobabilité, $A=\{1\,;\,2\}$, $B=\{1\,;\,3\}$, $C=\{1\,;\,4\}$. Chaque événement a probabilité $\frac12$, chaque intersection deux à deux vaut $\{1\}$ de probabilité $\frac14=\frac12\times\frac12$, mais $A\cap B\cap C=\{1\}$ a probabilité $\frac14\ne\frac18$. Donc $A,B,C$ ne sont pas mutuellement indépendants. Si $A,B,C$ sont mutuellement indépendants, alors $A$ est indépendant de tout événement construit à partir de $B$ et $C$ (par exemple $B\cup C$, $B\cap C$, $B\setminus C$) ; on peut le montrer par les formules d'inclusion et de complémentaire.

**D. L'indépendance n'est pas stable par conditionnement.** Deux événements indépendants peuvent devenir dépendants lorsqu'on conditionne par un troisième. *Exemple :* on lance deux pièces équilibrées indépendantes ; $A$ « la première donne face », $B$ « la seconde donne face » et $E$ « les deux pièces donnent le même résultat ». On a $P(A)=P(B)=\frac12$, $P(A\cap B)=\frac14=P(A)P(B)$, donc $A$ et $B$ sont indépendants. Mais $P_E(A)=\frac{P(A\cap E)}{P(E)}=\frac{1/4}{1/2}=\frac12$, $P_E(B)=\frac12$ et $P_E(A\cap B)=\frac{1/4}{1/2}=\frac12\ne\frac12\times\frac12$. Conditionnellement à $E$, les deux pièces sont parfaitement liées : savoir que la première donne face force la seconde à donner face. À l'inverse, deux événements dépendants peuvent devenir indépendants conditionnellement à un troisième.

**E. Loi des grands nombres et interprétation fréquentiste.** Soit une expérience aléatoire et un événement $A$ de probabilité $p$. Répétons l'expérience $n$ fois de façon indépendante dans les mêmes conditions, et notons $S_n$ le nombre de réalisations de $A$ et $F_n=\frac{S_n}{n}$ la fréquence empirique. On a $\mathbb{E}(S_n)=np$, et la **loi faible des grands nombres** affirme que pour tout $\varepsilon>0$ :
$$\lim_{n\to+\infty}P\left(|F_n-p|\ge\varepsilon\right)=0.$$
*Démonstration dans le cas où $A$ est une issue d'un modèle fini (via l'inégalité de Bienaymé-Chebyshev).* Rappelons l'inégalité de Markov : si $Y\ge 0$, alors pour tout $a>0$, $P(Y\ge a)\le\frac{\mathbb{E}(Y)}{a}$. En effet, en notant $y_1,\dots,y_m$ les valeurs prises par $Y$, $\mathbb{E}(Y)=\sum_i y_iP(Y=y_i)\ge\sum_{y_i\ge a}y_iP(Y=y_i)\ge a\,P(Y\ge a)$. Appliquons-la à $Y=(F_n-p)^2$ et $a=\varepsilon^2$ :
$$P(|F_n-p|\ge\varepsilon)=P\left((F_n-p)^2\ge\varepsilon^2\right)\le\frac{\mathbb{E}\left((F_n-p)^2\right)}{\varepsilon^2}=\frac{p(1-p)}{n\,\varepsilon^2}\le\frac{1}{4n\,\varepsilon^2},$$
car $\mathbb{E}((F_n-p)^2)=\operatorname{Var}(F_n)=\frac{p(1-p)}{n}$ pour $n$ expériences indépendantes et $p(1-p)\le\frac14$ (le maximum de $x(1-x)$ est atteint en $x=\frac12$). Le majorant tend vers $0$ quand $n\to+\infty$ : c'est exactement la loi faible des grands nombres. Par exemple, pour des lancers de dé et $A$ « obtenir un $6$ » ($p=\frac16$), l'inégalité donne $P(|F_n-\frac16|\ge\varepsilon)\le\frac{5}{36n\varepsilon^2}$. L'écart typique de $F_n$ autour de $p$ est de l'ordre de $\sqrt{\frac{p(1-p)}{n}}$ : pour $n=10\,000$, il vaut environ $0{,}0037$. La loi des grands nombres n'affirme pas que les fréquences se rapprochent de façon monotone, ni qu'un retard se « rattrape » : elle affirme que les écarts se diluent quand $n$ grandit. C'est aussi la justification de la méthode de Monte-Carlo par simulation (voir le chapitre Python).

**F. Paradoxe des anniversaires.** Dans une classe de $n$ personnes, on suppose que les dates de naissance sont indépendantes et uniformément réparties sur $365$ jours (on ignore les années bissextiles et les jumeaux). La probabilité qu'au moins deux personnes aient la même date de naissance est
$$P_n=1-\frac{365\times 364\times\cdots\times(366-n)}{365^n}\quad\text{pour }1\le n\le 365.$$
En effet, l'événement contraire « toutes les dates sont différentes » se produit en choisissant la date de la première personne ($365$ possibilités), puis celle de la deuxième parmi les $364$ dates restantes, etc. ; il y a $365\times364\times\cdots\times(366-n)$ issues favorables sur $365^n$ issues équiprobables si on ordonne les personnes. Pour $n=23$, le produit vaut environ $0{,}4927$, donc $P_{23}\approx 0{,}5073> \frac12$. Pour $n=30$, $P_{30}\approx 0{,}7063$ ; pour $n=50$, $P_{50}\approx 0{,}9704$. Le seuil surprenant de $23$ s'explique par le nombre de paires : parmi $23$ personnes il y a $\binom{23}{2}=253$ paires, chacune ayant une petite probabilité $\frac{1}{365}$ de coïncidence ; les $253$ occasions s'accumulent vite.

**G. Paradoxe du Chevalier de Méré.** Le Chevalier de Méré pari que sur $4$ lancers d'un dé équilibré, un $6$ apparaît au moins une fois ; puis il modifie son pari en « un double-six apparaît au moins une fois en $24$ lancers de deux dés ». Calculons.
- Pour $4$ lancers d'un dé : $P(\text{au moins un }6)=1-P(\text{aucun }6)=1-\left(\frac56\right)^4=1-\frac{625}{1296}=\frac{671}{1296}\approx 0{,}5177>\frac12$.
- Pour $24$ lancers de deux dés : $P(\text{au moins un double-six})=1-\left(\frac{35}{36}\right)^{24}\approx 1-0{,}5086=0{,}4914<\frac12$.

Le second pari est donc légèrement défavorable, alors que l'espérance du nombre de succès est la même dans les deux jeux : $4\times\frac16=\frac23$ et $24\times\frac1{36}=\frac23$. L'espérance ne détermine pas la probabilité d'au moins un succès ; la structure des répétitions et la possibilité de succès multiples comptent. C'est en analysant ce type de questions que Pascal et Fermat ont posé les bases du calcul des probabilités (1654).

**H. Paradoxe de Monty Hall.** Trois portes : une cache une voiture, les deux autres une chèvre. Le candidat choisit une porte, disons la porte $1$. Le présentateur, qui sait où se trouve la voiture, ouvre alors une autre porte en révélant une chèvre, puis propose au candidat de conserver son choix ou de changer pour la troisième porte. Faut-il changer ? Notons $C_i$ l'événement « la voiture est derrière la porte $i$ ». On a $P(C_1)=P(C_2)=P(C_3)=\frac13$. Le candidat a choisi la porte $1$. Si la voiture est derrière la porte $1$ (probabilité $\frac13$), le présentateur peut ouvrir la porte $2$ ou la porte $3$ ; dans tous les cas, changer fait perdre. Si la voiture est derrière la porte $2$ ou la porte $3$ (probabilité $\frac23$), le présentateur est obligé d'ouvrir l'autre porte perdante, et changer fait gagner. Donc
$$P(\text{gagner en changeant})=\frac23,\qquad P(\text{gagner en gardant})=\frac13.$$
Il faut changer. L'hypothèse que le présentateur ouvre toujours une porte perdante et propose toujours de changer est essentielle : s'il ouvre une porte au hasard et peut dévoiler la voiture, l'analyse change.

**I. Faux positifs et formule de Bayes générale.** Pour une partition $A_1,\dots,A_n$ et un événement $B$ de probabilité non nulle,
$$P_B(A_k)=\frac{P(A_k)\,P_{A_k}(B)}{\sum_{i=1}^n P(A_i)\,P_{A_i}(B)}.$$
C'est la formule de Bayes sous sa forme générale. Elle montre que la responsabilité de la cause $A_k$ dans la réalisation de $B$ est proportionnelle au produit « probabilité a priori $\times$ vraisemblance ». En épidémiologie, prendre $A_1=M$ (malade), $A_2=\overline M$ (sain) et $B=T^+$ redonne la valeur prédictive positive. Le piège du dépistage est le **biais de base** : on néglige la faible prévalence $P(M)$ et on confond $P_{T^+}(M)$ avec la sensibilité $P_M(T^+)$.

**J. Paradoxe des deux enfants.** Une famille a deux enfants. On suppose que les quatre répartitions $(F,F)$, $(F,G)$, $(G,F)$, $(G,G)$ sont équiprobables (chaque enfant a probabilité $\frac12$ d'être une fille, indépendamment de l'autre).
- Si l'on apprend que **l'aîné** est une fille, les possibilités compatibles sont $(F,F)$ et $(F,G)$ : la probabilité que les deux soient filles est $\frac12$.
- Si l'on apprend seulement qu'**au moins l'un** des deux est une fille, les possibilités compatibles sont $(F,F)$, $(F,G)$, $(G,F)$ : la probabilité que les deux soient filles est $\frac13$.
L'information « au moins une fille » est moins précise que « l'aînée est une fille » ; le conditionnement modifie l'univers des cas possibles. Toujours revenir à l'univers conditionnel avant de compter.

> **Conseil de travail niveau LLG.** Atteindre l'excellence ne consiste pas à mémoriser des paradoxes, mais à savoir les **reconstruire** : poser l'univers, identifier l'événement conditionnant, écrire une partition, justifier l'équiprobabilité, appliquer Bayes. Entraîne-toi à rédiger les démonstrations de la loi des grands nombres et des formules de la section B sans regarder le cours.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Vocabulaire et modélisation.**
- $P(A)=\sum_{\omega\in A}P(\{\omega\})$ ; $P(\Omega)=1$, $P(\varnothing)=0$ ; $0\le P(A)\le1$.
- $A$ et $B$ incompatibles $\iff A\cap B=\varnothing$. $A$ et $B$ indépendants $\iff P(A\cap B)=P(A)P(B)$.
- $\overline{A\cup B}=\overline A\cap\overline B$ ; $\overline{A\cap B}=\overline A\cup\overline B$.
- Équiprobabilité (justifiée) : $P(A)=\frac{|A|}{|\Omega|}=\frac{\text{cas favorables}}{\text{cas possibles}}$.

**Calculs de base.**
- $P(\overline A)=1-P(A)$.
- $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ; si $A\cap B=\varnothing$, $P(A\cup B)=P(A)+P(B)$.
- $P(A\cap B)\ge P(A)+P(B)-1$ ; $P(A\cup B)\le P(A)+P(B)$.
- Si $A\subset B$ : $P(A)\le P(B)$ et $P(B\setminus A)=P(B)-P(A)$.
- $P(A\setminus B)=P(A)-P(A\cap B)$.

**Conditionnelles.**
- Pour $P(A)>0$ : $P_A(B)=\frac{P(A\cap B)}{P(A)}$.
- $P(A\cap B)=P(A)P_A(B)=P(B)P_B(A)$.
- $P_A(B)+P_A(\overline B)=1$ ; $P_A(B\cup C)=P_A(B)+P_A(C)-P_A(B\cap C)$.
- $P_A(B)\ne P_B(A)$ en général.

**Arbre pondéré.**
- Chaque branche porte une probabilité conditionnelle à l'historique.
- Somme des branches issues d'un nœud $=1$.
- Probabilité d'un chemin = produit des branches ; probabilité d'un événement = somme des chemins qui le réalisent.

**Probabilités totales et Bayes.**
- Partition $A_1,\dots,A_n$ : $P(B)=\sum_{i=1}^n P(A_i)P_{A_i}(B)$.
- Cas $n=2$ : $P(B)=P(A)P_A(B)+P(\overline A)P_{\overline A}(B)$.
- Bayes : $P_B(A)=\frac{P(A)P_A(B)}{P(B)}$ ; si $0<P(A)<1$, $P_B(A)=\frac{P(A)P_A(B)}{P(A)P_A(B)+P(\overline A)P_{\overline A}(B)}$.
- Forme générale : $P_B(A_k)=\frac{P(A_k)P_{A_k}(B)}{\sum_i P(A_i)P_{A_i}(B)}$.

**Indépendance.**
- $A,B$ indépendants $\iff P(A\cap B)=P(A)P(B)$.
- Si $P(A)>0$ : indépendants $\iff P_A(B)=P(B)$.
- Si $A,B$ indépendants, alors $(\overline A,B)$, $(A,\overline B)$, $(\overline A,\overline B)$ le sont aussi.
- Indépendants $\ne$ incompatibles. Incompatibles avec $P(A)>0,P(B)>0$ $\Rightarrow$ non indépendants.
- $A,B,C$ mutuellement indépendants $\iff$ les $3$ produits deux à deux et le produit triple sont égaux aux intersections correspondantes.

**Tableaux et tests.**
- $P_A(B)=\frac{\text{effectif de }A\cap B}{\text{effectif de }A}$ ; $P(A\cap B)=\frac{\text{effectif de }A\cap B}{N}$.
- Sensibilité $Se=P_M(T^+)$ ; spécificité $Sp=P_{\overline M}(T^-)$.
- $P(T^+)=p\,Se+(1-p)(1-Sp)$ avec $p=P(M)$.
- $VPP=P_{T^+}(M)=\frac{p\,Se}{p\,Se+(1-p)(1-Sp)}$.
- $VPN=P_{T^-}(\overline M)=\frac{(1-p)Sp}{(1-p)Sp+p(1-Se)}$.

**Approfondissement.**
- Loi des grands nombres : $F_n=\frac{S_n}{n}$, pour tout $\varepsilon>0$, $P(|F_n-p|\ge\varepsilon)\to0$.
- Inégalité de Markov : $Y\ge0\Rightarrow P(Y\ge a)\le\frac{\mathbb{E}(Y)}{a}$ ; Chebyshev : $P(|X-\mathbb{E}(X)|\ge\varepsilon)\le\frac{\operatorname{Var}(X)}{\varepsilon^2}$.
- Formule du crible à $3$ événements : $P(A\cup B\cup C)=\sum P(A)-\sum P(\text{paires})+P(A\cap B\cap C)$.
- Anniversaires : $P_n=1-\frac{365\cdot364\cdots(366-n)}{365^n}$ ($P_{23}\approx0{,}507$).`,
      },
    ],
    methods: [
      {
        title: "Modéliser une expérience aléatoire",
        body: r`1. Décrire précisément l'expérience et l'issue observée.
2. Choisir l'univers $\Omega$ : lister toutes les issues possibles.
3. Nommer les événements utiles en français, puis les écrire comme parties de $\Omega$.
4. Justifier la loi de probabilité : équiprobabilité (symétrie) ou probabilités données.
5. Traduire la question en opérations sur les événements et calculer.

**Exemple.** On lance deux dés équilibrés et on note $S$ la somme obtenue. L'univers est l'ensemble des $36$ couples $(d_1,d_2)$ avec $d_1,d_2\in\{1,\dots,6\}$, tous équiprobables par symétrie. L'événement $A$ « $S\ge 10$ » correspond aux couples $(4,6),(5,5),(6,4)$ pour $S=10$, $(5,6),(6,5)$ pour $S=11$ et $(6,6)$ pour $S=12$, soit $6$ issues favorables. Donc $P(A)=\frac{6}{36}=\frac16$.`,
      },
      {
        title: "Calculer une probabilité en situation d'équiprobabilité",
        body: r`1. Vérifier et justifier l'équiprobabilité (symétrie, tirage au hasard, remise).
2. Décrire l'univers par un arbre des possibles ou un tableau si les issues sont nombreuses.
3. Compter le nombre total d'issues $|\Omega|$.
4. Compter les issues favorables $|A|$, souvent en décomposant $A$ en cas incompatibles.
5. Conclure $P(A)=\frac{|A|}{|\Omega|}$ sous forme de fraction simplifiée.

**Exemple.** On tire deux cartes successivement, sans remise, dans un jeu de $32$ cartes. On veut la probabilité d'obtenir exactement un roi. L'univers ordonné contient $32\times31=992$ issues équiprobables. Pour compter les cas favorables : un roi au premier tirage et pas au second ($4\times28=112$ cas), ou pas de roi au premier et un roi au second ($28\times4=112$ cas). Donc $P=\frac{112+112}{992}=\frac{224}{992}=\frac{7}{31}$.

**Vérification par la méthode conditionnelle.** $P(\text{exactement un roi})=\frac{4}{32}\times\frac{28}{31}+\frac{28}{32}\times\frac{4}{31}=\frac{7}{31}$.`
      },
      {
        title: "Calculer une probabilité conditionnelle avec un tableau",
        body: r`1. Identifier l'événement qui conditionne (le « sachant que »).
2. Se restreindre à la ligne ou à la colonne correspondante : le dénominateur est l'effectif de cet événement.
3. Compter l'effectif de l'intersection « condition et événement cherché ».
4. Diviser l'effectif de l'intersection par l'effectif de la condition.
5. Vérifier que le résultat est entre $0$ et $1$ et l'interpréter.

**Exemple.** Dans une classe de $40$ élèves, $24$ sont des filles ; $15$ filles et $5$ garçons étudient l'allemand. On choisit un élève au hasard.
- $P(\text{fille sachant allemand})=\frac{\text{filles germanistes}}{\text{germanistes}}=\frac{15}{15+5}=\frac{15}{20}=\frac34=0{,}75$.
- $P(\text{allemand sachant fille})=\frac{\text{filles germanistes}}{\text{filles}}=\frac{15}{24}=\frac58=0{,}625$.

Les deux résultats sont différents : le premier restreint l'univers aux $20$ germanistes, le second aux $24$ filles.`,
      },
      {
        title: "Construire et exploiter un arbre pondéré",
        body: r`1. Découper l'expérience en étapes successives.
2. À chaque nœud, faire partir des branches correspondant à une partition de l'étape (événement et son contraire, ou plusieurs cas exclusifs).
3. Porter sur chaque branche la probabilité conditionnelle sachant le chemin déjà parcouru.
4. Contrôler que la somme des branches issues de chaque nœud vaut $1$.
5. Pour un événement, multiplier le long de chaque chemin qui le réalise, puis additionner les chemins incompatibles.

**Exemple.** Une entreprise utilise deux machines : $M_1$ pour $55\%$ de la production, $M_2$ pour $45\%$. Les taux de défaut sont respectivement $3\%$ et $6\%$. Sur l'arbre : racine $\to M_1$ ($0{,}55$) ou $M_2$ ($0{,}45$) ; puis $D$ avec $0{,}03$ ou $0{,}06$, et $\overline D$ avec $0{,}97$ ou $0{,}94$. Ainsi
$$P(D)=0{,}55\times0{,}03+0{,}45\times0{,}06=0{,}0165+0{,}027=0{,}0435,$$
et
$$P_D(M_1)=\frac{0{,}0165}{0{,}0435}=\frac{11}{29}\approx0{,}379.$$
Il y a donc environ $37{,}9\%$ de chances qu'une pièce défectueuse vienne de $M_1$.`,
      },
      {
        title: "Appliquer la formule des probabilités totales",
        body: r`1. Identifier une partition naturelle de l'univers (souvent un événement $A$ et son contraire $\overline A$).
2. Écrire la formule $P(B)=P(A\cap B)+P(\overline A\cap B)$.
3. Exprimer chaque terme avec la formule de multiplication : $P(A)P_A(B)$ et $P(\overline A)P_{\overline A}(B)$.
4. Lire les valeurs sur l'arbre ou dans l'énoncé, puis calculer et additionner.
5. Conclure et, si $P(B)>0$, calculer éventuellement $P_B(A)$ par Bayes.

**Exemple.** Deux urnes. L'urne $U_1$ contient $3$ boules rouges et $2$ bleues ; l'urne $U_2$ contient $1$ rouge et $4$ bleues. On choisit une urne au hasard (probabilité $\frac12$ chacune) puis une boule. Alors
$$P(R)=\frac12\times\frac35+\frac12\times\frac15=\frac{3}{10}+\frac{1}{10}=\frac{4}{10}=\frac25.$$
La boule tirée est rouge ; la probabilité qu'elle vienne de $U_1$ est
$$P_R(U_1)=\frac{\frac12\times\frac35}{\frac25}=\frac{3/10}{4/10}=\frac34.$$`,
      },
      {
        title: "Tester l'indépendance de deux événements",
        body: r`1. Écrire clairement $A$ et $B$ et calculer $P(A)$, $P(B)$.
2. Calculer $P(A\cap B)$ (intersection des deux événements).
3. Comparer $P(A\cap B)$ et $P(A)\times P(B)$.
4. Si les deux nombres sont égaux, conclure que $A$ et $B$ sont indépendants ; sinon, ils ne le sont pas.
5. Variante : si $P(A)>0$, comparer $P_A(B)$ et $P(B)$ ; conclure avec une phrase.

**Exemple.** Dans la classe de $40$ élèves précédente, $P(\text{fille})=\frac{24}{40}=0{,}6$, $P(\text{allemand})=\frac{20}{40}=0{,}5$ et $P(\text{fille}\cap\text{allemand})=\frac{15}{40}=0{,}375$. Or
$$P(\text{fille})\times P(\text{allemand})=0{,}6\times0{,}5=0{,}3\ne0{,}375.$$
Donc les événements « être une fille » et « faire allemand » ne sont pas indépendants : $P_{\text{fille}}(\text{allemand})=0{,}625\ne0{,}5=P(\text{allemand})$.`,
      },
      {
        title: "Interpréter un test de dépistage",
        body: r`1. Nommer les événements : $M$ « malade », $T^+$ « test positif ».
2. Traduire l'énoncé : prévalence $p=P(M)$, sensibilité $Se=P_M(T^+)$, spécificité $Sp=P_{\overline M}(T^-)$. En déduire $P_{\overline M}(T^+)=1-Sp$.
3. Construire l'arbre à deux niveaux ou écrire la formule des probabilités totales.
4. Calculer $P(T^+)=p\,Se+(1-p)(1-Sp)$.
5. Calculer la valeur prédictive positive $P_{T^+}(M)=\frac{p\,Se}{P(T^+)}$ et conclure en français.

**Exemple.** Prévalence $p=0{,}02$, sensibilité $Se=0{,}95$, spécificité $Sp=0{,}90$ (donc faux positifs $0{,}10$). Alors
$$P(T^+)=0{,}02\times0{,}95+0{,}98\times0{,}10=0{,}019+0{,}098=0{,}117.$$
Ainsi
$$P_{T^+}(M)=\frac{0{,}019}{0{,}117}=\frac{19}{117}\approx0{,}162.$$
Environ $16{,}2\%$ des personnes testées positives sont réellement malades. Un test positif ne signifie donc pas « être malade avec $95\%$ de certitude » : la faible prévalence explique ce résultat.`,
      },
    ],
  },
  "2nde-python": {
    objectives: [
      "Distinguer les types de base en Python ([[int]], [[float]], [[bool]], [[str]]) et prévoir le type d'une expression",
      "Lire et écrire une affectation, une saisie et un affichage, et distinguer [[=]] de l'égalité [[==]]",
      "Évaluer une expression booléenne et écrire une condition qui couvre exactement les cas voulus",
      "Écrire une boucle bornée [[for]] et une boucle non bornée [[while]] en justifiant la terminaison",
      "Définir et appeler une fonction avec paramètres et valeur de retour, en maîtrisant la portée des variables",
      "Créer, parcourir et modifier une liste, et programmer les algorithmes classiques (somme, maximum, moyenne, recherche, comptage)",
      "Prouver la correction d'un algorithme par un invariant de boucle et évaluer son coût asymptotique simple",
      "Simuler une expérience aléatoire et interpréter les fréquences obtenues par la loi des grands nombres",
    ],
    sections: [
      {
        title: "Introduction : penser algorithmique",
        body: r`Un **algorithme** est une suite finie et non ambiguë d'instructions permettant de résoudre un problème. Un **programme** est l'écriture d'un algorithme dans un langage exécutable par une machine. Python est aujourd'hui l'un des langages les plus utilisés dans l'enseignement, la recherche et l'industrie : sa syntaxe lisible en fait un excellent support pour apprendre à raisonner.

Le programme de Seconde poursuit trois objectifs complémentaires :
- **Lire et comprendre** un programme : savoir ce qu'il calcule, pourquoi il s'arrête, combien d'opérations il effectue ;
- **Écrire** des programmes courts et corrects : variables, affectations, conditions, boucles, fonctions, listes ;
- **Résoudre des problèmes mathématiques** par l'algorithmique : calculer une somme, déterminer un maximum, chercher une valeur, tester une divisibilité, simuler une expérience aléatoire, estimer une probabilité.

**Prérequis** : opérations élémentaires sur les nombres, comparaisons, logique booléenne, notion de fonction mathématique et d'intervalle. Aucune connaissance préalable de la programmation n'est supposée.

**Attentes des grands lycées.** On y attend un code **lisible** (noms de variables parlants, indentation rigoureuse, commentaires utiles), **testé** sur des cas limites, et surtout **justifié** : pourquoi la boucle s'arrête-t-elle ? pourquoi la valeur renvoyée est-elle la bonne ? combien d'opérations l'algorithme effectue-t-il ? Un élève qui écrit un programme qui « marche sur un exemple » mais qui ne sait pas expliquer son fonctionnement ou qui échoue sur une liste vide n'a pas encore atteint le niveau attendu.

**Convention de lecture.** Dans ce cours, les programmes apparaissent dans des blocs encadrés, par exemple :
[code]
print(2 + 3)
[/code]
Les éléments de syntaxe en ligne sont notés entre doubles crochets, comme [[range(5)]]. Tous les programmes ont été vérifiés : les résultats indiqués dans les commentaires sont exacts.`,
      },
      {
        title: "1. Variables, types, affectation, saisie et affichage",
        body: r`En Python, une **variable** est un nom associé à une valeur. On la crée par une **affectation** de la forme [[x = expression]] : Python évalue d'abord l'expression à droite du signe [[=]], puis associe le résultat au nom situé à gauche. Une variable doit être affectée avant d'être lue ; sinon Python lève une erreur [[NameError]]. Les noms autorisés contiennent lettres, chiffres et tiret bas, ne commencent pas par un chiffre, et sont sensibles à la casse ([[note]] et [[Note]] sont deux variables différentes). On évite les mots réservés du langage comme [[if]], [[for]], [[def]], [[return]], [[True]], [[False]].

**Types de base.**
- [[int]] : entier, par exemple [[42]], [[-7]], [[10**20]] (les entiers Python ont une taille illimitée en pratique) ;
- [[float]] : nombre à virgule flottante, par exemple [[3.14]], [[-0.5]] ; on écrit toujours le point décimal ;
- [[bool]] : booléen, à deux valeurs [[True]] et [[False]] ;
- [[str]] : chaîne de caractères entre guillemets, par exemple [[\"maths\"]] ou [['a']].

On interroge le type d'une valeur avec [[type(x)]] : [[print(type(3))]] affiche [[<class 'int'>]]. Les conversions usuelles sont [[int(...)]], [[float(...)]] et [[str(...)]]. Par exemple [[int(\"42\")]] vaut [[42]], [[float(\"3.5\")]] vaut [[3.5]] et [[str(17)]] vaut [[\"17\"]]. En revanche, [[int(\"3.5\")]] lève une erreur [[ValueError]], car la chaîne n'est pas l'écriture d'un entier.

**Opérateurs.** Les opérateurs arithmétiques sont [[+]], [[-]], [[*]], [[/]], [[//]], [[%]] et [[**]].
- [[a / b]] est toujours une division réelle : [[7 / 2]] vaut [[3.5]] et [[10 / 2]] vaut [[5.0]] (type [[float]]).
- [[a // b]] est la division entière (partie entière inférieure du quotient) : [[7 // 2]] vaut [[3]].
- [[a % b]] est le reste de la division euclidienne : [[7 % 2]] vaut [[1]].
- [[a ** b]] calcule la puissance $a^b$ : [[2 ** 10]] vaut [[1024]].

[code]
a = 17
b = 5
print(a + b)    # 22
print(a - b)    # 12
print(a * b)    # 85
print(a / b)    # 3.4
print(a // b)   # 3
print(a % b)    # 2
print(a ** 2)   # 289
[/code]

**Priorités.** La puissance [[**]] est prioritaire sur les multiplications et divisions, elles-mêmes prioritaires sur les additions et soustractions. Ainsi [[2 ** 3 ** 2]] vaut $2^9=512$ (la puissance s'associe de droite à gauche) et [[-2 ** 2]] vaut $-4$, alors que [[(-2) ** 2]] vaut $4$. En cas de doute, **parenthésage** : c'est une question de clarté autant que de correction.

**Affectation et égalité mathématique.** Le signe [[=]] n'est pas le symbole « égal » des mathématiques. L'instruction [[x = x + 1]] a un sens : elle augmente la valeur de [[x]] de $1$. On peut aussi écrire [[x += 1]], [[x -= 2]], [[x *= 3]], qui sont des affectations abrégées. Pour tester une égalité, on utilise [[==]].

[code]
x = 3
x = x + 2
x = x * x
print(x)        # 25
a, b = 1, 2
a, b = b, a
print(a, b)     # 2 1
[/code]

Ici la variable [[x]] vaut successivement $3$, puis $5$, puis $25$. La double affectation [[a, b = b, a]] échange les valeurs des deux variables.

**Saisie et affichage.** La fonction [[input(\"question\")]] affiche la question et attend que l'utilisateur tape quelque chose ; elle renvoie **toujours une chaîne de caractères**. Pour obtenir un nombre, il faut donc convertir :
[code]
age = int(input(\"Quel est votre age ? \"))
print(\"Dans deux ans, vous aurez\", age + 2, \"ans.\")
[/code]
Si l'utilisateur tape [[15]], le programme affiche [[Dans deux ans, vous aurez 17 ans.]]. Sans la conversion [[int(...)]], [[age + 2]] serait une erreur de type [[TypeError]], car on ne peut pas additionner une chaîne et un entier. La fonction [[print]] accepte plusieurs valeurs séparées par des virgules et les affiche séparées par une espace ; elle ajoute un retour à la ligne à la fin. On peut aussi utiliser une f-string : [[print(f\"Dans deux ans, vous aurez {age + 2} ans.\")]].

**Nombres flottants.** Les [[float]] sont codés en binaire avec une précision finie. Ainsi :
[code]
print(0.1 + 0.2)          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)   # False
print(abs(0.1 + 0.2 - 0.3))   # 5.551115123125783e-17
[/code]
Il ne faut donc pas tester l'égalité de deux flottants avec [[==]] lorsqu'ils résultent de calculs : on teste si leur écart absolu est inférieur à une tolérance, par exemple [[abs(x - y) < 1e-10]]. En revanche, les entiers sont exacts.

**Division entière avec des nombres négatifs.** Pour $b>0$ et $a$ entier, Python définit $q=a//b$ et $r=a\%b$ par $a=bq+r$ avec $0\le r<b$. Par exemple [[-7 // 2]] vaut [[-4]] et [[-7 % 2]] vaut [[1]], car $-7=2\times(-4)+1$. Ce comportement (division « plancher ») est cohérent avec la formule mais surprend ; en Seconde, on travaille le plus souvent sur des entiers positifs.

> **Règle d'or.** Avant d'écrire une ligne, savoir si l'on manipule un entier, un flottant ou une chaîne. La plupart des erreurs de débutant viennent d'une confusion de type ou d'une conversion oubliée.`,
      },
      {
        title: "2. Expressions booléennes et instruction conditionnelle",
        body: r`Un **booléen** est une valeur vraie ([[True]]) ou fausse ([[False]]). Les opérateurs de comparaison sont [[==]] (égal à), [[!=]] (différent de), [[<]], [[<=]], [[>]], [[>=]]. Le résultat d'une comparaison est un booléen. On combine les booléens avec [[and]] (et), [[or]] (ou inclusif) et [[not]] (non). Les priorités sont : comparaisons d'abord, puis [[not]], puis [[and]], puis [[or]]. Encore une fois, des parenthèses évitent bien des erreurs.

**Tables de vérité.** Pour $P$ et $Q$ booléens :
- [[P and Q]] est vrai seulement si $P$ et $Q$ sont tous deux vrais ;
- [[P or Q]] est faux seulement si $P$ et $Q$ sont tous deux faux ;
- [[not P]] est vrai si et seulement si $P$ est faux.

**Comparaisons en chaîne.** Python autorise [[0 <= x <= 1]], qui signifie [[0 <= x and x <= 1]] (l'expression [[x]] n'est évaluée qu'une fois). De même [[2 <= x < 5]] traduit exactement « $x\in[2\,;\,5[$ ». C'est plus lisible que [[2 <= x and x < 5]] et mathématiquement équivalent.

**Évaluation paresseuse (court-circuit).** Dans [[P and Q]], si $P$ est faux, Python ne calcule pas $Q$. Dans [[P or Q]], si $P$ est vrai, Python ne calcule pas $Q$. Cela permet d'écrire une condition protégée :
[code]
x = 0
if x != 0 and 10 / x > 2:
    print(\"10/x > 2\")
else:
    print(\"condition fausse ou x nul\")
[/code]
Ici [[10 / x]] n'est jamais évalué quand [[x == 0]], donc aucune erreur de division par zéro n'est déclenchée.

**Instruction conditionnelle.** La forme générale est :
[code]
if condition1:
    bloc1
elif condition2:
    bloc2
else:
    bloc3
[/code]
Le deux-points et l'**indentation** (en pratique quatre espaces) sont obligatoires : ils délimitent le bloc exécuté conditionnellement. Python évalue [[condition1]] ; si elle est vraie, il exécute le premier bloc et saute le reste. Sinon il évalue [[condition2]] ; et ainsi de suite ; si aucune condition n'est vraie, il exécute le bloc [[else]] (s'il existe). Un seul bloc est exécuté au maximum. On peut mettre autant de [[elif]] que nécessaire ; le [[else]] est facultatif.

**Exemple : fonction définie par morceaux.** Soit
$$f(x)=\begin{cases} x^2 & \text{si } x<0,\\ x+1 & \text{si } 0\le x\le 2,\\ 3x-1 & \text{si } x>2.\end{cases}$$
On peut l'écrire :
[code]
def f(x):
    if x < 0:
        y = x ** 2
    elif x <= 2:
        y = x + 1
    else:
        y = 3 * x - 1
    return y

print(f(-2))   # 4
print(f(0))    # 1
print(f(2))    # 3
print(f(3))    # 8
[/code]
Ici le deuxième test [[x <= 2]] n'est évalué que si [[x < 0]] est faux, donc dans ce cas $x\ge 0$ ; et le troisième cas correspond à $x>2$. Les trois cas sont exhaustifs et deux à deux disjoints. Vérifions : $f(-2)=(-2)^2=4$ ; $f(0)=0+1=1$ (et non $0^2$) ; $f(2)=2+1=3$ ; $f(3)=3\times3-1=8$.

**Exemple : années bissextiles.** Une année $a$ est bissextile si et seulement si elle est divisible par $4$ sans être divisible par $100$, ou si elle est divisible par $400$. On écrit la condition complète entre parenthèses :
[code]
def est_bissextile(annee):
    return (annee % 4 == 0 and annee % 100 != 0) or annee % 400 == 0

print(est_bissextile(2000))   # True
print(est_bissextile(1900))   # False
print(est_bissextile(2024))   # True
print(est_bissextile(2023))   # False
[/code]

**Erreurs classiques.**
- Écrire [[if x = 3:]] : c'est une erreur de syntaxe, il faut [[==]] pour tester.
- Écrire [[if x == 3 or 4:]] : l'expression vaut toujours vrai, car [[4]] est un entier non nul, considéré comme vrai dans une condition. Il faut écrire [[if x == 3 or x == 4:]].
- Mettre [[x > 0]] dans un premier [[if]], puis un second [[if x < 0]] séparé : on paie deux tests, et si $x=0$ aucun bloc n'est exécuté. Avec [[if]] / [[elif]] / [[else]], on garantit qu'exactement un cas est traité.
- Mauvais ordre des [[elif]] : si l'on teste [[age < 60]] avant [[age < 12]], tous les enfants de moins de 12 ans sont capturés par le premier test. Les seuils doivent être testés dans un ordre logique cohérent.
- Oublier le deux-points ou mal indenter un bloc : Python lève [[SyntaxError]] ou [[IndentationError]], ou plus sournoisement exécute un bloc qu'on ne voulait pas.

> **Méthode de vérification.** Pour une condition, teste toujours les valeurs aux frontières (ici $0$, $2$, $3$) et une valeur de chaque intervalle. Une condition d'intervalle se traduit par [[a <= x and x <= b]] (ou [[a <= x <= b]]), jamais par [[a <= x or x <= b]].`,
      },
      {
        title: "3. Boucles bornées : for et range",
        body: r`Une **boucle** répète un bloc d'instructions. La boucle **bornée** [[for]] s'utilise quand le nombre de répétitions est connu à l'avance. Sa forme est :
[code]
for variable in range(...):
    bloc
[/code]
À chaque tour, la variable de boucle prend successivement les valeurs fournies par l'objet [[range]]. Le bloc est indenté. Après la dernière valeur, la boucle s'arrête et l'exécution se poursuit après le bloc.

**La fonction range.** Elle décrit une suite d'entiers en progression arithmétique :
- [[range(n)]] parcourt $0,1,2,\dots,n-1$ : il y a $n$ valeurs et la borne $n$ est **exclue**. Ainsi [[range(5)]] donne $0,1,2,3,4$.
- [[range(a, b)]] parcourt $a,a+1,\dots,b-1$ : $b$ est exclu. Ainsi [[range(1, 6)]] donne $1,2,3,4,5$.
- [[range(a, b, p)]] parcourt les entiers à partir de $a$, de pas $p$, strictement avant $b$ si $p>0$ (strictement après $b$ si $p<0$). Ainsi [[range(0, 10, 2)]] donne $0,2,4,6,8$ et [[range(5, 0, -1)]] donne $5,4,3,2,1$.
- Si $a\ge b$ avec $p>0$, la boucle ne fait aucun tour : [[range(3, 3)]] est vide.

[code]
print(list(range(5)))        # [0, 1, 2, 3, 4]
print(list(range(1, 6)))     # [1, 2, 3, 4, 5]
print(list(range(0, 10, 2))) # [0, 2, 4, 6, 8]
print(list(range(5, 0, -1))) # [5, 4, 3, 2, 1]
print(list(range(3, 3)))     # []
[/code]
Ici [[list(...)]] sert uniquement à afficher le contenu de [[range]] ; dans un programme, on écrit directement [[for i in range(5):]].

**Schéma accumuler.** On initialise une variable avant la boucle, on la met à jour à chaque tour, puis on l'utilise après la boucle. C'est le schéma le plus fréquent.
[code]
s = 0
for i in range(1, 101):
    s = s + i
print(s)    # 5050
[/code]
La variable [[s]] vaut successivement $0$, puis $0+1=1$, $1+2=3$, $3+3=6$, etc. À la fin, $s=1+2+\cdots+100=\frac{100\times101}{2}=5050$.

**Exemple : compter les multiples de 7 jusqu'à 100.**
[code]
compteur = 0
for n in range(1, 101):
    if n % 7 == 0:
        compteur = compteur + 1
print(compteur)    # 14
[/code]
Les multiples de $7$ entre $1$ et $100$ sont $7,14,\dots,98$, soit $98/7=14$ valeurs. L'initialisation [[compteur = 0]] est **avant** la boucle. Si on la plaçait dans la boucle, le compteur serait remis à zéro à chaque tour et vaudrait $0$ ou $1$ à la fin.

**Exemple : factorielle.** Pour $n\ge 1$, on note $n!=1\times2\times\cdots\times n$. On initialise le produit à $1$ (et non à $0$, qui absorberait tout le produit).
[code]
produit = 1
for k in range(1, 6):
    produit = produit * k
print(produit)    # 120
[/code]
On obtient $1\times2\times3\times4\times5=120$. Pour $n=0$, la boucle [[for k in range(1, 1):]] ne fait aucun tour et le produit reste $1$, ce qui correspond à la convention $0!=1$.

**Trace d'exécution.** Pour [[s = 0]] suivi de [[for i in range(1, 4): s = s + i]], on peut présenter un tableau de valeurs :
- avant la boucle : $s=0$ ;
- tour [[i = 1]] : $s=1$ ;
- tour [[i = 2]] : $s=3$ ;
- tour [[i = 3]] : $s=6$ ;
- fin : $s=6$.
La variable [[i]] reste définie après la boucle en Python et vaut sa dernière valeur ; mieux vaut ne pas s'en servir après la boucle pour garder un code clair. On peut utiliser [[for _ in range(n):]] lorsque la variable de boucle n'est pas utilisée.

**Boucles imbriquées (aperçu).** Une boucle peut en contenir une autre. Le bloc intérieur est exécuté en entier à chaque tour de la boucle extérieure : avec deux boucles de $n$ tours, le bloc le plus profond est exécuté $n^2$ fois. C'est un point essentiel pour l'analyse de complexité (voir l'approfondissement).

**Erreurs classiques.** [[range(1, 6)]] ne contient pas $6$ ; pour aller de $1$ à $6$ inclus, il faut [[range(1, 7)]]. De même, [[range(5)]] a $5$ éléments, pas $6$. Modifier la variable de boucle [[i]] dans le bloc ne change pas la suite des valeurs parcourues par [[for]] : la boucle suit [[range]] jusqu'au bout.

> **Choisir entre for et while.** Utilise [[for]] dès que le nombre de tours est connu, ou lorsque tu parcours une liste ; c'est plus sûr et plus lisible. Réserve [[while]] aux situations où l'on s'arrête dès qu'une condition devient fausse et où le nombre de tours n'est pas connu à l'avance.`,
      },
      {
        title: "4. Boucles non bornées : while, terminaison et variant",
        body: r`La boucle **non bornée** [[while]] répète un bloc **tant qu'une condition est vraie** :
[code]
while condition:
    bloc
[/code]
La condition est évaluée **avant** chaque tour. Si elle est fausse dès le départ, le bloc n'est jamais exécuté. Si elle reste vraie indéfiniment, la boucle ne s'arrête jamais : c'est une **boucle infinie**, à éviter absolument. Il faut donc toujours se demander : qu'est-ce qui fait que la condition finira par devenir fausse ?

**Exemple 1 : doubler jusqu'à dépasser 20.**
[code]
k = 1
while k < 20:
    k = k * 2
print(k)    # 32
[/code]
La variable [[k]] prend les valeurs $1,2,4,8,16$ au moment des tests (tous vrais), puis $32$ après le cinquième tour ; le test $32<20$ est faux et la boucle s'arrête. La valeur affichée est $32$, et non $16$ : c'est la valeur qui a fait échouer la condition.

**Exemple 2 : algorithme d'Euclide.** Pour deux entiers $a$ et $b$ avec $b>0$, l'algorithme d'Euclide calcule leur PGCD :
[code]
def pgcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(pgcd(48, 18))     # 6
print(pgcd(1071, 462))  # 21
[/code]
Traçons [[pgcd(48, 18)]] : $(a,b)=(48,18)$, puis $(18,12)$, puis $(12,6)$, puis $(6,0)$, et la boucle s'arrête ; la fonction renvoie $6$. Pour [[pgcd(1071, 462)]] : $(1071,462)\to(462,147)\to(147,21)\to(21,0)$, d'où le retour $21$. On vérifie que $1071=21\times51$, $462=21\times22$ et $\operatorname{pgcd}(51,22)=1$.

**Pourquoi la boucle s'arrête-t-elle ?** Ici $b$ est un entier positif ou nul. À chaque tour, le nouveau $b$ est l'ancien $a\% b$, qui est strictement inférieur à l'ancien $b$ et positif ou nul. La suite des valeurs de $b$ est donc une suite d'entiers naturels strictement décroissante : elle ne peut pas être infinie, elle atteint nécessairement $0$ en au plus $b$ étapes. On dit que $b$ est un **variant** de boucle.

**Variant de boucle.** De façon générale, pour prouver qu'une boucle [[while condition:]] termine, on exhibe une quantité entière $V$ telle que :
1. $V\ge 0$ au début de chaque tour ;
2. $V$ diminue strictement d'au moins $1$ à chaque tour.
Alors le nombre de tours est au plus la valeur initiale de $V$, donc la boucle s'arrête. Le variant peut être un compteur de tours restants, une différence, une taille de liste, etc.

**Exemple 3 : somme des chiffres d'un entier.** Pour $n\ge 0$, on sépare le chiffre des unités avec [[n % 10]] et on l'ôte avec [[n // 10]].
[code]
n = 9875
m = n
s = 0
while m > 0:
    s = s + m % 10
    m = m // 10
print(s)    # 29
print(n)    # 9875
[/code]
Les valeurs successives de [[m]] sont $9875$, $987$, $98$, $9$, $0$ : on a additionné $5+7+8+9=29$. On a travaillé sur une copie [[m]] pour ne pas modifier [[n]]. Ici le variant est [[m]] lui-même : pour $m>0$, [[m // 10]] est strictement plus petit que [[m]] et reste positif ou nul.

**Exemple 4 : plus petite puissance de 2 supérieure ou égale à 1000.**
[code]
p = 1
n = 0
while p < 1000:
    p = p * 2
    n = n + 1
print(p, n)    # 1024 10
[/code]
On obtient $p=1024=2^{10}$ au bout de $n=10$ multiplications. En effet $2^9=512<1000$ et $2^{10}=1024\ge1000$. Pour un entier $N\ge 1$ quelconque, le nombre de tours est le plus petit entier $n$ tel que $2^n\ge N$, de l'ordre de $\log_2 N$.

**Sortie anticipée avec break.** L'instruction [[break]] interrompt immédiatement la boucle et fait sortir de celle-ci. Exemple :
[code]
n = 1
while True:
    if n * n > 50:
        break
    n = n + 1
print(n)    # 8
[/code]
La condition [[True]] est toujours vraie, mais la boucle s'arrête dès que $n^2>50$. Les carrés successifs sont $1,4,9,16,25,36,49$ pour $n=1,\dots,7$, puis $8^2=64>50$ : la boucle s'arrête pour $n=8$, qui est affiché. Une boucle [[while True:]] doit toujours contenir un [[break]] atteignable, sous peine de boucle infinie.

**Erreurs classiques.**
- Oublier de mettre à jour la variable qui intervient dans la condition : [[while k < 20: print(k)]] ne s'arrête jamais car [[k]] ne change pas.
- Mettre la mise à jour dans la mauvaise branche d'un [[if]] : la condition peut rester vraie indéfiniment.
- Utiliser une condition sur des flottants que l'on ne peut pas atteindre exactement, par exemple [[while x != 0:]] avec [[x = x - 0.1]] : préférer [[while x > 1e-12:]] ou un nombre fixé de tours.
- Confondre [[while]] et [[for]] : si l'on sait qu'il faut exactement $10$ tours, [[for i in range(10):]] est plus simple et évite l'oubli de compteur.
- Oublier qu'une boucle [[while]] peut ne faire aucun tour : si la condition est fausse dès le début, la valeur finale est la valeur initiale.

> **Réflexe.** Juste avant d'écrire un [[while]], explicite le variant : « à chaque tour, telle quantité entière positive diminue strictement ». C'est la garantie de terminaison et un réflexe attendu aux grands lycées.`,
      },
      {
        title: "5. Fonctions : définition, paramètres, retour et portée",
        body: r`Une **fonction** regroupe un bloc de code réutilisable sous un nom. On la **définit** avec [[def]] :
[code]
def nom(parametres):
    instructions
    return valeur
[/code]
L'en-tête se termine par deux-points ; le corps est indenté. Les **paramètres** sont des noms de variables qui reçoivent les valeurs fournies lors de l'appel. L'instruction [[return]] renvoie une valeur à l'appelant et termine immédiatement l'exécution de la fonction. Un **appel** remplace l'expression [[nom(arguments)]] par la valeur renvoyée.

**Exemple 1 : fonction carré.**
[code]
def carre(x):
    return x * x

print(carre(5))    # 25
print(carre(-3))   # 9
print(carre(2.5))  # 6.25
[/code]
Ici $x$ est le paramètre ; lors de l'appel [[carre(5)]], $x$ reçoit la valeur $5$ et la fonction renvoie $25$. On peut appeler une fonction avec des entiers, des flottants, et même une expression : [[carre(2 + 3)]] vaut $25$.

**Exemple 2 : moyenne de deux nombres.**
[code]
def moyenne(a, b):
    return (a + b) / 2

print(moyenne(12, 15))   # 13.5
[/code]
Les arguments sont évalués dans l'ordre et affectés aux paramètres : $a=12$, $b=15$. La parenthèse au numérateur est indispensable pour que [[/]] s'applique à la somme.

**Exemple 3 : prédicat (fonction booléenne).**
[code]
def est_pair(n):
    return n % 2 == 0

print(est_pair(14))   # True
print(est_pair(7))    # False
[/code]
Une fonction peut renvoyer un booléen ; elle peut alors être utilisée directement dans une condition : [[if est_pair(n):]].

**Exemple 4 : fonction avec boucle.**
[code]
def somme_jusqua(n):
    s = 0
    for i in range(1, n + 1):
        s = s + i
    return s

print(somme_jusqua(100))   # 5050
print(somme_jusqua(0))     # 0
[/code]
Pour $n=0$, la boucle est vide et la fonction renvoie $0$ : c'est un cas limite utile à tester. Plus généralement, il faut toujours tester la fonction sur quelques valeurs simples et sur des cas limites (zéro, négatif, grande valeur) avant de l'utiliser dans un programme.

**Portée des variables.** Une variable affectée **à l'intérieur** d'une fonction est **locale** : elle n'existe que pendant l'exécution de la fonction et ne modifie pas une variable du même nom définie à l'extérieur. Les paramètres sont également locaux.
[code]
x = 10
def f(x):
    x = x + 1
    return x

print(f(5))    # 6
print(x)       # 10
[/code]
Le [[x]] de la fonction est un paramètre local, distinct du [[x]] global. L'appel [[f(5)]] renvoie $6$ sans modifier le [[x]] extérieur, qui reste $10$. De même, une variable [[y = 3]] créée dans une fonction n'est pas accessible après l'appel : [[print(y)]] provoquerait une [[NameError]]. Une fonction peut **lire** une variable globale, mais il est déconseillé de la modifier ; passer les informations par les paramètres et la valeur de retour rend le code plus clair.

**print ou return ?** Beaucoup d'élèves confondent les deux. [[print]] affiche une valeur dans la console mais ne la transmet pas à l'appelant ; [[return]] renvoie une valeur mais n'affiche rien. Une fonction sans [[return]] renvoie [[None]] :
[code]
def afficher(n):
    print(n)

print(afficher(3))
[/code]
Ce code affiche d'abord [[3]] (ligne du [[print(n)]]), puis [[None]] (valeur renvoyée par [[afficher(3)]]). En mathématiques et en algorithmique, on préfère généralement une fonction qui **renvoie** un résultat, que l'on peut ensuite réutiliser, combiner ou tester.

**Retours multiples.** Une fonction peut contenir plusieurs instructions [[return]], mais une seule est exécutée lors d'un appel : la première atteinte termine la fonction.
[code]
def valeur_absolue(x):
    if x >= 0:
        return x
    else:
        return -x

print(valeur_absolue(-5))  # 5
print(valeur_absolue(0))   # 0
print(valeur_absolue(3))   # 3
[/code]
Les deux branches sont exclusives et exhaustives. On veille à ce que tout chemin d'exécution aboutisse à un [[return]] (ou alors on accepte que la fonction renvoie [[None]], ce qui est rarement voulu).

**Bonnes pratiques.** Choisir un nom de fonction explicite (souvent un verbe ou un prédicat : [[calculer_moyenne]], [[est_premier]]), une fonction fait une seule chose bien identifiée, on évite les variables globales modifiées, on indente correctement les blocs, et on sépare la définition des tests.

> **Erreurs classiques.** Oublier [[return]] (la fonction renvoie [[None]]) ; écrire [[return]] en dehors de la fonction ; appeler la fonction avec un mauvais nombre d'arguments ([[TypeError]]) ; définir la fonction après son appel (il faut définir avant d'appeler) ; écrire [[return]] dans une boucle alors qu'on voulait accumuler (le [[return]] sort immédiatement de la fonction).`,
      },
      {
        title: "6. Listes : création, indices, parcours et méthodes usuelles",
        body: r`Une **liste** est une suite ordonnée d'éléments, que l'on note entre crochets : [[notes = [12, 8, 17, 14]]]. Une liste peut contenir des entiers, des flottants, des chaînes, des booléens, d'autres listes, et mélanger les types. La liste vide se note [[[]]]. On accède à sa longueur avec [[len(L)]].

**Indices.** Les éléments sont numérotés à partir de $0$ : pour une liste [[L]] de longueur $n$, les indices valides sont $0,1,\dots,n-1$. La syntaxe [[L[i]]] donne l'élément d'indice $i$. Un indice négatif compte depuis la fin : [[L[-1]]] est le dernier élément, [[L[-2]]] l'avant-dernier. Un indice hors de l'intervalle $[-n, n-1]$ provoque une erreur [[IndexError]].

**Tranches (slices).** [[L[a:b]]] renvoie une nouvelle liste contenant les éléments d'indices $a,a+1,\dots,b-1$ (la borne $b$ est exclue). On peut omettre $a$ ou $b$ : [[L[:b]]] prend les $b$ premiers éléments, [[L[a:]]] prend les éléments à partir de l'indice $a$, [[L[:]]] copie toute la liste.
[code]
notes = [12, 8, 17, 14]
print(notes[0])      # 12
print(notes[-1])     # 14
print(len(notes))    # 4
print(notes[1:3])    # [8, 17]
[/code]

**Modifier une liste.** Les listes sont **mutables** : on peut changer un élément par affectation [[L[i] = valeur]], ajouter un élément à la fin avec [[L.append(valeur)]], supprimer la première occurrence d'une valeur avec [[L.remove(valeur)]], supprimer le dernier élément avec [[L.pop()]] (qui le renvoie), ou supprimer par indice avec [[del L[i]]]. On peut aussi tester l'appartenance avec [[x in L]], concaténer deux listes avec [[L1 + L2]] (cela crée une nouvelle liste), ou répéter avec [[L * 2]].
[code]
notes = [12, 8, 17, 14]
notes[1] = 11
print(notes)           # [12, 11, 17, 14]
notes.append(15)
print(notes)           # [12, 11, 17, 14, 15]
print(12 in notes)     # True
print(10 in notes)     # False
[/code]

**Parcourir une liste.** On utilise le plus souvent [[for x in L:]], où [[x]] prend successivement chaque **valeur** de la liste. Si l'on a besoin de l'indice, on écrit [[for i in range(len(L)):]] et on accède à [[L[i]]].
[code]
notes = [12, 8, 17, 14]
total = 0
for x in notes:
    total = total + x
print(total)                # 51
print(total / len(notes))   # 12.75
for i in range(len(notes)):
    print(i, notes[i])
[/code]
La boucle par indice affiche successivement [[0 12]], [[1 8]], [[2 17]], [[3 14]]. Calculons : $12+8+17+14=51$ et $51/4=12{,}75$.

**Construire une liste.** On part souvent d'une liste vide que l'on remplit avec [[append]] :
[code]
carres = []
for i in range(1, 6):
    carres.append(i ** 2)
print(carres)    # [1, 4, 9, 16, 25]
[/code]

**Attention : parcourir ne modifie pas.** Dans [[for x in notes: x = x + 1]], la variable [[x]] reçoit une copie de la valeur de chaque élément ; modifier [[x]] ne modifie pas la liste [[notes]]. Pour modifier les éléments, il faut passer par les indices : [[for i in range(len(notes)): notes[i] = notes[i] + 1]]. De même, [[for x in notes: notes.append(x)]] est une très mauvaise idée : la liste grandit pendant qu'on la parcourt, et la boucle peut ne jamais finir.

**Copie et alias.** L'affectation [[b = a]] ne copie pas la liste : les deux noms désignent la même liste en mémoire. Modifier [[b]] modifie donc [[a]]. Pour obtenir une copie indépendante, on utilise [[b = a[:]]] (ou [[list(a)]]).
[code]
a = [1, 2, 3]
b = a
b.append(4)
print(a)      # [1, 2, 3, 4]
c = a[:]
c.append(5)
print(a)      # [1, 2, 3, 4]
print(c)      # [1, 2, 3, 4, 5]
[/code]
C'est une source classique de bugs : retenir que [[=]] entre deux listes partage la même liste, alors que [[[:]]] crée une copie.

**Quelques fonctions utiles.** Sur une liste non vide d'entiers ou de flottants : [[sum(L)]] renvoie la somme, [[max(L)]] le maximum, [[min(L)]] le minimum. [[sorted(L)]] renvoie une nouvelle liste triée, tandis que [[L.sort()]] trie la liste en place. Pour les listes vides, [[sum([])]] vaut $0$, mais [[max([])]] et [[min([])]] lèvent une erreur [[ValueError]]. Dans ce chapitre, on réécrit nous-mêmes les algorithmes de somme et de maximum pour comprendre leur fonctionnement et pouvoir les adapter ; les fonctions intégrées servent à vérifier les résultats.

**Listes de listes.** On peut représenter un tableau à deux dimensions par une liste de listes : [[M = [[1, 2], [3, 4]]]]. Alors [[M[1][0]]] vaut $3$ (ligne d'indice $1$, colonne d'indice $0$). On évite ce type de structure tant que l'on n'en a pas besoin.

> **Erreurs classiques.** Confondre indice et valeur ; utiliser [[L[len(L)]]] (indice hors limite) ; oublier que [[range(len(L))]] s'arrête à [[len(L) - 1]] ; croire que [[for x in L: x = ...]] modifie [[L]] ; oublier que [[b = a]] partage la liste ; appeler [[max]] ou [[min]] sur une liste vide.`,
      },
      {
        title: "7. Algorithmes classiques sur les listes et les entiers",
        body: r`Cette section rassemble les algorithmes de référence à savoir écrire sans hésitation, avec leur justification. Pour chacun, on précise les **préconditions** (ce qui doit être vrai avant l'appel) et on observe le **coût** (nombre d'opérations).

**1) Somme des éléments d'une liste.**
[code]
def somme(L):
    s = 0
    for x in L:
        s = s + x
    return s

print(somme([12, 8, 17, 14]))   # 51
print(somme([]))                # 0
[/code]
La somme vide vaut $0$. L'algorithme effectue [[len(L)]] additions, donc un coût linéaire en la taille de la liste : on dit qu'il est de complexité $O(n)$.

**2) Maximum d'une liste non vide.**
[code]
def maximum(L):
    m = L[0]
    for x in L:
        if x > m:
            m = x
    return m

print(maximum([-5, -2, -9]))     # -2
print(maximum([12, 8, 17, 14]))  # 17
[/code]
L'initialisation [[m = L[0]]] est essentielle : on ne peut pas initialiser à $0$, car si tous les éléments sont négatifs, la fonction renverrait $0$, qui n'appartient même pas à la liste. On parcourt ensuite tous les éléments : dès qu'un élément dépasse le maximum provisoire, on met à jour. **Correction** : après avoir examiné les $k$ premiers éléments, $m$ est le maximum de ces $k$ éléments (invariant de boucle) ; à la fin, $k=n$, donc $m$ est le maximum de toute la liste. La précondition liste non vide est indispensable : sur [[[]]], l'accès [[L[0]]] lève une [[IndexError]].

**3) Moyenne d'une liste non vide.**
[code]
def moyenne(L):
    s = 0
    for x in L:
        s = s + x
    return s / len(L)

print(moyenne([12, 8, 17, 14]))   # 12.75
[/code]
La précondition est [[len(L) > 0]]. La division retourne un [[float]] ; pour $[12,8,17,14]$ on obtient $51/4=12{,}75$. Une liste vide provoquerait une [[ZeroDivisionError]].

**4) Compter les éléments supérieurs à un seuil.**
[code]
def compter_superieurs(L, seuil):
    c = 0
    for x in L:
        if x > seuil:
            c = c + 1
    return c

print(compter_superieurs([12, 8, 17, 14], 10))   # 3
[/code]
Les éléments strictement supérieurs à $10$ sont $12,17,14$ : il y en a $3$.

**5) Recherche linéaire d'une valeur.**
[code]
def position(L, x):
    for i in range(len(L)):
        if L[i] == x:
            return i
    return -1

print(position([12, 8, 17, 14], 17))   # 2
print(position([12, 8, 17, 14], 10))   # -1
[/code]
On renvoie l'indice de la **première** occurrence de [[x]], ou $-1$ si [[x]] est absent. Le [[return i]] à l'intérieur de la boucle interrompt immédiatement la fonction. Si la valeur est absente, la boucle termine et on atteint [[return -1]]. On ne peut pas remplacer cela par [[L.index(x)]] sans précaution : la méthode [[index]] lève une [[ValueError]] si l'élément n'est pas présent. Le coût est au pire $n$ comparaisons. Ne pas confondre avec la recherche dichotomique, qui exige une liste triée et est bien plus rapide (voir l'approfondissement).

**6) Nombre d'occurrences d'une valeur.**
[code]
def occurrences(L, x):
    c = 0
    for y in L:
        if y == x:
            c = c + 1
    return c

print(occurrences([3, 7, 3, 5, 3], 3))   # 3
[/code]
On effectue $n$ comparaisons. La variable [[c]] est initialisée à $0$ avant la boucle.

**7) Divisibilité et diviseurs.**
[code]
def est_divisible(a, b):
    return a % b == 0

print(est_divisible(91, 7))    # True
print(est_divisible(92, 7))    # False
[/code]
$a$ est divisible par $b$ (avec $b\ne 0$) si et seulement si le reste de la division euclidienne est nul. Ici $91=7\times13$ et $92=7\times13+1$. Diviser par $0$ lève une [[ZeroDivisionError]] : penser à vérifier $b\ne 0$ si l'énoncé ne le garantit pas. Un entier $a$ est divisible par $6$ si et seulement s'il est divisible par $2$ et par $3$ (car $2$ et $3$ sont premiers entre eux) : [[a % 6 == 0]] équivaut à [[a % 2 == 0 and a % 3 == 0]].

**8) Liste des diviseurs et test de primalité.**
[code]
def diviseurs(n):
    L = []
    for d in range(1, n + 1):
        if n % d == 0:
            L.append(d)
    return L

print(diviseurs(12))    # [1, 2, 3, 4, 6, 12]
[/code]
Pour un entier $n\ge 1$, on teste tous les $d$ de $1$ à $n$ et on ajoute au fur et à mesure. Un entier $n\ge 2$ est **premier** s'il n'a exactement que deux diviseurs : $1$ et lui-même. Le test naïf est :
[code]
def est_premier(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True

print(est_premier(1))    # False
print(est_premier(2))    # True
print(est_premier(9))    # False
print(est_premier(17))   # True
[/code]
Pour $n=2$, la boucle [[range(2, 2)]] est vide et la fonction renvoie [[True]]. Pour $17$, aucun $d$ entre $2$ et $16$ ne divise $17$, d'où [[True]]. Ce test effectue jusqu'à $n-2$ divisions : il est lent pour de grands nombres. On peut l'améliorer en ne testant que les diviseurs jusqu'à $\sqrt n$ (voir l'approfondissement).

**9) Suite de Fibonacci (pour s'entraîner).**
[code]
a, b = 0, 1
for i in range(10):
    a, b = b, a + b
print(a)    # 55
[/code]
Les termes successifs sont $0,1,1,2,3,5,8,13,21,34,55$. Après $10$ tours, [[a]] vaut le terme d'indice $10$, soit $55$. Cet exemple combine boucle bornée et affectation simultanée.

> **Schéma général.** Pour presque tous ces algorithmes : initialiser avant la boucle (somme, compteur, maximum), mettre à jour dans la boucle avec une condition si nécessaire, renvoyer après la boucle. Les cas limites (liste vide, $n=0$, $n=1$, $b=0$) doivent être testés systématiquement.`,
      },
      {
        title: "8. Simulation, hasard et loi des grands nombres",
        body: r`En Python, le module [[random]] fournit des générateurs de nombres pseudo-aléatoires. On l'importe une fois en tête de programme avec [[import random]]. Les fonctions principales sont :
- [[random.randint(a, b)]] : renvoie un entier choisi pseudo-aléatoirement entre $a$ et $b$ **inclus** ;
- [[random.random()]] : renvoie un flottant dans l'intervalle $[0\,;\,1[$ ;
- [[random.choice(L)]] : renvoie un élément au hasard d'une liste non vide ;
- [[random.seed(k)]] : fixe la graine du générateur, ce qui rend la suite de nombres reproductible.

**Simuler un lancer de dé.** Pour simuler un dé équilibré à six faces, on utilise [[random.randint(1, 6)]]. Pour estimer la probabilité d'obtenir $6$, on répète $n$ lancers et on calcule la fréquence des $6$ :
[code]
import random

compteur = 0
for i in range(10000):
    if random.randint(1, 6) == 6:
        compteur = compteur + 1
print(compteur / 10000)
[/code]
La sortie dépend du hasard : elle est proche de la probabilité théorique $\frac16\approx0{,}1667$, par exemple [[0.1682]] ou [[0.1645]]. La variable [[compteur]] joue le rôle d'un compteur d'occurrences ; la fréquence est le quotient [[compteur / n]]. Ici la variable de boucle [[i]] n'est pas utilisée dans le bloc : on peut écrire [[for _ in range(n):]].

**Simuler une somme de deux dés.** Pour estimer la probabilité que la somme de deux dés équilibrés vaille $7$ (théoriquement $\frac{6}{36}=\frac16$), on simule deux lancers indépendants à chaque tour :
[code]
import random

n = 10000
favorables = 0
for i in range(n):
    d1 = random.randint(1, 6)
    d2 = random.randint(1, 6)
    if d1 + d2 == 7:
        favorables = favorables + 1
print(favorables / n)
[/code]
Là encore, la fréquence obtenue est proche de $0{,}1667$ sans être exactement égale.

**Estimer $\pi$ par la méthode de Monte-Carlo.** On tire au hasard un point $(x,y)$ dans le carré $[0\,;\,1]^2$ avec [[x = random.random()]] et [[y = random.random()]]. La probabilité qu'il soit dans le quart de disque unité $x^2+y^2\le 1$ vaut $\frac{\pi}{4}$. En comptant la proportion de points dans le quart de disque, on obtient une estimation de $\frac{\pi}{4}$, donc de $\pi$ :
[code]
import random

n = 100000
dans = 0
for i in range(n):
    x = random.random()
    y = random.random()
    if x * x + y * y <= 1:
        dans = dans + 1
print(4 * dans / n)
[/code]
Le résultat est un nombre proche de $3{,}14$, avec des fluctuations de l'ordre de quelques millièmes pour $n=100\,000$. Augmenter $n$ améliore typiquement la précision, mais le temps de calcul augmente proportionnellement à $n$.

**Loi des grands nombres.** Soit $A$ un événement de probabilité $p$ dans une expérience aléatoire, et répétons cette expérience $n$ fois de façon indépendante. Notons $N_n$ le nombre de fois où $A$ est réalisé et $F_n=\frac{N_n}{n}$ la fréquence observée. La **loi des grands nombres** affirme que, pour tout $\varepsilon>0$,
$$\lim_{n\to+\infty}P\left(|F_n-p|\ge\varepsilon\right)=0.$$
Autrement dit, quand $n$ devient grand, la fréquence $F_n$ a une probabilité très grande d'être proche de la probabilité théorique $p$. C'est ce que montrent les simulations : plus $n$ est grand, plus les fréquences se stabilisent autour de $p$. Pour des lancers de dé et $p=\frac16$, l'écart typique est de l'ordre de $\sqrt{\frac{p(1-p)}{n}}$ : environ $0{,}037$ pour $n=100$, $0{,}0037$ pour $n=10\,000$ et $0{,}00037$ pour $n=1\,000\,000$. On divisant $n$ par $100$, l'écart typique est divisé par $10$.

**Ce que la loi des grands nombres ne dit pas.**
- Elle ne dit pas que la fréquence est monotone : elle peut s'éloigner un peu de $p$ avant de s'en rapprocher.
- Elle ne dit pas qu'un « retard » se rattrape : chaque lancer est indépendant et le dé n'a pas de mémoire. Si l'on a obtenu moins de $6$ que prévu au début, les lancers suivants ne vont pas « compenser » ; c'est simplement que l'écart initial devient négligeable par rapport au nombre total de lancers.
- Elle ne remplace pas une démonstration mathématique : une simulation donne une **estimation** numérique, avec une incertitude, et non une preuve de la loi des grands nombres ni de la valeur exacte d'une probabilité. Pour obtenir la probabilité théorique, on utilise le modèle (équiprobabilité, arbre, formule des probabilités totales).

**Graine et reproductibilité.** Un générateur pseudo-aléatoire est en fait déterministe : la suite de nombres dépend entièrement de la valeur initiale appelée **graine**. [[random.seed(2026)]] permet de retrouver exactement la même simulation à chaque exécution, ce qui est utile pour déboguer ou pour rendre un résultat reproductible. Sans fixation de graine, la sortie change d'une exécution à l'autre.

**Erreurs classiques.** Oublier [[import random]] ; écrire [[random.randint(1, 7)]] en croyant que la borne est exclue (elle est incluse, cela ferait un dé à sept faces) ; oublier de convertir si l'on utilise une autre source ; diviser par $0$ quand $n=0$ ; croire que la simulation donne la valeur exacte ; relancer le programme et s'étonner que le résultat change (c'est normal sans graine fixée). Enfin, tester un seul tirage ($n=1$) n'a aucun intérêt pour estimer une probabilité.

> **Pour aller plus loin.** Pour simuler un événement de probabilité $p$ quelconque, on peut tirer $u=$ [[random.random()]] dans $[0,1[$ et regarder si $u<p$. Pour une expérience à plusieurs issues, on découpe $[0,1[$ en intervalles de longueurs égales aux probabilités. C'est la base des algorithmes de simulation probabiliste.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre [[=]] et [[==]].** [[x = 3]] affecte la valeur $3$ à [[x]] ; [[x == 3]] teste si [[x]] vaut $3$. Dans un [[if]], écrire [[if x = 3:]] provoque une [[SyntaxError]].
- **Oublier les deux-points ou mal indenter.** Après [[if]], [[elif]], [[else]], [[for]], [[while]], [[def]], il faut un deux-points et un bloc indenté (toujours quatre espaces, sans mélanger espaces et tabulations).
- **Croire que [[range(n)]] va jusqu'à $n$.** [[range(5)]] parcourt $0,1,2,3,4$. Pour parcourir $1,\dots,n$, écrire [[range(1, n + 1)]]. Pour $n$ valeurs, [[range(n)]].
- **Initialiser un accumulateur au mauvais endroit.** La somme se met à $0$ (le produit à $1$) **avant** la boucle ; compteur, maximum et liste se préparent aussi avant. Initialiser dans la boucle réinitialise à chaque tour.
- **Boucle [[while]] infinie.** Vérifier que la condition finit par devenir fausse, mettre à jour la bonne variable, exhiber un variant entier positif strictement décroissant. Pour les flottants, ne pas tester l'égalité exacte mais une tolérance.
- **Oublier que [[input()]] renvoie une chaîne.** [[\"3\" + \"4\"]] vaut [[\"34\"]] et non $7$ ; comparer une chaîne à un nombre donne souvent [[False]] sans erreur. Convertir avec [[int]] ou [[float]].
- **Confondre [[/]] et [[//]].** [[7 / 2]] vaut [[3.5]] (flottant), [[7 // 2]] vaut [[3]] (entier), [[7 % 2]] vaut [[1]]. Division par zéro : [[ZeroDivisionError]], y compris pour [[//]] et [[%]].
- **Confondre [[print]] et [[return]].** Une fonction qui affiche ne renvoie pas pour autant la valeur ; une fonction sans [[return]] renvoie [[None]]. Pour réutiliser un résultat, il faut le renvoyer.
- **Confondre variable locale et globale.** Un paramètre ou une variable affectée dans une fonction est local ; modifier [[x]] dans la fonction ne change pas le [[x]] extérieur. Une variable locale n'existe pas après l'appel.
- **Indices de liste.** Le premier indice est $0$, le dernier est [[len(L) - 1]]. Accéder à [[L[len(L)]]] lève [[IndexError]]. [[L[-1]]] est le dernier élément. Une liste vide n'a pas de premier élément : [[max([])]] lève [[ValueError]].
- **Croire que [[for x in L:]] modifie la liste.** [[x]] est une variable locale recevant la valeur de chaque élément ; [[x = x + 1]] ne change pas [[L]]. Pour modifier, passer par les indices, ou construire une nouvelle liste.
- **Alias de liste.** [[b = a]] ne copie pas : [[a]] et [[b]] désignent la même liste. Utiliser [[b = a[:]]] pour une copie indépendante.
- **Erreurs logiques dans les conditions.** Pour un intervalle, utiliser [[and]] et non [[or]] : [[2 <= x < 5]] (ou [[x >= 2 and x < 5]]). Écrire [[if x == 3 or 4:]] est toujours vrai ; écrire [[if x == 3 or x == 4:]]. Attention à l'ordre des [[elif]].
- **Tester l'égalité de flottants.** [[0.1 + 0.2 == 0.3]] est [[False]]. Utiliser [[abs(x - y) < 1e-9]] si l'on compare des résultats de calculs flottants.
- **Conditions aux limites oubliées.** Pour une fonction, tester liste vide, [[n = 0]], valeurs négatives, bornes exactes des intervalles (par exemple $x=2$ dans $[2\,;\,5[$). Pour un diviseur, tester $b=0$.
- **Simulation mal utilisée.** [[random.randint(a, b)]] est inclusif aux deux bornes ; [[random.random()]] est dans $[0,1[$. Une simulation ne prouve rien : elle estime. Ne pas confondre fréquence simulée et probabilité théorique, ni croire que la loi des grands nombres « rattrape » les retards.

> **Méthode de débogage.** Exécuter le programme à la main sur un petit jeu de valeurs, afficher les variables intermédiaires avec [[print]], vérifier les types, comparer avec un calcul exact, puis tester les cas limites. Un programme qui « a l'air bon » sans avoir été testé aux bornes n'est pas un programme fiable.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Seconde, mais sont classiques aux concours et dans les enseignements d'informatique du lycée. Ils prolongent directement le cours.

**A. Invariant de boucle.** Un **invariant** est une propriété $I$ qui est vraie avant la boucle et qui reste vraie après chaque tour. Si de plus, à la sortie de la boucle, $I$ est vraie et la négation de la condition de boucle l'est aussi, on peut en déduire la correction de l'algorithme. C'est l'outil de démonstration central.

*Exemple 1 (somme des entiers).* Considérons :
[code]
def somme_while(n):
    s = 0
    i = 1
    while i <= n:
        s = s + i
        i = i + 1
    return s
[/code]
Invariant avant chaque test : « $s=1+2+\cdots+(i-1)$ et $1\le i\le n+1$ ». Initialisation : $i=1$, la somme vide vaut $0=s$. Hérédité : si $i\le n$, on ajoute $i$ à $s$ et on incrémente $i$ ; la nouvelle somme est $1+\cdots+(i-1)$ pour le nouvel $i$. À la sortie, on a $i>n$, donc $i=n+1$ (car $i$ augmentait de $1$ et $i\le n$ avant le dernier tour), et l'invariant donne $s=1+\cdots+n=\frac{n(n+1)}2$. Pour $n=100$, on obtient $5050$.

*Exemple 2 (maximum).* Dans [[maximum(L)]], l'invariant après le parcours des $k$ premiers éléments est : « $m$ est le maximum de $L[0],\dots,L[k-1]$ ». Initialisation avec $k=1$ : $m=L[0]$. Hérédité : au pas suivant, si $L[k]>m$ on remplace $m$ par $L[k]$, sinon on garde $m$ ; dans les deux cas $m$ est le maximum des $k+1$ premiers. À la sortie $k=n$, donc $m=\max(L)$. La correction est ainsi démontrée, et la précondition [[L]] non vide est celle qui rend l'initialisation possible.

*Exemple 3 (recherche linéaire).* Dans [[position(L, x)]], l'invariant est : « aucun des éléments déjà examinés n'est égal à $x$ ». Si la fonction renvoie $i$, alors [[L[i] == x]] et $i$ est le premier indice (car aucun précédent ne valait $x$). Si elle renvoie $-1$, c'est que tous les indices ont été examinés sans trouver $x$, donc $x$ est absent. L'algorithme est correct.

*Exemple 4 (algorithme d'Euclide).* Posons $r=a\bmod b$ avec $b>0$. Tout diviseur commun de $a$ et $b$ divise $a-qb=r$, où $q=a//b$. Réciproquement, tout diviseur commun de $b$ et $r$ divise $qb+r=a$. Donc $\operatorname{pgcd}(a,b)=\operatorname{pgcd}(b,r)$ : c'est l'invariant de la boucle. Comme $0\le r<b$, le variant $b$ diminue strictement ; la boucle s'arrête avec $b=0$, et alors $\operatorname{pgcd}(a,0)=a$, qui est le PGCD cherché.

**B. Complexité algorithmique.** Le **coût** d'un algorithme est le nombre d'opérations élémentaires (comparaisons, additions, affectations) effectuées en fonction de la taille $n$ de l'entrée. On dit qu'un algorithme est de complexité $O(n)$ (linéaire) si son coût est majoré par $Cn$ pour une constante $C$ indépendante de $n$ et pour $n$ assez grand. Une boucle simple sur une liste de longueur $n$ est en $O(n)$ : somme, maximum, moyenne, recherche linéaire, comptage. Deux boucles imbriquées de $n$ tours chacune effectuent $n^2$ opérations du bloc intérieur : la complexité est quadratique, $O(n^2)$. Par exemple :
[code]
n = 100
c = 0
for i in range(n):
    for j in range(n):
        c = c + 1
print(c)    # 10000
[/code]
Si la boucle intérieure commence à [[i]] ([[for j in range(i, n):]])), le nombre d'opérations est $n+(n-1)+\cdots+1=\frac{n(n+1)}2$ : pour $n=100$, cela fait $5050$, toujours de l'ordre de $n^2$.

*Diviser par deux.* Si à chaque tour une quantité est divisée par $2$ (ou multipliée par $2$), le nombre de tours est logarithmique. Par exemple, [[k = 1; while k < n: k = k * 2]] effectue $\lceil\log_2 n\rceil$ tours : pour $n=1\,000\,000$, environ $20$ tours seulement, car $2^{20}=1\,048\,576\ge 1\,000\,000$ et $2^{19}=524\,288<1\,000\,000$.

**C. Recherche dichotomique.** Dans une liste **triée** par ordre croissant, on peut chercher une valeur en éliminant à chaque étape la moitié des candidats :
[code]
def recherche_dicho(L, x):
    debut = 0
    fin = len(L) - 1
    while debut <= fin:
        milieu = (debut + fin) // 2
        if L[milieu] == x:
            return milieu
        elif L[milieu] < x:
            debut = milieu + 1
        else:
            fin = milieu - 1
    return -1
[/code]
*Exemple.* Avec [[L = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]]], on obtient [[recherche_dicho(L, 23) == 5]], [[recherche_dicho(L, 5) == 1]] et [[recherche_dicho(L, 40) == -1]]. L'invariant est : « si $x$ est dans $L$, alors il se trouve dans le sous-tableau d'indices compris entre [[debut]] et [[fin]] ». Au départ, c'est vrai pour toute la liste. À chaque tour, on compare $x$ à $L[\text{milieu}]$ : si $x<L[\text{milieu}]$, tous les éléments d'indice supérieur ou égal à [[milieu]] sont strictement supérieurs à $x$ (liste triée), donc $x$ ne peut pas s'y trouver ; on peut donc ramener [[fin]] à [[milieu - 1]]. Le cas $x>L[\text{milieu}]$ est symétrique. Si [[debut > fin]], le sous-tableau est vide et $x$ est absent. La taille de l'intervalle de recherche est au moins divisée par $2$ à chaque tour : le nombre de tours est majoré par $\lceil\log_2(n+1)\rceil$. Pour $n=1\,000\,000$, cela donne au plus $20$ comparaisons, contre $1\,000\,000$ au pire pour la recherche linéaire. La contrepartie est que la liste doit être triée (le tri a lui-même un coût).

**D. Division et modulo avec des entiers négatifs.** Python définit [[a // b]] comme la partie entière inférieure du quotient réel $a/b$, et [[a % b]] par la relation $a=b\,(a//b)+(a\%b)$ avec le reste de même signe que $b$. Vérifions :
[code]
print(-7 // 2)    # -4
print(-7 % 2)     # 1
print(7 // -2)    # -4
print(7 % -2)     # -1
print(-7 // -2)   # 3
print(-7 % -2)    # -1
[/code]
Par exemple $-7=2\times(-4)+1$ et $7=(-2)\times(-4)+(-1)$. Dans le cours, pour $b>0$, on retrouve le reste usuel $0\le r<b$. Ne pas confondre [[//]] avec la troncature vers zéro : [[int(-3.9)]] vaut $-3$, alors que la partie entière inférieure de $-3{,}9$ est $-4$.

**E. Flottants et précision.** Les nombres [[float]] respectent la norme IEEE 754 : ils sont représentés en binaire sur $64$ bits, avec une précision d'environ $15$ à $17$ chiffres décimaux significatifs. Des nombres comme $0{,}1$ ou $0{,}2$ n'ont pas d'écriture binaire finie, d'où $0{,}1+0{,}2\neq 0{,}3$. Conséquences pratiques : ne pas tester [[==]] entre flottants calculés ; utiliser une tolérance [[abs(a - b) < 1e-9]] ; pour des calculs d'argent ou des comparaisons exactes, travailler avec des entiers (centimes) ; pour arrondir à l'affichage, [[round(x, 2)]] arrondit à deux décimales. La fonction [[int(x)]] tronque vers zéro pour un flottant, tandis que [[round(x)]] arrondit à l'entier le plus proche (avec la convention bancaire pour les demi-entiers).

**F. Nombres premiers : test optimisé et crible.** Pour tester si $n\ge 2$ est premier, il suffit de chercher un diviseur $d$ avec $2\le d\le\sqrt n$. En effet, si $n=a\,b$ avec $2\le a\le b$, alors $a^2\le a\,b=n$, donc $a\le\sqrt n$ : le plus petit diviseur autre que $1$ est au plus $\sqrt n$. On évite la racine flottante en comparant $d^2$ à $n$ :
[code]
def est_premier_rapide(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d = d + 1
    return True

print(est_premier_rapide(23))   # True
print(est_premier_rapide(25))   # False
print(est_premier_rapide(97))   # True
[/code]
Le nombre de tours est au plus $\sqrt n$, ce qui est bien meilleur que $n$. Pour tester $10^6+3$, il faut environ $10^3$ divisions au lieu de $10^6$. Le **crible d'Ératosthène** calcule tous les nombres premiers jusqu'à $n$ simultanément :
[code]
def crible(n):
    premier = [True] * (n + 1)
    premier[0] = False
    premier[1] = False
    for p in range(2, n + 1):
        if premier[p]:
            for k in range(p * p, n + 1, p):
                premier[k] = False
    return [i for i in range(2, n + 1) if premier[i]]

print(crible(30))   # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
[/code]
La condition $n\ge 2$ est requise. Le principe : dès que [[p]] est premier, tous les multiples de $p$ à partir de $p^2$ sont composés, et on les élimine. Un nombre composé $k\le n$ a un facteur premier $p\le\sqrt k\le\sqrt n$, donc il est éliminé dès le passage de ce $p$.

**G. Listes en compréhension, paramètres par défaut.** Une **liste en compréhension** construit une liste en une ligne :
[code]
carres = [i ** 2 for i in range(1, 6)]
print(carres)    # [1, 4, 9, 16, 25]
pairs = [x for x in range(20) if x % 2 == 0]
print(pairs)     # [0, 2, 4, 6, 8, 10, 12, 14, 16, 18]
[/code]
La forme générale est [[[expression for x in iterable if condition]]], la condition étant facultative. Une fonction peut avoir un **paramètre par défaut**, utilisé si l'argument n'est pas fourni :
[code]
def puissance(x, n=2):
    return x ** n

print(puissance(5))      # 25
print(puissance(2, 10))  # 1024
[/code]
Les paramètres avec valeur par défaut se placent après ceux sans valeur par défaut. Ces deux outils rendent le code plus concis, mais il faut privilégier la lisibilité.

**H. Simulation et loi des grands nombres : au-delà de l'intuition.** Le générateur [[random]] est pseudo-aléatoire : il repose sur un algorithme déterministe et une graine. Mathématiquement, on modélise chaque tirage par une variable aléatoire indépendante de même loi. La loi des grands nombres justifie l'estimation des probabilités par les fréquences simulées, avec une erreur typique d'ordre $1/\sqrt n$ : pour gagner un chiffre décimal de précision, il faut multiplier $n$ par $100$. C'est pourquoi la méthode de Monte-Carlo pour $\pi$ converge lentement : pour $n=10^6$, l'erreur typique sur $\pi$ est de l'ordre de $0{,}002$. La simulation est un outil puissant d'exploration et de vérification, mais elle ne remplace jamais une démonstration.

> **Conseil de travail niveau LLG.** Écris tes algorithmes avec un invariant et un variant explicites, même quand l'énoncé ne les demande pas. Pour chaque boucle, demande-toi : que sait-on avant chaque tour ? que sait-on à la sortie ? combien de tours au maximum ? Ces trois questions transforment un programme « qui marche » en algorithme **prouvé**.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Types et opérateurs.**
- Types : [[int]] (entier), [[float]] (flottant), [[bool]] ([[True]]/[[False]]), [[str]] (chaîne).
- Conversions : [[int(\"42\")]], [[float(\"3.5\")]], [[str(17)]], [[type(x)]].
- Opérateurs : [[+ - *]] ; [[/]] division réelle ; [[//]] division entière ; [[%]] reste ; [[**]] puissance.
- [[7 / 2 == 3.5]], [[7 // 2 == 3]], [[7 % 2 == 1]]. Tester les flottants avec une tolérance : [[abs(a - b) < 1e-9]].
- [[=]] affecte ; [[==]] teste l'égalité. [[x += 1]] équivaut à [[x = x + 1]].

**Entrées, sorties.**
- [[x = int(input(\"texte\"))]] lit un entier ; [[input]] renvoie toujours une [[str]].
- [[print(a, b)]] affiche les valeurs séparées par une espace, puis un retour à la ligne.
- [[print(f\"...{x}...\")]] insère la valeur de [[x]] dans une f-string.

**Booléens et conditions.**
- Comparaisons : [[== != < <= > >=]]. Combinaisons : [[and]], [[or]], [[not]].
- [[0 <= x <= 1]] équivaut à [[0 <= x and x <= 1]].
- [[if cond1:]] ... [[elif cond2:]] ... [[else:]] ... : un seul bloc exécuté, le premier dont la condition est vraie.
- Pièges : [[x == 3 or 4]] est toujours vrai ; écrire [[x == 3 or x == 4]]. Pour un intervalle, utiliser [[and]], pas [[or]].

**Boucles.**
- [[for i in range(n):]] : $i=0,1,\dots,n-1$ ($n$ tours).
- [[for i in range(a, b):]] : $i=a,\dots,b-1$. [[range(1, n + 1)]] donne $1,\dots,n$.
- [[range(a, b, p)]] : pas $p$ ; [[range(5, 0, -1)]] donne $5,4,3,2,1$.
- Accumulateur : initialiser avant la boucle, mettre à jour dans la boucle, utiliser après.
- [[while condition:]] : teste avant chaque tour ; peut faire $0$ tour ; doit terminer.
- Variant : entier $\ge 0$ strictement décroissant à chaque tour (par exemple [[b]] dans l'algorithme d'Euclide).
- [[break]] sort immédiatement de la boucle ; ne l'utiliser que lorsque c'est clair.

**Fonctions.**
- [[def nom(p1, p2):]] puis bloc indenté et [[return resultat]].
- Appel : [[nom(arg1, arg2)]] ; les arguments sont affectés aux paramètres dans l'ordre.
- Sans [[return]], la fonction renvoie [[None]]. [[print]] affiche, [[return]] renvoie.
- Les variables et paramètres définis dans une fonction sont locaux ; ils ne modifient pas les variables globales de même nom.
- Définir la fonction avant de l'appeler. Tester les cas limites.

**Listes.**
- Création : [[L = [12, 8, 17, 14]]] ; liste vide [[[]]] ; longueur [[len(L)]].
- Indices de $0$ à [[len(L) - 1]] ; [[L[-1]]] est le dernier élément ; hors limites : [[IndexError]].
- Tranches : [[L[a:b]]] (de $a$ inclus à $b$ exclu) ; [[L[:]]] copie la liste.
- Modification : [[L[i] = v]], [[L.append(v)]], [[L.remove(v)]], [[L.pop()]], [[del L[i]].
- Parcours : [[for x in L:]] (valeurs) ; [[for i in range(len(L)):]] (indices). [[x in L]] teste l'appartenance.
- Attention : [[b = a]] est un alias, pas une copie ; [[b = a[:]]] copie. [[for x in L: x = ...]] ne modifie pas [[L]].
- [[sum(L)]] (liste vide acceptée), [[max(L)]], [[min(L)]] (listes non vides), [[sorted(L)]] (nouvelle liste), [[L.sort()]] (en place).

**Algorithmes types (préconditions).**
- Somme : [[s = 0]] puis [[s = s + x]] pour [[x in L]] ; complexité $O(n)$.
- Maximum : [[m = L[0]]] puis comparer chaque [[x]] à [[m]] ; liste non vide ; $O(n)$.
- Moyenne : somme divisée par [[len(L)]] ; liste non vide ; $O(n)$.
- Recherche linéaire : renvoyer l'indice si [[L[i] == x]], sinon $-1$ après la boucle ; $O(n)$.
- Comptage : [[c = 0]] et incrémenter si condition ; $O(n)$.
- Divisibilité : [[a % b == 0]] avec $b\ne 0$.
- Test de primalité : [[n < 2]] faux ; chercher un diviseur entre $2$ et $\sqrt n$ ; $O(\sqrt n)$.
- Recherche dichotomique : liste triée, intervalle [[debut]]/[[fin]], couper par le milieu ; $O(\log_2 n)$.

**Simulation et aléatoire.**
- [[import random]].
- [[random.randint(a, b)]] : entier entre $a$ et $b$ inclus ; [[random.random()]] : flottant dans $[0,1[$ ; [[random.choice(L)]] : élément au hasard ; [[random.seed(k)]] : graine reproductible.
- Fréquence : [[compteur / n]] ; loi des grands nombres : $F_n\to p$ en probabilité, écart typique $\sqrt{p(1-p)/n}$.
- Une simulation estime, elle ne démontre pas ; sans graine fixée, le résultat change à chaque exécution.

**Complexité.**
- $O(n)$ : une boucle sur $n$ éléments. $O(n^2)$ : deux boucles imbriquées de $n$ tours. $O(\log_2 n)$ : division ou multiplication par $2$ répétée (dichotomie, [[while k < n: k = k * 2]]).
- Invariant de boucle : vrai avant la boucle, conservé à chaque tour ; à la sortie, il donne la correction de l'algorithme.`,
      },
    ],
    methods: [
      {
        title: "Lire et tracer un programme",
        body: r`1. Repérer les variables et leur valeur initiale : dresser un tableau des variables.
2. Exécuter les instructions une par une, dans l'ordre, en respectant l'indentation.
3. Pour une boucle, écrire autant de lignes que de tours et noter la valeur de chaque variable à la fin de chaque tour.
4. À la sortie, lire les valeurs finales et les valeurs affichées (attention à la différence entre valeur finale et valeur affichée dans la boucle).
5. Vérifier avec un petit calcul à la main.

**Exemple.** Tracer :
[code]
n = 5
s = 0
for i in range(1, n + 1):
    s = s + i * i
print(s)
[/code]
[[range(1, 6)]] parcourt $1,2,3,4,5$. On peut présenter la trace sur des lignes :
- avant la boucle : [[n = 5]], [[s = 0]] ;
- tour [[i = 1]] : $s=0+1^2=1$ ;
- tour [[i = 2]] : $s=1+4=5$ ;
- tour [[i = 3]] : $s=5+9=14$ ;
- tour [[i = 4]] : $s=14+16=30$ ;
- tour [[i = 5]] : $s=30+25=55$ ;
- fin : [[s = 55]] ; le programme affiche [[55]].

On reconnaît $1^2+2^2+3^2+4^2+5^2=55$.`,
      },
      {
        title: "Traduire un énoncé en condition Python",
        body: r`1. Identifier la ou les variables en jeu et leur type (entier, flottant, etc.).
2. Traduire chaque partie de l'énoncé en comparaison ou en test de divisibilité ([[%]]).
3. Relier les tests par [[and]] ou [[or]] selon que les conditions doivent être simultanées ou alternatives ; mettre des parenthèses autour des sous-conditions si nécessaire.
4. Tester la condition aux valeurs frontières et sur un cas de chaque catégorie.
5. Se méfier des bornes incluses ou exclues et de la priorité de [[not]], [[and]], [[or]].

**Exemple guidé : mois le plus long ?** On veut tester si un entier [[m]] représente un mois de $31$ jours. Les mois concernés sont $1,3,5,7,8,10,12$. On peut écrire :
[code]
def mois_de_31_jours(m):
    return m == 1 or m == 3 or m == 5 or m == 7 or m == 8 or m == 10 or m == 12

print(mois_de_31_jours(1))    # True
print(mois_de_31_jours(4))    # False
print(mois_de_31_jours(12))   # True
[/code]
Autre exemple : « $x$ appartient à $[2\,;\,5[$ et $x$ n'est pas égal à $3$ » se traduit par [[x >= 2 and x < 5 and x != 3]]. On vérifie sur $x=2$ (vrai), $x=3$ (faux), $x=4{,}9$ (vrai), $x=5$ (faux).`,
      },
      {
        title: "Écrire une boucle for et un accumulateur",
        body: r`1. Déterminer le nombre de tours et les valeurs prises par la variable de boucle : choisir [[range]] en conséquence.
2. Identifier ce que l'on accumule (somme, produit, compteur) et sa valeur initiale : $0$ pour une somme ou un compteur, $1$ pour un produit, une liste vide pour une liste.
3. Initialiser l'accumulateur **avant** la boucle.
4. Écrire le bloc de la boucle qui met à jour l'accumulateur, avec une condition si l'on ne compte que certains termes.
5. Utiliser ou renvoyer l'accumulateur **après** la boucle. Tester sur un petit cas dont la réponse est connue.

**Exemple.** Calculer la somme des entiers pairs de $1$ à $100$. Les entiers pairs sont $2k$ pour $k=1,\dots,50$.
[code]
s = 0
for k in range(1, 51):
    s = s + 2 * k
print(s)    # 2550
[/code]
Contrôle : $2(1+2+\cdots+50)=2\times\frac{50\times51}{2}=50\times51=2550$. L'accumulateur [[s]] est initialisé à $0$ avant la boucle et mis à jour à chaque tour. Si on avait écrit [[range(1, 50)]], il aurait manqué le dernier terme $2\times50=100$.`,
      },
      {
        title: "Écrire un algorithme avec une boucle while",
        body: r`1. Identifier la condition d'arrêt et l'écrire comme une condition de continuation (négation de l'arrêt).
2. Initialiser les variables avant la boucle.
3. Déterminer ce qui évolue à chaque tour et vérifier que la condition finira par devenir fausse : exhiber un variant entier positif strictement décroissant.
4. Écrire le corps de la boucle en mettant à jour toutes les variables nécessaires.
5. Vérifier le cas où la boucle ne fait aucun tour, puis celui où elle fait un seul tour.

**Exemple.** Plus petite puissance de $2$ supérieure ou égale à $N$ (avec $N\ge 1$) :
[code]
def puissance_superieure(N):
    p = 1
    while p < N:
        p = p * 2
    return p

print(puissance_superieure(100))   # 128
print(puissance_superieure(1))     # 1
print(puissance_superieure(64))    # 64
[/code]
Tant que $p<N$, on double $p$. Le variant est $\lceil N/p\rceil$ ou plus simplement le nombre de bits : $p$ est une puissance de $2$ qui augmente strictement et une puissance de $2\ge N$ existe (car $2^k\ge N$ pour $k$ assez grand), donc la boucle s'arrête. Pour $N=100$ : $p=1,2,4,8,16,32,64,128$ ; on renvoie $128$. Pour $N=1$, la condition $1<1$ est fausse dès le départ : aucun tour, retour $1$. Pour $N=64$, on s'arrête à $p=64$ (et non $128$) car la condition est [[p < N]] stricte.`,
      },
      {
        title: "Définir et tester une fonction",
        body: r`1. Choisir un nom explicite et lister les paramètres nécessaires, avec leur type attendu.
2. Écrire l'en-tête [[def nom(parametres):]] puis le corps indenté.
3. À chaque branche, s'assurer qu'une valeur est renvoyée par [[return]] (sauf si l'on veut [[None]]).
4. Tester la fonction sur des valeurs ordinaires, aux frontières, et sur les cas limites (zéro, négatif, etc.).
5. Comparer les résultats à des calculs faits à la main.

**Exemple.** Prix d'un billet selon l'âge : $5$ € pour un enfant de moins de $12$ ans, $8$ € pour une personne d'au moins $65$ ans, $10$ € sinon.
[code]
def prix_billet(age):
    if age < 12:
        return 5
    elif age >= 65:
        return 8
    else:
        return 10

print(prix_billet(8))    # 5
print(prix_billet(12))   # 10
print(prix_billet(64))   # 10
print(prix_billet(65))   # 8
print(prix_billet(70))   # 8
[/code]
Les tests $12$ et $65$ sont des valeurs frontières : à $12$ ans, on n'est plus un enfant (prix $10$) ; à $65$ ans, on bénéficie du tarif senior (prix $8$). Les trois cas sont exhaustifs et deux à deux disjoints, et chaque branche renvoie une valeur.`,
      },
      {
        title: "Parcourir une liste et calculer un indicateur",
        body: r`1. Choisir le mode de parcours : [[for x in L:]] si l'on n'a besoin que des valeurs ; [[for i in range(len(L)):]] si l'on a besoin des indices ou si l'on modifie la liste.
2. Initialiser les accumulateurs avant la boucle (somme à $0$, compteur à $0$, maximum à [[L[0]]] si la liste est non vide).
3. Mettre à jour à chaque tour, avec un [[if]] si l'on ne traite que certains éléments.
4. Après la boucle, calculer l'indicateur (moyenne, fréquence) en utilisant [[len(L)]].
5. Vérifier la précondition : liste non vide pour un maximum ou une moyenne.

**Exemple.** On dispose de notes [[[12, 8, 17, 14]]]. On veut la moyenne et le nombre de notes au moins égales à $10$.
[code]
notes = [12, 8, 17, 14]
s = 0
admis = 0
for x in notes:
    s = s + x
    if x >= 10:
        admis = admis + 1
print(s / len(notes))   # 12.75
print(admis)            # 3
[/code]
La somme vaut $12+8+17+14=51$, la moyenne $51/4=12{,}75$. Les notes au moins égales à $10$ sont $12,17,14$, donc [[admis = 3]]. On notera qu'il n'y a pas de division entière ici : [[s / len(notes)]] vaut bien $12{,}75$, car [[/]] renvoie toujours un flottant.`,
      },
      {
        title: "Simuler une expérience aléatoire et estimer une probabilité",
        body: r`1. Identifier l'expérience élémentaire et l'événement dont on veut estimer la probabilité $p$.
2. Choisir la fonction [[random]] adaptée : [[randint(a, b)]] pour un entier entre $a$ et $b$ inclus, [[random()]] pour un flottant dans $[0,1[$ puis test [[u < p]], [[choice(L)]] pour un choix dans une liste.
3. Écrire une boucle [[for _ in range(n):]] qui simule l'expérience et incrémente un compteur si l'événement est réalisé.
4. Calculer la fréquence [[compteur / n]].
5. Comparer à la probabilité théorique calculée par le modèle, et éventuellement augmenter $n$ pour réduire les fluctuations.

**Exemple.** On lance deux dés équilibrés et on parie sur la somme $8$. Théoriquement, les issues favorables sont $(2,6),(3,5),(4,4),(5,3),(6,2)$, soit $5$ issues sur $36$ : $p=\frac{5}{36}\approx 0{,}1389$.
[code]
import random

n = 10000
compteur = 0
for i in range(n):
    a = random.randint(1, 6)
    b = random.randint(1, 6)
    if a + b == 8:
        compteur = compteur + 1
print(compteur / n)
[/code]
Une exécution donne par exemple [[0.1354]], une autre [[0.1402]] : ces valeurs fluctuent autour de $0{,}1389$. Pour $n=10\,000$, l'écart typique est de l'ordre de $\sqrt{p(1-p)/n}\approx 0{,}0035$, donc une fréquence entre $0{,}132$ et $0{,}146$ est habituelle. Pour diviser cet écart par $10$, il faut multiplier $n$ par $100$, soit $n=1\,000\,000$, et le calcul devient cent fois plus long.`,
      },
    ],
  },
};
