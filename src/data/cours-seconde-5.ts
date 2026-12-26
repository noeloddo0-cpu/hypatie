import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complets — Seconde, chapitres « Variations, extremums et signe »
 * et « Information chiffrée et statistiques ».
 * Niveau grands lycées (LLG / Henri-IV) : cours rigoureux, démonstrations,
 * méthodes types, approfondissements et formulaire. Rédaction originale.
 */
export const coursSeconde5: Record<string, CoursePack> = {
  "2nde-variations": {
    objectives: [
      "Traduire la croissance ou la décroissance d'une fonction par une inégalité entre images et l'interpréter sur une courbe",
      "Caractériser la monotonie d'une fonction par le signe de son taux de variation $\\frac{f(b)-f(a)}{b-a}$",
      "Démontrer qu'une fonction est croissante ou décroissante en étudiant le signe de $f(b)-f(a)$ pour $a<b$",
      "Connaître et justifier les variations des fonctions de référence : affine, carré, cube, inverse, racine carrée, valeur absolue",
      "Dresser et lire un tableau de variations en décrivant flèches, valeurs remarquables et extremums",
      "Établir qu'un nombre est un minimum ou un maximum sur un intervalle, et distinguer extremum local et extremum global",
      "Déterminer les variations d'une somme, d'un multiple ou d'une composée de fonctions et comparer deux fonctions par le signe de leur différence",
      "Résoudre une inéquation du type $f(x) \\le k$, $f(x) \\le g(x)$ ou une inéquation produit ou quotient à l'aide d'un tableau de signes",
    ],
    sections: [
      {
        title: "Introduction : pourquoi les variations sont le cœur de l'analyse",
        body: r`Une fonction n'est pas seulement une formule qui transforme un nombre en un autre : c'est aussi une **machine à produire du comportement**. Savoir si elle monte, descend, atteint un plafond ou un plancher, c'est répondre à la question la plus fréquente des sciences : « que se passe-t-il quand la quantité d'entrée augmente ? » Le prix d'un trajet selon la distance, la vitesse d'un mobile selon le temps, la concentration d'un médicament selon la dose : partout, on ne demande pas seulement la valeur en un point, mais **le sens dans lequel la valeur évolue**.

En Seconde, ce chapitre est le premier vrai chapitre d'**analyse**. On y apprend à passer de l'observation d'une courbe (« ça descend puis ça monte ») à une **démonstration** valable pour tous les nombres d'un intervalle. Un tableau de variations n'est pas un dessin décoratif : c'est le résumé fidèle et justifié d'une étude.

**Prérequis de collège et du début de Seconde.** Notions de fonction, d'image et d'antécédent ; lecture d'une courbe dans un repère ; calcul algébrique (développement, factorisation, identités remarquables) ; résolution d'équations et d'inéquations du premier degré ; usage des intervalles de $\mathbb{R}$ et des symboles $\le$, $<$, $\in$.

**Attentes des grands lycées.** On y exige trois choses. D'abord la **précision** : une fonction n'est jamais « croissante » toute seule, elle est croissante **sur un intervalle** précisé. Ensuite la **justification** : « la courbe monte » ne prouve rien, on attend un calcul de $f(b)-f(a)$ ou l'emploi d'un théorème cité avec ses hypothèses. Enfin la **rédaction** : on annonce $a<b$ dans l'intervalle, on calcule, on factorise, on signe, on conclut. Ce sont ces réflexes qui font la différence au moment des DS et, plus tard, en Première et en Terminale.`,
      },
      {
        title: "1. Fonctions, ensemble de définition et courbe",
        body: r`**Définition.** Soit $D$ une partie de $\mathbb{R}$. Définir une fonction $f$ sur $D$, c'est associer à **chaque** réel $x \in D$ **un et un seul** réel, noté $f(x)$. L'ensemble $D$ est l'**ensemble de définition** de $f$, noté $D_f$. Le réel $f(x)$ est l'**image** de $x$ ; réciproquement, $x$ est un **antécédent** de $f(x)$.

Le mot « unique » est essentiel : une courbe qui présente deux points de même abscisse ne définit pas une fonction de $x$. Ainsi le cercle d'équation $x^2+y^2=1$ n'est pas la courbe d'une fonction : au point d'abscisse $0$ correspondent deux ordonnées, $1$ et $-1$.

**Courbe représentative.** Dans un repère du plan, la courbe $\mathcal{C}_f$ de $f$ est l'ensemble des points $M(x\,;\,y)$ tels que $x \in D_f$ et $y=f(x)$. Lire une courbe, c'est passer d'une information graphique à une information numérique, et inversement :
- $f(a)=b$ signifie que le point de coordonnées $(a\,;\,b)$ appartient à $\mathcal{C}_f$ ;
- les antécédents d'un nombre $k$ sont les abscisses des points d'intersection de $\mathcal{C}_f$ avec la droite horizontale d'équation $y=k$ ;
- l'inéquation $f(x) \le k$ a pour solutions les abscisses des points de $\mathcal{C}_f$ situés sur ou sous la droite $y=k$ ;
- l'équation $f(x)=g(x)$ correspond aux abscisses des points d'intersection de $\mathcal{C}_f$ et $\mathcal{C}_g$ ; l'inéquation $f(x) \le g(x)$ aux abscisses où $\mathcal{C}_f$ est sous $\mathcal{C}_g$.

**Exemples d'ensembles de définition.**
- $f(x)=\sqrt{x-1}$ : la racine existe si et seulement si $x-1 \ge 0$, donc $D_f=[1\,;\,+\infty[$. On a $f(5)=2$. L'antécédent de $3$ vérifie $\sqrt{x-1}=3$, d'où $x-1=9$ et $x=10$ : unique antécédent.
- $f(x)=\frac{1}{x-2}$ : le dénominateur s'annule en $2$, donc $D_f=\mathbb{R}\setminus\{2\}$.
- $f(x)=x^2$ : $D_f=\mathbb{R}$. L'équation $f(x)=4$ a deux solutions, $2$ et $-2$ ; l'équation $f(x)=-1$ n'en a aucune, car un carré est positif ou nul.
- $f(x)=\frac{x^2-1}{x-1}$ : $D_f=\mathbb{R}\setminus\{1\}$ et, pour tout $x \ne 1$, $f(x)=x+1$. La courbe est une droite **privée** du point de coordonnées $(1\,;\,2)$ : la valeur interdite $x=1$ reste exclue même après simplification.

> **Erreur classique.** Écrire que $f(2)=-1$ ne signifie pas que $-1$ est un antécédent de $2$. L'image se lit à droite : $2$ a pour image $-1$ ; l'antécédent se lit à gauche : $-1$ a pour antécédent $2$ (s'il est unique).`,
      },
      {
        title: "2. Sens de variation et taux de variation",
        body: r`Soit $f$ une fonction définie sur un intervalle $I$ (un intervalle, c'est-à-dire un seul morceau de $\mathbb{R}$, borné ou non).

**Définitions.** 
- $f$ est **croissante** sur $I$ si pour tous $a,b \in I$ : $a \le b \implies f(a) \le f(b)$.
- $f$ est **strictement croissante** sur $I$ si pour tous $a,b \in I$ : $a < b \implies f(a) < f(b)$.
- $f$ est **décroissante** sur $I$ si pour tous $a,b \in I$ : $a \le b \implies f(a) \ge f(b)$.
- $f$ est **strictement décroissante** sur $I$ si pour tous $a,b \in I$ : $a < b \implies f(a) > f(b)$.
- $f$ est **monotone** sur $I$ si elle est croissante sur $I$ ou décroissante sur $I$. Elle est **constante** sur $I$ si $f(a)=f(b)$ pour tous $a,b \in I$.

La croissance « tout court » est dite **au sens large** : elle autorise des paliers. Une fonction constante sur $I$ est à la fois croissante et décroissante (au sens large), mais elle n'est ni strictement croissante ni strictement décroissante. Graphiquement, sur $I$, une fonction croissante se lit « de gauche à droite, la courbe ne descend jamais », une fonction strictement croissante « la courbe monte toujours ».

**Taux de variation.** Pour $a \ne b$ dans $I$, le **taux de variation** de $f$ entre $a$ et $b$ est
$$\tau_f(a\,;\,b)=\frac{f(b)-f(a)}{b-a}.$$
Géométriquement, c'est le coefficient directeur de la droite (appelée **sécante**) qui passe par les points $A(a\,;\,f(a))$ et $B(b\,;\,f(b))$ de la courbe.

**Théorème (caractérisation par le taux de variation).** Soit $f$ définie sur un intervalle $I$.
- $f$ est croissante sur $I$ si et seulement si $\tau_f(a\,;\,b) \ge 0$ pour tous $a,b \in I$ distincts.
- $f$ est strictement croissante sur $I$ si et seulement si $\tau_f(a\,;\,b) > 0$ pour tous $a,b \in I$ distincts.
- $f$ est décroissante (resp. strictement décroissante) sur $I$ si et seulement si $\tau_f(a\,;\,b) \le 0$ (resp. $<0$) pour tous $a,b \in I$ distincts.

**Démonstration.** Supposons $f$ croissante sur $I$ et prenons $a<b$ dans $I$. Alors $f(a) \le f(b)$, donc $f(b)-f(a) \ge 0$, et $b-a>0$ : le quotient de deux nombres de signes positifs ou nuls est positif ou nul, donc $\tau_f(a\,;\,b) \ge 0$. Réciproquement, supposons $\tau_f(a\,;\,b) \ge 0$ pour tous $a \ne b$ dans $I$, et prenons $a \le b$ dans $I$. Si $a=b$, l'inégalité $f(a) \le f(b)$ est évidente. Si $a<b$, alors $f(b)-f(a)=(b-a)\,\tau_f(a\,;\,b) \ge 0$, donc $f(a) \le f(b)$. Les cas strict et décroissant se démontrent mot pour mot en remplaçant « $\ge 0$ » par « $>0$ » ou par « $\le 0$ ».

**Exemple décisif : la fonction carré.** Pour $f(x)=x^2$ et $a \ne b$,
$$\tau_f(a\,;\,b)=\frac{b^2-a^2}{b-a}=\frac{(b-a)(b+a)}{b-a}=a+b.$$
- Sur $[0\,;\,+\infty[$ : si $0 \le a < b$, alors $a+b>0$, donc $f$ est strictement croissante sur $[0\,;\,+\infty[$.
- Sur $]-\infty\,;\,0]$ : si $a<b \le 0$, alors $a+b<0$, donc $f$ est strictement décroissante sur $]-\infty\,;\,0]$.
- Sur $\mathbb{R}$ : $f$ n'est ni croissante ni décroissante. En effet $-1<1$ mais $f(-1)=1=f(1)$, ce qui contredit la stricte croissance ; et $-1<0$ mais $f(-1)=1>0=f(0)$, ce qui contredit la croissance au sens large. Le taux $\tau_f(-1\,;\,1)=0$ traduit la symétrie de la parabole.

**Le piège de l'inverse.** Pour $f(x)=\frac{1}{x}$ et $a \ne b$ non nuls,
$$\tau_f(a\,;\,b)=\frac{\frac{1}{b}-\frac{1}{a}}{b-a}=\frac{a-b}{ab(b-a)}=-\frac{1}{ab}.$$
Sur $]0\,;\,+\infty[$, $ab>0$ donc $\tau_f(a\,;\,b)<0$ : $f$ est strictement décroissante. Sur $]-\infty\,;\,0[$, $ab>0$ encore, donc $f$ y est aussi strictement décroissante. Mais sur $\mathbb{R}^*$ : $-1<1$ tandis que $f(-1)=-1<1=f(1)$ ; la fonction n'y est donc pas décroissante (ni croissante). Dire « l'inverse est décroissante sur $\mathbb{R}^*$ » est **faux** : elle l'est sur chacun des deux intervalles séparément, pas sur leur réunion.

> **À retenir.** Une fonction peut changer de sens de variation, ou n'être monotone que sur des intervalles séparés par une valeur interdite. On étudie toujours les variations **intervalle par intervalle**.`,
      },
      {
        title: "3. Démontrer la monotonie : signe de $f(b)-f(a)$ et fonctions de référence",
        body: r`La méthode de base pour démontrer qu'une fonction est monotone sur un intervalle $I$ est toujours la même : on fixe deux réels $a$ et $b$ de $I$ tels que $a<b$, on calcule $f(b)-f(a)$, on le factorise, puis on détermine son signe. Le théorème de la section précédente permet de conclure, y compris pour la monotonie stricte.

**1) Fonctions affines.** Soit $f(x)=mx+p$. Pour $a<b$ :
$$f(b)-f(a)=(mb+p)-(ma+p)=m(b-a).$$
Comme $b-a>0$, $f(b)-f(a)$ a le signe de $m$. Ainsi, sur $\mathbb{R}$ : si $m>0$, $f$ est strictement croissante ; si $m<0$, $f$ est strictement décroissante ; si $m=0$, $f$ est constante. On retrouve aussi $\tau_f(a\,;\,b)=m$ : le taux de variation d'une fonction affine est constant, égal à son coefficient directeur.

**2) Fonction carré.** Pour $a<b$ : $b^2-a^2=(b-a)(b+a)$. Sur $[0\,;\,+\infty[$, $a \ge 0$ et $b>0$ donnent $a+b>0$, donc $f$ est strictement croissante. Sur $]-\infty\,;\,0]$, $a<0$ et $b \le 0$ donnent $a+b<0$, donc $f$ est strictement décroissante.

**3) Fonction cube.** Soit $f(x)=x^3$. Pour $a<b$, l'identité $b^3-a^3=(b-a)(a^2+ab+b^2)$ donne $f(b)-f(a)=(b-a)(a^2+ab+b^2)$. Or
$$a^2+ab+b^2=\frac12\left((a+b)^2+a^2+b^2\right).$$
Comme $a<b$, les réels $a$ et $b$ ne sont pas nuls simultanément, donc $a^2+b^2>0$ et le facteur $a^2+ab+b^2$ est strictement positif. Ainsi $f(b)-f(a)>0$ : la fonction cube est strictement croissante sur $\mathbb{R}$.

**4) Fonction inverse.** Pour $0<a<b$ :
$$f(b)-f(a)=\frac1b-\frac1a=\frac{a-b}{ab}.$$
On a $a-b<0$ et $ab>0$, donc $f(b)-f(a)<0$ : l'inverse est strictement décroissante sur $]0\,;\,+\infty[$. Pour $a<b<0$, on a encore $ab>0$ et $a-b<0$, donc l'inverse est strictement décroissante sur $]-\infty\,;\,0[$.

**5) Fonction racine carrée.** Soit $f(x)=\sqrt{x}$. Pour $0 \le a<b$, on multiplie par la quantité conjuguée :
$$f(b)-f(a)=\sqrt{b}-\sqrt{a}=\frac{(\sqrt{b}-\sqrt{a})(\sqrt{b}+\sqrt{a})}{\sqrt{b}+\sqrt{a}}=\frac{b-a}{\sqrt{b}+\sqrt{a}}.$$
Ici $b-a>0$ et $\sqrt{b}+\sqrt{a}>0$ (car $b>0$), donc $f(b)-f(a)>0$ : la racine carrée est strictement croissante sur $[0\,;\,+\infty[$.

**6) Valeur absolue.** Soit $f(x)=|x|$. Sur $[0\,;\,+\infty[$, $|x|=x$ : la fonction est strictement croissante. Sur $]-\infty\,;\,0]$, $|x|=-x$ : la fonction est strictement décroissante (fonction affine de coefficient $-1$). Sur $[0\,;\,+\infty[$, elle admet un minimum égal à $0$, atteint en $0$.

> **Méthode.** Pour montrer qu'une fonction est monotone, on ne remplace jamais $a$ et $b$ par des valeurs numériques : on garde $a$ et $b$ **littéraux**, avec la seule hypothèse $a<b$ (et l'appartenance à $I$).`,
      },
      {
        title: "4. Tableau de variations et extremums",
        body: r`**Tableau de variations.** Un tableau de variations résume, pour chaque intervalle de l'ensemble de définition, le sens de variation de $f$. Sur la ligne des abscisses figurent les bornes des intervalles et les valeurs remarquables (où le sens change ou auxquelles on s'intéresse) ; sur la ligne des variations, une flèche montante signifie « strictement croissante », une flèche descendante « strictement décroissante » (ou une flèche horizontale pour une fonction constante). Aux extrémités des flèches on porte les valeurs de $f$ correspondantes, ou les symboles $+\infty$ et $-\infty$ lorsque la fonction n'est pas bornée.

**Exemple (décrit en listes, sans tableau).** Pour $f(x)=x^2-4x+3=(x-2)^2-1$ sur $\mathbb{R}$ :
- première ligne : $x$ parcourt $]-\infty\,;\,2]$ puis $[2\,;\,+\infty[$ ; les valeurs remarquables sont $-\infty$, $2$ et $+\infty$ ;
- sur $]-\infty\,;\,2]$, $f$ est strictement décroissante et $f(x)$ descend de $+\infty$ jusqu'à $f(2)=-1$ ;
- en $x=2$, on lit la valeur $-1$ ;
- sur $[2\,;\,+\infty[$, $f$ est strictement croissante et $f(x)$ monte de $-1$ jusqu'à $+\infty$ ;
- conclusion : $f$ admet un **minimum** égal à $-1$, atteint en $x=2$ ; elle n'a pas de maximum sur $\mathbb{R}$.

**Définition (extremum global).** Soit $f$ définie sur un intervalle $I$ et $c \in I$.
- $f(c)$ est le **maximum** de $f$ sur $I$ si pour tout $x \in I$, $f(x) \le f(c)$.
- $f(c)$ est le **minimum** de $f$ sur $I$ si pour tout $x \in I$, $f(x) \ge f(c)$.
- Un **extremum** de $f$ sur $I$ est un minimum ou un maximum de $f$ sur $I$. On dit qu'il est **atteint en $c$**.

Un extremum est donc une **valeur** de $f$ (une ordonnée), atteinte en une abscisse $c$. On dit « le minimum vaut $-1$ et il est atteint en $x=2$ ». Un extremum n'existe pas toujours : la fonction $f(x)=x$ n'a ni minimum ni maximum sur $\mathbb{R}$ ; la fonction $f(x)=\frac1x$ n'a pas d'extremum sur $]0\,;\,+\infty[$.

**Définition (extremum local).** $f(c)$ est un **maximum local** de $f$ sur $I$ s'il existe un réel $\delta>0$ tel que, pour tout $x \in I$ vérifiant $|x-c|<\delta$, on ait $f(x) \le f(c)$. On définit de même un **minimum local**. Un extremum local ne régnant que sur un petit voisinage de $c$, il peut ne pas être global.

**Lien avec le tableau de variations.** Si $f$ est décroissante sur $[a\,;\,c]$ et croissante sur $[c\,;\,b]$, alors $f(c)$ est le minimum de $f$ sur $[a\,;\,b]$. En effet, pour $x \in [a\,;\,c]$, $x \le c$ et $f$ décroît, donc $f(x) \ge f(c)$ ; pour $x \in [c\,;\,b]$, $x \ge c$ et $f$ croît, donc $f(x) \ge f(c)$. Ainsi $f(x) \ge f(c)$ pour tout $x \in [a\,;\,b]$. De façon symétrique, si $f$ est croissante sur $[a\,;\,c]$ et décroissante sur $[c\,;\,b]$, alors $f(c)$ est le maximum de $f$ sur $[a\,;\,b]$.

**Attention : une borne n'est pas un extremum.** Sur $]0\,;\,+\infty[$, on a $\frac1x>0$ pour tout $x$, mais $0$ n'est jamais atteint : $0$ est seulement une borne inférieure, pas un minimum. De même, sur $[0\,;\,1[$, $x^2<1$ pour tout $x$, donc $1$ n'est pas un maximum : la fonction $x \mapsto x^2$ n'a pas de maximum sur $[0\,;\,1[$.

**Forme canonique d'un trinôme.** Soit $a \ne 0$ et $f(x)=ax^2+bx+c$. En mettant $a$ en facteur puis en complétant le carré :
$$f(x)=a\left(x^2+\frac{b}{a}x\right)+c=a\left[\left(x+\frac{b}{2a}\right)^2-\frac{b^2}{4a^2}\right]+c=a(x-\alpha)^2+\beta,$$
avec $\alpha=-\frac{b}{2a}$ et $\beta=c-\frac{b^2}{4a}=f(\alpha)$. Cette écriture est **unique**.
- Si $a>0$ : pour tout $x$, $a(x-\alpha)^2 \ge 0$, donc $f(x) \ge \beta=f(\alpha)$. De plus $x \mapsto a(x-\alpha)^2+\beta$ est strictement décroissante sur $]-\infty\,;\,\alpha]$ et strictement croissante sur $[\alpha\,;\,+\infty[$ (composée de $x \mapsto x-\alpha$, croissante, avec $t \mapsto a t^2+\beta$, croissante sur $[0\,;\,+\infty[$). Ainsi $f$ admet un **minimum** égal à $\beta$ en $\alpha$.
- Si $a<0$ : $a(x-\alpha)^2 \le 0$, donc $f(x) \le \beta=f(\alpha)$ ; $f$ est strictement croissante sur $]-\infty\,;\,\alpha]$ puis strictement décroissante sur $[\alpha\,;\,+\infty[$ : **maximum** égal à $\beta$ en $\alpha$.

**Exemple rédigé.** Soit $f(x)=2x^2-12x+13$. Ici $a=2$, $b=-12$, $c=13$, donc $\alpha=-\frac{-12}{2 \times 2}=3$ et $\beta=f(3)=18-36+13=-5$. Ainsi $f(x)=2(x-3)^2-5$. Comme $a=2>0$, $f$ est strictement décroissante sur $]-\infty\,;\,3]$, strictement croissante sur $[3\,;\,+\infty[$, et son minimum sur $\mathbb{R}$ vaut $-5$, atteint en $x=3$. Vérification : pour tout $x$, $2(x-3)^2 \ge 0$, donc $f(x) \ge -5$, avec égalité si et seulement si $x=3$.

> **Piège.** Un extremum local n'est pas nécessairement global. La courbe peut présenter plusieurs « sommets » et « creux » : chacun est un extremum local, mais un seul sera le maximum ou le minimum global sur l'intervalle entier.`,
      },
      {
        title: "5. Synthèse des fonctions de référence",
        body: r`Les fonctions de référence sont les briques avec lesquelles on construit toutes les autres. Leurs variations doivent être connues **par cœur**, mais aussi savoir se démontrer (voir sections 3 et 4).

**Fonction affine $f(x)=mx+p$.** Ensemble de définition $\mathbb{R}$. Si $m>0$, strictement croissante sur $\mathbb{R}$ ; si $m<0$, strictement décroissante sur $\mathbb{R}$ ; si $m=0$, constante. Sa courbe est une droite de coefficient directeur $m$ et d'ordonnée à l'origine $p$. Sur $\mathbb{R}$ elle n'a pas d'extremum (sauf si $m=0$). Cas particuliers : $f(x)=x$ (identité, strictement croissante, impaire) et $f(x)=-x$ (strictement décroissante, impaire).

**Fonction carré $f(x)=x^2$.** Ensemble de définition $\mathbb{R}$. Strictement décroissante sur $]-\infty\,;\,0]$, strictement croissante sur $[0\,;\,+\infty[$. Minimum égal à $0$, atteint en $0$ ; pas de maximum. La courbe est une parabole de sommet l'origine, symétrique par rapport à l'axe des ordonnées. Plus généralement, pour $f(x)=ax^2$ : si $a>0$, minimum $0$ en $0$ (parabole tournée vers le haut) ; si $a<0$, maximum $0$ en $0$ (parabole tournée vers le bas).

**Fonction cube $f(x)=x^3$.** Ensemble de définition $\mathbb{R}$. Strictement croissante sur $\mathbb{R}$. Pas d'extremum. La courbe passe par l'origine et est symétrique par rapport à l'origine.

**Fonction inverse $f(x)=\frac1x$.** Ensemble de définition $\mathbb{R}^* = ]-\infty\,;\,0[\,\cup\,]0\,;\,+\infty[$. Strictement décroissante sur $]-\infty\,;\,0[$ et strictement décroissante sur $]0\,;\,+\infty[$ ; **pas** décroissante sur $\mathbb{R}^*$. Pas d'extremum. La courbe est une hyperbole, symétrique par rapport à l'origine ; les axes du repère sont des asymptotes.

**Fonction racine carrée $f(x)=\sqrt{x}$.** Ensemble de définition $[0\,;\,+\infty[$. Strictement croissante sur $[0\,;\,+\infty[$. Minimum égal à $0$, atteint en $0$. La courbe est une demi-parabole d'axe horizontal, symétrique de la branche droite de la parabole $y=x^2$ par rapport à la droite $y=x$.

**Fonction valeur absolue $f(x)=|x|$.** Ensemble de définition $\mathbb{R}$. Strictement décroissante sur $]-\infty\,;\,0]$, strictement croissante sur $[0\,;\,+\infty[$. Minimum égal à $0$, atteint en $0$. On a $|x|=\sqrt{x^2}$, et la courbe est formée de deux demi-droites de coefficients $-1$ et $1$.

**Image d'un intervalle et lecture des variations.** Si $f$ est croissante sur $[a\,;\,b]$, alors l'image de $[a\,;\,b]$ est $[f(a)\,;\,f(b)]$ ; si $f$ est décroissante sur $[a\,;\,b]$, son image est $[f(b)\,;\,f(a)]$. Dans les deux cas, la borne basse de l'image est le minimum de $f$ sur $[a\,;\,b]$ et la borne haute son maximum. *Exemple* : sur $[-1\,;\,2]$, $x \mapsto x^2$ a pour image $[0\,;\,4]$ : le minimum $0$ est atteint en $0$ (à l'intérieur de l'intervalle), le maximum $4$ en $2$ (au bord). Le réflexe « $f([a\,;\,b])=[f(a)\,;\,f(b)]$ » n'est valable que si $f$ est monotone sur $[a\,;\,b]$ ; ici $f(-1)=1$ et $f(2)=4$, mais $f$ n'est pas monotone sur $[-1\,;\,2]$ et $f([-1\,;\,2]) \ne [1\,;\,4]$.

> **Remarque.** Pour étudier $x \mapsto \sqrt{x}$ ou $x \mapsto \frac1x$, on précise toujours l'intervalle : la racine n'est définie que pour $x \ge 0$, l'inverse que pour $x \ne 0$.`,
      },
      {
        title: "6. Opérations sur les fonctions, composition et comparaison",
        body: r`**Somme de deux fonctions monotones.** Si $f$ et $g$ sont croissantes sur $I$, alors $f+g$ est croissante sur $I$. En effet, pour $a<b$ dans $I$ : $f(a) \le f(b)$ et $g(a) \le g(b)$, donc $f(a)+g(a) \le f(b)+g(b)$. Si de plus l'une des deux est strictement croissante, alors $f+g$ est strictement croissante. Énoncé analogue pour deux fonctions décroissantes. En revanche, la somme d'une fonction croissante et d'une fonction décroissante n'a pas de comportement prévisible : $x \mapsto x$ croît, $x \mapsto -2x$ décroît, et leur somme $x \mapsto -x$ décroît ; avec $-x$, la somme est constante ; avec $-x^2$ sur $[0\,;\,+\infty[$, on ne peut pas conclure sans étude.

**Multiplication par un réel $\lambda$.** Si $\lambda>0$, les fonctions $f$ et $\lambda f$ ont les mêmes variations sur $I$. Si $\lambda<0$, elles ont des variations **contraires**. En effet, pour $a<b$, $\lambda f(b)-\lambda f(a)=\lambda\,(f(b)-f(a))$ : le signe est conservé si $\lambda>0$, renversé si $\lambda<0$. *Exemple* : $x \mapsto x^2$ décroît sur $]-\infty\,;\,0]$ et croît sur $[0\,;\,+\infty[$ ; donc $x \mapsto -3x^2$ croît sur $]-\infty\,;\,0]$ et décroît sur $[0\,;\,+\infty[$, avec un maximum $0$ en $0$.

**Composition de fonctions monotones.** Soit $u$ définie sur un intervalle $I$, et $v$ définie sur un intervalle $J$ contenant $u(I)$. Alors $v \circ u$ (définie par $(v \circ u)(x)=v(u(x))$) est monotone sur $I$, et le sens de variation se lit comme un **produit de signes** :
- $u$ croissante et $v$ croissante $\implies v \circ u$ croissante ;
- $u$ croissante et $v$ décroissante $\implies v \circ u$ décroissante ;
- $u$ décroissante et $v$ croissante $\implies v \circ u$ décroissante ;
- $u$ décroissante et $v$ décroissante $\implies v \circ u$ croissante.

**Démonstration.** Supposons $u$ et $v$ strictement monotones. Pour $a<b$ dans $I$, $u(a)$ et $u(b)$ sont distincts et, par stricte monotonie de $v$ sur $J$,
$$\tau_{v \circ u}(a\,;\,b)=\frac{v(u(b))-v(u(a))}{b-a}=\frac{v(u(b))-v(u(a))}{u(b)-u(a)} \times \frac{u(b)-u(a)}{b-a}=\tau_v(u(a)\,;\,u(b)) \times \tau_u(a\,;\,b).$$
Le taux de variation d'une composée est le **produit** des taux de variation. Le signe du produit est positif si les deux facteurs sont de même signe, négatif s'ils sont de signes contraires : c'est exactement la règle énoncée. Pour les fonctions seulement monotones au sens large, on raisonne directement par inégalités, en distinguant les quatre cas ; par exemple, si $u$ et $v$ sont croissantes : $a \le b \Rightarrow u(a) \le u(b) \Rightarrow v(u(a)) \le v(u(b))$.

**Exemple 1.** Soit $f(x)=\sqrt{3-x}$. Posons $u(x)=3-x$ et $v(t)=\sqrt{t}$. La fonction $u$ est strictement décroissante sur $\mathbb{R}$ ; la fonction $f$ est définie lorsque $3-x \ge 0$, c'est-à-dire sur $]-\infty\,;\,3]$. Sur cet intervalle, $u$ est strictement décroissante et $v$ strictement croissante sur $[0\,;\,+\infty[$, donc $f=v \circ u$ est strictement décroissante sur $]-\infty\,;\,3]$. Son minimum est $f(3)=0$, atteint en $3$.

**Exemple 2.** Soit $f(x)=\frac{1}{x^2+1}$. Posons $u(x)=x^2+1$ et $v(t)=\frac1t$. Pour tout réel $x$, $u(x) \ge 1$, donc $u(\mathbb{R}) \subset [1\,;\,+\infty[ \subset ]0\,;\,+\infty[$ : la composée est définie sur $\mathbb{R}$. Sur $]-\infty\,;\,0]$, $u$ est strictement décroissante et $v$ strictement décroissante sur $[1\,;\,+\infty[$ : $f$ est strictement croissante sur $]-\infty\,;\,0]$. Sur $[0\,;\,+\infty[$, $u$ est strictement croissante et $v$ strictement décroissante : $f$ est strictement décroissante sur $[0\,;\,+\infty[$. Comme $f(0)=1$ et $f(x) \le 1$ pour tout $x$, $f$ admet un maximum égal à $1$, atteint en $0$.

**Comparer deux fonctions.** Pour comparer $f(x)$ et $g(x)$ sur un intervalle $I$, on étudie le **signe de la différence** $f(x)-g(x)$ : $f(x) \le g(x) \iff f(x)-g(x) \le 0$.
- *Exemple 1.* Comparer $\frac1x$ et $\frac1{x^2}$ sur $]0\,;\,1[$. On a
$$\frac1x-\frac1{x^2}=\frac{x-1}{x^2}.$$
Sur $]0\,;\,1[$, $x-1<0$ et $x^2>0$, donc la différence est strictement négative : $\frac1x < \frac1{x^2}$ sur $]0\,;\,1[$.
- *Exemple 2.* Comparer $\sqrt{x}$ et $x$ sur $[0\,;\,+\infty[$. On a $x-\sqrt{x}=\sqrt{x}\,(\sqrt{x}-1)$. Pour $x \ge 1$, $\sqrt{x}-1 \ge 0$ donc $x \ge \sqrt{x}$ (avec égalité en $1$) ; pour $0<x<1$, $\sqrt{x}-1<0$ donc $x<\sqrt{x}$. Les courbes se croisent en $0$ et en $1$.
- *Exemple 3.* Sur $]0\,;\,+\infty[$, comparer $x+\frac1x$ et $2$. On a $x+\frac1x-2=\frac{x^2-2x+1}{x}=\frac{(x-1)^2}{x} \ge 0$, donc $x+\frac1x \ge 2$, avec égalité si et seulement si $x=1$.

> **Piège.** On ne peut pas additionner, multiplier ou composer des variations sans précaution. Le produit de deux fonctions croissantes n'est pas croissant en général : $x \mapsto x$ est croissante sur $\mathbb{R}$, mais $x \mapsto x \times x = x^2$ n'est pas croissante sur $\mathbb{R}$. De même, multiplier une inéquation par une expression dont le signe dépend de $x$ est interdit.`,
      },
      {
        title: "7. Parité d'une fonction et exploitation des symétries",
        body: r`**Définition.** Soit $f$ une fonction définie sur un ensemble $D_f$ **symétrique par rapport à $0$** (c'est-à-dire que pour tout $x \in D_f$, $-x \in D_f$).
- $f$ est **paire** si pour tout $x \in D_f$, $f(-x)=f(x)$.
- $f$ est **impaire** si pour tout $x \in D_f$, $f(-x)=-f(x)$.

La condition sur l'ensemble de définition n'est pas une formalité : la fonction $x \mapsto \sqrt{x}$, définie sur $[0\,;\,+\infty[$, n'est ni paire ni impaire, car $-1$ n'est pas dans son ensemble de définition.

**Interprétation graphique.** Dans un repère orthonormé (ou quelconque, avec des unités compatibles) :
- si $f$ est paire, sa courbe est symétrique par rapport à l'**axe des ordonnées** : le point $M(x\,;\,f(x))$ et le point $M'(-x\,;\,f(x))$, qui est son symétrique par rapport à cet axe, sont tous deux sur la courbe ;
- si $f$ est impaire, sa courbe est symétrique par rapport à l'**origine** $O$ : le point $M(x\,;\,f(x))$ et le point $M'(-x\,;\,-f(x))$ sont symétriques par rapport à $O$, et $M'$ appartient à la courbe puisque $f(-x)=-f(x)$.

**Exemples.**
- $f(x)=x^2$ est paire : $(-x)^2=x^2$. Sa parabole est symétrique par rapport à l'axe des ordonnées.
- $f(x)=x^3$ est impaire : $(-x)^3=-x^3$.
- $f(x)=\frac1x$ est impaire : $\frac{1}{-x}=-\frac1x$, pour $x \ne 0$.
- $f(x)=|x|$ est paire : $|-x|=|x|$.
- $f(x)=x^2+x$ n'est ni paire ni impaire : $f(-1)=1-1=0$ tandis que $f(1)=2$, donc $f(-1) \ne f(1)$ et $f(-1) \ne -f(1)$.
- La fonction nulle $x \mapsto 0$ est à la fois paire et impaire.

**Théorème (réduction du domaine d'étude).** Soit $f$ définie sur un ensemble symétrique par rapport à $0$.
- Si $f$ est **paire** et si $f$ est croissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$ ; si $f$ est décroissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$.
- Si $f$ est **impaire** et si $f$ est croissante sur $[0\,;\,+\infty[$, alors $f$ est croissante sur $]-\infty\,;\,0]$ ; si $f$ est décroissante sur $[0\,;\,+\infty[$, alors $f$ est décroissante sur $]-\infty\,;\,0]$.

**Démonstration du cas pair.** Supposons $f$ paire et croissante sur $[0\,;\,+\infty[$. Soit $a<b \le 0$. Alors $0 \le -b < -a$, donc, par croissance sur $[0\,;\,+\infty[$ et par parité :
$$f(b)=f(-b) \le f(-a)=f(a),$$
c'est-à-dire $f(a) \ge f(b)$ : $f$ est décroissante sur $]-\infty\,;\,0]$. Le cas où $f$ décroît sur $[0\,;\,+\infty[$ s'obtient en renversant les inégalités.

**Démonstration du cas impair.** Supposons $f$ impaire et croissante sur $[0\,;\,+\infty[$. Soit $a<b \le 0$. Alors $0 \le -b < -a$, donc $f(-b) \le f(-a)$. Or $f(-b)=-f(b)$ et $f(-a)=-f(a)$, d'où $-f(b) \le -f(a)$, soit en multipliant par $-1$ : $f(a) \le f(b)$. Ainsi $f$ est croissante sur $]-\infty\,;\,0]$.

**Application.** Pour étudier $f(x)=\frac{1}{x^2+1}$, on remarque que $f$ est paire ($ (-x)^2+1=x^2+1$). Il suffit donc d'étudier les variations sur $[0\,;\,+\infty[$ : on a trouvé à la section 6 que $f$ y est strictement décroissante. Par le théorème, $f$ est strictement croissante sur $]-\infty\,;\,0]$, et son maximum global est $f(0)=1$.

> **Remarque.** Quand une fonction est paire ou impaire, on peut limiter l'étude à $[0\,;\,+\infty[$ (ou à l'intersection de $D_f$ avec cet intervalle), puis compléter le tableau de variations par symétrie. Penser à vérifier d'abord que $D_f$ est bien symétrique par rapport à $0$.`,
      },
      {
        title: "8. Signe d'une fonction et résolution d'inéquations",
        body: r`**Signe d'une fonction.** Dire que $f$ est **positive** sur $I$ signifie que $f(x) \ge 0$ pour tout $x \in I$ ; **strictement positive** que $f(x)>0$ pour tout $x \in I$ ; **négative** (resp. strictement négative) que $f(x) \le 0$ (resp. $f(x)<0$) pour tout $x \in I$. Graphiquement, le signe de $f(x)$ indique si le point de la courbe d'abscisse $x$ est au-dessus ou au-dessous de l'axe des abscisses.

**Signe d'une fonction affine.** Soit $f(x)=ax+b$ avec $a \ne 0$. Alors $f(x)=a\left(x+\frac{b}{a}\right)$ et $f$ s'annule en $x_0=-\frac{b}{a}$.
- Si $a>0$ : $f(x)<0$ pour $x \in ]-\infty\,;\,x_0[$, $f(x_0)=0$, et $f(x)>0$ pour $x \in ]x_0\,;\,+\infty[$.
- Si $a<0$ : $f(x)>0$ pour $x \in ]-\infty\,;\,x_0[$, $f(x_0)=0$, et $f(x)<0$ pour $x \in ]x_0\,;\,+\infty[$.

*Justification (cas $a>0$)* : $f(x) = a(x-x_0)$ avec $a>0$, donc $f(x)$ a le signe de $x-x_0$ : négatif si $x<x_0$, positif si $x>x_0$.

**Signe d'un produit ou d'un quotient.** On dresse un **tableau de signes** : on place dans l'ordre croissant les valeurs qui annulent chaque facteur (ainsi que les valeurs interdites pour un quotient), on indique le signe de chaque facteur sur chaque intervalle, puis on applique la règle des signes ($+\times +=+$, $+\times -=-$, $-\times -=+$). Pour un quotient, le signe est le même que celui du produit, avec en plus l'exclusion des valeurs qui annulent le dénominateur.

**Exemple 1 (produit).** Résoudre $(2x+1)(3-x) \ge 0$.
- $2x+1=0 \iff x=-\frac12$ ; $2x+1>0 \iff x>-\frac12$.
- $3-x=0 \iff x=3$ ; $3-x>0 \iff x<3$.
- Décrivons le tableau de signes en listes : sur $]-\infty\,;\,-\frac12[$, le premier facteur est négatif et le second positif, donc le produit est négatif ; en $x=-\frac12$, le produit vaut $0$ ; sur $]-\frac12\,;\,3[$, les deux facteurs sont positifs, donc le produit est positif ; en $x=3$, le produit vaut $0$ ; sur $]3\,;\,+\infty[$, le premier facteur est positif et le second négatif, donc le produit est négatif.
- Conclusion : $(2x+1)(3-x) \ge 0 \iff x \in \left[-\frac12\,;\,3\right]$.

**Exemple 2 (fonction carré).** Résoudre $x^2 \le 9$. On se ramène à un produit :
$$x^2 \le 9 \iff x^2-9 \le 0 \iff (x-3)(x+3) \le 0.$$
Le produit est négatif ou nul entre les racines $-3$ et $3$, donc l'ensemble des solutions est $S=[-3\,;\,3]$. De même, $x^2 \ge 9 \iff x \in ]-\infty\,;\,-3] \cup [3\,;\,+\infty[$. On peut aussi conclure par les variations : sur $[0\,;\,+\infty[$, la fonction carré est strictement croissante, donc $x^2 \ge 9 = 3^2 \iff x \ge 3$ ; sur $]-\infty\,;\,0]$, $x^2 \ge 9 \iff -x \ge 3$ (car $-x \ge 0$ et la fonction carré y est strictement décroissante), soit $x \le -3$.

**Exemple 3 (quotient).** Résoudre $\frac1x \le 2$.
On ne multiplie **jamais** par $x$ sans discuter son signe. On ramène tout dans un seul membre :
$$\frac1x \le 2 \iff \frac1x-2 \le 0 \iff \frac{1-2x}{x} \le 0.$$
Le numérateur $1-2x$ s'annule en $\frac12$ et est positif avant, négatif après. Le dénominateur $x$ est strictement négatif sur $]-\infty\,;\,0[$ et strictement positif sur $]0\,;\,+\infty[$ ; la valeur $0$ est interdite. Signes du quotient :
- sur $]-\infty\,;\,0[$ : numérateur positif, dénominateur négatif, quotient négatif, donc la condition est vérifiée ;
- sur $]0\,;\,\frac12[$ : numérateur positif, dénominateur positif, quotient positif, donc la condition n'est pas vérifiée ;
- en $x=\frac12$ : le quotient vaut $0$, donc la condition est vérifiée ;
- sur $]\frac12\,;\,+\infty[$ : numérateur négatif, dénominateur positif, quotient négatif, donc la condition est vérifiée.
Ainsi $S = ]-\infty\,;\,0[\,\cup\,\left[\frac12\,;\,+\infty\right[$.

**Résolution graphique.** Pour résoudre $f(x) \le g(x)$, on repère les abscisses des points où la courbe de $f$ est située sur ou sous celle de $g$. Si $\mathcal{C}_f$ et $\mathcal{C}_g$ se coupent en des points d'abscisses $x_1 < x_2$, et si $f$ est au-dessus entre ces points, alors $f(x) \le g(x) \iff x \in ]-\infty\,;\,x_1] \cup [x_2\,;\,+\infty[$ (sur l'intervalle étudié). Les valeurs exactes $x_1, x_2$ s'obtiennent par le calcul, par exemple en résolvant $f(x)=g(x)$.

**Inéquations et monotonie.** Si $f$ est strictement croissante sur $I$ et $a \in I$, alors pour tout $x \in I$ : $f(x) \le f(a) \iff x \le a$, et $f(x) \ge f(a) \iff x \ge a$. Si $f$ est strictement décroissante sur $I$, les inégalités sont **renversées** : $f(x) \le f(a) \iff x \ge a$. C'est ce principe qui justifie les résolutions d'inéquations par les variations.

> **Erreur classique.** Simplifier une inéquation en multipliant par une expression de signe inconnu. Ici, écrire $\frac1x \le 2 \Rightarrow 1 \le 2x$ est faux pour $x<0$ (par exemple $x=-1$ vérifie $\frac1x=-1 \le 2$ mais pas $1 \le -2$).`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Étudier une fonction sans préciser l'intervalle.** « $f$ est croissante » n'a aucun sens : il faut écrire « $f$ est croissante sur $I$ ». La fonction carré est décroissante sur $]-\infty\,;\,0]$ et croissante sur $[0\,;\,+\infty[$, mais elle n'est monotone sur aucun intervalle contenant $0$ à son intérieur.
- **Conclure sur une réunion d'intervalles.** L'inverse est décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$, mais pas sur $\mathbb{R}^*$ : $-1<1$ alors que $\frac{1}{-1}=-1<1=\frac11$. Une fonction décroissante sur deux intervalles disjoints n'est pas nécessairement décroissante sur leur réunion.
- **Confondre croissance et positivité.** Une fonction peut être croissante en prenant des valeurs négatives (par exemple $x \mapsto x-5$ sur $[-2\,;\,2]$). Le signe de $f$ et le sens de variation de $f$ sont deux questions indépendantes.
- **Remplacer $a$ et $b$ par des nombres.** Montrer que $f(2)<f(3)$ ne prouve rien pour la croissance : il faut un calcul valable pour **tous** $a<b$ de l'intervalle.
- **Signe de $f(b)-f(a)$ mal interprété.** Si $f(b)-f(a) \ge 0$ pour $a<b$, $f$ est croissante ; si $f(b)-f(a) \le 0$, elle est décroissante. Écrire $f(b)-f(a)>0$ ne donne la croissance **stricte** que si l'inégalité est vraie pour tous $a<b$.
- **Confondre extremum et borne.** Sur $]0\,;\,+\infty[$, $\frac1x>0$ mais $0$ n'est pas atteint : la fonction n'a pas de minimum. Un nombre $M$ n'est un maximum que s'il existe $c \in I$ tel que $M=f(c)$ et $f(x) \le M$ pour tout $x \in I$.
- **Confondre extremum local et extremum global.** Un minimum local n'est pas forcément le minimum de toute la fonction sur $I$ ; il faut comparer toutes les valeurs.
- **Confondre image et antécédent**, et écrire $f(2)=-1$ pour dire que $2$ est l'antécédent de $-1$. On lit $f(x)=y$ : $y$ est l'image de $x$, $x$ est un antécédent de $y$.
- **Simplifier sans tenir compte du domaine.** $\frac{x^2-1}{x-1}=x+1$ pour $x \ne 1$ seulement ; la valeur $x=1$ reste interdite et la courbe garde un « trou ».
- **Multiplier une inéquation par une expression de signe inconnu.** Pour $\frac1x \le 2$, on ne multiplie pas par $x$ ; on écrit $\frac1x-2 \le 0$ et on étudie le signe du quotient.
- **Croire que $x^2 \le 9 \iff x \le 3$.** C'est faux pour $x=-5$ par exemple. La bonne équivalence est $x^2 \le 9 \iff -3 \le x \le 3$, c'est-à-dire $|x| \le 3$.
- **Croire que $f$ paire signifie $f(x)^2$ ou que « $-x$ se lit sur l'axe des ordonnées ».** La parité se teste par le calcul de $f(-x)$ et suppose $D_f$ symétrique par rapport à $0$.
- **Ajouter des variations comme des signes.** $f$ croissante et $g$ décroissante : on ne peut rien dire de $f+g$ sans étude ; $f$ croissante et $g$ croissante : $f+g$ est croissante, mais $f \times g$ n'a pas de règle générale.

> **Réflexe.** Avant de conclure sur une variation, écris la phrase complète : « Pour tous $a<b$ dans $I$, $f(b)-f(a)=\cdots$, donc $f(b)-f(a) \ge 0$, donc $f$ est croissante sur $I$. »`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous dépassent le programme strict de Seconde, mais ils sont classiques dans les DS des grands lycées et préparent utilement la Première et la Terminale. Toutes les démonstrations proposées n'utilisent que les outils du chapitre.

**A. Monotonie stricte et unicité de l'antécédent.** Si $f$ est strictement monotone sur un intervalle $I$, alors tout réel $k$ a **au plus un** antécédent dans $I$. En effet, supposons $f$ strictement croissante et $f(a)=f(b)=k$ avec $a \ne b$ : si $a<b$, alors $f(a)<f(b)$, contradiction ; si $b<a$, alors $f(b)<f(a)$, contradiction. Pour une fonction strictement décroissante, le raisonnement est identique. On en déduit une propriété très utile pour les équations : si $f$ est **strictement croissante** sur $I$ et si $a \in I$, alors pour tout $x \in I$,
$$f(x)=f(a) \iff x=a, \qquad f(x) \le f(a) \iff x \le a, \qquad f(x) \ge f(a) \iff x \ge a.$$
Si $f$ est strictement décroissante, les deux inégalités sont renversées. C'est le fondement de la résolution des inéquations « par Variations » au lycée. *Exemple* : sur $[0\,;\,+\infty[$, $x \mapsto x^2$ est strictement croissante, donc $x^2 \ge 16 \iff x^2 \ge 4^2 \iff x \ge 4$.

**B. Extremums et taux de variation : l'exemple classique $x+\frac1x$.** Soit $f(x)=x+\frac1x$, définie sur $\mathbb{R}^*$. Pour $a<b$ non nuls,
$$f(b)-f(a)=(b-a)+\left(\frac1b-\frac1a\right)=(b-a)-\frac{b-a}{ab}=(b-a)\left(1-\frac1{ab}\right), \qquad \text{donc} \qquad \tau_f(a\,;\,b)=1-\frac1{ab}.$$
- Sur $]0\,;\,1]$ : $0<a<b \le 1$ entraîne $ab<1$ (car $a<1$ et $b \le 1$, et même strictement), donc $\frac1{ab}>1$ et $\tau_f(a\,;\,b)<0$ : $f$ est strictement décroissante sur $]0\,;\,1]$.
- Sur $[1\,;\,+\infty[$ : $1 \le a<b$ entraîne $ab>1$, donc $\tau_f(a\,;\,b)>0$ : $f$ est strictement croissante sur $[1\,;\,+\infty[$.
- Conclusion : sur $]0\,;\,+\infty[$, $f$ admet un minimum $f(1)=2$, atteint en $1$. Donc pour tout $x>0$, $x+\frac1x \ge 2$, avec égalité si et seulement si $x=1$.
- Comme $f$ est impaire ($f(-x)=-f(x)$), $f$ est strictement croissante sur $]-\infty\,;\,-1]$ (variations contraires à celles de $[1\,;\,+\infty[$), strictement décroissante sur $[-1\,;\,0[$ (variations contraires à celles de $]0\,;\,1]$), et admet un maximum local $f(-1)=-2$ en $-1$. Sur $\mathbb{R}^*$, $f$ n'a ni maximum ni minimum global : $f(x)$ devient arbitrairement grande lorsque $x$ grandit, et arbitrairement petite (négative) lorsque $x$ tend vers $0$ par valeurs négatives.

**C. Le théorème de composition, vu par les taux de variation.** La formule
$$\tau_{v \circ u}(a\,;\,b)=\tau_v(u(a)\,;\,u(b)) \times \tau_u(a\,;\,b)$$
permet aussi de traiter des chaînes de trois fonctions : si $u$, $v$, $w$ sont strictement monotones et composables, alors $\tau_{w \circ v \circ u} = \tau_w \times \tau_v \times \tau_u$ le long de la chaîne : le nombre de facteurs négatifs donne le sens final (un nombre pair de retournements conserve le sens, un nombre impair le renverse).
*Exemple* : $h(x)=\frac{1}{1+\sqrt{x}}$ sur $]0\,;\,+\infty[$. La fonction $u(x)=\sqrt{x}$ est strictement croissante ; $v(t)=1+t$ est strictement croissante ; $w(s)=\frac1s$ est strictement décroissante sur $]0\,;\,+\infty[$. Il y a un seul retournement, donc $h$ est strictement décroissante sur $]0\,;\,+\infty[$.

**D. Fonctions homographiques $f(x)=\frac{ax+b}{cx+d}$.** Soit $a,b,c,d$ réels avec $c \ne 0$ et $ad-bc \ne 0$. La fonction est définie sur $\mathbb{R}\setminus\left\{-\frac{d}{c}\right\}$. Pour $x$ et $y$ distincts et différents de $-\frac{d}{c}$,
$$f(x)-f(y)=\frac{(ax+b)(cy+d)-(ay+b)(cx+d)}{(cx+d)(cy+d)}=\frac{(ad-bc)(x-y)}{(cx+d)(cy+d)},$$
d'où
$$\tau_f(x\,;\,y)=\frac{ad-bc}{(cx+d)(cy+d)}.$$
Sur chacun des deux intervalles $]-\infty\,;\,-\frac{d}{c}[$ et $]-\frac{d}{c}\,;\,+\infty[$, le produit $(cx+d)(cy+d)$ est strictement positif, donc le signe de $\tau_f$ est celui de $ad-bc$, **constant**.
- Si $ad-bc>0$, $f$ est strictement croissante sur chacun des deux intervalles.
- Si $ad-bc<0$, $f$ est strictement décroissante sur chacun des deux intervalles.
*Exemple* : $f(x)=\frac{2x+1}{x-1}$ ($a=2$, $b=1$, $c=1$, $d=-1$). $ad-bc=2\times(-1)-1\times 1=-3<0$ et la valeur interdite est $1$. Donc $f$ est strictement décroissante sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$. On peut le vérifier en écrivant $f(x)=2+\frac{3}{x-1}=2+3\times\frac{1}{x-1}$ : $x \mapsto x-1$ est strictement croissante sur chaque intervalle, $t \mapsto \frac1t$ est strictement décroissante sur $]-\infty\,;\,0[$ comme sur $]0\,;\,+\infty[$, et la multiplication par $3>0$ conserve les variations. Donc $f$ est strictement décroissante sur $]-\infty\,;\,1[$ et sur $]1\,;\,+\infty[$.

**E. Le taux de variation est la pente de la sécante.** Pour $a \ne b$, le taux de variation $\tau_f(a\,;\,b)$ est le coefficient directeur de la droite qui passe par les points $A(a\,;\,f(a))$ et $B(b\,;\,f(b))$ de la courbe. Une fonction est croissante sur $I$ si et seulement si **toutes les sécantes** à la courbe dont les extrémités sont dans $I$ ont un coefficient directeur positif ou nul ; strictement croissante si ces pentes sont strictement positives. Géométriquement, la courbe « monte » alors dans le sens des abscisses croissantes. Ce point de vue annonce la notion de nombre dérivé (limite des taux de variation quand $b$ tend vers $a$), qui sera étudiée en Première.

**F. Une inégalité classique : $\sqrt{1+x} \le 1+\frac{x}{2}$ pour $x \ge 0$.** Pour $x \ge 0$, les deux membres sont positifs. Or
$$\left(1+\frac{x}{2}\right)^2-(1+x)=1+x+\frac{x^2}{4}-1-x=\frac{x^2}{4} \ge 0.$$
Donc $\left(1+\frac{x}{2}\right)^2 \ge 1+x = (\sqrt{1+x})^2$. Comme deux nombres positifs sont rangés dans le même ordre que leurs carrés, on obtient $\sqrt{1+x} \le 1+\frac{x}{2}$, avec égalité si et seulement si $x=0$. Cette inégalité, démontrée ici sans dérivation, est très utile en Terminale pour comparer les fonctions racine et affine au voisinage de $1$.

**G. Parité : deux remarques de synthèse.** Si $f$ est à la fois paire et impaire sur un ensemble symétrique $D_f$, alors pour tout $x \in D_f$, $f(x)=f(-x)=-f(-x)$, donc $2f(x)=0$ et $f(x)=0$ : la seule fonction à la fois paire et impaire est la fonction nulle. Par ailleurs, si $f$ est paire (resp. impaire) et $g$ est impaire, alors la composée $f \circ g$ est paire (resp. impaire) : par exemple $x \mapsto (x^3)^2=x^6$ est paire et $x \mapsto \frac{1}{x^3}$ est impaire. Ces petites manipulations de symétrie reviennent souvent dans les exercices d'oral.

> **Conseil de travail niveau LLG.** Pour chaque fonction de référence, savoir refaire en moins de cinq minutes la démonstration de monotonie par le taux de variation, et savoir esquisser l'allure de la courbe en plaçant trois points-clés. C'est le socle sur lequel se construiront les études de fonctions de Première.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Définitions.**
- $f$ croissante sur $I$ : $\forall a,b \in I,\ a \le b \implies f(a) \le f(b)$ ; strictement croissante : $a<b \implies f(a)<f(b)$.
- $f$ décroissante sur $I$ : $a \le b \implies f(a) \ge f(b)$ ; strictement décroissante : $a<b \implies f(a)>f(b)$.
- Monotone : croissante ou décroissante sur $I$. Constante : $a \le b \implies f(a)=f(b)$.
- Taux de variation : $\tau_f(a\,;\,b)=\frac{f(b)-f(a)}{b-a}=\frac{f(a)-f(b)}{a-b}$ (pente de la sécante).

**Caractérisations.**
- $f$ croissante $\iff \tau_f \ge 0$ ; strictement croissante $\iff \tau_f > 0$ ; décroissante $\iff \tau_f \le 0$ ; strictement décroissante $\iff \tau_f < 0$ (pour tous $a \ne b$ dans $I$).
- Méthode : pour $a<b$, étudier le signe de $f(b)-f(a)$.
- $f$ strictement monotone sur $I$ $\implies$ tout réel a au plus un antécédent dans $I$.

**Fonctions de référence (sens de variation).**
- $x \mapsto mx+p$ : strictement croissante si $m>0$, strictement décroissante si $m<0$, constante si $m=0$.
- $x \mapsto x^2$ : décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,+\infty[$ ; minimum $0$ en $0$.
- $x \mapsto ax^2$ : minimum $0$ en $0$ si $a>0$ ; maximum $0$ en $0$ si $a<0$.
- $x \mapsto x^3$ : strictement croissante sur $\mathbb{R}$ ; pas d'extremum.
- $x \mapsto \frac1x$ : strictement décroissante sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ ; pas monotone sur $\mathbb{R}^*$ ; pas d'extremum.
- $x \mapsto \sqrt{x}$ : strictement croissante sur $[0\,;\,+\infty[$ ; minimum $0$ en $0$.
- $x \mapsto |x|$ : décroissante sur $]-\infty\,;\,0]$, croissante sur $[0\,;\,+\infty[$ ; minimum $0$ en $0$.

**Extremums et forme canonique.**
- $f(c)$ maximum de $f$ sur $I$ : $\forall x \in I,\ f(x) \le f(c)$ ; minimum : $\forall x \in I,\ f(x) \ge f(c)$.
- $f$ décroissante puis croissante autour de $c$ $\implies$ minimum en $c$ ; croissante puis décroissante $\implies$ maximum en $c$.
- $ax^2+bx+c=a(x-\alpha)^2+\beta$ avec $\alpha=-\frac{b}{2a}$ et $\beta=f(\alpha)=c-\frac{b^2}{4a}$.
- Si $a>0$ : minimum $\beta$ en $\alpha$ ; si $a<0$ : maximum $\beta$ en $\alpha$.
- Une borne non atteinte n'est pas un extremum ; un extremum local n'est pas toujours global.

**Opérations et composition.**
- $f$ et $g$ croissantes $\implies f+g$ croissante ; $f$ croissante et $g$ décroissante : aucune règle générale pour $f+g$.
- $\lambda>0$ : $\lambda f$ garde les variations de $f$ ; $\lambda<0$ : variations contraires.
- $\tau_{v \circ u}(a\,;\,b)=\tau_v(u(a)\,;\,u(b)) \times \tau_u(a\,;\,b)$.
- $v \circ u$ : croissante si $u$ et $v$ ont le même sens ; décroissante si elles ont des sens contraires.
- $f \le g$ sur $I \iff f-g \le 0$ sur $I$.

**Parité.**
- $D_f$ symétrique par rapport à $0$ ; $f$ paire : $f(-x)=f(x)$ (axe des ordonnées) ; $f$ impaire : $f(-x)=-f(x)$ (origine).
- $f$ paire : les variations sur $]-\infty\,;\,0]$ sont contraires à celles sur $[0\,;\,+\infty[$.
- $f$ impaire : les variations sur $]-\infty\,;\,0]$ sont les mêmes que sur $[0\,;\,+\infty[$.

**Signe et inéquations.**
- $ax+b$ s'annule en $-\frac{b}{a}$ ; signe de $a$ à droite de la racine (si $a>0$ : $-$, $0$, $+$ ; si $a<0$ : $+$, $0$, $-$).
- Produit ou quotient : tableau de signes, règle des signes, valeurs interdites exclues.
- $x^2 \le a^2 \iff -a \le x \le a$ ($a \ge 0$) ; $x^2 \ge a^2 \iff x \le -a$ ou $x \ge a$ ($a \ge 0$).
- $\frac1x \le k$ : tout ramener dans un membre, jamais multiplier par $x$ sans discussion.
- $f$ strictement croissante sur $I$ : $f(x) \le f(a) \iff x \le a$ ; $f$ strictement décroissante : $f(x) \le f(a) \iff x \ge a$.`,
      },
    ],
    methods: [
      {
        title: "Démontrer la monotonie par le signe de $f(b)-f(a)$",
        body: r`1. Préciser l'intervalle $I$ sur lequel on travaille et rappeler que la fonction y est définie.
2. Se donner deux réels $a$ et $b$ de $I$ tels que $a<b$ (lettres, jamais de valeurs numériques).
3. Calculer $f(b)-f(a)$, factoriser par $b-a$, puis étudier le signe de chaque facteur sur $I$.
4. Conclure : si $f(b)-f(a) \ge 0$ (resp. $>0$), $f$ est croissante (resp. strictement croissante) ; si $f(b)-f(a) \le 0$ (resp. $<0$), elle est décroissante (resp. strictement décroissante).

**Exemple.** Montrer que $f(x)=x^2+2x$ est strictement croissante sur $[0\,;\,+\infty[$.
Soit $0 \le a<b$. Alors
$$f(b)-f(a)=(b^2+2b)-(a^2+2a)=(b^2-a^2)+2(b-a)=(b-a)(b+a+2).$$
Or $b-a>0$ et $b+a+2>0$ (car $a \ge 0$ et $b>0$). Donc $f(b)-f(a)>0$, c'est-à-dire $f(a)<f(b)$ : $f$ est strictement croissante sur $[0\,;\,+\infty[$.`,
      },
      {
        title: "Étudier la monotonie avec le taux de variation",
        body: r`1. Écrire $\tau_f(a\,;\,b)=\frac{f(b)-f(a)}{b-a}$ pour $a \ne b$ dans l'intervalle $I$.
2. Simplifier l'expression (identités remarquables, quantité conjuguée pour une racine, mise au même dénominateur pour un quotient).
3. Déterminer le signe de $\tau_f(a\,;\,b)$ sur $I$, en tenant compte de l'hypothèse $a<b$ ou $a>b$.
4. Conclure au sens de variation (strict si le signe est strictement constant).

**Exemple.** Montrer que $f(x)=\sqrt{x}$ est strictement croissante sur $[0\,;\,+\infty[$.
Soit $0 \le a<b$. On multiplie par la quantité conjuguée :
$$\tau_f(a\,;\,b)=\frac{\sqrt{b}-\sqrt{a}}{b-a}=\frac{(\sqrt{b}-\sqrt{a})(\sqrt{b}+\sqrt{a})}{(b-a)(\sqrt{b}+\sqrt{a})}=\frac{b-a}{(b-a)(\sqrt{b}+\sqrt{a})}=\frac{1}{\sqrt{b}+\sqrt{a}}.$$
Comme $\sqrt{b}+\sqrt{a}>0$, on a $\tau_f(a\,;\,b)>0$ pour tous $0 \le a<b$. La fonction racine carrée est donc strictement croissante sur $[0\,;\,+\infty[$.`,
      },
      {
        title: "Dresser le tableau de variations d'un trinôme du second degré",
        body: r`1. Écrire $f(x)=ax^2+bx+c$ et calculer $\alpha=-\frac{b}{2a}$, puis $\beta=f(\alpha)$.
2. Mettre $f$ sous forme canonique : $f(x)=a(x-\alpha)^2+\beta$.
3. En déduire les variations : si $a>0$, $f$ décroît sur $]-\infty\,;\,\alpha]$ et croît sur $[\alpha\,;\,+\infty[$ ; si $a<0$, c'est l'inverse.
4. Placer $\alpha$ et $\beta$ dans le tableau de variations (décrit par une liste de flèches) et conclure sur l'extremum.

**Exemple.** Dresser le tableau de variations de $f(x)=-x^2+6x-5$.
Ici $a=-1$, $b=6$, $c=-5$, donc $\alpha=-\frac{6}{2\times(-1)}=3$ et $\beta=f(3)=-9+18-5=4$. Ainsi $f(x)=-(x-3)^2+4$. Comme $a=-1<0$, la parabole est tournée vers le bas : $f$ est strictement croissante sur $]-\infty\,;\,3]$, puis strictement décroissante sur $[3\,;\,+\infty[$. Description du tableau : sur la première ligne, $-\infty$, $3$, $+\infty$ ; sur la seconde, une flèche montante de $-\infty$ jusqu'à $4$, puis une flèche descendante de $4$ jusqu'à $-\infty$. Conclusion : $f$ admet un maximum égal à $4$, atteint en $x=3$.`,
      },
      {
        title: "Déterminer et justifier un extremum",
        body: r`1. Mettre l'expression sous forme canonique ou faire apparaître un carré : $f(x)=\beta+a(x-\alpha)^2$.
2. Utiliser $a(x-\alpha)^2 \ge 0$ si $a>0$, ou $a(x-\alpha)^2 \le 0$ si $a<0$.
3. En déduire que $f(x) \ge \beta=f(\alpha)$ (minimum) ou $f(x) \le \beta=f(\alpha)$ (maximum).
4. Préciser la valeur de l'extremum et l'abscisse en laquelle il est atteint ; vérifier que cette abscisse appartient à l'intervalle d'étude.

**Exemple.** Déterminer le minimum de $f(x)=x^2-6x+11$ sur $\mathbb{R}$.
On complète le carré : $x^2-6x=(x-3)^2-9$, donc $f(x)=(x-3)^2+2$. Pour tout réel $x$, $(x-3)^2 \ge 0$, donc $f(x) \ge 2$. Comme $f(3)=(3-3)^2+2=2$, le minimum de $f$ sur $\mathbb{R}$ vaut $2$ et il est atteint en $x=3$. De plus $f$ décroît sur $]-\infty\,;\,3]$ et croît sur $[3\,;\,+\infty[$.`,
      },
      {
        title: "Étudier les variations d'une composée de fonctions",
        body: r`1. Décomposer la fonction en étapes : $f(x)=v(u(x))$.
2. Déterminer l'ensemble de définition de $f$ (condition pour que $u(x)$ appartienne à l'ensemble de définition de $v$).
3. Donner les variations de $u$, puis celles de $v$ sur l'intervalle image $u(I)$.
4. Appliquer la règle du produit des signes : même sens $\Rightarrow$ composée croissante, sens contraires $\Rightarrow$ composée décroissante. Placer éventuellement les valeurs remarquables dans le tableau.

**Exemple.** Étudier les variations de $f(x)=\frac{1}{x^2+1}$ sur $\mathbb{R}$.
Posons $u(x)=x^2+1$ et $v(t)=\frac1t$. Pour tout réel $x$, $u(x) \ge 1$, donc $f(x)$ est bien défini et $u(\mathbb{R}) \subset [1\,;\,+\infty[$. Sur $]-\infty\,;\,0]$, $u$ est strictement décroissante ; sur $[1\,;\,+\infty[$, $v$ est strictement décroissante ; décroissante composée avec décroissante donne croissante : $f$ est strictement croissante sur $]-\infty\,;\,0]$. Sur $[0\,;\,+\infty[$, $u$ est strictement croissante et $v$ décroissante : $f$ est strictement décroissante sur $[0\,;\,+\infty[$. Ainsi $f$ admet un maximum égal à $f(0)=1$ en $x=0$.`,
      },
      {
        title: "Comparer deux fonctions sur un intervalle",
        body: r`1. Écrire la différence $f(x)-g(x)$ et la mettre au même dénominateur si nécessaire.
2. Factoriser la différence si c'est possible.
3. Étudier le signe de chaque facteur sur l'intervalle considéré (souvent un signe évident d'après l'hypothèse sur $x$).
4. Conclure : si $f(x)-g(x) \le 0$, alors $f(x) \le g(x)$ ; si $f(x)-g(x) \ge 0$, alors $f(x) \ge g(x)$. Préciser les cas d'égalité.

**Exemple.** Comparer $f(x)=\frac1x$ et $g(x)=\frac1{x^2}$ pour $x \in ]0\,;\,1[$.
On calcule
$$f(x)-g(x)=\frac1x-\frac1{x^2}=\frac{x-1}{x^2}.$$
Pour $x \in ]0\,;\,1[$, on a $x-1<0$ et $x^2>0$, donc $f(x)-g(x)<0$, c'est-à-dire $f(x)<g(x)$ : sur $]0\,;\,1[$, $\frac1x<\frac1{x^2}$. Les deux courbes se coupent en $x=1$ car $\frac11=\frac1{1^2}$.`,
      },
      {
        title: "Résoudre une inéquation par tableau de signes",
        body: r`1. Ramener tous les termes dans un seul membre pour obtenir une inéquation du type $P(x) \ge 0$ ou $\frac{P(x)}{Q(x)} \ge 0$.
2. Factoriser numérateur et dénominateur ; déterminer les valeurs qui annulent chaque facteur, et la valeur interdite pour le quotient.
3. Dresser le tableau de signes : placer les valeurs dans l'ordre croissant, donner le signe de chaque facteur sur chaque intervalle, puis le signe du produit ou du quotient par la règle des signes.
4. Lire l'ensemble des solutions, en fermant les crochets aux valeurs qui annulent le numérateur (inégalité large) et en excluant toujours les valeurs interdites.

**Exemple.** Résoudre $\frac1x \le 2$.
On écrit $\frac1x-2 \le 0$, soit $\frac{1-2x}{x} \le 0$. Le numérateur s'annule en $\frac12$ (positif avant, négatif après) ; le dénominateur s'annule en $0$ (négatif avant, positif après), valeur interdite. Signes du quotient : négatif sur $]-\infty\,;\,0[$, positif sur $]0\,;\,\frac12[$, nul en $\frac12$, négatif sur $]\frac12\,;\,+\infty[$. L'ensemble des solutions est donc
$$S=]-\infty\,;\,0[\,\cup\,\left[\frac12\,;\,+\infty\right[.$$
Vérification : pour $x=-1$, $\frac1x=-1 \le 2$ (vrai) ; pour $x=\frac14$, $\frac1x=4 \le 2$ (faux) ; pour $x=1$, $1 \le 2$ (vrai).`,
      },
    ],
  },
  "2nde-statistiques": {
    objectives: [
      "Distinguer population, individu, caractère qualitatif ou quantitatif, et lire un tableau d'effectifs ou d'effectifs cumulés",
      "Calculer une proportion, un pourcentage, une proportion de proportion et une moyenne pondérée",
      "Associer un taux d'évolution à un coefficient multiplicateur et calculer une évolution globale ou réciproque",
      "Déterminer et interpréter la moyenne, la médiane et les quartiles d'une série statistique discrète ou regroupée en classes",
      "Calculer l'étendue, l'écart interquartile, la variance et l'écart type, et choisir l'indicateur adapté",
      "Lire et construire un diagramme en boîte (boîte à moustaches) et comparer deux séries statistiques",
      "Déterminer l'effet d'une transformation affine $y_i=a x_i+b$ sur les indicateurs de position et de dispersion",
      "Rédiger une interprétation chiffrée rigoureuse d'une série statistique, en lien avec le contexte",
    ],
    sections: [
      {
        title: "Introduction : décrire une série statistique sans se tromper",
        body: r`Un tableau de nombres ne parle pas tout seul. Deux classes peuvent avoir exactement la même moyenne et pourtant être très différentes : l'une est homogène, l'autre compte quelques élèves très faibles et quelques élèves brillants. Décrire une série statistique, c'est donc répondre à **deux questions complémentaires** : où se situe la série (**indicateurs de position** : moyenne, médiane, quartiles) et comment les valeurs sont-elles dispersées autour de ce centre (**indicateurs de dispersion** : étendue, écart interquartile, écart type) ?

Ce chapitre prolonge et structure des outils entrevus au collège (moyenne, médiane, étendue, pourcentages) et introduit des notions nouvelles de Seconde : les **quartiles**, la **variance** et l'**écart type**, ainsi que le calcul sur les **taux d'évolution**. C'est aussi un chapitre de **langage** : en Seconde, on attend de l'élève qu'il interprète un résultat statistique dans le contexte proposé, et pas seulement qu'il aligne des calculs.

**Prérequis de collège.** Moyenne simple et pondérée ; médiane d'une série ordonnée ; étendue ; proportion et pourcentage d'une quantité ; proportionnalité ; carré d'un nombre décimal ; racine carrée.

**Attentes des grands lycées.** Les DS y posent souvent des séries avec effectifs, des séries regroupées en classes ou des comparaisons de deux séries. On y sanctionne : une médiane calculée sans ordonner la série, des quartiles mal lus, une variance calculée avec les effectifs oubliés, un écart type sans unité, ou une comparaison limitée à la moyenne. On apprécie au contraire une rédaction du type : « La classe A a une moyenne supérieure, mais ses notes sont aussi plus dispersées : son écart type vaut …, donc … ».`,
      },
      {
        title: "1. Vocabulaire, tableaux d'effectifs et effectifs cumulés",
        body: r`**Vocabulaire.** L'**ensemble étudié** (les élèves d'une classe, les jours d'un mois, les pièces produites…) est appelé la **population**. Chaque élément de cette population est un **individu**. Le **caractère** (ou variable) étudié est la propriété observée : une note, une taille, un temps de trajet, un sport pratiqué. On distingue :
- les caractères **qualitatifs** (non numériques) : sport préféré, couleur des yeux, mention au brevet ;
- les caractères **quantitatifs** (numériques) : taille, note, âge. Un caractère quantitatif est **discret** s'il ne prend que des valeurs isolées (nombre d'enfants d'une famille, note entière) et **continu** s'il peut prendre toute une plage de valeurs (taille, durée, masse).

L'**effectif** d'une valeur $x_i$ est le nombre $n_i$ d'individus qui présentent cette valeur. L'**effectif total** est $N=\sum_i n_i$. La **fréquence** de la valeur $x_i$ est $f_i=\frac{n_i}{N}$ ; c'est une proportion, souvent exprimée en pourcentage, et la somme des fréquences vaut $1$ (ou $100\,\%$).

**Effectifs cumulés.** Pour un caractère ordonné par valeurs croissantes $x_1 < x_2 < \cdots < x_p$, l'**effectif cumulé croissant** de $x_k$ est la somme des effectifs des valeurs inférieures ou égales à $x_k$ :
$$E_k=n_1+n_2+\cdots+n_k.$$
L'**effectif cumulé décroissant** de $x_k$ est $D_k=n_k+n_{k+1}+\cdots+n_p$ (effectif des valeurs supérieures ou égales à $x_k$). Les effectifs cumulés permettent de lire rapidement le rang d'une valeur, donc la médiane et les quartiles.

**Exemple.** Dans une classe de $25$ élèves, on a relevé le nombre de livres lus pendant les vacances :

- $0$ livre : $3$ élèves ; $1$ livre : $7$ élèves ; $2$ livres : $8$ élèves ; $3$ livres : $4$ élèves ; $4$ livres : $2$ élèves ; $5$ livres : $1$ élève.
- Effectif total : $N=3+7+8+4+2+1=25$.
- Effectifs cumulés croissants : pour $0$ livre, $3$ ; pour $1$ livre, $3+7=10$ ; pour $2$ livres, $18$ ; pour $3$ livres, $22$ ; pour $4$ livres, $24$ ; pour $5$ livres, $25$.
- Fréquence de la valeur « $2$ livres » : $\frac{8}{25}=0{,}32=32\,\%$.
- La $12$e valeur de la série ordonnée est $2$ (les valeurs cumulées atteignent $10$ à $1$ livre, puis $18$ à $2$ livres) ; la $20$e valeur est $3$.

**Représentations graphiques usuelles.** Un caractère qualitatif ou discret se représente par un **diagramme en bâtons** (un bâton par valeur, de hauteur proportionnelle à l'effectif ou à la fréquence) ou un **diagramme circulaire** (secteurs d'angles proportionnels aux effectifs : l'angle d'un secteur est $\frac{n_i}{N}\times 360^\circ$). Un caractère quantitatif regroupé en classes se représente par un **histogramme**, dont les rectangles sont d'aires proportionnelles aux effectifs (et non nécessairement de hauteurs proportionnelles si les classes ont des largeurs différentes).

> **Piège de vocabulaire.** « Effectif » et « fréquence » ne se confondent pas : l'effectif est un nombre entier d'individus, la fréquence est un nombre compris entre $0$ et $1$, ou un pourcentage. Une fréquence peut s'écrire $\frac{8}{25}$, $0{,}32$ ou $32\,\%$ : ce sont trois écritures de la même proportion.`,
      },
      {
        title: "2. Proportions, pourcentages et moyenne pondérée",
        body: r`**Proportion.** Dans une population de taille $N$ (effectif total), une partie de taille $n$ (effectif de la partie) représente la proportion
$$p=\frac{n}{N}.$$
Un **pourcentage** est cette proportion exprimée sur $100$ : $p=0{,}32$ correspond à $32\,\%$ et signifie que la partie représente $32$ individus pour $100$. Calculer $t\,\%$ d'une quantité $A$, c'est multiplier $A$ par $\frac{t}{100}$, soit $A \times \frac{t}{100}$.

**Proportion de proportion.** Si une proportion $p_1$ d'une population présente un caractère, et que parmi ces individus une proportion $p_2$ en présente un autre, alors la proportion du deuxième caractère dans la population totale est le **produit** $p_1 \times p_2$ (ce n'est PAS $p_1+p_2$). *Exemple* : $40\,\%$ des élèves d'un lycée sont des garçons, et parmi eux $60\,\%$ sont externes ; alors $\frac{60}{100}\times\frac{40}{100}=0{,}24=24\,\%$ des élèves du lycée sont des garçons externes.

**Moyenne pondérée.** Lorsque les valeurs $x_1,\ldots,x_p$ ont pour effectifs (ou coefficients, ou poids) $n_1,\ldots,n_p$, la **moyenne pondérée** est
$$\bar{x}=\frac{n_1x_1+n_2x_2+\cdots+n_px_p}{n_1+n_2+\cdots+n_p}=\frac{\sum_{i=1}^p n_i x_i}{\sum_{i=1}^p n_i}.$$
Le quotient par la somme des effectifs est indispensable : $\bar{x}$ est la moyenne des valeurs, chacune **répétée** $n_i$ fois. Pour des effectifs dont la somme vaut $N$, cela s'écrit aussi $\bar{x}=\sum_{i=1}^p f_i x_i$, où $f_i=\frac{n_i}{N}$ est la fréquence de $x_i$ : la moyenne est la moyenne des valeurs pondérée par leurs fréquences.

**Exemple 1 (notes et coefficients).** Un élève obtient $12$ au coefficient $2$, $15$ au coefficient $3$ et $9$ au coefficient $1$. Sa moyenne est
$$\bar{x}=\frac{12\times 2+15\times 3+9\times 1}{2+3+1}=\frac{24+45+9}{6}=\frac{78}{6}=13.$$
Remarque : la moyenne simple $\frac{12+15+9}{3}=12$ serait fausse, car elle ne tient pas compte du fait que le $15$ compte trois fois plus que le $9$.

**Propriété (moyenne d'une population réunie).** Si une population se partage en deux sous-populations d'effectifs $N_1$ et $N_2$, de moyennes respectives $\bar{x}_1$ et $\bar{x}_2$, alors la moyenne de la population totale est
$$\bar{x}=\frac{N_1\bar{x}_1+N_2\bar{x}_2}{N_1+N_2}.$$
Elle est donc comprise entre $\bar{x}_1$ et $\bar{x}_2$ (c'est un « barycentre » des deux moyennes). *Exemple* : $24$ élèves ont une moyenne de $12$ et $16$ élèves une moyenne de $15$ ; la moyenne de l'ensemble ( $40$ élèves) vaut $\frac{24\times 12+16\times 15}{40}=\frac{288+240}{40}=\frac{528}{40}=13{,}2$. Ce n'est pas la moyenne simple $\frac{12+15}{2}=13{,}5$, car les deux groupes n'ont pas le même effectif.

**Propriété (linéarité de la moyenne).** Si l'on transforme chaque valeur $x_i$ en $a x_i+b$ (avec $a,b$ réels), la moyenne de la nouvelle série est $a\bar{x}+b$. En effet,
$$\frac{1}{N}\sum_{i=1}^N (a x_i+b)=\frac{1}{N}\left(a\sum_{i=1}^N x_i+N b\right)=a\bar{x}+b.$$
*Exemple* : si des températures ont pour moyenne $20\,^\circ\mathrm{C}$, leur moyenne en degrés Fahrenheit, obtenue par $F=1{,}8\,C+32$, vaut $1{,}8\times 20+32=68\,^\circ\mathrm{F}$.

> **Erreur classique.** Deux moyennes ne s'additionnent pas et ne s'utilisent pas comme des pourcentages : pour réunir deux groupes, on repasse toujours par les **effectifs**.`,
      },
      {
        title: "3. Taux d'évolution, coefficient multiplicateur et évolutions successives",
        body: r`**Taux d'évolution.** Lorsqu'une grandeur passe d'une valeur initiale $V_0>0$ à une valeur finale $V_1>0$, le **taux d'évolution** (ou variation relative) est
$$t=\frac{V_1-V_0}{V_0}=\frac{V_1}{V_0}-1.$$
Il s'exprime souvent en pourcentage : $t=0{,}08$ correspond à une hausse de $8\,\%$, $t=-0{,}05$ à une baisse de $5\,\%$. La **variation absolue** est $V_1-V_0$ ; elle dépend des unités, contrairement au taux d'évolution qui est un nombre sans unité.

**Coefficient multiplicateur.** Le **coefficient multiplicateur** est
$$CM=\frac{V_1}{V_0}=1+t.$$
Ainsi :
- augmenter de $t\,\%$ (avec $t>0$) revient à multiplier par $1+\frac{t}{100}$ ;
- diminuer de $t\,\%$ (avec $t>0$) revient à multiplier par $1-\frac{t}{100}$ ;
- réciproquement, $t=CM-1$, et le taux en pourcentage est $t\times 100$.

*Exemples.* Augmenter de $15\,\%$ revient à multiplier par $1{,}15$ : un article à $80$ € coûte alors $80\times 1{,}15=92$ €. Diminuer de $30\,\%$ revient à multiplier par $0{,}70$ : un article à $80$ € coûte $56$ €. Une hausse de $15\,\%$ suivie d'une baisse de $15\,\%$ ne ramène pas au prix initial : le coefficient global est $1{,}15\times 0{,}85=0{,}9775$, soit une baisse globale de $2{,}25\,\%$.

**Évolutions successives.** Si une grandeur subit une évolution de coefficient $CM_1$, puis une évolution de coefficient $CM_2$, le coefficient multiplicateur **global** est le produit
$$CM_{\text{global}}=CM_1\times CM_2,$$
et le taux d'évolution global est $t_{\text{global}}=CM_1\times CM_2-1$. Les taux d'évolution, eux, ne s'ajoutent pas et ne se multiplient pas : il faut passer par les coefficients multiplicateurs.

*Exemple.* Un prix augmente de $20\,\%$ puis diminue de $10\,\%$ :
$$CM_{\text{global}}=\left(1+\frac{20}{100}\right)\left(1-\frac{10}{100}\right)=1{,}2\times 0{,}9=1{,}08.$$
Le prix a donc globalement augmenté de $8\,\%$, et non de $10\,\%$. Sur un article à $150$ €, le prix final est $150\times 1{,}08=162$ €. De même, deux hausses successives de $10\,\%$ donnent $1{,}1\times 1{,}1=1{,}21$, soit $+21\,\%$ (et non $+20\,\%$), et une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ donnent $1{,}1\times 0{,}9=0{,}99$, soit $-1\,\%$.

**Évolution réciproque.** Pour revenir à la valeur initiale après une évolution de coefficient $CM$, il faut multiplier par le coefficient **réciproque**
$$CM'=\frac{1}{CM},$$
car $CM\times \frac{1}{CM}=1$. Le taux de l'évolution réciproque n'est pas l'opposé du taux initial.
*Exemple.* Après une hausse de $25\,\%$, $CM=1{,}25$ ; pour revenir au prix de départ, il faut multiplier par $\frac{1}{1{,}25}=0{,}8$, c'est-à-dire appliquer une **baisse de $20\,\%$** (et non de $25\,\%$). En effet, un article à $100$ € passe à $125$ €, puis $125\times 0{,}8=100$ €.

**Taux d'évolution et indice.** On peut aussi mesurer une évolution par un **indice** : si la valeur de référence (indice $100$) est $V_0$, la valeur $V_1$ a pour indice $100\times\frac{V_1}{V_0}=100\times CM$. Une hausse de $8\,\%$ correspond à l'indice $108$. Les indices se manipulent par produit, comme les coefficients multiplicateurs.

> **À retenir.** Deux évolutions successives se composent par **multiplication des coefficients** $CM=1+t$ ; on ne compose jamais deux taux par addition.`,
      },
      {
        title: "4. Indicateurs de position : moyenne, médiane et quartiles",
        body: r`Soit une série statistique de $N$ valeurs. Pour la médiane et les quartiles, on range les valeurs dans l'ordre croissant : on note $x_1 \le x_2 \le \cdots \le x_N$ la série ordonnée (chaque valeur est répétée autant de fois que son effectif).

**Moyenne.** $\bar{x}=\frac{1}{N}\sum_{i=1}^N x_i=\frac{\sum n_i x_i}{N}$. C'est le point d'équilibre de la série ; elle est sensible aux valeurs extrêmes.

**Médiane.** La **médiane** $Me$ est une valeur qui partage la série ordonnée en deux parties de même effectif : au moins $50\,\%$ des valeurs sont inférieures ou égales à $Me$, et au moins $50\,\%$ des valeurs sont supérieures ou égales à $Me$.
- Si $N$ est **impair**, $N=2k+1$ : la médiane est la valeur de rang $k+1$, c'est-à-dire la valeur **centrale** : $Me=x_{k+1}$.
- Si $N$ est **pair**, $N=2k$ : tout réel compris entre $x_k$ et $x_{k+1}$ convient (il y a alors $k$ valeurs inférieures ou égales et $k$ valeurs supérieures ou égales). Par convention, on choisit la moyenne des deux valeurs centrales : $Me=\frac{x_k+x_{k+1}}{2}$.

*Exemples.* Série $3\,;\,7\,;\,8\,;\,12\,;\,15$ : $N=5$, Médiane $=x_3=8$. Série $6\,;\,7\,;\,9\,;\,10\,;\,12\,;\,15\,;\,16\,;\,18$ : $N=8$, $Me=\frac{x_4+x_5}{2}=\frac{10+12}{2}=11$.

**Quartiles.** Le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu'au moins $25\,\%$ des valeurs lui soient inférieures ou égales. Le **troisième quartile** $Q_3$ est la plus petite valeur de la série telle qu'au moins $75\,\%$ des valeurs lui soient inférieures ou égales. La médiane $Me$ est parfois appelée deuxième quartile $Q_2$. Pour les calculer sur une série discrète ordonnée :
- $Q_1$ est la valeur de rang le plus petit entier supérieur ou égal à $\frac{N}{4}$ ;
- $Q_3$ est la valeur de rang le plus petit entier supérieur ou égal à $\frac{3N}{4}$.

Avec des effectifs, on peut lire $Q_1$ et $Q_3$ sur les effectifs cumulés croissants : $Q_1$ est la première valeur dont l'effectif cumulé croissant atteint au moins $\frac{N}{4}$, et $Q_3$ la première valeur dont l'effectif cumulé croissant atteint au moins $\frac{3N}{4}$.

**Exemple d'application.** Reprenons la série $6\,;\,7\,;\,9\,;\,10\,;\,12\,;\,15\,;\,16\,;\,18$ ($N=8$).
- $\frac{N}{4}=2$ : la valeur de rang $2$ est $7$, donc $Q_1=7$ (au moins $2$ valeurs, soit $25\,\%$, sont inférieures ou égales à $7$).
- $\frac{3N}{4}=6$ : la valeur de rang $6$ est $15$, donc $Q_3=15$ (au moins $6$ valeurs, soit $75\,\%$, sont inférieures ou égales à $15$).
- $Me=\frac{10+12}{2}=11$.

**Interprétation.** $Q_1=7$ signifie qu'au moins un quart de la série est inférieur ou égal à $7$ ; $Q_3=15$ signifie qu'au moins trois quarts de la série sont inférieurs ou égaux à $15$, autrement dit qu'au moins un quart est supérieur ou égal à $15$. Attention : $Q_1$ et $Q_3$ sont des valeurs de la série (ou des valeurs entre deux valeurs centrales), toujours comprises entre le minimum et le maximum.

**Diagramme en boîte (boîte à moustaches).** Pour une série, on place sur un axe les cinq nombres dans l'ordre : minimum, $Q_1$, médiane, $Q_3$, maximum. On trace un rectangle (la « boîte ») dont les côtés sont en $Q_1$ et $Q_3$, traversé par un trait vertical en la médiane, puis deux segments (« moustaches ») qui rejoignent le minimum à $Q_1$ et $Q_3$ au maximum. La boîte contient la moitié centrale des valeurs ; sa largeur est l'écart interquartile $Q_3-Q_1$.

> **Méthode infaillible.** Avant tout calcul de médiane ou de quartile : **ordonner** la série, compter $N$, puis repérer les rangs. Pour une série avec effectifs, on peut soit développer la liste des valeurs, soit utiliser les effectifs cumulés croissants.`,
      },
      {
        title: "5. Indicateurs de dispersion : étendue, écart interquartile, variance et écart type",
        body: r`Une moyenne ou une médiane ne suffit pas à décrire une série : il faut aussi mesurer à quel point les valeurs s'écartent de leur centre. Deux séries de même moyenne peuvent avoir des dispersions très différentes.

**Étendue.** L'**étendue** est la différence entre la plus grande et la plus petite valeur :
$$\text{étendue}=\max(x_i)-\min(x_i).$$
C'est l'indicateur de dispersion le plus simple, mais il ne dépend que de deux valeurs extrêmes : une seule valeur aberrante peut le faire exploser. Pour la série $6\,;\,7\,;\,9\,;\,10\,;\,12\,;\,15\,;\,16\,;\,18$, l'étendue vaut $18-6=12$.

**Écart interquartile.** L'**écart interquartile** est
$$IQR=Q_3-Q_1.$$
Il mesure la dispersion de la moitié centrale de la série : au moins $50\,\%$ des valeurs sont comprises entre $Q_1$ et $Q_3$. Pour la même série, $IQR=15-7=8$. L'écart interquartile est **robuste** : il ne change pas si l'on modifie une valeur extrême sans changer les quartiles.

**Variance.** Soit une série de $N$ valeurs $x_1,\ldots,x_N$ de moyenne $\bar{x}$. La **variance** est la moyenne des carrés des écarts à la moyenne :
$$V=\frac{1}{N}\sum_{i=1}^N (x_i-\bar{x})^2=\frac{1}{N}\left((x_1-\bar{x})^2+(x_2-\bar{x})^2+\cdots+(x_N-\bar{x})^2\right).$$
Avec des effectifs $n_i$ pour les valeurs $x_i$ :
$$V=\frac{\sum_{i=1}^p n_i(x_i-\bar{x})^2}{\sum_{i=1}^p n_i}=\frac{1}{N}\sum_{i=1}^p n_i(x_i-\bar{x})^2.$$
La variance est un nombre positif ou nul ; elle est nulle si et seulement si toutes les valeurs sont égales à la moyenne, c'est-à-dire si la série est constante.

**Formule de calcul développée.** En développant le carré :
$$V=\frac{1}{N}\sum_{i=1}^N x_i^2-\bar{x}^2=\overline{x^2}-\bar{x}^2,$$
c'est-à-dire « moyenne des carrés moins carré de la moyenne ». *Preuve* :
$$\frac{1}{N}\sum_{i=1}^N (x_i-\bar{x})^2=\frac{1}{N}\sum_{i=1}^N \left(x_i^2-2\bar{x}x_i+\bar{x}^2\right)=\frac{1}{N}\sum_{i=1}^N x_i^2-2\bar{x}\cdot\frac{1}{N}\sum_{i=1}^N x_i+\bar{x}^2.$$
Or $\frac{1}{N}\sum x_i=\bar{x}$, donc le membre de droite vaut $\frac{1}{N}\sum x_i^2-2\bar{x}^2+\bar{x}^2=\frac{1}{N}\sum x_i^2-\bar{x}^2$. Cette formule est souvent plus rapide pour les calculs, mais attention aux arrondis : il vaut mieux garder les valeurs exactes.

**Écart type.** L'**écart type** est la racine carrée de la variance :
$$\sigma=\sqrt{V}.$$
Il s'exprime dans la **même unité** que les valeurs de la série (alors que la variance s'exprime dans l'unité au carré). Plus $\sigma$ est grand, plus les valeurs sont dispersées autour de la moyenne ; $\sigma=0$ signifie que toutes les valeurs sont égales.

**Exemple complet.** On relève les notes d'un groupe de $10$ élèves :

- note $8$ : $3$ élèves ; note $11$ : $4$ élèves ; note $14$ : $3$ élèves.

Effectif total : $N=3+4+3=10$. Moyenne :
$$\bar{x}=\frac{3\times 8+4\times 11+3\times 14}{10}=\frac{24+44+42}{10}=\frac{110}{10}=11.$$
Les écarts à la moyenne sont $-3$ (pour les $8$), $0$ (pour les $11$) et $+3$ (pour les $14$). Donc
$$V=\frac{3\times(-3)^2+4\times 0^2+3\times 3^2}{10}=\frac{3\times 9+3\times 9}{10}=\frac{54}{10}=5{,}4, \qquad \sigma=\sqrt{5{,}4}\approx 2{,}32.$$
Vérification par la formule développée : $\frac{1}{10}\left(3\times 8^2+4\times 11^2+3\times 14^2\right)-11^2=\frac{192+484+588}{10}-121=126{,}4-121=5{,}4$. On conclut : en moyenne, les notes s'écartent d'environ $2{,}32$ points de la moyenne $11$. (La médiane vaut $11$ ; $Q_1=8$ est la valeur de rang $3$ et $Q_3=14$ la valeur de rang $8$, car $\frac{10}{4}=2{,}5$ et $\frac{30}{4}=7{,}5$.)

**Moyenne et écart type face aux valeurs extrêmes.** Reprenons la série $7\,;\,9\,;\,10\,;\,11\,;\,12\,;\,13\,;\,15$ ($N=7$, moyenne $11$, médiane $11$, étendue $8$). Remplaçons la valeur $15$ par $115$ : La nouvelle série a pour somme $77-15+115=177$, donc pour moyenne $\frac{177}{7}\approx 25{,}29$ : la moyenne est fortement modifiée, alors que la médiane reste $11$ (valeur de rang $4$). L'étendue passe de $8$ à $108$. La médiane et l'écart interquartile sont **résistants** aux valeurs aberrantes ; la moyenne et l'écart type y sont **sensibles**.

> **Interprétation.** On ne dit jamais « l'écart type est $2{,}32$ » sans préciser l'unité et sans lien avec la moyenne : « les notes s'écartent en moyenne d'environ $2{,}32$ points autour de $11$ ».`,
      },
      {
        title: "6. Séries regroupées en classes : effectifs cumulés, médiane et quartiles",
        body: r`Lorsque le caractère est continu ou prend beaucoup de valeurs, on regroupe les données en **classes** (intervalles) et on compte l'**effectif** de chaque classe. On ne connaît alors plus les valeurs individuelles : on travaille avec les classes et leurs effectifs.

**Tableau des effectifs et effectifs cumulés croissants.** On range les classes dans l'ordre croissant et on calcule, pour chaque classe, l'effectif cumulé croissant (somme des effectifs de toutes les classes jusqu'à celle-ci incluse). Le **polygone des effectifs cumulés croissants** est la ligne brisée obtenue en joignant les points de coordonnées (borne supérieure de la classe ; effectif cumulé croissant de la classe). La médiane et les quartiles se lisent sur ce polygone en interpolant linéairement entre les points.

**Méthode par interpolation linéaire.** Supposons qu'une classe $[a\,;\,b[$ contienne la valeur de rang $r$ (par exemple $r=\frac{N}{2}$ pour la médiane), et que l'effectif cumulé croissant strictement avant cette classe soit $E$, l'effectif de la classe étant $n$. On suppose que les valeurs se répartissent régulièrement dans la classe : la proportion de la classe à parcourir est alors $\frac{r-E}{n}$, d'où la valeur approchée
$$v=a+(b-a)\times\frac{r-E}{n}.$$
Géométriquement, $v$ est l'abscisse du point d'ordonnée $r$ sur la droite joignant les points $(a\,;\,E)$ et $(b\,;\,E+n)$ du polygone des effectifs cumulés croissants.

**Exemple complet.** On a mesuré la durée quotidienne d'écran (en minutes) de $40$ élèves :

- classe $[0\,;\,5[$ : $4$ élèves ;
- classe $[5\,;\,10[$ : $9$ élèves ;
- classe $[10\,;\,15[$ : $14$ élèves ;
- classe $[15\,;\,20[$ : $10$ élèves ;
- classe $[20\,;\,25[$ : $3$ élèves.

Effectif total $N=40$. Effectifs cumulés croissants : $4$ ; $13$ ; $27$ ; $37$ ; $40$.

**Moyenne approchée.** On remplace chaque classe par son **centre** : $2{,}5$ ; $7{,}5$ ; $12{,}5$ ; $17{,}5$ ; $22{,}5$. Alors
$$\bar{x}\approx\frac{4\times 2{,}5+9\times 7{,}5+14\times 12{,}5+10\times 17{,}5+3\times 22{,}5}{40}=\frac{10+67{,}5+175+175+67{,}5}{40}=\frac{495}{40}=12{,}375.$$
C'est une valeur approchée : on a remplacé chaque valeur inconnue par le centre de sa classe.

**Médiane approchée.** $N/2=20$. L'effectif cumulé $13$ est atteint à la fin de $[5\,;\,10[$ et $27$ à la fin de $[10\,;\,15[$ : le rang $20$ tombe donc dans la classe $[10\,;\,15[$. Ici $a=10$, $b=15$, $E=13$, $n=14$, $r=20$ :
$$Me\approx 10+5\times\frac{20-13}{14}=10+5\times\frac{7}{14}=10+2{,}5=12{,}5.$$

**Premier quartile approché.** $N/4=10$. Le rang $10$ tombe dans $[5\,;\,10[$ (effectif cumulé précédent $E=4$, effectif $n=9$) :
$$Q_1\approx 5+5\times\frac{10-4}{9}=5+\frac{30}{9}=5+\frac{10}{3}\approx 8{,}33.$$

**Troisième quartile approché.** $3N/4=30$. Le rang $30$ tombe dans $[15\,;\,20[$ ($E=27$, $n=10$) :
$$Q_3\approx 15+5\times\frac{30-27}{10}=15+\frac{15}{10}=16{,}5.$$
On en déduit un écart interquartile approché : $IQR\approx 16{,}5-8{,}33\approx 8{,}17$.

**Remarque sur la variance d'une série regroupée.** On peut aussi estimer la variance en remplaçant chaque classe par son centre : avec les centres ci-dessus, $\frac{1}{40}\sum n_i c_i^2\approx 182{,}5$ et $\bar{x}^2\approx 153{,}14$, d'où $V\approx 182{,}5-153{,}14=29{,}36$ et $\sigma\approx 5{,}42$. C'est une approximation (on sous-estime généralement la dispersion réelle, car on ignore la dispersion à l'intérieur de chaque classe).

**Histogramme.** Pour représenter une série regroupée en classes, on trace des rectangles dont l'**aire** est proportionnelle à l'effectif de la classe. Si les classes ont toutes la même largeur $w$, les hauteurs peuvent être proportionnelles aux effectifs ; si les largeurs diffèrent, il faut prendre pour hauteur $\frac{\text{effectif}}{\text{largeur}}$ pour que l'aire reste proportionnelle à l'effectif.

> **Erreur classique.** Calculer une moyenne avec les **bornes** des classes au lieu de leurs centres, ou oublier que l'interpolation linéaire donne une valeur **approchée** : pour une série regroupée, la médiane exacte n'est pas connue, seule une estimation est possible.`,
      },
      {
        title: "7. Comparer deux séries et choisir les bons indicateurs",
        body: r`**Principe de comparaison.** Pour comparer deux séries statistiques, on procède en deux temps :
1. comparer les **positions** (moyenne et médiane) ;
2. comparer les **dispersions** (écart type, écart interquartile, étendue) ;
3. conclure dans le contexte, en une ou deux phrases qui relient les deux aspects.

**Exemple rédigé.** Deux groupes d'élèves ont passé le même devoir noté sur $20$.

- Groupe A ( $7$ élèves) : $7\,;\,9\,;\,10\,;\,11\,;\,12\,;\,13\,;\,15$.
- Groupe B ( $7$ élèves) : $3\,;\,8\,;\,10\,;\,11\,;\,12\,;\,14\,;\,19$.

Pour le groupe A :
- somme $=7+9+10+11+12+13+15=77$, donc $\bar{x}_A=\frac{77}{7}=11$ ;
- la série est ordonnée, la valeur centrale (rang $4$) est $11$, donc $Me_A=11$ ;
- écarts à la moyenne : $-4\,;\,-2\,;\,-1\,;\,0\,;\,1\,;\,2\,;\,4$ ; carrés : $16\,;\,4\,;\,1\,;\,0\,;\,1\,;\,4\,;\,16$ ; somme $=42$, donc $V_A=\frac{42}{7}=6$ et $\sigma_A=\sqrt{6}\approx 2{,}45$ ;
- $Q_1$ est la valeur de rang $2$ (car $\frac{7}{4}=1{,}75$), soit $9$ ; $Q_3$ est la valeur de rang $6$ (car $\frac{21}{4}=5{,}25$), soit $13$ ; $IQR_A=13-9=4$ ; étendue $=15-7=8$.

Pour le groupe B :
- somme $=3+8+10+11+12+14+19=77$, donc $\bar{x}_B=11$ ;
- médiane : $Me_B=11$ (valeur de rang $4$) ;
- écarts à la moyenne : $-8\,;\,-3\,;\,-1\,;\,0\,;\,1\,;\,3\,;\,8$ ; carrés : $64\,;\,9\,;\,1\,;\,0\,;\,1\,;\,9\,;\,64$ ; somme $=148$, donc $V_B=\frac{148}{7}\approx 21{,}14$ et $\sigma_B\approx 4{,}60$ ;
- $Q_1$ (rang $2$) $=8$, $Q_3$ (rang $6$) $=14$, donc $IQR_B=6$ ; étendue $=19-3=16$.

**Conclusion.** Les deux groupes ont exactement la même moyenne et la même médiane ( $11$ ). En revanche, le groupe B est beaucoup plus dispersé : son écart type ( $4{,}60$ contre $2{,}45$ ), son écart interquartile ( $6$ contre $4$ ) et son étendue ( $16$ contre $8$ ) sont plus grands. Les notes du groupe A sont plus regroupées autour de $11$, tandis que le groupe B contient des élèves plus en difficulté ( $3$ ) et des élèves plus à l'aise ( $19$ ).

**Diagrammes en boîte comparés.** Pour le groupe A, le diagramme en boîte s'étend de $7$ à $15$, avec une boîte de $9$ à $13$ et une médiane à $11$ ; pour le groupe B, il s'étend de $3$ à $19$, avec une boîte de $8$ à $14$ et la même médiane à $11$. La boîte de B est plus large et ses moustaches plus longues : la comparaison visuelle confirme la comparaison numérique.

**Quel indicateur choisir ?**
- Si la série ne contient pas de valeurs aberrantes et si l'on veut tenir compte de toutes les valeurs, on privilégie la **moyenne** et l'**écart type**.
- Si la série contient des valeurs extrêmes, ou si le caractère est qualitatif ordonné (mention, niveau de satisfaction), on privilégie la **médiane** et l'**écart interquartile**, qui y sont peu sensibles.
- L'**étendue** est rapide à calculer mais très sensible aux valeurs extrêmes ; elle donne une idée grossière de la dispersion.
- La **moyenne** et l'**écart type** ont l'avantage de se prêter à des calculs (linéarité, transformation affine) et d'être définis pour des séries continues.

**Effet d'une valeur égale à la moyenne.** Si une série de $N$ valeurs, de moyenne $\bar{x}$ et de variance $V$, reçoit une valeur supplémentaire égale à $\bar{x}$, la nouvelle moyenne reste $\bar{x}$ (voir exercice) et la nouvelle variance vaut
$$V'=\frac{N V+( \bar{x}-\bar{x})^2}{N+1}=\frac{N}{N+1}V.$$
Ainsi la variance (et l'écart type) diminue légèrement, car on ajoute une valeur « au centre ». *Exemple* : le groupe A ci-dessus a $7$ valeurs et $V_A=6$ ; en ajoutant un élève ayant eu $11$, la nouvelle variance vaut $\frac{7}{8}\times 6=5{,}25$ et le nouvel écart type $\sqrt{5{,}25}\approx 2{,}29$.

> **Exigence de rédaction.** Une comparaison se termine toujours par une phrase d'interprétation : « les deux séries ont la même moyenne, mais la série B est plus dispersée, comme le montrent son écart type supérieur et son écart interquartile plus grand ».`,
      },
      {
        title: "8. Effet d'une transformation affine sur les indicateurs",
        body: r`On considère une série $x_1,\ldots,x_N$ et la série transformée $y_i=a x_i+b$, où $a$ et $b$ sont deux réels ( $a \ne 0$ ). Ce modèle décrit un **changement d'unité** ou de repère : passer des degrés Celsius aux degrés Fahrenheit ( $F=1{,}8\,C+32$ ), des notes sur $20$ aux notes sur $100$ ( $y=5x$ ), ou changer l'origine des dates. L'objectif est de savoir ce que deviennent moyenne, médiane, quartiles et indicateurs de dispersion.

**Moyenne.** On sait déjà que $\bar{y}=a\bar{x}+b$ (linéarité de la moyenne, démontrée à la section 2).

**Médiane.** Si l'on note $Me_x$ et $Me_y$ les médianes des deux séries (avec la convention de la moyenne des deux valeurs centrales lorsque $N$ est pair), alors
$$Me_y=a\,Me_x+b.$$
*Justification.* Supposons d'abord $a>0$. La transformation $x \mapsto ax+b$ est strictement croissante : elle conserve l'ordre, donc les valeurs centrales de la série $y$ sont les images des valeurs centrales de la série $x$. Si $N$ est impair, la valeur centrale $x_{k+1}$ devient $y_{k+1}=a x_{k+1}+b$ : d'où $Me_y=a Me_x+b$. Si $N$ est pair, les deux valeurs centrales $x_k$ et $x_{k+1}$ deviennent $a x_k+b$ et $a x_{k+1}+b$ ; leur moyenne vaut $\frac{a x_k+b+a x_{k+1}+b}{2}=a\,\frac{x_k+x_{k+1}}{2}+b=a Me_x+b$. Si $a<0$, l'ordre est renversé, mais les deux valeurs centrales (ou la valeur centrale) restent centrales : la même formule vaut encore.

*Exemple.* Si les notes d'une classe ont pour médiane $11$ et si l'on passe sur $100$ en multipliant par $5$, la médiane devient $55$. Si l'on convertit des températures de médiane $20\,^\circ\mathrm{C}$ en degrés Fahrenheit, la médiane devient $1{,}8\times 20+32=68\,^\circ\mathrm{F}$.

**Quartiles et étendue.**
- Si $a>0$, l'ordre est conservé : $Q_{1,y}=a Q_{1,x}+b$, $Q_{3,y}=a Q_{3,x}+b$, donc $IQR_y=a\,IQR_x$, et l'étendue est multipliée par $a$.
- Pour l'**étendue**, plus généralement pour tout $a \ne 0$ : $\text{étendue}_y=|a|\times\text{étendue}_x$, car le maximum et le minimum sont échangés si $a<0$.
- Si $a<0$, l'ordre est renversé. Le premier quartile de $y$ correspond alors au **haut** de la série $x$ : $Q_{1,y}=a Q_{3,x}+b$ et $Q_{3,y}=a Q_{1,x}+b$ lorsque les quartiles sont définis par interpolation linéaire (séries continues ou polygone des effectifs cumulés), et $IQR_y=|a|\,IQR_x$ dans ce cadre. Avec la définition discrète « plus petite valeur telle qu'au moins $25\,\%$ (ou $75\,\%$) des valeurs lui soient inférieures ou égales », on raisonne en rangs : la $k$-ième valeur en partant du bas de la série $x$ donne la $k$-ième valeur en partant du haut de la série $y$.

*Exemple avec $a<0$.* Reprenons la série $x : 6\,;\,7\,;\,9\,;\,10\,;\,12\,;\,15\,;\,16\,;\,18$ et posons $y=-2x+10$. On a $Me_x=11$, donc $Me_y=-2\times 11+10=-12$. Pour les quartiles discrets : $Q_{1,x}=7$ et $Q_{3,x}=15$ ; dans la série ordonnée $y : -26\,;\,-22\,;\,-20\,;\,-14\,;\,-10\,;\,-8\,;\,-4\,;\,-2$, on lit $Q_{1,y}=-22$ (image de $16$, la $2$e valeur de $x$ en partant du haut) et $Q_{3,y}=-8$ (image de $9$, la $6$e valeur de $x$ en partant du bas, c'est-à-dire la $3$e en partant du haut). L'étendue de $y$ vaut $-2-(-26)=24=2\times 12$.

**Variance et écart type.** Pour tout $a$ réel (même si $a=0$) :
$$V_y=a^2 V_x, \qquad \sigma_y=|a|\,\sigma_x.$$
*Démonstration.* On a $\bar{y}=a\bar{x}+b$, donc pour chaque indice $i$ :
$$y_i-\bar{y}=(a x_i+b)-(a\bar{x}+b)=a(x_i-\bar{x}).$$
En élevant au carré et en faisant la moyenne :
$$V_y=\frac{1}{N}\sum_{i=1}^N (y_i-\bar{y})^2=\frac{1}{N}\sum_{i=1}^N a^2(x_i-\bar{x})^2=a^2\,\frac{1}{N}\sum_{i=1}^N (x_i-\bar{x})^2=a^2 V_x.$$
Comme $a^2 \ge 0$ et que l'écart type est la racine carrée de la variance, $\sigma_y=\sqrt{a^2 V_x}=|a|\,\sqrt{V_x}=|a|\,\sigma_x$ (car $\sqrt{a^2}=|a|$).

**Interprétation.** L'ajout d'une constante $b$ **translate** toutes les valeurs sans modifier leur dispersion : l'étendue, l'écart interquartile, la variance et l'écart type sont inchangés. La multiplication par $a$ **dilate** (si $|a|>1$) ou **contracte** (si $|a|<1$) la série : les indicateurs de position sont multipliés par $a$ puis décalés de $b$, les indicateurs de dispersion sont multipliés par $|a|$.

**Exemple récapitulatif.** Les notes du groupe de la section 5 ont pour indicateurs : $\bar{x}=11$, $Me=11$, $Q_1=8$, $Q_3=14$, $V=5{,}4$, $\sigma=\sqrt{5{,}4}\approx 2{,}32$. On les convertit en notes sur $100$ par $y=5x$. Alors $\bar{y}=55$, $Me_y=55$, $Q_{1,y}=40$, $Q_{3,y}=70$, $V_y=25\times 5{,}4=135$ et $\sigma_y=5\sqrt{5{,}4}\approx 11{,}62$. L'écart type est bien multiplié par $5$, et la variance par $25$.

> **Retenir.** Position : $a x+b$. Dispersion : $|a|$ (écart type, étendue), $a^2$ (variance). L'écart type est **homogène** à la série : il suit exactement la même transformation que les valeurs, ce qui n'est pas le cas de la variance.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Confondre effectif et fréquence.** « $32\,\%$ élèves » n'a pas de sens : on écrit « $32\,\%$ des élèves » ou « un effectif de $8$ élèves sur $25$ ». L'effectif est un entier, la fréquence un nombre de $[0\,;\,1]$.
- **Additionner des pourcentages au lieu de les composer.** Si $40\,\%$ d'une population est un sous-groupe et que $60\,\%$ de ce sous-groupe présente un caractère, la proportion dans la population est $0{,}4\times 0{,}6=0{,}24$, soit $24\,\%$, et non $40\,\%+60\,\%$.
- **Prendre la moyenne simple de deux moyennes.** Réunir $24$ élèves de moyenne $12$ et $16$ élèves de moyenne $15$ ne donne pas $13{,}5$ mais $13{,}2$ : il faut pondérer par les effectifs.
- **Diviser par le nombre de valeurs distinctes.** Pour les notes $12$ (coef. $2$), $15$ (coef. $3$), $9$ (coef. $1$), la moyenne est $\frac{78}{6}=13$ ; diviser par $3$ (nombre de notes) donnerait $26$, ce qui est absurde. On divise toujours par la **somme des effectifs ou des coefficients**.
- **Confondre taux d'évolution et coefficient multiplicateur.** Une hausse de $20\,\%$ correspond à $CM=1{,}20$ et non à $CM=0{,}20$ ; une baisse de $20\,\%$ à $CM=0{,}80$. Le taux se lit $t=CM-1$.
- **Additionner des taux d'évolution successifs.** $+20\,\%$ puis $-10\,\%$ donnent $1{,}2\times 0{,}9=1{,}08$, soit $+8\,\%$, et non $+10\,\%$. De même $+10\,\%$ puis $-10\,\%$ donnent $-1\,\%$, pas $0\,\%$.
- **Croire que l'évolution réciproque est l'opposée.** Après $+25\,\%$, on revient au départ par $\times 0{,}8$, soit $-20\,\%$, et non $-25\,\%$.
- **Calculer une médiane ou des quartiles sans ordonner la série.** La médiane et les quartiles se lisent sur la série **ordonnée** (avec les répétitions). Pour la série $12\,;\,3\,;\,8\,;\,15\,;\,7$, la médiane est $8$ (série ordonnée $3\,;\,7\,;\,8\,;\,12\,;\,15$), pas $8$ par hasard ni $12$ parce que c'est la valeur du milieu dans l'ordre d'apparition.
- **Se tromper sur les rangs des quartiles.** $Q_1$ est la valeur de rang $\lceil N/4 \rceil$ (plus petit entier supérieur ou égal) et $Q_3$ la valeur de rang $\lceil 3N/4 \rceil$. Pour $N=10$, $N/4=2{,}5$ : $Q_1$ est la $3$e valeur ; $3N/4=7{,}5$ : $Q_3$ est la $8$e valeur. On n'interpole pas sur une série discrète.
- **Oublier la moyenne des deux valeurs centrales lorsque $N$ est pair.** Pour $6\,;\,7\,;\,9\,;\,10\,;\,12\,;\,15\,;\,16\,;\,18$, la médiane est $\frac{10+12}{2}=11$, et non $10$ ni $12$.
- **Confondre étendue et écart interquartile.** L'étendue est $\max-\min$ (elle dépend des extrêmes) ; l'écart interquartile est $Q_3-Q_1$ (il décrit la moitié centrale, il est robuste).
- **Oublier de pondérer dans la variance.** Avec des effectifs, $V=\frac{1}{N}\sum n_i(x_i-\bar{x})^2$ : chaque écart au carré est compté $n_i$ fois. Oublier les $n_i$ ou diviser par le nombre de valeurs distinctes fausse le résultat.
- **Oublier de prendre la racine carrée.** La variance s'exprime en unités au carré (ici des « points au carré ») ; l'écart type $\sigma=\sqrt{V}$ s'exprime dans l'unité des valeurs (des points). Comparer des dispersions avec des variances est possible (même ordre), mais interpréter exige l'écart type.
- **Écrire un écart type sans unité ou comparer deux séries de la seule moyenne.** « $\sigma=2{,}32$ » ne dit rien seul ; on précise l'unité et on compare position **et** dispersion.
- **Croire que moyenne et médiane coïncident toujours.** Elles coïncident pour les séries symétriques, mais une valeur extrême déplace la moyenne sans déplacer la médiane.
- **Présenter comme exacte une valeur obtenue sur des classes.** Moyenne avec les centres, médiane et quartiles par interpolation linéaire sont des valeurs **approchées** : on l'indique clairement.
- **Se tromper dans l'interpolation.** On utilise l'effectif cumulé $E$ **strictement avant** la classe, l'effectif $n$ de la classe et la largeur $b-a$ : $v=a+(b-a)\frac{r-E}{n}$, avec $r=N/2$, $N/4$ ou $3N/4$.
- **Mal appliquer une transformation affine.** Pour $y=ax+b$ : $\bar{y}=a\bar{x}+b$, $Me_y=aMe_x+b$, $V_y=a^2V_x$, $\sigma_y=|a|\sigma_x$ ; si $a<0$, les quartiles échangent leur rôle (le bas de la nouvelle série vient du haut de l'ancienne). Oublier la valeur absolue ou le signe de $a$ conduit à des écart types négatifs ou à des quartiles inversés.
- **Confondre les rôles de la moyenne et de la médiane face aux valeurs aberrantes.** Remplacer $15$ par $115$ dans une série de $7$ notes fait passer la moyenne de $11$ à environ $25{,}29$, tandis que la médiane reste $11$.

> **Réflexe.** Avant de calculer un indicateur, demande-toi : « de quoi ai-je besoin ? ordonner la série ? les effectifs ? les fréquences ? les centres de classes ? » et après le calcul : « dans quelle unité ? pour dire quoi dans le contexte ? ».`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments suivants dépassent le programme strict de Seconde, mais ils éclairent les notions du chapitre et reviennent régulièrement dans les devoirs des grands lycées. Les démonstrations proposées restent accessibles avec les seuls outils du chapitre.

**A. Moyenne pondérée : le point de vue du barycentre.** La moyenne pondérée $\bar{x}=\frac{\sum n_i x_i}{\sum n_i}$ est le **barycentre** des valeurs $x_i$ affectées des masses $n_i$ : c'est le point d'équilibre d'une balance dont les poids seraient les effectifs. Deux propriétés en découlent.
1. **Associativité (moyenne de sous-populations).** Si une population se partage en $p$ sous-populations d'effectifs $N_j$ et de moyennes $\bar{x}_j$, alors la moyenne globale est la moyenne pondérée des moyennes :
$$\bar{x}=\frac{\sum_{j=1}^p N_j \bar{x}_j}{\sum_{j=1}^p N_j}.$$
En effet, la somme des valeurs de la sous-population $j$ vaut $N_j\bar{x}_j$, et la somme totale est la somme de ces sommes.
2. **Encadrement.** La moyenne globale est comprise entre la plus petite et la plus grande des moyennes $\bar{x}_j$ (car une moyenne pondérée de nombres est toujours comprise entre le plus petit et le plus grand d'entre eux).

*Exemple de double pondération.* Trois classes passent le même devoir. La $2^{\text{de}} A$ ( $30$ élèves) a une moyenne de $11$ ; la $2^{\text{de}} B$ ( $25$ élèves) de $13$ ; la $2^{\text{de}} C$ ( $20$ élèves) de $9{,}5$. La moyenne de la classe de Seconde du lycée n'est ni la moyenne simple $\frac{11+13+9{,}5}{3}$, ni une moyenne ignorant les effectifs :
$$\bar{x}=\frac{30\times 11+25\times 13+20\times 9{,}5}{30+25+20}=\frac{330+325+190}{75}=\frac{845}{75}\approx 11{,}27.$$
On vérifie qu'elle est bien entre $9{,}5$ et $13$.

**B. Médiane : une propriété de minimisation, et la robustesse.** La médiane possède une caractérisation remarquable : parmi tous les réels $m$, c'est la médiane (au sens de la section 4) qui **minimise** la somme des distances aux valeurs
$$S(m)=\sum_{i=1}^N |x_i-m|.$$
*Démonstration dans le cas impair $N=2k+1$.* La médiane est $Me=x_{k+1}$. Soit $m \ge Me$. Pour chacun des $k+1$ indices $i \le k+1$, on a $x_i \le Me \le m$, donc
$$|x_i-m|-|x_i-Me|=(m-x_i)-(Me-x_i)=m-Me.$$
Pour chacun des $k$ indices $i \ge k+2$, l'inégalité triangulaire donne $|x_i-m| \ge |x_i-Me|-|m-Me|$, soit $|x_i-m|-|x_i-Me| \ge -(m-Me)$. En additionnant :
$$S(m)-S(Me) \ge (k+1)(m-Me)-k(m-Me)=m-Me \ge 0.$$
Le cas $m \le Me$ est symétrique (on échange les rôles des $k+1$ valeurs inférieures et des $k$ valeurs supérieures). Donc $S(m) \ge S(Me)$ pour tout réel $m$. Dans le cas pair $N=2k$, le même raisonnement montre que tout $m$ compris entre $x_k$ et $x_{k+1}$ minimise $S$ : la convention $Me=\frac{x_k+x_{k+1}}{2}$ est l'un de ces minimiseurs.

**Robustesse.** La médiane ne bouge pas si l'on modifie une seule valeur extrême, tandis que la moyenne peut être rendue arbitrairement grande ou petite par une seule valeur aberrante. On dit que la médiane a un point de rupture de $50\,\%$ : il faut modifier au moins la moitié des valeurs pour la déplacer significativement. C'est pourquoi on utilise la médiane pour les salaires, les prix immobiliers ou tout caractère présentant des valeurs extrêmes.

**C. Variance : trois propriétés utiles.**
1. **Positivité et cas d'égalité.** $V=\frac{1}{N}\sum (x_i-\bar{x})^2 \ge 0$, et $V=0$ si et seulement si $x_i=\bar{x}$ pour tout $i$, c'est-à-dire si la série est constante.
2. **Formule de König–Huygens (ou de la moyenne des carrés).** Pour une série avec effectifs,
$$V=\frac{1}{N}\sum_{i=1}^p n_i x_i^2-\bar{x}^2,$$
ce qui s'écrit aussi $NV=\sum n_i x_i^2-N\bar{x}^2$. La démonstration est celle de la section 5, en regroupant les termes par valeur.
3. **Ajout d'une valeur égale à la moyenne.** Si une série de $N$ valeurs, de moyenne $\bar{x}$ et de variance $V$, reçoit une valeur supplémentaire égale à $\bar{x}$, la nouvelle moyenne reste $\bar{x}$ et la nouvelle variance vaut
$$V'=\frac{N V+(\bar{x}-\bar{x})^2}{N+1}=\frac{N}{N+1}V.$$
La variance diminue donc strictement, et l'écart type passe de $\sigma$ à $\sigma\sqrt{\frac{N}{N+1}}$. *Exemple* : la série $7\,;\,9\,;\,10\,;\,11\,;\,12\,;\,13\,;\,15$ a pour moyenne $11$ et pour variance $V=\frac{42}{7}=6$ ; en ajoutant la valeur $11$, la nouvelle série de $8$ valeurs a pour variance $V'=\frac{7}{8}\times 6=5{,}25$ et pour écart type $\sqrt{5{,}25}\approx 2{,}291$ (contre $\sqrt{6}\approx 2{,}449$).

**D. Séries regroupées en classes : variance approchée et polygone.** Reprenons l'exemple de la section 6 : classes $[0\,;\,5[$ ( $4$ ), $[5\,;\,10[$ ( $9$ ), $[10\,;\,15[$ ( $14$ ), $[15\,;\,20[$ ( $10$ ), $[20\,;\,25[$ ( $3$ ), de centres $c_i=2{,}5\,;\,7{,}5\,;\,12{,}5\,;\,17{,}5\,;\,22{,}5$, d'effectif total $N=40$ et de moyenne approchée $\bar{x}=12{,}375$.
- Moyenne des carrés des centres : $\frac{1}{40}\left(4\times 2{,}5^2+9\times 7{,}5^2+14\times 12{,}5^2+10\times 17{,}5^2+3\times 22{,}5^2\right)=\frac{7300}{40}=182{,}5$.
- Variance approchée : $V\approx 182{,}5-12{,}375^2=182{,}5-153{,}140625=29{,}359375$.
- Écart type approché : $\sigma\approx\sqrt{29{,}359375}\approx 5{,}42$.

Pourquoi cette variance est-elle **sous-estimée** en général ? Parce qu'en remplaçant toutes les valeurs d'une classe par son centre, on oublie la dispersion **à l'intérieur** de chaque classe. La variance exacte est égale à la variance des centres augmentée de la moyenne des variances internes aux classes ; cette dernière est positive ou nulle. On retient que le résultat obtenu est une approximation, d'autant plus grossière que les classes sont larges.

*Justification de l'interpolation linéaire.* Sur le polygone des effectifs cumulés croissants, entre les points $A(a\,;\,E)$ et $B(b\,;\,E+n)$, l'ordonnée croît linéairement de $E$ à $E+n$ quand l'abscisse croît de $a$ à $b$. Le point $M$ de la droite $AB$ d'ordonnée $r$ a pour abscisse $v=a+(b-a)\frac{r-E}{n}$ (proportionnalité des longueurs, ou théorème de Thalès). C'est cette valeur, et non la valeur exacte inconnue, que l'on prend comme médiane ou quartile de la série regroupée.

**E. Transformation affine : synthèse et coefficient de variation.** Le tableau récapitulatif des effets de $y_i=a x_i+b$ ( $a \ne 0$ ), établi à la section 8, est le suivant :
- moyenne : $\bar{y}=a\bar{x}+b$ ; médiane : $Me_y=a\,Me_x+b$ ;
- si $a>0$ : $Q_{1,y}=aQ_{1,x}+b$, $Q_{3,y}=aQ_{3,x}+b$, $IQR_y=a\,IQR_x$, étendue multipliée par $a$ ;
- si $a<0$ : les rôles des quartiles s'échangent (ordre renversé), l'étendue est multipliée par $|a|$ ;
- variance : $V_y=a^2V_x$ ; écart type : $\sigma_y=|a|\sigma_x$.

*Application aux changements d'unités.* Des températures relevées en degrés Celsius ont pour moyenne $20$, pour écart type $3$, pour médiane $20$ et pour quartiles $18$ et $23$. En degrés Fahrenheit ( $F=1{,}8\,C+32$ ), on obtient : moyenne $1{,}8\times 20+32=68\,^\circ\mathrm{F}$, écart type $1{,}8\times 3=5{,}4\,^\circ\mathrm{F}$, médiane $68\,^\circ\mathrm{F}$, quartiles $1{,}8\times 18+32=64{,}4\,^\circ\mathrm{F}$ et $1{,}8\times 23+32=73{,}4\,^\circ\mathrm{F}$. Les écarts sont multipliés par $1{,}8$, les positions sont décalées de $32$.

**Le coefficient de variation.** Pour comparer la dispersion de deux séries dont les moyennes ne sont pas du même ordre, on utilise parfois le **coefficient de variation**
$$CV=\frac{\sigma}{\bar{x}} \quad (\bar{x}>0),$$
nombre sans unité, souvent exprimé en pourcentage. Plus $CV$ est grand, plus la série est relativement dispersée. *Exemple* : des notes ont pour moyenne $12$ et écart type $2{,}4$ ( $CV=0{,}20$ ) ; des salaires ont pour moyenne $2000$ € et écart type $300$ € ( $CV=0{,}15$ ). Les salaires sont donc, **relativement** à leur moyenne, moins dispersés que les notes, alors que leur écart type absolu est beaucoup plus grand. Le coefficient de variation n'a de sens que si $\bar{x}>0$ ; il n'est pas au programme de Seconde mais figure souvent dans les exercices d'approfondissement.

**F. Inégalité de Bienaymé–Tchebychev (ouverture).** La variance et l'écart type permettent de majorer la proportion de valeurs éloignées de la moyenne, **sans aucune hypothèse sur la forme de la série**.

**Théorème.** Soit une série de $N$ valeurs $x_1,\ldots,x_N$, de moyenne $\bar{x}$ et de variance $V>0$. Pour tout réel $t>0$, le nombre $N_t$ de valeurs vérifiant $|x_i-\bar{x}| \ge t$ satisfait
$$\frac{N_t}{N} \le \frac{V}{t^2}.$$
De façon équivalente, la proportion de valeurs vérifiant $|x_i-\bar{x}| < t$ est au moins $1-\frac{V}{t^2}$.

**Démonstration.** Notons $I$ l'ensemble des indices $i$ tels que $|x_i-\bar{x}| \ge t$. Pour chaque $i \in I$, on a $(x_i-\bar{x})^2 \ge t^2$. Comme tous les termes $(x_i-\bar{x})^2$ sont positifs ou nuls,
$$N_t\,t^2=\sum_{i \in I} t^2 \le \sum_{i \in I}(x_i-\bar{x})^2 \le \sum_{i=1}^N (x_i-\bar{x})^2=N V.$$
En divisant par $N t^2>0$, on obtient $N_t/N \le V/t^2$.

**Forme usuelle avec l'écart type.** En prenant $t=k\sigma$ avec $k>0$ (donc $V/t^2=\sigma^2/(k^2\sigma^2)=1/k^2$) : la proportion de valeurs situées **hors** de l'intervalle $]\bar{x}-k\sigma\,;\,\bar{x}+k\sigma[$ est au plus $\frac{1}{k^2}$. En particulier :
- pour $k=2$ : au moins $1-\frac14=75\,\%$ des valeurs sont dans $]\bar{x}-2\sigma\,;\,\bar{x}+2\sigma[$ ;
- pour $k=3$ : au moins $1-\frac19=\frac89\approx 88{,}9\,\%$ des valeurs sont dans $]\bar{x}-3\sigma\,;\,\bar{x}+3\sigma[$.

*Exemple.* Reprenons les notes de la section 5 : $10$ élèves, moyenne $11$, variance $5{,}4$, écart type $\sigma\approx 2{,}32$. L'inégalité annonce qu'au moins $75\,\%$ des notes sont dans $]11-2\sigma\,;\,11+2\sigma[\,\approx\,]6{,}35\,;\,15{,}65[$ : c'est vrai, les $10$ notes ( $8$, $11$, $14$ ) y sont. Pour $k=3$, l'intervalle est $]4{,}03\,;\,17{,}97[$ et contient évidemment toutes les notes.

**Portée et limites.** L'inégalité de Bienaymé–Tchebychev est **universelle** : elle ne suppose ni symétrie, ni loi de probabilité particulière. Elle est en revanche souvent **grossière** pour une série concrète : ici, $100\,\%$ des valeurs sont dans l'intervalle à $2\sigma$ alors que le théorème n'en garantit que $75\,\%$. De plus, elle n'apporte une information utile que si $t>\sigma$ (soit $k>1$) ; pour $t \le \sigma$, la majoration $V/t^2 \ge 1$ est triviale. Elle se révèle précieuse en Probabilités (Terminale) pour montrer qu'une variable aléatoire reste proche de son espérance avec grande probabilité.

**G. Synthèse pour comparer deux séries.** Pour comparer deux séries, on choisit les indicateurs adaptés au contexte : moyenne et écart type si les séries sont sans valeurs aberrantes et de même nature ; médiane et écart interquartile si des valeurs extrêmes sont présentes ; coefficient de variation si les moyennes sont très différentes. Dans tous les cas, on conclut par une phrase qui sépare **position** et **dispersion**, et qui replace les nombres dans l'unité et le contexte de l'étude.

> **Conseil de travail niveau LLG.** Sachez refaire sans hésiter : la démonstration de $V_y=a^2V_x$ ; le calcul complet (moyenne, médiane, quartiles, variance, écart type) d'une série avec effectifs ; l'interpolation sur un polygone d'effectifs cumulés ; et l'énoncé exact de l'inégalité de Bienaymé–Tchebychev avec sa démonstration en trois lignes.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Vocabulaire et tableaux.**
- Population, individu, caractère (qualitatif, quantitatif discret ou continu) ; effectif $n_i$, effectif total $N=\sum n_i$ ; fréquence $f_i=\frac{n_i}{N}$ avec $\sum f_i=1$.
- Effectif cumulé croissant de $x_k$ : $n_1+\cdots+n_k$.
- Diagramme circulaire : angle du secteur $=\frac{n_i}{N}\times 360^\circ$ ; histogramme : aires proportionnelles aux effectifs.

**Proportions et pourcentages.**
- Proportion : $p=\frac{\text{effectif de la partie}}{\text{effectif total}}$ ; $t\,\%$ d'une quantité $A$ : $A\times\frac{t}{100}$.
- Proportion de proportion : $p_1\times p_2$ (et non $p_1+p_2$).

**Moyenne.**
- Moyenne pondérée : $\bar{x}=\frac{\sum n_i x_i}{\sum n_i}=\sum f_i x_i$.
- Population réunie : $\bar{x}=\frac{N_1\bar{x}_1+N_2\bar{x}_2}{N_1+N_2}$ (comprise entre $\bar{x}_1$ et $\bar{x}_2$).
- Linéarité : les valeurs $a x_i+b$ ont pour moyenne $a\bar{x}+b$.

**Taux d'évolution.**
- $t=\frac{V_1-V_0}{V_0}$ ; coefficient multiplicateur $CM=\frac{V_1}{V_0}=1+t$ ; $t=CM-1$.
- Hausse de $t\,\%$ : $\times\left(1+\frac{t}{100}\right)$ ; baisse de $t\,\%$ : $\times\left(1-\frac{t}{100}\right)$.
- Évolutions successives : $CM_{\text{global}}=CM_1\times CM_2$ ; $t_{\text{global}}=CM_{\text{global}}-1$.
- Évolution réciproque : $CM'=\frac{1}{CM}$ (le taux réciproque n'est pas l'opposé du taux initial).

**Position : médiane et quartiles (série ordonnée).**
- $Me$ : au moins $50\,\%$ des valeurs $\le Me$ et au moins $50\,\%$ des valeurs $\ge Me$. $N$ impair : valeur de rang $\frac{N+1}{2}$ ; $N$ pair : moyenne des valeurs de rangs $\frac{N}{2}$ et $\frac{N}{2}+1$.
- $Q_1$ : plus petite valeur telle qu'au moins $25\,\%$ des valeurs lui soient inférieures ou égales ; rang $\lceil N/4 \rceil$.
- $Q_3$ : plus petite valeur telle qu'au moins $75\,\%$ des valeurs lui soient inférieures ou égales ; rang $\lceil 3N/4 \rceil$.
- Avec les effectifs cumulés croissants : $Q_1$ est la première valeur dont l'effectif cumulé atteint au moins $N/4$ ; $Q_3$ au moins $3N/4$.

**Dispersion.**
- Étendue : $\max-\min$.
- Écart interquartile : $IQR=Q_3-Q_1$ (50 $\,\%$ central, robuste).
- Variance : $V=\frac{1}{N}\sum_{i=1}^N (x_i-\bar{x})^2=\frac{1}{N}\sum_{i=1}^p n_i(x_i-\bar{x})^2=\frac{1}{N}\sum n_i x_i^2-\bar{x}^2$.
- Écart type : $\sigma=\sqrt{V}$ (même unité que les valeurs) ; $V \ge 0$, $\sigma=0 \iff$ série constante.
- Ajout d'une valeur égale à la moyenne : $\bar{x}$ inchangée, $V'=\frac{N}{N+1}V$.

**Séries regroupées en classes.**
- Moyenne approchée : $\bar{x}\approx\frac{\sum n_i c_i}{N}$ où $c_i$ est le centre de la classe.
- Interpolation : si le rang $r$ tombe dans $[a\,;\,b[$ d'effectif $n$, avec $E$ effectif cumulé avant la classe, alors $v\approx a+(b-a)\frac{r-E}{n}$ ( $r=N/2$ pour $Me$, $N/4$ pour $Q_1$, $3N/4$ pour $Q_3$).
- Variance approchée : $V\approx\frac{1}{N}\sum n_i c_i^2-\bar{x}^2$.

**Transformation affine $y_i=a x_i+b$ ( $a \ne 0$ ).**
- $\bar{y}=a\bar{x}+b$ ; $Me_y=aMe_x+b$.
- $a>0$ : $Q_{1,y}=aQ_{1,x}+b$, $Q_{3,y}=aQ_{3,x}+b$, $IQR_y=aIQR_x$, étendue multipliée par $a$.
- $a<0$ : l'ordre est renversé (les rôles des quartiles s'échangent) ; étendue multipliée par $|a|$.
- $V_y=a^2V_x$ ; $\sigma_y=|a|\sigma_x$.

**Comparaison et interprétation.**
- Comparer d'abord la position (moyenne, médiane), puis la dispersion (écart type, $IQR$, étendue), puis conclure dans le contexte.
- Moyenne et écart type : sensibles aux valeurs extrêmes ; médiane et $IQR$ : robustes.
- Coefficient de variation (hors programme) : $CV=\frac{\sigma}{\bar{x}}$ si $\bar{x}>0$, sans unité.
- Bienaymé–Tchebychev (hors programme) : proportion de valeurs hors de $]\bar{x}-k\sigma\,;\,\bar{x}+k\sigma[$ au plus $\frac{1}{k^2}$ ; à $2\sigma$, au moins $75\,\%$ dans l'intervalle ; à $3\sigma$, au moins $\frac89\approx 88{,}9\,\%$.`,
      },
    ],
    methods: [
      {
        title: "Exploiter un tableau d'effectifs et d'effectifs cumulés",
        body: r`1. Vérifier que la somme des effectifs donne bien l'effectif total $N$.
2. Pour chaque valeur, calculer la fréquence $f_i=\frac{n_i}{N}$ (éventuellement en pourcentage) et vérifier que la somme des fréquences vaut $1$ (ou $100\,\%$).
3. Calculer les effectifs cumulés croissants en additionnant les effectifs au fur et à mesure ; ils se terminent par $N$.
4. Lire un rang : la $k$-ième valeur de la série ordonnée est la première valeur dont l'effectif cumulé croissant est supérieur ou égal à $k$.

**Exemple.** Répartition du nombre de livres lus par $25$ élèves : $0$ livre, $3$ élèves ; $1$ livre, $7$ élèves ; $2$ livres, $8$ élèves ; $3$ livres, $4$ élèves ; $4$ livres, $2$ élèves ; $5$ livres, $1$ élève.
- Effectif total : $3+7+8+4+2+1=25$.
- Fréquences : $\frac{3}{25}=12\,\%$ ; $\frac{7}{25}=28\,\%$ ; $\frac{8}{25}=32\,\%$ ; $\frac{4}{25}=16\,\%$ ; $\frac{2}{25}=8\,\%$ ; $\frac{1}{25}=4\,\%$. Somme : $12+28+32+16+8+4=100\,\%$.
- Effectifs cumulés croissants : $3$ ; $10$ ; $18$ ; $22$ ; $24$ ; $25$.
- La $12$e valeur est $2$ (l'effectif cumulé passe de $10$ à $18$ à la valeur $2$) ; la $20$e valeur est $3$ (l'effectif cumulé passe de $18$ à $22$ à la valeur $3$).`,
      },
      {
        title: "Calculer une moyenne pondérée et l'interpréter",
        body: r`1. Repérer les valeurs $x_i$ et leurs poids (effectifs ou coefficients) $n_i$.
2. Calculer le numérateur $\sum n_i x_i$ (somme des produits valeur $\times$ poids) et le dénominateur $\sum n_i$ (somme des poids).
3. Diviser et vérifier que le résultat est compris entre la plus petite et la plus grande valeur.
4. Conclure par une phrase avec l'unité.

**Exemple.** Un groupe de $10$ élèves a obtenu $8$ trois fois, $11$ quatre fois et $14$ trois fois.
$$\bar{x}=\frac{3\times 8+4\times 11+3\times 14}{3+4+3}=\frac{24+44+42}{10}=\frac{110}{10}=11.$$
La moyenne du groupe est de $11$ points (sur $20$). Vérification : $8 \le 11 \le 14$. Remarque : la moyenne simple des trois notes distinctes $\frac{8+11+14}{3}=11$ donne ici le même résultat par hasard de la symétrie, mais la méthode correcte passe toujours par les effectifs : avec $8$ quatre fois, $11$ une fois et $14$ cinq fois, on obtiendrait $\frac{32+11+70}{10}=11{,}3$ et non $11$.`,
      },
      {
        title: "Déterminer médiane et quartiles d'une série discrète",
        body: r`1. Ordonner la série dans l'ordre croissant, en répétant chaque valeur selon son effectif ; compter $N$.
2. Médiane : si $N$ est impair, valeur de rang $\frac{N+1}{2}$ ; si $N$ est pair, moyenne des valeurs de rangs $\frac{N}{2}$ et $\frac{N}{2}+1$.
3. $Q_1$ : valeur de rang $\lceil N/4 \rceil$ ; $Q_3$ : valeur de rang $\lceil 3N/4 \rceil$.
4. Calculer éventuellement l'écart interquartile $Q_3-Q_1$ et interpréter chaque nombre dans le contexte.

**Exemple.** Série : $3\,;\,5\,;\,5\,;\,6\,;\,8\,;\,9\,;\,11\,;\,12\,;\,12\,;\,14\,;\,15\,;\,16$ ( $N=12$, déjà ordonnée).
- $\frac{N}{4}=3$ : $Q_1$ est la $3$e valeur, soit $5$. Au moins $25\,\%$ des valeurs sont inférieures ou égales à $5$.
- $N$ est pair : $Me=\frac{\text{6e valeur}+\text{7e valeur}}{2}=\frac{9+11}{2}=10$.
- $\frac{3N}{4}=9$ : $Q_3$ est la $9$e valeur, soit $12$. Au moins $75\,\%$ des valeurs sont inférieures ou égales à $12$.
- Écart interquartile : $Q_3-Q_1=12-5=7$. Étendue : $16-3=13$.`,
      },
      {
        title: "Calculer la variance et l'écart type",
        body: r`1. Calculer la moyenne $\bar{x}$ de la série (avec les effectifs).
2. Calculer les écarts $x_i-\bar{x}$, les élever au carré et multiplier chaque carré par l'effectif $n_i$.
3. Faire la moyenne de ces carrés : $V=\frac{1}{N}\sum n_i(x_i-\bar{x})^2$. On peut vérifier avec la formule $V=\frac{1}{N}\sum n_i x_i^2-\bar{x}^2$.
4. Prendre la racine carrée : $\sigma=\sqrt{V}$, et interpréter avec l'unité de la série.

**Exemple.** Série des notes : $8$ ( $3$ élèves), $11$ ( $4$ élèves), $14$ ( $3$ élèves), soit $N=10$ et $\bar{x}=11$ (méthode 2).
- Écarts à la moyenne : $8-11=-3$ ; $11-11=0$ ; $14-11=3$. Carrés : $9$ ; $0$ ; $9$.
- $V=\frac{3\times 9+4\times 0+3\times 9}{10}=\frac{27+0+27}{10}=5{,}4$.
- $\sigma=\sqrt{5{,}4}\approx 2{,}32$ (en points).
- Vérification : $\frac{3\times 64+4\times 121+3\times 196}{10}-121=\frac{192+484+588}{10}-121=126{,}4-121=5{,}4$.
- Interprétation : les notes s'écartent en moyenne d'environ $2{,}32$ points autour de la moyenne $11$. La variance $5{,}4$ s'exprime en « points au carré » et ne s'interprète pas directement.`,
      },
      {
        title: "Étudier une série regroupée en classes",
        body: r`1. Construire le tableau des classes, des effectifs, des centres de classes et des effectifs cumulés croissants ; vérifier $N$.
2. Moyenne approchée : remplacer chaque classe par son centre $c_i$ et calculer $\frac{\sum n_i c_i}{N}$.
3. Médiane, $Q_1$, $Q_3$ approchés : repérer la classe contenant le rang $r$ ( $N/2$, $N/4$, $3N/4$), puis interpoler $v=a+(b-a)\frac{r-E}{n}$ avec $E$ effectif cumulé avant la classe et $n$ effectif de la classe.
4. Préciser qu'il s'agit de valeurs approchées et interpréter.

**Exemple.** Durées d'écran de $40$ élèves : $[0\,;\,5[$ : $4$ ; $[5\,;\,10[$ : $9$ ; $[10\,;\,15[$ : $14$ ; $[15\,;\,20[$ : $10$ ; $[20\,;\,25[$ : $3$. Effectifs cumulés : $4$ ; $13$ ; $27$ ; $37$ ; $40$.
- Moyenne approchée avec les centres $2{,}5\,;\,7{,}5\,;\,12{,}5\,;\,17{,}5\,;\,22{,}5$ : $\bar{x}\approx\frac{10+67{,}5+175+175+67{,}5}{40}=\frac{495}{40}=12{,}375$.
- Médiane : rang $20$ dans $[10\,;\,15[$ : $Me\approx 10+5\times\frac{20-13}{14}=12{,}5$.
- $Q_1$ : rang $10$ dans $[5\,;\,10[$ : $Q_1\approx 5+5\times\frac{10-4}{9}=5+\frac{10}{3}\approx 8{,}33$.
- $Q_3$ : rang $30$ dans $[15\,;\,20[$ : $Q_3\approx 15+5\times\frac{30-27}{10}=16{,}5$.
- Conclusion : pour ces $40$ élèves, la moitié passe au plus environ $12{,}5$ minutes par jour devant un écran, et la moitié centrale des durées est comprise entre environ $8{,}33$ et $16{,}5$ minutes (écart interquartile approché $8{,}17$).`,
      },
      {
        title: "Comparer deux séries statistiques",
        body: r`1. Calculer pour chaque série au moins un indicateur de position (moyenne, médiane) et un indicateur de dispersion (écart type ou écart interquartile).
2. Comparer les positions : les séries sont-elles centrées au même niveau ? L'une est-elle globalement supérieure ?
3. Comparer les dispersions : laquelle est la plus étalée ? S'appuyer sur les nombres ( $\sigma$, $IQR$, étendue) et éventuellement sur les diagrammes en boîte.
4. Rédiger une conclusion en deux temps : position, puis dispersion, dans le contexte.

**Exemple.** Groupe A : $7\,;\,9\,;\,10\,;\,11\,;\,12\,;\,13\,;\,15$ ; groupe B : $3\,;\,8\,;\,10\,;\,11\,;\,12\,;\,14\,;\,19$.
- Pour les deux groupes, $\bar{x}=11$ et $Me=11$ : même position centrale.
- Groupe A : $\sigma_A=\sqrt{6}\approx 2{,}45$, $Q_1=9$, $Q_3=13$, $IQR_A=4$, étendue $8$.
- Groupe B : $\sigma_B=\sqrt{148/7}\approx 4{,}60$, $Q_1=8$, $Q_3=14$, $IQR_B=6$, étendue $16$.
- Conclusion : les deux groupes ont la même moyenne et la même médiane, mais le groupe B est nettement plus dispersé (écart type presque deux fois plus grand, écart interquartile et étendue plus élevés) : ses résultats sont plus hétérogènes.`,
      },
      {
        title: "Enchaîner des évolutions et calculer un taux global",
        body: r`1. Traduire chaque évolution (hausse ou baisse de $t\,\%$) par son coefficient multiplicateur $1+\frac{t}{100}$ ou $1-\frac{t}{100}$.
2. Multiplier les coefficients pour obtenir le coefficient global $CM_{\text{global}}$ ; ne jamais additionner les taux.
3. Conclure : taux global $t_{\text{global}}=(CM_{\text{global}}-1)\times 100$ (en $\%$) ; appliquer au prix ou à la grandeur de départ pour obtenir la valeur finale.
4. Pour une évolution réciproque, prendre l'inverse $\frac{1}{CM_{\text{global}}}$ et retraduire en taux.

**Exemple.** Un article coûte $150$ €. Son prix augmente de $8\,\%$, puis diminue de $5\,\%$.
- Coefficients : $CM_1=1+\frac{8}{100}=1{,}08$ et $CM_2=1-\frac{5}{100}=0{,}95$.
- Coefficient global : $CM_{\text{global}}=1{,}08\times 0{,}95=1{,}026$.
- Taux global : $1{,}026-1=0{,}026$, soit une hausse globale de $2{,}6\,\%$.
- Prix final : $150\times 1{,}026=153{,}90$ €.
- Pour revenir au prix initial à partir de $153{,}90$ €, il faudrait multiplier par $\frac{1}{1{,}026}\approx 0{,}97466$, soit une baisse d'environ $2{,}53\,\%$ (et non de $2{,}6\,\%$). Vérification : $153{,}90\times 0{,}97466\approx 150$ €.`,
      },
    ],
  },
};
