import type { CoursePack } from "./types";

const r = String.raw;

/**
 * Cours complets — Mathématiques expertes (programme 2019, Terminale).
 * Chapitres « Nombres complexes : forme algébrique » et
 * « Nombres complexes : trigonométrie et géométrie ».
 * Niveau grands lycées (LLG / Henry-IV) : cours rigoureux, méthodes types,
 * approfondissements et formulaire. Rédaction originale.
 */
export const coursExpertes1: Record<string, CoursePack> = {
  "exp-complexes-algebrique": {
    objectives: [
      "Reconnaître et écrire un nombre complexe sous forme algébrique unique $z = a + ib$ et identifier sa partie réelle et sa partie imaginaire",
      "Calculer dans $\\mathbb{C}$ : somme, produit, puissance, inverse et quotient, en menant les calculs exactement",
      "Utiliser les propriétés du conjugué pour simplifier une expression ou résoudre une équation",
      "Calculer un module et exploiter l'inégalité triangulaire, y compris son cas d'égalité",
      "Résoudre une équation du premier degré ou un système dans $\\mathbb{C}$, y compris une équation mêlant $z$ et $\\overline{z}$",
      "Résoudre une équation du second degré à coefficients réels ou complexes et factoriser le trinôme correspondant",
      "Déterminer les racines carrées d'un nombre complexe $\\alpha$ et résoudre $z^2 = \\alpha$",
      "Démontrer les propriétés du conjugué, du module et la formule des racines à l'aide de la forme canonique",
    ],
    sections: [
      {
        title: "Introduction : entrer dans les nombres complexes",
        body: r`Jusqu'ici, tous les nombres que tu manipules appartiennent à $\mathbb{R}$ : les carrés y sont toujours positifs ou nuls, et l'équation $x^2 = -1$ n'a aucune solution. Les nombres complexes naissent précisément pour combler ce manque : on adjoint à $\mathbb{R}$ un nombre $i$ dont le carré vaut $-1$, et l'on obtient un ensemble $\mathbb{C}$ dans lequel toute équation du second degré possède des solutions. Mieux : tout polynôme de degré $n \ge 1$ à coefficients complexes admet au moins une racine (théorème de d'Alembert-Gauss, admis). Ce chapitre construit l'ensemble $\mathbb{C}$ et ses règles de calcul ; le chapitre suivant lui donnera son interprétation géométrique et trigonométrique.

**Pourquoi ce chapitre compte.** Les nombres complexes sont l'un des rares objets du lycée qui étaient **inconnus** en Seconde : il faut donc tout reconstruire, avec le vocabulaire et les réflexes de démonstration attendus en Terminale. Les grands lycées (Louis-le-Grand, Henri-IV, Stanislas…) évaluent trois choses : la maîtrise du calcul exact (pas de « bidouillage » avec $i$), la capacité à **justifier** une propriété du conjugué ou du module, et la rigueur dans le traitement des équations (poser $z = x+iy$, séparer parties réelle et imaginaire, vérifier les racines trouvées).

**Prérequis de Première et de Seconde** : calcul dans $\mathbb{R}$ (développement, factorisation, identités remarquables), résolution des équations du second degré à coefficients réels et forme canonique, valeur absolue et distance sur la droite réelle, coordonnées cartésiennes dans le plan, et logique de démonstration (implication, équivalence, disjonction de cas).

**Attentes des grands lycées** : savoir démontrer que la forme algébrique est unique, que $\overline{zw} = \overline{z}\,\overline{w}$, que $|zw| = |z|\,|w|$ et que les formules du second degré découlent de la forme canonique. On attend aussi que chaque équation soit résolue avec une **équivalence** claire et que l'ensemble des solutions soit donné explicitement.

**Objectif de fin de chapitre** : calculer sans hésitation avec $i$, manipuler conjugué et module avec leurs identités, et résoudre toute équation du second degré dans $\mathbb{C}$ — y compris celles dont les coefficients sont complexes ou qui font intervenir $\overline{z}$.`,
      },
      {
        title: "1. L'ensemble ℂ : forme algébrique, partie réelle et partie imaginaire",
        kind: "cours",
        body: r`**Définition (ensemble des nombres complexes).** On admet qu'il existe un ensemble $\mathbb{C}$, contenant $\mathbb{R}$, muni de deux opérations $+$ et $\times$ prolongeant celles de $\mathbb{R}$, et contenant un élément $i$ tel que $i^2 = -1$, tel que **tout élément $z$ de $\mathbb{C}$ s'écrive** $z = a + ib$ avec $a, b \in \mathbb{R}$.

Une telle écriture est-elle unique ? C'est le premier résultat du cours.

**Théorème (unicité de la forme algébrique).** Pour tous réels $a, b, a', b'$ :
$$a + ib = a' + ib' \iff a = a' \text{ et } b = b'.$$
**Démonstration.** L'implication réciproque est évidente. Supposons $a + ib = a' + ib'$. Alors $a - a' = i(b' - b)$. Si $b' \ne b$, on peut diviser par le réel non nul $b' - b$ et écrire $i = \frac{a - a'}{b' - b}$. Le membre de droite est un réel, donc $i$ serait réel, ce qui est impossible : le carré d'un réel est positif ou nul, alors que $i^2 = -1 < 0$. Donc $b' = b$, puis $a = a'$. $\square$

**Définition (parties réelle et imaginaire).** Avec les notations précédentes, $a$ est la **partie réelle** de $z$ et $b$ sa **partie imaginaire** :
$$\operatorname{Re}(z) = a, \qquad \operatorname{Im}(z) = b.$$
La forme $z = a + ib$ s'appelle la **forme algébrique** de $z$. L'égalité $a + ib = 0$ équivaut à $a = 0$ **et** $b = 0$.

**Vocabulaire et conséquences.**
- $z$ est **réel** si et seulement si $\operatorname{Im}(z) = 0$, c'est-à-dire $z \in \mathbb{R}$. On peut alors écrire $z = a + 0i = a$.
- $z$ est **imaginaire pur** si et seulement si $\operatorname{Re}(z) = 0$, c'est-à-dire $z = ib$ avec $b \in \mathbb{R}$. L'ensemble des imaginaires purs est noté $i\mathbb{R}$.
- $0$ est le seul nombre à la fois réel et imaginaire pur : si $a = ib$ avec $a, b \in \mathbb{R}$, alors $a - ib = 0$, donc $a = 0$ et $b = 0$ par unicité.
- $\mathbb{R} \subset \mathbb{C}$ : tout réel est un complexe dont la partie imaginaire est nulle. On note $\mathbb{C} \setminus \mathbb{R}$ l'ensemble des complexes non réels.

**Puissances de $i$.** On a $i^2 = -1$, $i^3 = i^2 \times i = -i$, $i^4 = (i^2)^2 = (-1)^2 = 1$. Comme $i^4 = 1$, les puissances de $i$ sont **périodiques de période $4$** : pour tout $k \in \mathbb{N}$,
$$i^{4k} = 1, \qquad i^{4k+1} = i, \qquad i^{4k+2} = -1, \qquad i^{4k+3} = -i.$$
**Exemple.** $i^{2026}$ : comme $2026 = 4 \times 506 + 2$, on a $i^{2026} = i^{4 \times 506 + 2} = -1$.

**Exemple.** Soit $z = 5 - 2i$. Alors $\operatorname{Re}(z) = 5$ et $\operatorname{Im}(z) = -2$ (un réel, **négatif** ici). Comparer $z = 1 + 2i$ et $z' = 1 + 3i$ : $\operatorname{Re}(z) = \operatorname{Re}(z')$ mais $\operatorname{Im}(z) \ne \operatorname{Im}(z')$, donc $z \ne z'$.

**Contre-exemple.** On ne peut pas écrire « $i$ est plus petit que $0$ » : dans $\mathbb{C}$ il n'existe aucun ordre total compatible avec l'addition et la multiplication. En effet, si $i \ge 0$, alors en multipliant par $i \ge 0$ on obtiendrait $i^2 \ge 0$, soit $-1 \ge 0$, contradiction ; et si $i \le 0$, alors $-i \ge 0$, d'où $(-i)^2 \ge 0$, soit $-1 \ge 0$, contradiction. On ne compare donc jamais deux nombres complexes par $<$, $\le$, $>$ ou $\ge$.

> **Erreur classique.** $\operatorname{Im}(3 - 4i) = -4$ et non $-4i$ ; $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont **toujours des réels**. De même, écrire $z = a + ib$ avec $a, b$ réels est obligatoire pour identifier parties réelle et imaginaire.`,
      },
      {
        title: "2. Opérations dans ℂ : somme, produit, quotient et puissances",
        kind: "cours",
        body: r`**Somme et produit.** Si $z = a + ib$ et $z' = a' + ib'$ avec $a, b, a', b' \in \mathbb{R}$, alors
$$z + z' = (a + a') + i(b + b'), \qquad zz' = (ac - bd) + i(ad + bc)$$
en posant $z' = c + id$. La première formule se justifie en regroupant parties réelles et parties imaginaires ; la seconde en développant et en remplaçant $i^2$ par $-1$ :
$$(a + ib)(c + id) = ac + iad + ibc + i^2 bd = (ac - bd) + i(ad + bc).$$
Ainsi $\operatorname{Re}(zz') = ac - bd$ et $\operatorname{Im}(zz') = ad + bc$.

**Structure de $\mathbb{C}$.** L'addition et la multiplication dans $\mathbb{C}$ sont commutatives, associatives et distributives (la multiplication sur l'addition), comme dans $\mathbb{R}$ : on dit que $\mathbb{C}$ est un **corps commutatif**. En particulier, tous les **identités remarquables** restent vraies pour des complexes $z, w$ :
$$(z + w)^2 = z^2 + 2zw + w^2, \qquad (z - w)(z + w) = z^2 - w^2, \qquad (z + w)^3 = z^3 + 3z^2w + 3zw^2 + w^3.$$

**Inverse et quotient.** Soit $z = a + ib \ne 0$. Alors $a^2 + b^2 > 0$ et
$$\frac{1}{z} = \frac{a - ib}{a^2 + b^2}.$$
**Vérification.** $(a + ib)(a - ib) = a^2 - (ib)^2 = a^2 + b^2$ (car $i^2 = -1$), donc
$$(a + ib) \times \frac{a - ib}{a^2 + b^2} = \frac{a^2 + b^2}{a^2 + b^2} = 1.$$
Pour diviser par $z' = c + id \ne 0$, on multiplie numérateur et dénominateur par $c - id$ :
$$\frac{a + ib}{c + id} = \frac{(a + ib)(c - id)}{c^2 + d^2}.$$

**Exemple résolu.** Calculons $\dfrac{2 + i}{1 - i}$. Le dénominateur est $1 - i$, son « conjugué » est $1 + i$ et $1^2 + (-1)^2 = 2$ :
$$\frac{2 + i}{1 - i} = \frac{(2 + i)(1 + i)}{2} = \frac{2 + 2i + i + i^2}{2} = \frac{2 + 3i - 1}{2} = \frac{1 + 3i}{2} = \frac{1}{2} + \frac{3}{2} i.$$
**Vérification.** $\left(\frac12 + \frac32 i\right)(1 - i) = \frac12 - \frac12 i + \frac32 i - \frac32 i^2 = \frac12 + i + \frac32 = 2 + i$. $\checkmark$

**Exemple.** $(3 - 2i)(1 + 4i) = 3 + 12i - 2i - 8i^2 = 3 + 10i + 8 = 11 + 10i$.

**Puissances.** Pour $z \in \mathbb{C}$ et $n \in \mathbb{N}$, on définit $z^0 = 1$ et $z^{n+1} = z^n \times z$. Pour $z \ne 0$ et $n \in \mathbb{N}^*$, on pose $z^{-n} = \dfrac{1}{z^n}$. Les règles de calcul usuelles restent valables :
$$z^{m+n} = z^m z^n, \qquad (z^m)^n = z^{mn}, \qquad (zw)^n = z^n w^n,$$
pour $z, w$ non nuls lorsque les exposants sont négatifs.

**Exemple résolu.** Calculons $(1 + i)^8$. On évite de développer : $(1+i)^2 = 1 + 2i + i^2 = 2i$, donc
$$(1 + i)^8 = \left((1 + i)^2\right)^4 = (2i)^4 = 16\, i^4 = 16.$$
De même $(1 + i)^4 = (2i)^2 = -4$ et $(1 + i)^6 = (1+i)^4(1+i)^2 = -4 \times 2i = -8i$.

**Remarque sur les racines carrées.** Dans $\mathbb{R}$, on écrit $\sqrt{ab} = \sqrt a \sqrt b$ pour $a, b \ge 0$ et $\sqrt{a^2} = |a|$. Dans $\mathbb{C}$, ces règles n'ont plus de sens global : il n'existe pas de « fonction racine carrée » sur $\mathbb{C}$ qui prolongerait celle de $\mathbb{R}_+$ (nous verrons que tout complexe non nul a **deux** racines carrées opposées). On n'écrit donc jamais $\sqrt{-1}$ pour désigner $i$, ni $\sqrt{z z'}$ pour un complexe.

> **Erreur classique.** $(a + ib)^2 = a^2 + b^2$ est fausse en général : le développement donne $a^2 - b^2 + 2iab$. Par exemple $(1 + i)^2 = 2i$ et non $2$. De même, $i^3 = -i$ et non $i$ ou $-1$.`,
      },
      {
        title: "3. Conjugué d'un nombre complexe",
        kind: "cours",
        body: r`**Définition.** Le **conjugué** de $z = a + ib$ ($a, b \in \mathbb{R}$) est le nombre complexe
$$\overline{z} = a - ib.$$
Dans le plan complexe, les points d'affixes $z$ et $\overline{z}$ sont symétriques par rapport à l'axe des abscisses.

**Propriétés.** Pour tous $z, w \in \mathbb{C}$ et tout $n \in \mathbb{N}$ :
$$\overline{z + w} = \overline{z} + \overline{w}, \qquad \overline{zw} = \overline{z}\,\overline{w}, \qquad \overline{z^n} = \left(\overline{z}\right)^n, \qquad \overline{\overline{z}} = z,$$
et, pour $w \ne 0$,
$$\overline{\left(\frac{z}{w}\right)} = \frac{\overline{z}}{\overline{w}}, \qquad \overline{\left(\frac{1}{w}\right)} = \frac{1}{\overline{w}}.$$

**Démonstration de $\overline{zw} = \overline{z}\,\overline{w}$.** Soient $z = a + ib$ et $w = c + id$ avec $a, b, c, d \in \mathbb{R}$. On a $zw = (ac - bd) + i(ad + bc)$, donc
$$\overline{zw} = (ac - bd) - i(ad + bc).$$
Par ailleurs,
$$\overline{z}\,\overline{w} = (a - ib)(c - id) = ac - iad - ibc + i^2 bd = (ac - bd) - i(ad + bc).$$
Les deux expressions coïncident : $\overline{zw} = \overline{z}\,\overline{w}$. La formule pour les puissances s'en déduit par récurrence sur $n$, et celle du quotient en écrivant $z = \frac{z}{w} \times w$ et en appliquant la formule du produit.

**Lien avec les parties réelle et imaginaire.** Pour $z = a + ib$ :
$$z + \overline{z} = 2a = 2\operatorname{Re}(z), \qquad z - \overline{z} = 2ib = 2i\,\operatorname{Im}(z),$$
d'où les formules, souvent utiles pour prouver qu'un nombre est réel :
$$\operatorname{Re}(z) = \frac{z + \overline{z}}{2}, \qquad \operatorname{Im}(z) = \frac{z - \overline{z}}{2i}.$$
**Théorème.** Pour $z \in \mathbb{C}$ :
$$z \in \mathbb{R} \iff \overline{z} = z, \qquad z \in i\mathbb{R} \iff \overline{z} = -z.$$
**Démonstration.** Écrivons $z = a + ib$ avec $a, b \in \mathbb{R}$. Alors $\overline{z} = z \iff a - ib = a + ib \iff -ib = ib \iff 2ib = 0 \iff b = 0 \iff z \in \mathbb{R}$. De même, $\overline{z} = -z \iff a - ib = -a - ib \iff 2a = 0 \iff a = 0 \iff z \in i\mathbb{R}$.

**Produit $z\overline{z}$.** Pour $z = a + ib$ : $z\overline{z} = (a + ib)(a - ib) = a^2 + b^2$. C'est un réel **positif ou nul**, nul si et seulement si $z = 0$. On le notera $|z|^2$ dans la section suivante.

**Exemple résolu : équation avec le conjugué.** Résolvons $2z - \overline{z} = 3 + i$ dans $\mathbb{C}$. Écrivons $z = x + iy$ avec $x, y \in \mathbb{R}$. Alors $\overline{z} = x - iy$ et
$$2z - \overline{z} = 2x + 2iy - x + iy = x + 3iy.$$
L'équation devient $x + 3iy = 3 + i$. Par unicité de la forme algébrique : $x = 3$ et $3y = 1$, soit $y = \frac13$. Donc l'unique solution est
$$z = 3 + \frac13 i.$$
**Vérification.** $2z - \overline{z} = 6 + \frac23 i - 3 + \frac13 i = 3 + i$. $\checkmark$

**Exemple.** Calculons le conjugué de $z = \dfrac{2+i}{1-i} = \frac12 + \frac32 i$ (section précédente). On lit $\overline{z} = \frac12 - \frac32 i$. Par la propriété du quotient, on obtient aussi
$$\overline{\left(\frac{2+i}{1-i}\right)} = \frac{2 - i}{1 + i} = \frac{(2-i)(1-i)}{2} = \frac{2 - 2i - i + i^2}{2} = \frac{1 - 3i}{2} = \frac12 - \frac32 i.$$
Les deux calculs concordent.

**Contre-exemple.** Le conjugué d'un carré n'est pas le carré du conjugué de l'expression initiale sans précaution : $\overline{z^2} = (\overline{z})^2$, mais en général $z^2 \ne (\overline{z})^2$. Pour $z = 1+i$ : $z^2 = 2i$ et $(\overline{z})^2 = (1-i)^2 = -2i = \overline{z^2}$, tandis que $z^2 \ne \overline{z^2}$.

> **Méthode.** Pour montrer qu'un nombre complexe $Z$ est réel, calcule $\overline{Z}$ et montre que $\overline{Z} = Z$ ; pour montrer que $Z$ est imaginaire pur, montre que $\overline{Z} = -Z$. C'est souvent bien plus rapide que de calculer partie réelle et partie imaginaire séparément.`,
      },
      {
        title: "4. Module : définition, propriétés et interprétation géométrique",
        kind: "cours",
        body: r`**Définition.** Le **module** de $z = a + ib$ ($a, b \in \mathbb{R}$) est le réel positif
$$|z| = \sqrt{a^2 + b^2} = \sqrt{z\overline{z}}.$$
La quantité sous la racine est positive ou nulle, donc $|z|$ est bien défini. Dans le plan complexe muni d'un repère orthonormé, si $M$ est le point d'affixe $z$ et $O$ l'origine, alors $|z| = OM$ (théorème de Pythagore).

**Propriétés élémentaires.** Pour tous $z, w \in \mathbb{C}$ :
- $|z| \ge 0$, et $|z| = 0 \iff z = 0$ ;
- $|-z| = |z|$ et $|\overline{z}| = |z|$ ;
- $z\overline{z} = |z|^2$ ;
- si $z \ne 0$, alors $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$ et $\left|\dfrac{1}{z}\right| = \dfrac{1}{|z|}$ ;
- $|\operatorname{Re}(z)| \le |z|$ et $|\operatorname{Im}(z)| \le |z|$ (car $a^2 \le a^2 + b^2$ et $b^2 \le a^2 + b^2$).

**Théorème (multiplicativité du module).** Pour tous $z, w \in \mathbb{C}$ :
$$|zw| = |z|\,|w|, \qquad \left|\frac{z}{w}\right| = \frac{|z|}{|w|} \quad (w \ne 0), \qquad |z^n| = |z|^n \quad (n \in \mathbb{N}).$$
**Démonstration.** Les deux membres de la première égalité sont positifs ou nuls ; il suffit donc de montrer qu'ils ont le même carré. Or
$$|zw|^2 = (zw)\overline{(zw)} = zw\,\overline{z}\,\overline{w} = (z\overline{z})(w\overline{w}) = |z|^2 |w|^2 = (|z|\,|w|)^2.$$
On conclut en prenant la racine carrée. Pour le quotient, on écrit $z = \frac{z}{w} \times w$, d'où $|z| = \left|\frac{z}{w}\right| |w|$, et il reste à diviser par $|w| \ne 0$. La formule des puissances s'obtient par récurrence. $\square$

**Conséquence très utile.** $|zw| = |z|\,|w|$ donne $|z^n| = |z|^n$, et pour $z$ de module $1$, $\overline{z} = \frac{1}{z}$ : le conjugué coïncide avec l'inverse.

**Inégalité triangulaire.** Pour tous $z, w \in \mathbb{C}$ :
$$\bigl||z| - |w|\bigr| \le |z + w| \le |z| + |w|.$$
**Démonstration.** Commençons par développer le carré du module d'une somme :
$$|z + w|^2 = (z + w)\overline{(z + w)} = (z + w)(\overline{z} + \overline{w}) = |z|^2 + |w|^2 + z\overline{w} + w\overline{z}.$$
Or $w\overline{z} = \overline{z\overline{w}}$, donc $z\overline{w} + w\overline{z} = 2\operatorname{Re}(z\overline{w})$. Comme $\operatorname{Re}(\zeta) \le |\zeta|$ pour tout complexe $\zeta$, on a $2\operatorname{Re}(z\overline{w}) \le 2|z\overline{w}| = 2|z||w|$, d'où
$$|z + w|^2 \le |z|^2 + |w|^2 + 2|z||w| = (|z| + |w|)^2.$$
Les deux membres étant positifs, on obtient $|z + w| \le |z| + |w|$. Enfin, $|z| = |(z + w) + (-w)| \le |z + w| + |w|$ donne $|z| - |w| \le |z + w|$, et en échangeant les rôles de $z$ et $w$ on obtient $|w| - |z| \le |z + w|$ ; donc $\bigl||z| - |w|\bigr| \le |z + w|$. $\square$

**Cas d'égalité.** Dans $|z + w| \le |z| + |w|$, il y a égalité si et seulement si $z\overline{w}$ est un réel positif ou nul. En particulier, si $z$ et $w$ sont non nuls, l'égalité a lieu si et seulement s'il existe $\lambda > 0$ tel que $z = \lambda w$ (les deux nombres ont la même « direction »). Gardons-le en tête : c'est ce qui explique que $|z + z'|$ soit maximal quand $z$ et $z'$ pointent du même côté.

**Exemples résolus.**
- $|3 - 4i| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = 5$.
- $\left|\dfrac{2 + i}{1 - i}\right| = \dfrac{|2 + i|}{|1 - i|} = \dfrac{\sqrt{2^2 + 1^2}}{\sqrt{1^2 + (-1)^2}} = \dfrac{\sqrt5}{\sqrt2} = \dfrac{\sqrt{10}}{2}$. On peut retrouver ce résultat avec la forme algébrique $\frac12 + \frac32 i$ : $\sqrt{\frac14 + \frac94} = \sqrt{\frac{10}{4}} = \frac{\sqrt{10}}{2}$.
- Si $z = 2i$, alors $|z^4| = |z|^4 = 2^4 = 16$ ; en effet $z^4 = (2i)^4 = 16$.
- **Majoration.** Si $|z| = 2$, alors $|z^2 + 3z - 4| \le |z|^2 + 3|z| + 4 = 4 + 6 + 4 = 14$ par l'inégalité triangulaire.
- **Module 1.** Si $|z| = 1$, alors $\overline{z} = \frac{1}{z}$ et $z + \frac{1}{z} = z + \overline{z} = 2\operatorname{Re}(z)$ est réel, de valeur absolue au plus $2$.

**Exemple avec deux modules imposés.** Soient $z, z'$ tels que $|z| = 2$ et $|z'| = 5$. Alors $3 \le |z + z'| \le 7$. Le maximum $7$ est atteint pour $z = 2$ et $z' = 5$ (même direction et même sens) ; le minimum $3$ est atteint pour $z = 2$ et $z' = -5$ (sens opposés). Ces bornes sont donc les meilleures possibles.

**Contre-exemple.** L'égalité $|z + w| = |z| + |w|$ est fausse en général : pour $z = 1$ et $w = -1$, $|z + w| = 0$ tandis que $|z| + |w| = 2$. De même, $|z^2| = z^2$ est faux pour $z = i$ : $|i^2| = 1$ alors que $i^2 = -1$.

> **Attention.** $|z|$ est un nombre réel positif, alors que $z$ est complexe. Écrire « $|1+i| = 1+i$ » n'a aucun sens : $|1+i| = \sqrt2$.`,
      },
      {
        title: "5. Équations du premier degré, systèmes et équations avec le conjugué",
        kind: "cours",
        body: r`**Équation du premier degré.** Soient $a, b \in \mathbb{C}$ avec $a \ne 0$. L'équation $az + b = 0$ admet l'unique solution
$$z = -\frac{b}{a},$$
car $az + b = 0 \iff az = -b \iff z = -\frac{b}{a}$ en multipliant par $a^{-1}$, qui existe puisque $a \ne 0$.

**Exemple résolu.** Résolvons $3z + (1 - i) = (2 + i)z$. En regroupant les termes en $z$ :
$$3z - (2 + i)z = -(1 - i) \iff (1 - i)z = -1 + i \iff (1 - i)z = -(1 - i).$$
Comme $1 - i \ne 0$, on divise par $1 - i$ et on obtient $z = -1$. **Vérification** : $3(-1) + (1 - i) = -2 - i$ et $(2 + i)(-1) = -2 - i$. $\checkmark$

**Principe pour les équations mêlant $z$ et $\overline{z}$.** Écrire $z = x + iy$ avec $x, y \in \mathbb{R}$, développer, puis utiliser l'unicité de la forme algébrique : une égalité $Z = Z'$ donne **deux** équations réelles, $\operatorname{Re}(Z) = \operatorname{Re}(Z')$ et $\operatorname{Im}(Z) = \operatorname{Im}(Z')$. On résout le système réel obtenu, puis on conclut sur $z$.

**Exemple résolu.** Résolvons $z + 2i\overline{z} = 3 + 3i$. Posons $z = x + iy$ avec $x, y \in \mathbb{R}$, donc $\overline{z} = x - iy$. Alors
$$2i\overline{z} = 2i(x - iy) = 2ix - 2i^2 y = 2y + 2ix,$$
d'où
$$z + 2i\overline{z} = (x + 2y) + i(y + 2x).$$
L'équation équivaut donc au système
$$\begin{cases} x + 2y = 3, \\ 2x + y = 3. \end{cases}$$
En soustrayant la première de la seconde : $x - y = 0$, donc $x = y$ ; en reportant, $3x = 3$, d'où $x = y = 1$. L'unique solution est $z = 1 + i$.
**Vérification.** $\overline{z} = 1 - i$, $2i\overline{z} = 2i(1 - i) = 2i + 2 = 2 + 2i$, et $z + 2i\overline{z} = (1+i) + (2+2i) = 3 + 3i$. $\checkmark$

**Systèmes linéaires.** La résolution par combinaisons ou substitution fonctionne comme dans $\mathbb{R}$, car $\mathbb{C}$ est un corps. Soit le système
$$\begin{cases} 2z + w = 3 - i, \\ z - w = 1 + i. \end{cases}$$
En additionnant les deux équations : $3z = 4$, donc $z = \frac43$. La seconde donne $w = z - 1 - i = \frac43 - 1 - i = \frac13 - i$. **Vérification** : $2z + w = \frac83 + \frac13 - i = 3 - i$. $\checkmark$ L'unique solution est le couple $\left(\frac43 \,;\, \frac13 - i\right)$.

**Équation qui se ramène à une équation réelle.** On peut aussi prendre le conjugué de l'équation pour obtenir une seconde équation. Exemple : résolvons $z + 2\overline{z} = 3 + 2i$. En conjuguant membre à membre (le conjugué de $3 + 2i$ est $3 - 2i$) :
$$\overline{z} + 2z = 3 - 2i.$$
On a donc le système $\begin{cases} z + 2\overline{z} = 3 + 2i \\ 2z + \overline{z} = 3 - 2i \end{cases}$. En multipliant la première par $2$ et en retranchant la seconde : $3\overline{z} = 2(3 + 2i) - (3 - 2i) = 3 + 6i$, d'où $\overline{z} = 1 + 2i$ et $z = 1 - 2i$. **Vérification** : $z + 2\overline{z} = (1 - 2i) + 2(1 + 2i) = 3 + 2i$. $\checkmark$

**Remarque importante.** Une équation mêlant $z$ et $\overline{z}$ peut avoir une seule solution, aucune solution, ou une infinité de solutions. Par exemple,
$$(1 + i)z + (1 - i)\overline{z} = 2.$$
Avec $z = x + iy$ : $(1+i)(x+iy) = (x - y) + i(x + y)$ et $(1-i)(x-iy) = (x - y) - i(x + y)$. La somme vaut $2(x - y)$, qui est réel ; l'équation équivaut à $x - y = 1$. L'ensemble des solutions est donc une droite du plan complexe : $z = (y + 1) + iy$ avec $y \in \mathbb{R}$ (par exemple $z = 1$ ou $z = 2 + i$).

**Piège.** En élevant une équation au carré ou en multipliant par une expression qui peut s'annuler, on peut introduire des **solutions parasites**. La méthode $z = x + iy$ suivie de la séparation parties réelle et imaginaire est une méthode par équivalences : elle ne crée pas de fausse solution, à condition de vérifier à la fin que $x$ et $y$ sont bien réels.`,
      },
      {
        title: "6. Équations du second degré à coefficients réels",
        kind: "cours",
        body: r`Soient $a, b, c$ trois **réels** avec $a \ne 0$. On considère l'équation $az^2 + bz + c = 0$ d'inconnue $z \in \mathbb{C}$, et on pose
$$\Delta = b^2 - 4ac.$$

**Théorème (résolution dans $\mathbb{C}$).**
- Si $\Delta > 0$, l'équation admet deux solutions réelles distinctes $\dfrac{-b - \sqrt{\Delta}}{2a}$ et $\dfrac{-b + \sqrt{\Delta}}{2a}$.
- Si $\Delta = 0$, l'équation admet une solution réelle double $z_0 = -\dfrac{b}{2a}$.
- Si $\Delta < 0$, l'équation admet deux solutions **complexes conjuguées**, non réelles :
$$z_1 = \frac{-b - i\sqrt{-\Delta}}{2a}, \qquad z_2 = \frac{-b + i\sqrt{-\Delta}}{2a} = \overline{z_1}.$$

**Démonstration.** La forme canonique, valable dans $\mathbb{C}$ puisque $a \ne 0$, donne
$$az^2 + bz + c = a\left[\left(z + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].$$
Comme $a \ne 0$, l'équation équivaut à
$$\left(z + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}.$$
- Si $\Delta = 0$, cela s'écrit $\left(z + \frac{b}{2a}\right)^2 = 0$, donc $z = -\frac{b}{2a}$.
- Si $\Delta > 0$, posons $\omega = \frac{\sqrt\Delta}{2a}$. Alors
$$\left(z + \frac{b}{2a}\right)^2 - \omega^2 = 0 \iff \left(z + \frac{b}{2a} - \omega\right)\left(z + \frac{b}{2a} + \omega\right) = 0,$$
d'où les deux solutions $z = -\frac{b}{2a} \pm \frac{\sqrt\Delta}{2a} = \frac{-b \pm \sqrt\Delta}{2a}$.
- Si $\Delta < 0$, alors $-\Delta > 0$ et $i\sqrt{-\Delta}$ a pour carré $(i)^2(-\Delta) = \Delta$. Posons $\omega = \frac{i\sqrt{-\Delta}}{2a}$. Alors $\omega^2 = \frac{\Delta}{4a^2}$ et la même factorisation donne
$$z = -\frac{b}{2a} \pm \frac{i\sqrt{-\Delta}}{2a} = \frac{-b \pm i\sqrt{-\Delta}}{2a}.$$
Les deux solutions sont distinctes car $\sqrt{-\Delta} > 0$ et non réelles car $i\sqrt{-\Delta}$ n'est pas réel ; elles sont conjuguées l'une de l'autre. Dans les trois cas, les formules avec $\pm$ décrivent le même ensemble de solutions que $a$ soit positif ou négatif. $\square$

**Somme et produit des racines.** Lorsque $\Delta \ge 0$, ou lorsque $\Delta < 0$ avec $z_1, z_2$ comme ci-dessus, on a dans tous les cas
$$z_1 + z_2 = -\frac{b}{a}, \qquad z_1 z_2 = \frac{c}{a},$$
et le trinôme se factorise :
$$az^2 + bz + c = a(z - z_1)(z - z_2) \qquad \text{pour tout } z \in \mathbb{C}.$$
**Démonstration.** En développant $a(z - z_1)(z - z_2) = a\left[z^2 - (z_1 + z_2)z + z_1z_2\right]$, on retrouve $az^2 + bz + c$ dès que $z_1 + z_2 = -\frac{b}{a}$ et $z_1z_2 = \frac{c}{a}$. Vérifions ces relations pour $\Delta < 0$ : d'une part
$$z_1 + z_2 = \frac{-b - i\sqrt{-\Delta} - b + i\sqrt{-\Delta}}{2a} = -\frac{b}{a},$$
d'autre part
$$z_1z_2 = \frac{(-b)^2 - \left(i\sqrt{-\Delta}\right)^2}{4a^2} = \frac{b^2 + (-\Delta)}{4a^2} = \frac{b^2 - (b^2 - 4ac)}{4a^2} = \frac{c}{a}.$$
Les formules sont aussi vraies lorsque $\Delta = 0$ (racine double). $\square$

**Astuce de contrôle.** Une fois deux solutions $z_1, z_2$ trouvées, on vérifie en deux secondes que $z_1 + z_2 = -\frac{b}{a}$ et $z_1z_2 = \frac{c}{a}$ : si l'une des deux égalités échoue, il y a une erreur de calcul.

**Exemple résolu.** Résolvons $2z^2 - 2z + 5 = 0$. On a $\Delta = (-2)^2 - 4 \times 2 \times 5 = 4 - 40 = -36 < 0$. Donc
$$z = \frac{2 \pm i\sqrt{36}}{4} = \frac{2 \pm 6i}{4} = \frac{1 \pm 3i}{2}.$$
Les solutions sont $z_1 = \frac12 + \frac32 i$ et $z_2 = \frac12 - \frac32 i$. Contrôle : $z_1 + z_2 = 1 = -\frac{-2}{2}$ et $z_1z_2 = \frac{1 + 9}{4} = \frac52 = \frac{c}{a}$. La factorisation est $2z^2 - 2z + 5 = 2\left(z - \frac12 - \frac32 i\right)\left(z - \frac12 + \frac32 i\right)$.

**Exemple résolu.** $z^2 + z + 1 = 0$ : $\Delta = 1 - 4 = -3 < 0$, donc
$$z_1 = \frac{-1 - i\sqrt3}{2}, \qquad z_2 = \frac{-1 + i\sqrt3}{2} = \overline{z_1}.$$
Contrôle : $z_1 + z_2 = -1$ et $z_1z_2 = \frac{(-1)^2 + 3}{4} = 1$. Les deux racines sont de module $1$ : on les reverra au chapitre suivant sous le nom de racines cubiques de l'unité.

**Exemple.** $z^2 - 4z + 9 = 0$ : $\Delta = 16 - 36 = -20 < 0$, d'où $z = \frac{4 \pm 2i\sqrt5}{2} = 2 \pm i\sqrt5$. Contrôle : somme $4$, produit $4 + 5 = 9$.

**Exemples avec $\Delta \ge 0$.** $z^2 - 5z + 6 = 0$ : $\Delta = 25 - 24 = 1$, racines $\frac{5 \pm 1}{2}$, soit $2$ et $3$. $z^2 - 6z + 9 = 0$ : $\Delta = 0$, racine double $3$ ; on reconnaît $(z - 3)^2$.

**Cas particuliers.** Si $b = 0$, l'équation $az^2 + c = 0$ s'écrit $z^2 = -\frac{c}{a}$ : si $-\frac{c}{a} > 0$ on obtient $z = \pm\sqrt{-\frac{c}{a}}$ ; si $-\frac{c}{a} < 0$ on obtient $z = \pm i\sqrt{\frac{c}{a}}$. Si $c = 0$, l'équation $z(az + b) = 0$ a pour solutions $0$ et $-\frac{b}{a}$ : **ne jamais diviser par $z$**, ce qui perdrait la solution $0$.

**Contre-exemple.** Dire « $z^2 + 1 = 0$ n'a pas de solution » est faux dans $\mathbb{C}$ : les solutions sont $i$ et $-i$. En revanche, l'affirmation « $z^2 + 1 > 0$ pour tout $z \in \mathbb{C}$ » n'a aucun sens, car on ne compare pas les complexes.

> **Remarque.** Lorsque les coefficients sont réels, les racines non réelles vont **par paires conjuguées**. C'est faux pour une équation à coefficients complexes : par exemple $z^2 - 2iz - 1 = 0$, soit $(z - i)^2 = 0$, a pour racine double $i$, et $\overline{i} = -i$ n'est pas racine.`,
      },
      {
        title: "7. Racines carrées d'un nombre complexe",
        kind: "cours",
        body: r`**Définition.** Soit $\alpha \in \mathbb{C}$. On appelle **racine carrée** de $\alpha$ tout nombre complexe $z$ tel que $z^2 = \alpha$.

**Théorème (nombre de racines carrées).**
- Si $\alpha = 0$, l'équation $z^2 = 0$ admet l'unique solution $z = 0$.
- Si $\alpha \ne 0$, l'équation $z^2 = \alpha$ admet exactement **deux** solutions, opposées l'une de l'autre.

**Démonstration.** L'équation $z^2 = 0$ équivaut à $z \times z = 0$, donc $z = 0$ (dans un corps, un produit est nul si et seulement si l'un des facteurs est nul). Supposons ensuite $\alpha \ne 0$ et qu'il existe au moins une racine $z_0$ (l'existence sera établie par la méthode ci-dessous). Alors, pour tout $z \in \mathbb{C}$,
$$z^2 = \alpha = z_0^2 \iff z^2 - z_0^2 = 0 \iff (z - z_0)(z + z_0) = 0 \iff z = z_0 \text{ ou } z = -z_0.$$
Comme $z_0 \ne 0$, les deux nombres $z_0$ et $-z_0$ sont distincts : il y a au plus deux racines, et dès qu'il y en a une, il y en a exactement deux, opposées. $\square$

**Méthode algébrique de détermination.** Soit $\alpha = a + ib$ avec $a, b \in \mathbb{R}$ et $\alpha \ne 0$. Cherchons $z = x + iy$ ($x, y \in \mathbb{R}$) tel que $z^2 = \alpha$. Or
$$z^2 = (x^2 - y^2) + 2ixy,$$
donc $z^2 = \alpha$ équivaut à
$$\begin{cases} x^2 - y^2 = a, \\ 2xy = b. \end{cases}$$
En prenant le module : $|z|^2 = |z^2| = |\alpha|$, c'est-à-dire
$$x^2 + y^2 = \sqrt{a^2 + b^2} = |\alpha|.$$
En additionnant et en retranchant les deux premières relations, on obtient
$$x^2 = \frac{|\alpha| + a}{2}, \qquad y^2 = \frac{|\alpha| - a}{2}.$$
Les membres de droite sont strictement positifs (car $|\alpha| > |a|$ lorsque $\alpha \ne 0$ : en effet $|\alpha|^2 - a^2 = b^2$, et si $b = 0$ alors $a \ne 0$ et $|\alpha| = |a|$ ; on traite ce cas directement). Le choix de $x$ se fait au signe près : $x = \pm\sqrt{\frac{|\alpha| + a}{2}}$ ; puis l'équation $2xy = b$ impose le signe de $y$ :
- si $b > 0$, $x$ et $y$ ont le **même signe** ;
- si $b < 0$, $x$ et $y$ ont des **signes opposés** ;
- si $b = 0$, alors $\alpha = a$ est réel : si $a > 0$, les racines sont $\pm\sqrt a$ ; si $a < 0$, les racines sont $\pm i\sqrt{-a}$.

**Exemple résolu : racines carrées de $3 + 4i$.** Ici $a = 3$, $b = 4$ et $|\alpha| = \sqrt{9 + 16} = 5$. Donc
$$x^2 = \frac{5 + 3}{2} = 4, \qquad y^2 = \frac{5 - 3}{2} = 1.$$
Ainsi $x = \pm 2$ et $y = \pm 1$. Comme $b = 4 > 0$, $x$ et $y$ ont le même signe : les deux racines carrées de $3 + 4i$ sont
$$z = 2 + i \quad \text{et} \quad z = -2 - i.$$
**Vérification.** $(2 + i)^2 = 4 + 4i + i^2 = 3 + 4i$. $\checkmark$ Les deux autres choix $(2 - i)$ et $(-2 + i)$ donnent $(2 - i)^2 = 3 - 4i \ne 3 + 4i$.

**Exemple résolu : racines carrées de $-5 + 12i$.** Ici $|\alpha| = \sqrt{25 + 144} = 13$, donc
$$x^2 = \frac{13 + (-5)}{2} = 4, \qquad y^2 = \frac{13 - (-5)}{2} = 9.$$
Comme $b = 12 > 0$, $x$ et $y$ ont le même signe : les racines sont $2 + 3i$ et $-2 - 3i$. **Vérification** : $(2 + 3i)^2 = 4 + 12i + 9i^2 = -5 + 12i$. $\checkmark$

**Exemple résolu : racines carrées de $i$.** Ici $a = 0$, $b = 1$, $|\alpha| = 1$, donc $x^2 = y^2 = \frac12$, d'où $x = \pm\frac{\sqrt2}{2}$ et $y = \pm\frac{\sqrt2}{2}$ avec le même signe (car $b = 1 > 0$). Les racines carrées de $i$ sont
$$\frac{\sqrt2}{2} + i\frac{\sqrt2}{2} \quad \text{et} \quad -\frac{\sqrt2}{2} - i\frac{\sqrt2}{2}.$$
En effet $\left(\frac{\sqrt2}{2}(1 + i)\right)^2 = \frac12(1 + 2i + i^2) = i$. $\checkmark$

**Exemple résolu : racines carrées de $1 - i\sqrt3$.** Ici $a = 1$, $b = -\sqrt3$, $|\alpha| = \sqrt{1 + 3} = 2$, donc
$$x^2 = \frac{2 + 1}{2} = \frac32, \qquad y^2 = \frac{2 - 1}{2} = \frac12.$$
Comme $b < 0$, $x$ et $y$ sont de signes opposés. Avec $x = \frac{\sqrt6}{2}$ et $y = -\frac{\sqrt2}{2}$ : $z = \frac{\sqrt6 - i\sqrt2}{2}$. **Vérification** : $x^2 - y^2 = \frac32 - \frac12 = 1$ et $2xy = 2 \cdot \frac{\sqrt6}{2} \cdot \left(-\frac{\sqrt2}{2}\right) = -\frac{\sqrt{12}}{2} = -\sqrt3$. $\checkmark$ Les racines sont $\pm\frac{\sqrt6 - i\sqrt2}{2}$.

**Exemple : racines carrées de $-2i$.** $a = 0$, $b = -2$, $|\alpha| = 2$, donc $x^2 = y^2 = 1$ avec des signes opposés : $\pm(1 - i)$. Vérification : $(1 - i)^2 = 1 - 2i + i^2 = -2i$. $\checkmark$

**Cas des réels.** Pour $\alpha = 4$ : racines $\pm 2$. Pour $\alpha = -9$ : racines $\pm 3i$. Pour $\alpha = 0$ : racine unique $0$.

> **Erreur classique.** Ne pas oublier la condition sur le signe de $2xy$ : dans le cas $3 + 4i$, les quatre combinaisons $(\pm 2, \pm 1)$ sont candidates pour $x^2 = 4$ et $y^2 = 1$, mais seules $(2, 1)$ et $(-2, -1)$ conviennent. Et ne pas confondre $x^2 + y^2$ avec $|\alpha|^2$ : on a $x^2 + y^2 = |\alpha|$, pas $|\alpha|^2$.`,
      },
      {
        title: "8. Équations du second degré à coefficients complexes",
        kind: "cours",
        body: r`On revient au cas général : $a, b, c \in \mathbb{C}$ avec $a \ne 0$, et l'équation $az^2 + bz + c = 0$. Le discriminant est désormais un **nombre complexe** :
$$\Delta = b^2 - 4ac \in \mathbb{C}.$$

**Théorème (résolution dans $\mathbb{C}$).** Soit $\delta$ une racine carrée de $\Delta$ (c'est-à-dire $\delta^2 = \Delta$ ; un tel $\delta$ existe d'après la section précédente, et $\delta = 0$ si $\Delta = 0$). Alors les solutions de $az^2 + bz + c = 0$ sont
$$z_1 = \frac{-b - \delta}{2a}, \qquad z_2 = \frac{-b + \delta}{2a}.$$
Si $\Delta \ne 0$, il y a exactement deux solutions distinctes ; si $\Delta = 0$, il y a une solution double $z_0 = -\dfrac{b}{2a}$.

**Démonstration.** La forme canonique reste valable dans $\mathbb{C}$ :
$$az^2 + bz + c = a\left[\left(z + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].$$
Puisque $a \ne 0$, l'équation équivaut à
$$\left(z + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2} = \left(\frac{\delta}{2a}\right)^2,$$
car $\left(\frac{\delta}{2a}\right)^2 = \frac{\delta^2}{4a^2} = \frac{\Delta}{4a^2}$. En posant $u = z + \frac{b}{2a} - \frac{\delta}{2a}$ et $v = z + \frac{b}{2a} + \frac{\delta}{2a}$, l'équation s'écrit $u v = 0$, donc $z = \frac{-b + \delta}{2a}$ ou $z = \frac{-b - \delta}{2a}$. $\square$

**Somme, produit et factorisation.** Avec les notations du théorème (en comptant deux fois la racine double si $\Delta = 0$) :
$$z_1 + z_2 = -\frac{b}{a}, \qquad z_1z_2 = \frac{c}{a}, \qquad az^2 + bz + c = a(z - z_1)(z - z_2).$$
**Démonstration.** On développe $a(z - z_1)(z - z_2)$ ou on calcule directement :
$$z_1 + z_2 = \frac{-2b}{2a} = -\frac{b}{a}, \qquad z_1z_2 = \frac{(-b)^2 - \delta^2}{4a^2} = \frac{b^2 - \Delta}{4a^2} = \frac{4ac}{4a^2} = \frac{c}{a}.$$
$\square$

**Exemple résolu.** Résolvons $z^2 - (3 + i)z + (2 + 2i) = 0$. On a
$$\Delta = (3 + i)^2 - 4(2 + 2i) = (9 + 6i + i^2) - 8 - 8i = (8 + 6i) - 8 - 8i = -2i.$$
Cherchons une racine carrée $\delta$ de $-2i$ : avec $a = 0$, $b = -2$, $|\Delta| = 2$, on obtient $x^2 = y^2 = 1$ avec des signes opposés, donc $\delta = 1 - i$ convient (vérification : $(1 - i)^2 = 1 - 2i + i^2 = -2i$). Les solutions sont
$$z = \frac{(3 + i) \pm (1 - i)}{2}.$$
Ainsi $z_1 = \frac{3 + i + 1 - i}{2} = \frac42 = 2$ et $z_2 = \frac{3 + i - 1 + i}{2} = \frac{2 + 2i}{2} = 1 + i$. **Contrôle** : $z_1 + z_2 = 3 + i = -\frac{b}{a}$ et $z_1z_2 = 2(1 + i) = 2 + 2i = \frac{c}{a}$. $\checkmark$ On peut donc factoriser :
$$z^2 - (3 + i)z + 2 + 2i = (z - 2)(z - 1 - i).$$

**Exemple résolu : racine double.** Résolvons $z^2 - 2(1 + i)z + 2i = 0$. On a $\Delta = 4(1 + i)^2 - 8i = 4(2i) - 8i = 0$. L'unique solution est la racine double
$$z_0 = \frac{2(1 + i)}{2} = 1 + i.$$
En effet, $z^2 - 2(1+i)z + 2i = (z - 1 - i)^2$ : on vérifie que $(1+i)^2 = 2i$.

**Remarque sur le choix de $\delta$.** Choisir l'autre racine carrée $-\delta$ échange simplement $z_1$ et $z_2$ : l'ensemble des solutions ne dépend pas du choix.

**Équations de degré supérieur.** Une équation comme $z^3 = 1$ ou $z^4 + z^2 + 1 = 0$ se traite par **factorisation** ou **changement de variable**. Donnons deux exemples.
- $z^4 - 1 = (z^2 - 1)(z^2 + 1) = (z - 1)(z + 1)(z - i)(z + i)$, donc les solutions de $z^4 = 1$ sont $1, -1, i, -i$.
- $z^4 + z^2 + 1 = 0$ : en posant $t = z^2$, on obtient $t^2 + t + 1 = 0$, de racines $t = \frac{-1 \pm i\sqrt3}{2}$ (section 6). On résout ensuite $z^2 = t$ par la méthode des racines carrées. (Plus intelligent : $z^4 + z^2 + 1 = \frac{z^6 - 1}{z^2 - 1}$ pour $z^2 \ne 1$, donc les solutions sont les racines sixièmes de l'unité autres que $\pm 1$ : ce sera un joli exercice du chapitre suivant.)

**Théorème (nombre de racines d'un polynôme, admis).** Un polynôme de degré $n \ge 1$ à coefficients complexes admet au plus $n$ racines distinctes dans $\mathbb{C}$. En particulier, si un trinôme $az^2 + bz + c$ s'annule en trois complexes distincts, alors $a = b = c = 0$.

> **Erreur classique.** Oublier que, pour des coefficients **complexes**, $\delta$ est un complexe et non « $\sqrt{\Delta}$ avec $\Delta$ réel ». Il faut d'abord calculer $\Delta$, puis chercher explicitement une racine carrée $\delta = x + iy$ de $\Delta$ par la méthode de la section 7. De plus, les racines ne sont plus nécessairement conjuguées deux à deux.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Croire que $\operatorname{Im}(z)$ contient $i$.** Pour $z = 3 - 4i$, $\operatorname{Re}(z) = 3$ et $\operatorname{Im}(z) = -4$ : la partie imaginaire est un réel. Écrire $\operatorname{Im}(z) = -4i$ est faux.
- **Confondre conjugué et opposé.** Le conjugué de $2 + 3i$ est $2 - 3i$ (symétrie par rapport à l'axe réel) ; son opposé est $-2 - 3i$. Le conjugué de $z = a + ib$ n'est pas $-z$.
- **Se tromper sur le critère « réel » ou « imaginaire pur ».** $z \in \mathbb{R} \iff \overline{z} = z$ ; $z \in i\mathbb{R} \iff \overline{z} = -z$. Pour $z = 2 - 3i$, $z + \overline{z} = 4 \in \mathbb{R}$ et $z - \overline{z} = -6i \in i\mathbb{R}$.
- **Confondre $z^2$ et $|z|^2$.** $|z|^2 = z\overline{z} = a^2 + b^2$, tandis que $z^2 = (a^2 - b^2) + 2iab$. Pour $z = 1 + i$ : $|z|^2 = 2$ mais $z^2 = 2i$.
- **Développer $(a + ib)^2 = a^2 + b^2$.** C'est faux : $(a + ib)^2 = a^2 - b^2 + 2iab$. Pour $a = b = 1$, on obtient $2i$ et non $2$.
- **Multiplier par le mauvais conjugué dans un quotient.** Pour écrire $\frac{a + ib}{c + id}$ sous forme algébrique, on multiplie par $c - id$, pas par $c + id$ : c'est le conjugué du **dénominateur**.
- **Oublier le facteur $a$ dans la factorisation.** $2z^2 - 2z + 5 = 2\left(z - \frac12 - \frac32 i\right)\left(z - \frac12 + \frac32 i\right)$, et non $\left(z - \frac12 - \frac32 i\right)\left(z - \frac12 + \frac32 i\right)$.
- **Écrire $\sqrt{\Delta}$ avec $\Delta < 0$.** Dans $\mathbb{R}$, $\sqrt{-36}$ n'existe pas. Dans $\mathbb{C}$, on écrit $i\sqrt{36} = 6i$ et les racines de $2z^2 - 2z + 5 = 0$ sont $\frac{1 \pm 3i}{2}$.
- **Se tromper de signe quand $a < 0$ dans les formules du second degré.** Les deux formules $\frac{-b \pm i\sqrt{-\Delta}}{2a}$ donnent le même ensemble de solutions que $a > 0$ ou $a < 0$, car le $\pm$ absorbe le signe de $a$ ; en cas de doute, on divise d'abord par $a$ pour travailler avec un coefficient dominant égal à $1$.
- **Oublier les deux racines d'une équation $z^2 = \alpha$.** Pour $\alpha \ne 0$, il y a toujours deux racines opposées : $z^2 = 3 + 4i \iff z = 2 + i$ ou $z = -2 - i$.
- **Choisir n'importe quel signe pour $x$ et $y$ dans les racines carrées.** Avec $x^2 = \frac{|\alpha| + a}{2}$ et $y^2 = \frac{|\alpha| - a}{2}$, il faut imposer le signe de $xy$ : celui de $b$ (si $b \ne 0$). Sur $3 + 4i$, $(2 - i)^2 = 3 - 4i$ ne convient pas.
- **Confondre $x^2 + y^2$ et $|\alpha|^2$.** Dans la recherche des racines carrées de $\alpha = a + ib$, on a $x^2 + y^2 = |\alpha| = \sqrt{a^2 + b^2}$, pas $a^2 + b^2$.
- **Comparer des complexes.** Les inégalités $z < z'$, $z \ge 0$ n'ont pas de sens dans $\mathbb{C}$ ; seuls les **modules** et les parties réelles ou imaginaires se comparent.
- **Croire que les racines d'une équation à coefficients complexes sont conjuguées.** Ce n'est vrai que lorsque les coefficients sont **réels**. Pour $z^2 - 2iz - 1 = 0$, la racine double est $i$, et $-i$ n'est pas racine.
- **Inverser le sens de l'inégalité triangulaire.** On a $|z + w| \le |z| + |w|$, et non $|z + w| \ge |z| + |w|$ ; le cas d'égalité est celui où $z$ et $w$ « pointent dans le même sens » (ou l'un est nul).
- **Écrire $|z|^2 = z^2$.** Faux pour $z = i$ : $|i|^2 = 1$ et $i^2 = -1$.

> **Réflexe.** Avant de conclure, demander : « mon résultat est-il sous forme algébrique $a + ib$ avec $a, b$ réels ? », « ai-je bien traité les deux signes $\pm$ ? », « ai-je vérifié somme et produit des racines ? ».`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous dépassent le cadre strict du programme de mathématiques expertes : ils ne sont pas exigibles tels quels, mais ils sont classiques dans les devoirs des grands lycées et préparent le chapitre suivant. Ils sont signalés comme **hors programme strict**.

**A. Construction rigoureuse de $\mathbb{C}$.** Le cours admet l'existence de $\mathbb{C}$. On peut la construire « à la main » à partir de $\mathbb{R}^2$ : on munit l'ensemble des couples $(a, b) \in \mathbb{R}^2$ des opérations
$$(a, b) + (c, d) = (a + c, b + d), \qquad (a, b) \times (c, d) = (ac - bd, ad + bc).$$
On vérifie la commutativité, l'associativité, la distributivité, l'élément neutre $(1, 0)$ et l'inverse $(a, b)^{-1} = \left(\frac{a}{a^2+b^2}, \frac{-b}{a^2+b^2}\right)$ pour $(a, b) \ne (0, 0)$ : on dit que $(\mathbb{R}^2, +, \times)$ est un corps. L'application $a \mapsto (a, 0)$ identifie $\mathbb{R}$ à une partie de cet ensemble, et en notant $i = (0, 1)$ on obtient $i^2 = (-1, 0) = -1$ et
$$(a, b) = (a, 0) + (0, 1)\times(b, 0) = a + ib.$$
L'unicité de la forme algébrique est alors immédiate : $(a, b) = (a', b')$ signifie $a = a'$ et $b = b'$. Une autre construction, encore plus abstraite, est le quotient $\mathbb{R}[X]/(X^2 + 1)$ : on calcule avec des polynômes en $X$ en remplaçant $X^2$ par $-1$, et $i$ est la classe de $X$. On note enfin que $\mathbb{C}$ ne peut être ordonné : la démonstration par l'absurde du cours (si $i \ge 0$ ou $i \le 0$) montre qu'aucun ordre total n'est compatible avec les opérations.

**B. Parties réelle et imaginaire : identités fines.** Pour $z$ et $w$ complexes :
$$\operatorname{Re}(z + w) = \operatorname{Re}(z) + \operatorname{Re}(w), \qquad \operatorname{Im}(z + w) = \operatorname{Im}(z) + \operatorname{Im}(w),$$
$$\operatorname{Re}(iz) = -\operatorname{Im}(z), \qquad \operatorname{Im}(iz) = \operatorname{Re}(z),$$
$$\operatorname{Re}(zw) = \operatorname{Re}(z)\operatorname{Re}(w) - \operatorname{Im}(z)\operatorname{Im}(w), \qquad \operatorname{Im}(zw) = \operatorname{Re}(z)\operatorname{Im}(w) + \operatorname{Im}(z)\operatorname{Re}(w).$$
Les deux dernières formules ne sont rien d'autre que les formules d'addition pour le cosinus et le sinus, que l'on reverra avec la forme trigonométrique. De même, si $z \in \mathbb{C}$, alors $z + \overline{z} \in \mathbb{R}$ et $z - \overline{z} \in i\mathbb{R}$, et $z$ s'écrit de façon unique
$$z = \underbrace{\frac{z + \overline{z}}{2}}_{\in \mathbb{R}} + \underbrace{\frac{z - \overline{z}}{2}}_{\in i\mathbb{R}}.$$
**Exemple résolu : racines de $\overline{z} = z^2$.** Cherchons tous les complexes $z$ tels que $\overline{z} = z^2$. Écrivons $z = a + ib$ avec $a, b \in \mathbb{R}$. Alors $z^2 = (a^2 - b^2) + 2iab$ et $\overline{z} = a - ib$, d'où le système
$$\begin{cases} a^2 - b^2 = a, \\ 2ab = -b. \end{cases}$$
La seconde équation donne $b(2a + 1) = 0$.
- Si $b = 0$, alors $a^2 = a$, donc $a = 0$ ou $a = 1$ : solutions $z = 0$ et $z = 1$.
- Si $a = -\frac12$, alors $\frac14 - b^2 = -\frac12$, donc $b^2 = \frac34$, $b = \pm\frac{\sqrt3}{2}$ : solutions $z = -\frac12 \pm i\frac{\sqrt3}{2}$.
Au total, les solutions sont $0$, $1$, $j = -\frac12 + i\frac{\sqrt3}{2}$ et $\overline{j} = -\frac12 - i\frac{\sqrt3}{2}$. On vérifie que $j^2 = -\frac12 - i\frac{\sqrt3}{2} = \overline{j}$, que $j^3 = j \cdot \overline{j} = |j|^2 = 1$ et que $1 + j + j^2 = 1 + j + \overline{j} = 1 + 2\operatorname{Re}(j) = 1 - 1 = 0$.

**C. Module : identités remarquables.** En développant $|z + w|^2$ et $|z - w|^2$, on obtient l'**identité du parallélogramme** :
$$|z + w|^2 + |z - w|^2 = 2\left(|z|^2 + |w|^2\right), \qquad |z + w|^2 - |z - w|^2 = 4\operatorname{Re}(z\overline{w}).$$
Démonstration : $|z \pm w|^2 = |z|^2 + |w|^2 \pm 2\operatorname{Re}(z\overline{w})$, puis on additionne ou on retranche. On en déduit aussi l'encadrement fin de l'inégalité triangulaire :
$$\bigl||z| - |w|\bigr| \le |z + w| \le |z| + |w|.$$
Le cas d'égalité $|z + w| = |z| + |w|$ a été étudié dans le cours : $z\overline{w} \in \mathbb{R}_+$, ce qui équivaut, si $z$ et $w$ sont non nuls, à l'existence de $\lambda > 0$ tel que $z = \lambda w$. Enfin, pour tout $n \ge 1$,
$$|z^n| = |z|^n, \qquad \left|\frac{z}{w}\right| = \frac{|z|}{|w|} \quad (w \ne 0), \qquad \overline{z} = \frac{|z|^2}{z} \quad (z \ne 0).$$

**D. Binôme de Newton et coefficients binomiaux.** Pour $n \in \mathbb{N}$, on appelle **coefficient binomial** le nombre
$$\binom{n}{k} = \frac{n!}{k!\,(n - k)!}, \qquad 0 \le k \le n, \quad n! = 1 \times 2 \times \cdots \times n \text{ (avec } 0! = 1\text{)}.$$
Propriétés, valables pour $1 \le k \le n - 1$ : $\binom{n}{k} = \binom{n}{n-k}$ (symétrie), $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$ (formule de Pascal), $\sum_{k=0}^n \binom{n}{k} = 2^n$. La relation de Pascal traduit la construction du triangle de Pascal : chaque coefficient est la somme des deux coefficients situés juste au-dessus de lui.
**Théorème (formule du binôme de Newton).** Pour tous $z, w \in \mathbb{C}$ (ou dans tout anneau où $z$ et $w$ commutent) et tout $n \in \mathbb{N}$ :
$$(z + w)^n = \sum_{k=0}^{n} \binom{n}{k} z^k w^{n-k}.$$
**Démonstration par récurrence.** Pour $n = 0$, les deux membres valent $1$. Supposons la formule vraie au rang $n$. Alors
$$(z + w)^{n+1} = (z + w)\sum_{k=0}^n \binom{n}{k} z^k w^{n-k} = \sum_{k=0}^n \binom{n}{k} z^{k+1} w^{n-k} + \sum_{k=0}^n \binom{n}{k} z^k w^{n+1-k}.$$
Dans la première somme, posons $j = k + 1$ : elle devient $\sum_{j=1}^{n+1} \binom{n}{j-1} z^j w^{n+1-j}$. En regroupant avec la seconde et en utilisant la relation de Pascal, le coefficient de $z^j w^{n+1-j}$ vaut $\binom{n}{j-1} + \binom{n}{j} = \binom{n+1}{j}$ pour $1 \le j \le n$, et les termes extrêmes $z^{n+1}$ et $w^{n+1}$ ont pour coefficient $1 = \binom{n+1}{n+1} = \binom{n+1}{0}$. D'où la formule au rang $n + 1$. $\square$

**Exemple résolu.** Pour $n = 3$ : $(1 + i)^3 = 1 + 3i + 3i^2 + i^3 = 1 + 3i - 3 - i = -2 + 2i$. Pour $n = 5$ avec $z = 1$ et $w = i\sqrt3$ :
$$(1 + i\sqrt3)^3 = 1 + 3i\sqrt3 + 3(i\sqrt3)^2 + (i\sqrt3)^3 = 1 + 3i\sqrt3 - 9 - 3i\sqrt3 = -8.$$
De façon générale, en séparant les termes d'indice pair et impair dans $(1 + i)^n = \sum_{k=0}^n \binom{n}{k} i^k$, on obtient
$$\operatorname{Re}\bigl((1+i)^n\bigr) = \sum_{p} (-1)^p \binom{n}{2p}, \qquad \operatorname{Im}\bigl((1+i)^n\bigr) = \sum_{p} (-1)^p \binom{n}{2p+1}.$$
Par exemple, pour $n = 4$ : $\operatorname{Re}((1+i)^4) = \binom40 - \binom42 + \binom44 = 1 - 6 + 1 = -4$ et $\operatorname{Im}((1+i)^4) = \binom41 - \binom43 = 4 - 4 = 0$. On retrouve bien $(1 + i)^4 = -4$. $\checkmark$

**E. Ouverture : module, argument, formes trigonométrique et exponentielle.** Soit $z \ne 0$. En mettant $|z|$ en facteur, $z = |z|\left(\frac{a}{|z|} + i\frac{b}{|z|}\right)$ et le point $\left(\frac{a}{|z|}, \frac{b}{|z|}\right)$ appartient au cercle trigonométrique : il existe un réel $\theta$, unique modulo $2\pi$, tel que $\cos\theta = \frac{a}{|z|}$ et $\sin\theta = \frac{b}{|z|}$. On dit que $\theta$ est un **argument** de $z$ et on note $\arg(z) \equiv \theta \pmod{2\pi}$. Ainsi
$$z = |z|(\cos\theta + i\sin\theta) = |z| e^{i\theta}, \qquad \theta \equiv \arg(z) \pmod{2\pi}.$$
La notation $e^{i\theta} = \cos\theta + i\sin\theta$ est une **convention** : l'exponentielle complexe n'a rien à voir avec la fonction exponentielle réelle. Pour $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$ avec $r, r' > 0$ :
$$zz' = rr' e^{i(\theta+\theta')}, \qquad \frac{z}{z'} = \frac{r}{r'} e^{i(\theta-\theta')}, \qquad z^n = r^n e^{in\theta} \quad (n \in \mathbb{Z}), \qquad \overline{z} = r e^{-i\theta}.$$
En particulier, $|zz'| = |z||z'|$ et $\arg(zz') \equiv \arg(z) + \arg(z') \pmod{2\pi}$ : **les modules se multiplient et les arguments s'additionnent**. De $e^{i\theta} e^{i\theta'} = e^{i(\theta+\theta')}$ on tire, en identifiant parties réelle et imaginaire, les formules d'addition $\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta'$ et $\sin(\theta+\theta') = \sin\theta\cos\theta' + \cos\theta\sin\theta'$. Pour $n \in \mathbb{N}$, la relation $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ est la **formule de Moivre**. Enfin, les **formules d'Euler** expriment le cosinus et le sinus :
$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}.$$
**Exemple résolu.** $1 + i = \sqrt2\left(\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2 e^{i\pi/4}$, donc $(1 + i)^8 = (\sqrt2)^8 e^{8i\pi/4} = 16 e^{2i\pi} = 16$. De même $\sqrt3 + i = 2\left(\frac{\sqrt3}{2} + \frac12 i\right) = 2 e^{i\pi/6}$, donc $(\sqrt3 + i)^6 = 2^6 e^{i\pi} = -64$. Enfin, par la formule d'Euler,
$$\cos^2\theta = \left(\frac{e^{i\theta} + e^{-i\theta}}{2}\right)^2 = \frac{e^{2i\theta} + 2 + e^{-2i\theta}}{4} = \frac{1 + \cos(2\theta)}{2}.$$

**F. Racines $n$-ièmes de l'unité (ouverture).** Soit $n \ge 2$. Les solutions de $z^n = 1$ sont les $n$ nombres
$$\omega_k = e^{i\frac{2k\pi}{n}} = \cos\frac{2k\pi}{n} + i\sin\frac{2k\pi}{n}, \qquad k = 0, 1, \dots, n - 1.$$
En effet, écrivons $z = r e^{i\theta}$ avec $r > 0$ ; alors $z^n = r^n e^{in\theta} = 1$ équivaut à $r^n = 1$ (donc $r = 1$) et $n\theta \equiv 0 \pmod{2\pi}$, c'est-à-dire $\theta \equiv \frac{2k\pi}{n} \pmod{2\pi}$. Les $n$ nombres $\omega_0, \dots, \omega_{n-1}$ sont distincts et forment les sommets d'un polygone régulier inscrit dans le cercle unité. Pour $n = 3$ : $1$, $j = e^{2i\pi/3} = -\frac12 + i\frac{\sqrt3}{2}$ et $j^2 = e^{4i\pi/3} = -\frac12 - i\frac{\sqrt3}{2} = \overline{j}$, avec $1 + j + j^2 = 0$. Pour $n = 4$ : $1, i, -1, -i$. Plus généralement, pour $\omega = \omega_1 \ne 1$, la somme géométrique
$$1 + \omega + \omega^2 + \cdots + \omega^{n-1} = \frac{1 - \omega^n}{1 - \omega} = \frac{1 - 1}{1 - \omega} = 0$$
montre que la somme de **toutes** les racines $n$-ièmes de l'unité est nulle. En multipliant tous les termes par $\omega^{k_0}$, on voit plus généralement que, pour tout entier $k_0$ non divisible par $n$, la somme $\sum_{k=0}^{n-1}\left(\omega^{k_0}\right)^k$ est encore nulle (même calcul de somme géométrique, car $\omega^{k_0} \ne 1$).

**G. Équations à coefficients complexes et factorisation.** Le théorème de la section 8 se résume ainsi : pour $a \ne 0$, si $\delta^2 = \Delta = b^2 - 4ac$, les racines de $az^2 + bz + c$ sont $\frac{-b \pm \delta}{2a}$. Cette factorisation permet de décomposer des polynômes de degré supérieur en facteurs du premier degré.
- $z^3 - 8 = (z - 2)(z^2 + 2z + 4)$. Les racines de $z^2 + 2z + 4 = 0$ sont $\frac{-2 \pm \sqrt{-12}}{2} = -1 \pm i\sqrt3$. Ainsi $z^3 - 8 = (z - 2)(z + 1 - i\sqrt3)(z + 1 + i\sqrt3)$.
- $z^4 + 4 = (z^2 + 2)^2 - (2z)^2 = (z^2 + 2z + 2)(z^2 - 2z + 2)$. Or $z^2 + 2z + 2 = (z + 1)^2 + 1$ a pour racines $-1 \pm i$, et $z^2 - 2z + 2 = (z - 1)^2 + 1$ a pour racines $1 \pm i$. Donc
$$z^4 + 4 = (z + 1 - i)(z + 1 + i)(z - 1 - i)(z - 1 + i).$$
On vérifie par exemple que $(1 + i)^2 = 2i$, donc $(1 + i)^4 = -4$, et $1 + i$ est bien racine de $z^4 + 4$. Cette factorisation « à la Sophie Germain » est un grand classique des devoirs.
- **Perspective.** Le théorème de d'Alembert-Gauss (tout polynôme de degré $n \ge 1$ à coefficients complexes possède au moins une racine dans $\mathbb{C}$) permit à Gauss, à la fin du XVIIIe siècle, de garantir que les nombres complexes contiennent **toutes** les racines de tous les polynômes : $\mathbb{C}$ est algébriquement clos. C'est la raison profonde de l'importance de cet ensemble en mathématiques.

> **Conseil de travail niveau LLG.** Pour chaque formule de ce chapitre, savoir la **démontrer** (conjugué du produit, multiplicativité du module, inégalité triangulaire, formules du second degré par la forme canonique, binôme par récurrence). Les devoirs des grands lycées demandent presque toujours au moins une démonstration « de cours ».`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Forme algébrique et opérations.**
- Tout $z \in \mathbb{C}$ s'écrit de façon unique $z = a + ib$ avec $a, b \in \mathbb{R}$ ; $a = \operatorname{Re}(z)$, $b = \operatorname{Im}(z)$.
- $a + ib = a' + ib' \iff a = a'$ et $b = b'$ ; $a + ib = 0 \iff a = b = 0$.
- $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, $i^{4k+r} = i^r$.
- $(a + ib) + (c + id) = (a + c) + i(b + d)$ ; $(a + ib)(c + id) = (ac - bd) + i(ad + bc)$.
- $\dfrac{1}{a + ib} = \dfrac{a - ib}{a^2 + b^2}$ ($a + ib \ne 0$) ; $\dfrac{a + ib}{c + id} = \dfrac{(a + ib)(c - id)}{c^2 + d^2}$.
- Identités remarquables valables dans $\mathbb{C}$ : $(z \pm w)^2 = z^2 \pm 2zw + w^2$ ; $(z - w)(z + w) = z^2 - w^2$.
- $z^m z^n = z^{m+n}$, $(z^m)^n = z^{mn}$, $(zw)^n = z^n w^n$.

**Conjugué.**
- $\overline{z} = a - ib$ ; $\overline{z + w} = \overline{z} + \overline{w}$ ; $\overline{zw} = \overline{z}\,\overline{w}$ ; $\overline{z^n} = (\overline{z})^n$ ; $\overline{z/w} = \overline{z}/\overline{w}$ ; $\overline{\overline{z}} = z$.
- $\operatorname{Re}(z) = \dfrac{z + \overline{z}}{2}$, $\operatorname{Im}(z) = \dfrac{z - \overline{z}}{2i}$, $z\overline{z} = a^2 + b^2 = |z|^2$.
- $z \in \mathbb{R} \iff \overline{z} = z$ ; $z \in i\mathbb{R} \iff \overline{z} = -z$.

**Module.**
- $|z| = \sqrt{a^2 + b^2} = \sqrt{z\overline{z}} \ge 0$ ; $|z| = 0 \iff z = 0$.
- $|\overline{z}| = |z|$, $|-z| = |z|$, $|zw| = |z|\,|w|$, $|z^n| = |z|^n$, $|z/w| = |z|/|w|$ ($w \ne 0$).
- Pour $z \ne 0$ : $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$.
- $|\operatorname{Re}(z)| \le |z|$, $|\operatorname{Im}(z)| \le |z|$.
- $|z + w|^2 = |z|^2 + |w|^2 + 2\operatorname{Re}(z\overline{w})$.
- Inégalité triangulaire : $\bigl||z| - |w|\bigr| \le |z + w| \le |z| + |w|$ ; égalité à droite si et seulement si $z\overline{w} \in \mathbb{R}_+$ (pour $z, w \ne 0$ : $z = \lambda w$ avec $\lambda > 0$).
- Identité du parallélogramme : $|z + w|^2 + |z - w|^2 = 2(|z|^2 + |w|^2)$.

**Second degré à coefficients réels** ($az^2 + bz + c = 0$, $a, b, c \in \mathbb{R}$, $a \ne 0$, $\Delta = b^2 - 4ac$).
- $\Delta > 0$ : deux racines réelles $\dfrac{-b \pm \sqrt{\Delta}}{2a}$.
- $\Delta = 0$ : racine double $-\dfrac{b}{2a}$.
- $\Delta < 0$ : deux racines conjuguées $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.
- Somme $z_1 + z_2 = -\dfrac{b}{a}$, produit $z_1z_2 = \dfrac{c}{a}$, factorisation $az^2 + bz + c = a(z - z_1)(z - z_2)$.

**Racines carrées de $\alpha = a + ib \ne 0$** ($|\alpha| = \sqrt{a^2 + b^2}$).
- $z = x + iy$ racine de $\alpha$ : $x^2 = \dfrac{|\alpha| + a}{2}$, $y^2 = \dfrac{|\alpha| - a}{2}$, et le signe de $xy$ est celui de $b$.
- Deux racines opposées. Si $\alpha > 0$ : $\pm\sqrt{\alpha}$ ; si $\alpha < 0$ : $\pm i\sqrt{-\alpha}$.

**Second degré à coefficients complexes** ($a \ne 0$, $\Delta = b^2 - 4ac \in \mathbb{C}$).
- Si $\delta^2 = \Delta$, les racines sont $\dfrac{-b - \delta}{2a}$ et $\dfrac{-b + \delta}{2a}$ (racine double si $\Delta = 0$).
- $z_1 + z_2 = -\dfrac{b}{a}$, $z_1z_2 = \dfrac{c}{a}$, $az^2 + bz + c = a(z - z_1)(z - z_2)$.

**Binôme et ouverture (approfondissement).**
- $(z + w)^n = \sum_{k=0}^{n} \binom{n}{k} z^k w^{n-k}$, $\binom{n}{k} = \dfrac{n!}{k!(n-k)!}$, $\binom{n}{k} = \binom{n}{n-k}$, $\binom{n}{k} = \binom{n-1}{k-1} + \binom{n-1}{k}$, $\sum_{k=0}^n \binom{n}{k} = 2^n$.
- $z = r e^{i\theta} = r(\cos\theta + i\sin\theta)$ ; $e^{i\theta} = \cos\theta + i\sin\theta$ ; $\arg(zz') \equiv \arg z + \arg z' \pmod{2\pi}$.
- Moivre : $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$.
- Euler : $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$, $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.
- Racines $n$-ièmes de l'unité ($n \ge 2$) : $\omega_k = e^{i\frac{2k\pi}{n}}$, $k = 0, \dots, n - 1$ ; leur somme est nulle ; $z^n - 1 = \prod_{k=0}^{n-1}(z - \omega_k)$.`,
      },
    ],
    methods: [
      {
        title: "Mettre un quotient sous forme algébrique",
        body: r`1. Repérer le dénominateur $c + id$ et vérifier qu'il est non nul.
2. Multiplier numérateur et dénominateur par son conjugué $c - id$.
3. Développer le numérateur en remplaçant $i^2$ par $-1$, et écrire le dénominateur $c^2 + d^2$ (réel).
4. Séparer la partie réelle et la partie imaginaire, puis simplifier chaque fraction.
5. Vérifier en multipliant le résultat par le dénominateur initial.

**Exemple.** Écrire $\dfrac{3 + 2i}{2 - i}$ sous forme algébrique. Le conjugué de $2 - i$ est $2 + i$ et $2^2 + (-1)^2 = 5$ :
$$\frac{3 + 2i}{2 - i} = \frac{(3 + 2i)(2 + i)}{5} = \frac{6 + 3i + 4i + 2i^2}{5} = \frac{4 + 7i}{5} = \frac45 + \frac75 i.$$
**Vérification.** $\left(\frac45 + \frac75 i\right)(2 - i) = \frac85 - \frac45 i + \frac{14}{5} i - \frac75 i^2 = \frac85 + \frac75 + \frac{10}{5} i = 3 + 2i$. $\checkmark$`,
      },
      {
        title: "Résoudre une équation mêlant z et le conjugué",
        body: r`1. Écrire $z = x + iy$ avec $x, y \in \mathbb{R}$, et donc $\overline{z} = x - iy$.
2. Développer et regrouper l'expression sous la forme $A + iB$ avec $A, B$ réels.
3. Utiliser l'unicité de la forme algébrique : écrire $A = \operatorname{Re}(\text{second membre})$ et $B = \operatorname{Im}(\text{second membre})$.
4. Résoudre le système réel obtenu en $(x, y)$.
5. Conclure $z = x + iy$ et vérifier dans l'équation de départ.

**Exemple.** Résoudre $z + 2i\overline{z} = 3 + 3i$. Avec $z = x + iy$ : $2i\overline{z} = 2i(x - iy) = 2y + 2ix$, donc
$$z + 2i\overline{z} = (x + 2y) + i(2x + y) = 3 + 3i.$$
On résout $\begin{cases} x + 2y = 3 \\ 2x + y = 3 \end{cases}$ : en soustrayant, $y - x = 0$, donc $x = y = 1$. L'unique solution est $z = 1 + i$. Vérification : $(1 + i) + 2i(1 - i) = 1 + i + 2i + 2 = 3 + 3i$. $\checkmark$`,
      },
      {
        title: "Calculer un module et majorer une expression",
        body: r`1. Pour un produit ou un quotient, utiliser $|zw| = |z|\,|w|$ et $|z/w| = |z|/|w|$ plutôt que de développer.
2. Pour une somme, penser à $|z + w| \le |z| + |w|$ (majoration) et à $|z + w|^2 = |z|^2 + |w|^2 + 2\operatorname{Re}(z\overline{w})$.
3. Pour une puissance, utiliser $|z^n| = |z|^n$.
4. Se souvenir que le module est un réel positif, jamais un complexe.

**Exemple.** Calculer $\left|\dfrac{3 - 4i}{1 + i}\right|$ et l'écrire sous forme algébrique. D'une part
$$\left|\frac{3 - 4i}{1 + i}\right| = \frac{|3 - 4i|}{|1 + i|} = \frac{\sqrt{9 + 16}}{\sqrt{1 + 1}} = \frac{5}{\sqrt2} = \frac{5\sqrt2}{2}.$$
D'autre part $\frac{3 - 4i}{1 + i} = \frac{(3 - 4i)(1 - i)}{2} = \frac{3 - 3i - 4i + 4i^2}{2} = \frac{-1 - 7i}{2}$, de module $\frac12\sqrt{1 + 49} = \frac{\sqrt{50}}{2} = \frac{5\sqrt2}{2}$. Les deux calculs concordent. $\checkmark$`,
      },
      {
        title: "Montrer qu'un complexe est réel ou imaginaire pur",
        body: r`1. Calculer séparément $z$ et $\overline{z}$, ou utiliser les propriétés du conjugué pour simplifier $\overline{z}$.
2. Si $\overline{z} = z$, alors $z \in \mathbb{R}$ ; si $\overline{z} = -z$, alors $z$ est imaginaire pur.
3. En cas de doute, revenir à la forme algébrique $z = a + ib$ : $b = 0$ (réel) ou $a = 0$ (imaginaire pur).
4. Conclure par une phrase explicite.

**Exemple.** Nature de $z = \dfrac{2 + i}{1 - 2i}$ ? Multiplions par le conjugué du dénominateur, $1 + 2i$ :
$$z = \frac{(2 + i)(1 + 2i)}{1^2 + (-2)^2} = \frac{2 + 4i + i + 2i^2}{5} = \frac{5i}{5} = i.$$
Donc $\operatorname{Re}(z) = 0$ et $z$ est imaginaire pur (non nul). On pouvait aussi calculer $\overline{z} = \frac{2 - i}{1 + 2i} = \frac{(2 - i)(1 - 2i)}{5} = \frac{2 - 4i - i - 2}{5} = -i = -z$. $\checkmark$`,
      },
      {
        title: "Résoudre une équation du second degré à coefficients réels",
        body: r`1. Identifier $a, b, c$ réels avec $a \ne 0$ et calculer $\Delta = b^2 - 4ac$.
2. Si $\Delta > 0$ : deux racines réelles $\frac{-b \pm \sqrt\Delta}{2a}$.
3. Si $\Delta = 0$ : racine double $-\frac{b}{2a}$.
4. Si $\Delta < 0$ : écrire $\Delta = (i\sqrt{-\Delta})^2$ et donner les deux racines conjuguées $\frac{-b \pm i\sqrt{-\Delta}}{2a}$.
5. Vérifier somme et produit, puis donner l'ensemble des solutions.

**Exemple.** Résoudre $z^2 - 4z + 9 = 0$. On a $\Delta = (-4)^2 - 4 \times 1 \times 9 = 16 - 36 = -20 < 0$, donc $\sqrt{-\Delta} = \sqrt{20} = 2\sqrt5$ et
$$z = \frac{4 \pm 2i\sqrt5}{2} = 2 \pm i\sqrt5.$$
L'ensemble des solutions est $\left\{2 - i\sqrt5 \,;\, 2 + i\sqrt5\right\}$. Contrôle : somme $= 4 = -\frac{-4}{1}$ et produit $= 2^2 + (\sqrt5)^2 = 9 = \frac91$. $\checkmark$`,
      },
      {
        title: "Déterminer les racines carrées d'un complexe",
        body: r`1. Écrire $\alpha = a + ib \ne 0$ et calculer $|\alpha| = \sqrt{a^2 + b^2}$.
2. Chercher $z = x + iy$ : écrire $x^2 = \frac{|\alpha| + a}{2}$ et $y^2 = \frac{|\alpha| - a}{2}$.
3. Choisir $x = \pm\sqrt{\frac{|\alpha| + a}{2}}$, puis déterminer le signe de $y$ par $2xy = b$ : même signe si $b > 0$, signes opposés si $b < 0$.
4. Donner les deux racines opposées $\pm(x + iy)$ et vérifier l'une d'elles en la mettant au carré.

**Exemple.** Racines carrées de $\alpha = -5 + 12i$. Ici $a = -5$, $b = 12$ et $|\alpha| = \sqrt{25 + 144} = 13$. Donc
$$x^2 = \frac{13 - 5}{2} = 4, \qquad y^2 = \frac{13 + 5}{2} = 9.$$
Comme $b = 12 > 0$, $x$ et $y$ ont le même signe. Avec $x = 2$, $y = 3$ :
$$(2 + 3i)^2 = 4 + 12i + 9i^2 = -5 + 12i. \quad \checkmark$$
Les racines carrées de $-5 + 12i$ sont donc $2 + 3i$ et $-2 - 3i$.`,
      },
      {
        title: "Résoudre une équation du second degré à coefficients complexes",
        body: r`1. Calculer $\Delta = b^2 - 4ac$ dans $\mathbb{C}$ (attention aux signes et à $i^2 = -1$).
2. Déterminer une racine carrée $\delta$ de $\Delta$ par la méthode des racines carrées (si $\Delta = 0$, $\delta = 0$).
3. Écrire les solutions $z = \frac{-b \pm \delta}{2a}$.
4. Contrôler avec $z_1 + z_2 = -\frac{b}{a}$ et $z_1z_2 = \frac{c}{a}$.
5. Si on le demande, écrire la factorisation $a(z - z_1)(z - z_2)$.

**Exemple.** Résoudre $z^2 - (3 + i)z + 2 + 2i = 0$. On a
$$\Delta = (3 + i)^2 - 4(2 + 2i) = (8 + 6i) - (8 + 8i) = -2i.$$
Une racine carrée de $-2i$ est $\delta = 1 - i$, car $(1 - i)^2 = 1 - 2i + i^2 = -2i$. Donc
$$z = \frac{3 + i \pm (1 - i)}{2}, \qquad \text{soit } z_1 = 2 \text{ et } z_2 = 1 + i.$$
Contrôle : $z_1 + z_2 = 3 + i$ et $z_1z_2 = 2 + 2i$. $\checkmark$ Ainsi $z^2 - (3 + i)z + 2 + 2i = (z - 2)(z - 1 - i)$.`,
      },
    ],
  },
  "exp-complexes-geometrie": {
    objectives: [
      "Déterminer le module et un argument d'un nombre complexe non nul et passer d'une forme à l'autre (algébrique, trigonométrique, exponentielle)",
      "Utiliser les règles de calcul sur les modules et les arguments pour simplifier produits, quotients et puissances",
      "Appliquer les formules de Moivre et d'Euler pour linéariser ou factoriser des expressions trigonométriques",
      "Résoudre une équation trigonométrique ou une équation du type $z^n = z_0$ et déterminer les racines $n$-ièmes de l'unité",
      "Traduire une configuration du plan en égalités portant sur les affixes : distances, angles orientés, alignement, orthogonalité, cocyclicité",
      "Reconnaître l'écriture complexe d'une translation, d'une homothétie, d'une rotation ou d'une similitude directe et en déterminer les éléments caractéristiques",
      "Caractériser un triangle équilatéral, isocèle ou rectangle à l'aide des nombres complexes",
      "Déterminer et reconnaître l'ensemble des points du plan complexe vérifiant une condition donnée (cercle, médiatrice, demi-droite, droite)",
    ],
    sections: [
      {
        title: "Introduction : du calcul à la figure",
        body: r`Le premier chapitre a construit $\mathbb{C}$ comme un corps où l'on calcule. Ce chapitre en révèle la raison d'être profonde : **les nombres complexes sont les nombres du plan**. À chaque point $M$ du plan muni d'un repère orthonormé direct on associe son affixe $z = x + iy$, et les opérations sur les complexes deviennent des opérations géométriques : ajouter $t$, c'est translater ; multiplier par un réel, c'est dilater ou contracter ; multiplier par $i$, c'est tourner d'un quart de tour. Les angles orientés, les distances, les médiatrices, les cercles et les triangles remarquables se lisent alors dans une seule égalité complexe.

**Pourquoi ce chapitre est décisif.** C'est ici que se joue la différence entre un élève qui « sait ses formules » et un élève de niveau grands lycées. Les DS de Louis-le-Grand ou d'Henri-IV demandent typiquement : déterminer l'ensemble des points $M$ tels que $|z - a| = |z - b|$ ou tels que $\arg(z - a) \equiv \alpha \pmod{2\pi}$ ; montrer qu'un triangle est équilatéral direct ou rectangle isocèle ; reconnaître une similitude directe et son centre ; linéariser $\cos^4 \theta$ ou factoriser $\cos 2\theta + \cos \theta$ ; résoudre $z^3 = 8i$. Chaque fois, la difficulté n'est pas le calcul mais la **traduction** de la géométrie en complexes, puis la **conclusion géométrique** lisible.

**Prérequis du chapitre précédent** : forme algébrique, conjugué, module, racines carrées d'un complexe, résolution des équations du second degré. **Prérequis de géométrie** : repères orthonormés, vecteurs, distances, angles orientés de vecteurs, produit scalaire (orthogonalité), et cercles du collège (médiatrice, cercle circonscrit).

**Attentes des grands lycées** : ne jamais écrire une égalité d'arguments sans préciser « modulo $2\pi$ » ; justifier les critères (alignement, orthogonalité, cocyclicité) par un calcul d'argument ou de module ; rédiger une conclusion géométrique explicite (« l'ensemble cherché est le cercle de centre… et de rayon… »), et distinguer les deux orientations possibles dans un triangle équilatéral.

**Objectif de fin de chapitre** : passer sans effort de $a + ib$ à $re^{i\theta}$, mener les calculs trigonométriques par Euler, résoudre $z^n = z_0$, et traduire toute configuration classique du plan en une relation entre affixes.`,
      },
      {
        title: "1. Module et argument : la forme trigonométrique",
        kind: "cours",
        body: r`Soit $z = a + ib \ne 0$. Son module $r = |z| = \sqrt{a^2 + b^2}$ est strictement positif. Le point de coordonnées $\left(\frac{a}{r}\,;\,\frac{b}{r}\right)$ appartient au cercle trigonométrique, car
$$\left(\frac{a}{r}\right)^2 + \left(\frac{b}{r}\right)^2 = \frac{a^2 + b^2}{r^2} = 1.$$

**Théorème et définition (argument).** Pour tout $z = a + ib \ne 0$, il existe un réel $\theta$, unique modulo $2\pi$, tel que
$$\cos\theta = \frac{a}{|z|} = \frac{a}{\sqrt{a^2 + b^2}}, \qquad \sin\theta = \frac{b}{|z|} = \frac{b}{\sqrt{a^2 + b^2}}.$$
Ce réel $\theta$ est appelé un **argument** de $z$, noté $\arg(z)$. On dit que $\theta$ est défini **modulo $2\pi$** et on écrit $\arg(z) \equiv \theta \pmod{2\pi}$. L'unique argument appartenant à $]-\pi\,;\,\pi]$ est appelé **argument principal** et noté $\operatorname{Arg}(z)$.

Ainsi, tout complexe non nul $z$ s'écrit
$$z = |z|(\cos\theta + i\sin\theta) = r(\cos\theta + i\sin\theta), \qquad r = |z| > 0, \quad \theta \equiv \arg(z) \pmod{2\pi}.$$
C'est la **forme trigonométrique** de $z$.

**Unicité de la forme trigonométrique.** Si $r, r' > 0$ et $\theta, \theta' \in \mathbb{R}$, alors
$$r(\cos\theta + i\sin\theta) = r'(\cos\theta' + i\sin\theta') \iff r = r' \text{ et } \theta \equiv \theta' \pmod{2\pi}.$$
En effet, l'égalité des modules donne $r = r'$, puis l'unicité de la forme algébrique donne $\cos\theta = \cos\theta'$ et $\sin\theta = \sin\theta'$, ce qui caractérise l'égalité des angles modulo $2\pi$.

**Le nombre $0$ n'a pas d'argument** : on ne peut pas écrire $0 = r(\cos\theta + i\sin\theta)$ avec $r > 0$. Lorsqu'on parle de l'argument de $z$, on suppose donc toujours $z \ne 0$.

**Valeurs remarquables.** Sur le cercle trigonométrique, on retient :
- $\arg(1) \equiv 0$, $\arg(i) \equiv \frac{\pi}{2}$, $\arg(-1) \equiv \pi$, $\arg(-i) \equiv -\frac{\pi}{2} \pmod{2\pi}$ ;
- $1 + i = \sqrt2\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$ : module $\sqrt2$, argument $\frac{\pi}{4}$ ;
- $1 - i = \sqrt2\left(\cos\left(-\frac{\pi}{4}\right) + i\sin\left(-\frac{\pi}{4}\right)\right)$ ;
- $1 + i\sqrt3 = 2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$ : module $2$, argument $\frac{\pi}{3}$ ;
- $-1 + i\sqrt3 = 2\left(\cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3}\right)$ : module $2$, argument $\frac{2\pi}{3}$.

**Méthode de détermination de l'argument.** Pour $z = a + ib \ne 0$ :
1. calculer $r = \sqrt{a^2 + b^2}$ ;
2. calculer $\cos\theta = \frac{a}{r}$ et $\sin\theta = \frac{b}{r}$ ;
3. reconnaître une valeur remarquable et choisir $\theta$ **dans le bon quadrant**, celui que donne le signe de $a$ (cosinus) et le signe de $b$ (sinus) ;
4. en cas de doute, écrire $z$ sous la forme $r e^{i\theta}$ et vérifier en développant.

**Exemple résolu.** Soit $z = -1 + i$. Alors $|z| = \sqrt{1 + 1} = \sqrt2$, donc
$$z = \sqrt2\left(-\frac{\sqrt2}{2} + i\frac{\sqrt2}{2}\right) = \sqrt2 e^{i\frac{3\pi}{4}}.$$
Le module vaut $\sqrt2$ et $\arg(z) \equiv \frac{3\pi}{4} \pmod{2\pi}$ (point du deuxième quadrant : $a < 0$, $b > 0$).

**Exemple résolu.** Soit $z = -1 - i\sqrt3$. Alors $|z| = \sqrt{1 + 3} = 2$, $\cos\theta = -\frac12$ et $\sin\theta = -\frac{\sqrt3}{2}$. L'angle dont le cosinus vaut $-\frac12$ et le sinus $-\frac{\sqrt3}{2}$ est $-\frac{2\pi}{3}$ (troisième quadrant). Donc
$$z = 2\left(\cos\left(-\frac{2\pi}{3}\right) + i\sin\left(-\frac{2\pi}{3}\right)\right) = 2 e^{-i\frac{2\pi}{3}}, \qquad \arg(z) \equiv -\frac{2\pi}{3} \pmod{2\pi}.$$
L'argument principal est $\operatorname{Arg}(z) = -\frac{2\pi}{3}$ (car $-\frac{2\pi}{3} \in ]-\pi\,;\,\pi]$). On peut aussi écrire $\arg(z) \equiv \frac{4\pi}{3} \pmod{2\pi}$ : c'est le même argument.

**Règles de calcul sur les arguments.** Pour $z, z' \in \mathbb{C}^*$ et $n \in \mathbb{Z}$ :
$$\arg(zz') \equiv \arg(z) + \arg(z') \pmod{2\pi}, \qquad \arg\left(\frac{z}{z'}\right) \equiv \arg(z) - \arg(z') \pmod{2\pi},$$
$$\arg(z^n) \equiv n\arg(z) \pmod{2\pi}, \qquad \arg\left(\frac{1}{z}\right) \equiv -\arg(z) \pmod{2\pi},$$
$$\arg(\overline{z}) \equiv -\arg(z) \pmod{2\pi}, \qquad \arg(-z) \equiv \arg(z) + \pi \pmod{2\pi}.$$
**Démonstration de la première règle.** Écrivons $z = r(\cos\theta + i\sin\theta)$ et $z' = r'(\cos\theta' + i\sin\theta')$ avec $r, r' > 0$. Alors
$$zz' = rr'\left[(\cos\theta\cos\theta' - \sin\theta\sin\theta') + i(\sin\theta\cos\theta' + \cos\theta\sin\theta')\right] = rr'\left[\cos(\theta + \theta') + i\sin(\theta + \theta')\right]$$
d'après les formules d'addition. Comme $rr' > 0$, ceci est la forme trigonométrique de $zz'$, donc $\arg(zz') \equiv \theta + \theta' \equiv \arg(z) + \arg(z') \pmod{2\pi}$. Les autres règles s'obtiennent en itérant celle du produit, ou en remarquant que $\overline{z}$ a pour module $|z|$ et pour argument $-\theta$ (car $\cos(-\theta) = \cos\theta$ et $\sin(-\theta) = -\sin\theta$). $\square$

**Conséquence géométrique de $\arg(zz')$.** Multiplier par un complexe de module $1$ et d'argument $\alpha$ fait tourner les vecteurs du plan de l'angle $\alpha$ autour de l'origine : c'est la rotation. Plus généralement, multiplier par $z' = r'e^{i\theta'}$ applique une rotation d'angle $\theta'$ et une homothétie de rapport $r'$. Ce point de vue sera exploité dans la section sur les transformations.

**Exemple résolu.** Soient $z = 1 + i$ et $z' = 1 + i\sqrt3$. Alors
$$\arg(zz') \equiv \frac{\pi}{4} + \frac{\pi}{3} = \frac{7\pi}{12} \pmod{2\pi}, \qquad \arg\left(\frac{z}{z'}\right) \equiv \frac{\pi}{4} - \frac{\pi}{3} = -\frac{\pi}{12} \pmod{2\pi}.$$
Vérifions le quotient directement : $\frac{1 + i}{1 + i\sqrt3} = \frac{(1 + i)(1 - i\sqrt3)}{4} = \frac{(1 + \sqrt3) + i(1 - \sqrt3)}{4}$. Son module au carré vaut $\frac{(1+\sqrt3)^2 + (1-\sqrt3)^2}{16} = \frac{8}{16} = \frac12$, donc son module est $\frac{\sqrt2}{2} = \frac{|z|}{|z'|}$. Sa partie réelle divisée par ce module vaut $\frac{1+\sqrt3}{4} \times \sqrt2 = \frac{\sqrt2+\sqrt6}{4} = \cos\frac{\pi}{12}$, et sa partie imaginaire divisée par le module vaut $\frac{1-\sqrt3}{4} \times \sqrt2 = \frac{\sqrt2-\sqrt6}{4} = -\sin\frac{\pi}{12}$. L'argument est donc bien $-\frac{\pi}{12} \pmod{2\pi}$. $\checkmark$

**Caractérisation de la colinéarité par les arguments.** Pour $z, z' \in \mathbb{C}^*$ :
$$z' = \lambda z \text{ avec } \lambda \in \mathbb{R}^* \iff \arg(z') \equiv \arg(z) \pmod{\pi}.$$
Si $\lambda > 0$, les arguments sont égaux modulo $2\pi$ (même sens) ; si $\lambda < 0$, ils diffèrent de $\pi$ (sens opposés). En particulier, $z \in \mathbb{R}^* \iff \arg(z) \equiv 0 \pmod{\pi}$, et $z \in i\mathbb{R}^* \iff \arg(z) \equiv \frac{\pi}{2} \pmod{\pi}$.

> **Erreur classique.** Écrire $\arg(z) = \frac{\pi}{4}$ au lieu de $\arg(z) \equiv \frac{\pi}{4} \pmod{2\pi}$ revient à confondre l'argument avec l'argument principal, ou avec une de ses valeurs. De même, $\arg(-z) \equiv \arg(z) + \pi \pmod{2\pi}$ et non $\arg(z)$ : multiplier par $-1$ fait un demi-tour.`,
      },
      {
        title: "2. Forme exponentielle et notation e^{iθ}",
        kind: "cours",
        body: r`**Définition (notation exponentielle).** Pour tout réel $\theta$, on pose
$$e^{i\theta} = \cos\theta + i\sin\theta.$$
Le nombre $e^{i\theta}$ est le point du cercle trigonométrique de paramètre $\theta$ : il est de module $1$ et d'argument $\theta$. Tout complexe non nul $z$ de module $r$ et d'argument $\theta$ s'écrit donc
$$z = r e^{i\theta}, \qquad r = |z| > 0, \quad \theta \equiv \arg(z) \pmod{2\pi}.$$
C'est la **forme exponentielle** de $z$. Comme pour la forme trigonométrique, deux complexes non nuls sont égaux si et seulement s'ils ont le même module et des arguments égaux modulo $2\pi$ :
$$r e^{i\theta} = r' e^{i\theta'} \iff r = r' \text{ et } \theta \equiv \theta' \pmod{2\pi} \qquad (r, r' > 0).$$

**Propriétés fondamentales.** Pour tous réels $\theta, \theta'$ et tout $n \in \mathbb{Z}$ :
$$e^{i\theta} e^{i\theta'} = e^{i(\theta+\theta')}, \qquad \frac{e^{i\theta}}{e^{i\theta'}} = e^{i(\theta-\theta')}, \qquad \left(e^{i\theta}\right)^n = e^{in\theta}, \qquad \overline{e^{i\theta}} = e^{-i\theta} = \frac{1}{e^{i\theta}}.$$
La première est exactement la règle d'addition des arguments démontrée à la section 1 ; les autres s'en déduisent. On a aussi $e^{2i\pi} = 1$, et la **relation d'Euler**
$$e^{i\pi} + 1 = 0, \qquad \text{c'est-à-dire } e^{i\pi} = -1.$$
Cette égalité relie les cinq nombres $0$, $1$, $i$, $\pi$ et $e$ : elle est souvent citée comme la plus belle formule des mathématiques.

**Valeurs remarquables à connaître par cœur.**
- $e^{i\pi} = -1$, $e^{i\pi/2} = i$, $e^{-i\pi/2} = -i$, $e^{i\pi/4} = \dfrac{\sqrt2}{2}(1 + i)$, $e^{-i\pi/4} = \dfrac{\sqrt2}{2}(1 - i)$ ;
- $e^{i\pi/3} = \dfrac12 + i\dfrac{\sqrt3}{2}$, $e^{-i\pi/3} = \dfrac12 - i\dfrac{\sqrt3}{2}$ ;
- $e^{i\pi/6} = \dfrac{\sqrt3}{2} + \dfrac{i}{2}$ et $e^{-i\pi/6} = \dfrac{\sqrt3}{2} - \dfrac{i}{2}$ ;
- $e^{2i\pi/3} = -\dfrac12 + i\dfrac{\sqrt3}{2}$, $e^{3i\pi/4} = \dfrac{\sqrt2}{2}(-1 + i)$, $e^{5i\pi/6} = -\dfrac{\sqrt3}{2} + \dfrac{i}{2}$.

**Produit, quotient, puissance en forme exponentielle.** Si $z = r e^{i\theta}$ et $z' = r' e^{i\theta'}$ avec $r, r' > 0$, alors
$$zz' = rr' e^{i(\theta+\theta')}, \qquad \frac{z}{z'} = \frac{r}{r'} e^{i(\theta-\theta')}, \qquad z^n = r^n e^{in\theta} \quad (n \in \mathbb{Z}), \qquad \frac{1}{z} = \frac{1}{r} e^{-i\theta}, \qquad \overline{z} = r e^{-i\theta}.$$
Autrement dit : **les modules se multiplient, les arguments s'additionnent**. Pour élever à une puissance, on élève le module à la puissance et on multiplie l'argument par l'exposant ; le résultat doit ensuite être ramené à un argument principal si on le demande.

**Exemples résolus.**
- $1 + i = \sqrt2 e^{i\pi/4}$, $1 - i = \sqrt2 e^{-i\pi/4}$, $i = e^{i\pi/2}$, $-2 = 2e^{i\pi}$, $-1 + i\sqrt3 = 2e^{2i\pi/3}$.
- $(1 + i)^8 = \left(\sqrt2 e^{i\pi/4}\right)^8 = (\sqrt2)^8 e^{i \cdot 8\pi/4} = 16 e^{2i\pi} = 16$.
- $(-1 + i)^8 = \left(\sqrt2 e^{3i\pi/4}\right)^8 = 16 e^{6i\pi} = 16 e^{0} = 16$ (car $6\pi = 3 \times 2\pi$).
- $(1 - i\sqrt3)^6 = \left(2 e^{-i\pi/3}\right)^6 = 64 e^{-2i\pi} = 64$.
- $\left(\dfrac{1 + i}{1 - i}\right)^{2026}$ : or $\dfrac{1 + i}{1 - i} = \dfrac{\sqrt2 e^{i\pi/4}}{\sqrt2 e^{-i\pi/4}} = e^{i\pi/2} = i$, donc
$$\left(\frac{1 + i}{1 - i}\right)^{2026} = i^{2026} = i^{4 \times 506 + 2} = i^2 = -1.$$
- $(1 + i)^{2026} = \left(\sqrt2 e^{i\pi/4}\right)^{2026} = 2^{1013} e^{i \cdot 2026\pi/4} = 2^{1013} e^{i \cdot 1013\pi/2}$. Or $1013 = 4 \times 253 + 1$, donc $e^{i \cdot 1013\pi/2} = e^{i(253 \cdot 2\pi + \pi/2)} = e^{i\pi/2} = i$. Ainsi $(1 + i)^{2026} = 2^{1013} i$.

**Retrouver les formules de trigonométrie.** En développant $e^{i(\theta+\theta')} = e^{i\theta} e^{i\theta'}$ et en identifiant parties réelle et imaginaire, on obtient :
$$\cos(\theta+\theta') = \cos\theta\cos\theta' - \sin\theta\sin\theta', \qquad \sin(\theta+\theta') = \sin\theta\cos\theta' + \cos\theta\sin\theta'.$$
En remplaçant $\theta'$ par $-\theta$ :
$$\cos(2\theta) = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta, \qquad \sin(2\theta) = 2\sin\theta\cos\theta.$$

**Linéarisation.** Les formules d'Euler transforment les puissances de $\cos\theta$ et $\sin\theta$ en sommes de $\cos(k\theta)$ et $\sin(k\theta)$. Exemple détaillé :
$$\cos^2\theta = \left(\frac{e^{i\theta} + e^{-i\theta}}{2}\right)^2 = \frac{e^{2i\theta} + 2 + e^{-2i\theta}}{4} = \frac{1 + \cos(2\theta)}{2}.$$
De même, $\sin^2\theta = \frac{1 - \cos(2\theta)}{2}$ et $\cos\theta\sin\theta = \frac{\sin(2\theta)}{2}$.

**Application aux équations trigonométriques.** Pour résoudre une équation du type $\cos\theta = \cos\theta_0$, on utilise :
$$\cos\theta = \cos\theta_0 \iff \theta \equiv \theta_0 \pmod{2\pi} \text{ ou } \theta \equiv -\theta_0 \pmod{2\pi},$$
$$\sin\theta = \sin\theta_0 \iff \theta \equiv \theta_0 \pmod{2\pi} \text{ ou } \theta \equiv \pi - \theta_0 \pmod{2\pi}.$$
**Exemple.** Résoudre $\cos(2x) = \cos x$. On a $2x \equiv x \pmod{2\pi}$ ou $2x \equiv -x \pmod{2\pi}$, c'est-à-dire $x \equiv 0 \pmod{2\pi}$ ou $3x \equiv 0 \pmod{2\pi}$, soit $x \equiv \frac{2k\pi}{3} \pmod{2\pi}$. Dans $[0\,;\,2\pi[$, les solutions sont $0$, $\frac{2\pi}{3}$ et $\frac{4\pi}{3}$. **Vérification** pour $x = \frac{2\pi}{3}$ : $\cos(2x) = \cos\frac{4\pi}{3} = -\frac12$ et $\cos x = -\frac12$. $\checkmark$ Pour $x = \frac{4\pi}{3}$ : $\cos(2x) = \cos\frac{8\pi}{3} = \cos\frac{2\pi}{3} = -\frac12$ et $\cos\frac{4\pi}{3} = -\frac12$. $\checkmark$

**Combinaison $a\cos\theta + b\sin\theta$.** Pour $(a, b) \ne (0, 0)$, posons $R = \sqrt{a^2 + b^2}$ et choisissons $\varphi$ tel que $\cos\varphi = \frac{a}{R}$, $\sin\varphi = \frac{b}{R}$. Alors
$$a\cos\theta + b\sin\theta = R\left(\cos\varphi\cos\theta + \sin\varphi\sin\theta\right) = R\cos(\theta - \varphi).$$
Cette transformation, dite **réduction**, permet de résoudre toute équation $a\cos\theta + b\sin\theta = c$ dès que $|c| \le R$.
**Exemple.** $\sin\theta + \cos\theta = \sqrt2\cos\left(\theta - \frac{\pi}{4}\right)$, donc $\sin\theta + \cos\theta = 1 \iff \cos\left(\theta - \frac{\pi}{4}\right) = \frac{\sqrt2}{2} \iff \theta - \frac{\pi}{4} \equiv \pm\frac{\pi}{4} \pmod{2\pi}$, d'où $\theta \equiv 0$ ou $\theta \equiv \frac{\pi}{2} \pmod{2\pi}$. Les solutions sont les réels $2k\pi$ et $\frac{\pi}{2} + 2k\pi$, $k \in \mathbb{Z}$.

> **Erreur classique.** La notation $e^{i\theta}$ est une **notation**, pas l'exponentielle réelle composée avec $i\theta$ : $e^{i\theta}$ ne « grandit » pas et reste de module $1$. On n'écrit jamais $e^{i\theta} = e^{i} \times e^{\theta}$ ni de dérivée avant le cours d'analyse complexe. De même, $(e^{i\theta})^n = e^{in\theta}$ est vrai pour tout $n \in \mathbb{Z}$, mais $e^{i\theta} \cdot e^{i\theta} = e^{2i\theta}$ n'est pas $e^{i\theta^2}$.`,
      },
      {
        title: "3. Formules de Moivre et d'Euler : la trigonométrie par les complexes",
        kind: "cours",
        body: r`**Théorème (formule de Moivre).** Pour tout réel $\theta$ et tout entier $n \in \mathbb{N}$ :
$$(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta).$$
**Démonstration.** Le nombre $\cos\theta + i\sin\theta$ est $e^{i\theta}$, de module $1$ et d'argument $\theta$. Par la règle de puissance en forme exponentielle, $(e^{i\theta})^n = e^{in\theta}$. Or $e^{in\theta} = \cos(n\theta) + i\sin(n\theta)$ par définition. $\square$ (On peut aussi procéder par récurrence sur $n$ en utilisant les formules d'addition.)

**Conséquence : les formules du double et du triple angle.** Pour $n = 2$, en développant $(\cos\theta + i\sin\theta)^2$ et en identifiant parties réelle et imaginaire :
$$\cos(2\theta) = \cos^2\theta - \sin^2\theta, \qquad \sin(2\theta) = 2\sin\theta\cos\theta.$$
Pour $n = 3$, en développant $(\cos\theta + i\sin\theta)^3 = \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta$ :
$$\cos(3\theta) = \cos^3\theta - 3\cos\theta\sin^2\theta = 4\cos^3\theta - 3\cos\theta,$$
$$\sin(3\theta) = 3\cos^2\theta\sin\theta - \sin^3\theta = 3\sin\theta - 4\sin^3\theta.$$
On a utilisé $\sin^2\theta = 1 - \cos^2\theta$ dans la première et $\cos^2\theta = 1 - \sin^2\theta$ dans la seconde.

**Formules d'Euler.** Pour tout réel $\theta$ :
$$\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}.$$
**Démonstration.** $e^{i\theta} + e^{-i\theta} = (\cos\theta + i\sin\theta) + (\cos\theta - i\sin\theta) = 2\cos\theta$, et $e^{i\theta} - e^{-i\theta} = 2i\sin\theta$, d'où les deux formules en divisant par $2$ et $2i$. $\square$

**La linéarisation.** Linéariser une expression trigonométrique, c'est l'écrire comme combinaison linéaire de $\cos(k\theta)$ et $\sin(k\theta)$. On remplace $\cos\theta$ et $\sin\theta$ par leurs expressions d'Euler, on développe avec le binôme de Newton, puis on regroupe les termes $e^{ik\theta}$ et $e^{-ik\theta}$ en utilisant à nouveau les formules d'Euler.

**Exemple résolu : $\cos^3\theta$.** On écrit
$$\cos^3\theta = \left(\frac{e^{i\theta} + e^{-i\theta}}{2}\right)^3 = \frac{1}{8}\left(e^{3i\theta} + 3e^{i\theta} + 3e^{-i\theta} + e^{-3i\theta}\right),$$
d'après $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ avec $ab = 1$. En regroupant :
$$\cos^3\theta = \frac{1}{8}\left(2\cos(3\theta) + 6\cos\theta\right) = \frac14\cos(3\theta) + \frac34\cos\theta = \frac{3\cos\theta + \cos(3\theta)}{4}.$$
**Vérification** pour $\theta = 0$ : $\cos^3 0 = 1$ et $\frac{3 + 1}{4} = 1$. $\checkmark$ Pour $\theta = \frac{\pi}{3}$ : $\cos^3\frac{\pi}{3} = \frac18$ et $\frac{3 \times \frac12 + (-1)}{4} = \frac{\frac12}{4} = \frac18$. $\checkmark$

**Exemple résolu : $\sin^3\theta$.** De même,
$$\sin^3\theta = \left(\frac{e^{i\theta} - e^{-i\theta}}{2i}\right)^3 = \frac{1}{(2i)^3}\left(e^{3i\theta} - 3e^{i\theta} + 3e^{-i\theta} - e^{-3i\theta}\right) = \frac{1}{-8i}\left(2i\sin(3\theta) - 6i\sin\theta\right),$$
car $(2i)^3 = 8i^3 = -8i$. En simplifiant par $-2i$ :
$$\sin^3\theta = \frac{3\sin\theta - \sin(3\theta)}{4}.$$

**Exemple résolu : $\sin^4\theta$.** On développe $(e^{i\theta} - e^{-i\theta})^4$ avec les coefficients binomiaux $1, 4, 6, 4, 1$ :
$$(e^{i\theta} - e^{-i\theta})^4 = e^{4i\theta} - 4e^{2i\theta} + 6 - 4e^{-2i\theta} + e^{-4i\theta} = 2\cos(4\theta) - 8\cos(2\theta) + 6.$$
Comme $(2i)^4 = 16$, on obtient
$$\sin^4\theta = \frac{2\cos(4\theta) - 8\cos(2\theta) + 6}{16} = \frac{3 - 4\cos(2\theta) + \cos(4\theta)}{8}.$$
**Vérification** pour $\theta = 0$ : $0$ à gauche, $\frac{3 - 4 + 1}{8} = 0$ à droite. $\checkmark$ Pour $\theta = \frac{\pi}{2}$ : $1$ à gauche, $\frac{3 + 4 + 1}{8} = 1$ à droite. $\checkmark$

**Autres linéarisations utiles.** Par la même méthode :
$$\cos^4\theta = \frac{3 + 4\cos(2\theta) + \cos(4\theta)}{8}, \qquad \cos^2\theta\sin^2\theta = \frac{1 - \cos(4\theta)}{8}, \qquad \sin^3\theta\cos\theta = \frac14\sin(2\theta) - \frac18\sin(4\theta).$$
Vérifions la dernière : $\sin^3\theta\cos\theta = \sin\theta\cos\theta \cdot \sin^2\theta = \frac12\sin(2\theta) \cdot \frac{1 - \cos(2\theta)}{2} = \frac14\sin(2\theta) - \frac14\sin(2\theta)\cos(2\theta) = \frac14\sin(2\theta) - \frac18\sin(4\theta)$.

**La factorisation.** À l'inverse, on utilise les formules d'Euler pour transformer une somme en produit. Pour $p$ et $q$ réels :
$$\cos p + \cos q = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}, \qquad \cos p - \cos q = -2\sin\frac{p+q}{2}\sin\frac{p-q}{2},$$
$$\sin p + \sin q = 2\sin\frac{p+q}{2}\cos\frac{p-q}{2}, \qquad \sin p - \sin q = 2\sin\frac{p-q}{2}\cos\frac{p+q}{2}.$$
**Démonstration de la première.** $\cos p + \cos q = \frac12\left(e^{ip} + e^{-ip} + e^{iq} + e^{-iq}\right)$. Or
$$e^{ip} + e^{iq} = e^{i\frac{p+q}{2}}\left(e^{i\frac{p-q}{2}} + e^{-i\frac{p-q}{2}}\right) = 2e^{i\frac{p+q}{2}}\cos\frac{p-q}{2},$$
et de même $e^{-ip} + e^{-iq} = 2e^{-i\frac{p+q}{2}}\cos\frac{p-q}{2}$. En additionnant :
$$\cos p + \cos q = \cos\frac{p-q}{2}\left(e^{i\frac{p+q}{2}} + e^{-i\frac{p+q}{2}}\right) = 2\cos\frac{p+q}{2}\cos\frac{p-q}{2}. \quad \square$$

**Exemples de factorisation.**
- $\cos(3\theta) + \cos\theta = 2\cos(2\theta)\cos\theta$. Vérification pour $\theta = 0$ : $2 = 2$. $\checkmark$
- $\sin(3\theta) - \sin\theta = 2\sin\theta\cos(2\theta)$.
- $\sin\theta + \sin(2\theta) + \sin(3\theta) = \left(\sin\theta + \sin(3\theta)\right) + \sin(2\theta) = 2\sin(2\theta)\cos\theta + \sin(2\theta) = \sin(2\theta)(1 + 2\cos\theta)$.

**Résolution d'une équation $a\cos\theta + b\sin\theta = c$.** On réduit le membre de gauche : $a\cos\theta + b\sin\theta = R\cos(\theta - \varphi)$ avec $R = \sqrt{a^2 + b^2}$, $\cos\varphi = \frac{a}{R}$, $\sin\varphi = \frac{b}{R}$. L'équation devient $\cos(\theta - \varphi) = \frac{c}{R}$.
- Si $|c| > R$ : aucune solution.
- Si $c = \pm R$ : $\theta - \varphi \equiv 0$ ou $\pi \pmod{2\pi}$, d'où une famille de solutions.
- Si $|c| < R$ : soit $\alpha \in ]0\,;\,\pi[$ tel que $\cos\alpha = \frac{c}{R}$ ; alors $\theta \equiv \varphi + \alpha$ ou $\theta \equiv \varphi - \alpha \pmod{2\pi}$.

**Exemple résolu.** Résoudre $\cos\theta + \sqrt3\sin\theta = 1$. Ici $R = \sqrt{1 + 3} = 2$, et $\cos\varphi = \frac12$, $\sin\varphi = \frac{\sqrt3}{2}$, donc $\varphi = \frac{\pi}{3}$. L'équation s'écrit
$$2\cos\left(\theta - \frac{\pi}{3}\right) = 1 \iff \cos\left(\theta - \frac{\pi}{3}\right) = \frac12 \iff \theta - \frac{\pi}{3} \equiv \pm\frac{\pi}{3} \pmod{2\pi}.$$
Ainsi $\theta \equiv \frac{2\pi}{3}$ ou $\theta \equiv 0 \pmod{2\pi}$. L'ensemble des solutions est $\left\{\frac{2\pi}{3} + 2k\pi,\ 2k\pi \mid k \in \mathbb{Z}\right\}$. **Vérification** pour $\frac{2\pi}{3}$ : $\cos\frac{2\pi}{3} + \sqrt3\sin\frac{2\pi}{3} = -\frac12 + \sqrt3 \cdot \frac{\sqrt3}{2} = -\frac12 + \frac32 = 1$. $\checkmark$

> **Erreur classique.** Ne pas confondre $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ (Moivre) avec $(\cos\theta + i\sin\theta)^n = \cos^n\theta + i\sin^n\theta$, qui est faux dès que $n \ge 2$. De même, dans les formules d'Euler, le facteur $\frac12$ et le dénominateur $2i$ ne doivent jamais être oubliés.`,
      },
      {
        title: "4. Racines n-ièmes d'un nombre complexe et racines de l'unité",
        kind: "cours",
        body: r`**Définition.** Soit $n \ge 2$ un entier et $z_0 \in \mathbb{C}^*$. On appelle **racines $n$-ièmes** de $z_0$ les solutions dans $\mathbb{C}$ de l'équation $z^n = z_0$.

**Théorème (racines $n$-ièmes).** Soit $z_0 = r_0 e^{i\theta_0}$ avec $r_0 > 0$ et $\theta_0 \in \mathbb{R}$. Notons $r_0^{1/n}$ l'unique réel positif dont la puissance $n$-ième vaut $r_0$. Alors l'équation $z^n = z_0$ admet exactement $n$ solutions distinctes, notées $\zeta_0, \zeta_1, \dots, \zeta_{n-1}$ :
$$\zeta_k = r_0^{1/n}\exp\left(i\,\frac{\theta_0 + 2k\pi}{n}\right), \qquad k = 0, 1, \dots, n - 1.$$
**Démonstration.** Soit $z \in \mathbb{C}$ une solution. Alors $z \ne 0$ (sinon $z^n = 0 \ne z_0$), donc $z$ s'écrit $z = r e^{i\theta}$ avec $r > 0$ et $\theta \in \mathbb{R}$. La condition $z^n = z_0$ devient
$$r^n e^{in\theta} = r_0 e^{i\theta_0} \iff r^n = r_0 \text{ et } n\theta \equiv \theta_0 \pmod{2\pi},$$
par unicité de la forme exponentielle. La première condition donne $r = r_0^{1/n}$ (unicité de la racine $n$-ième positive d'un réel positif). La seconde équivaut à $\theta = \frac{\theta_0 + 2k\pi}{n}$ pour un certain $k \in \mathbb{Z}$. Il reste à compter les angles distincts modulo $2\pi$ : si $k$ et $k'$ donnent le même angle modulo $2\pi$, alors $\frac{2(k - k')\pi}{n} \in 2\pi\mathbb{Z}$, donc $n$ divise $k - k'$. Ainsi les entiers $k = 0, 1, \dots, n - 1$ donnent exactement $n$ solutions deux à deux distinctes, et tout autre entier $k$ redonne l'une d'elles. $\square$

**Interprétation géométrique.** Les points d'affixes $\zeta_0, \zeta_1, \dots, \zeta_{n-1}$ sont situés sur le cercle de centre $O$ et de rayon $r_0^{1/n}$, et sont régulièrement espacés sur ce cercle : ils forment les sommets d'un **polygone régulier à $n$ sommets** (un $n$-gone régulier) inscrit dans ce cercle. En effet, les arguments successifs diffèrent de $\frac{2\pi}{n}$, et le rapport $\frac{\zeta_{k+1}}{\zeta_k} = e^{i\frac{2\pi}{n}}$ est indépendant de $k$.

**Somme des racines.** Avec les notations du théorème, pour $n \ge 2$, la somme des $n$ racines $n$-ièmes de $z_0$ est nulle :
$$\zeta_0 + \zeta_1 + \cdots + \zeta_{n-1} = 0.$$
En effet, en posant $\omega = e^{i\frac{2\pi}{n}}$, on a $\zeta_k = \zeta_0\, \omega^k$ pour tout $k$, car $\zeta_0 = r_0^{1/n} e^{i\theta_0/n}$ ; alors
$$\sum_{k=0}^{n-1} \zeta_k = \zeta_0 \sum_{k=0}^{n-1} \omega^k = \zeta_0\,\frac{1 - \omega^n}{1 - \omega} = 0,$$
car $\omega \ne 1$ (puisque $n \ge 2$) et $\omega^n = e^{2i\pi} = 1$.

**Racines $n$-ièmes de l'unité.** Pour $z_0 = 1$ (donc $r_0 = 1$ et $\theta_0 = 0$), les solutions de $z^n = 1$ sont les $n$ nombres
$$\omega_k = e^{i\frac{2k\pi}{n}} = \cos\frac{2k\pi}{n} + i\sin\frac{2k\pi}{n}, \qquad k = 0, 1, \dots, n - 1.$$
On les appelle les **racines $n$-ièmes de l'unité**. Toutes ont pour module $1$. L'ensemble $\mathbb{U}_n = \{\omega_0, \dots, \omega_{n-1}\}$ est stable par produit, par passage à l'inverse et par conjugué : si $\omega$ est une racine $n$-ième de l'unité, alors $\omega^{-1} = \overline{\omega} = \omega^{n-1}$ en est une aussi.

**Exemples fondamentaux.**
- **$n = 2$** : $z^2 = 1 \iff z = 1$ ou $z = -1$.
- **$n = 3$** : les racines cubiques de l'unité sont
$$1, \qquad j = e^{i\frac{2\pi}{3}} = -\frac12 + i\frac{\sqrt3}{2}, \qquad j^2 = e^{i\frac{4\pi}{3}} = -\frac12 - i\frac{\sqrt3}{2} = \overline{j}.$$
Elles vérifient $j^3 = 1$, $j^2 = \overline{j} = \frac{1}{j}$ et $1 + j + j^2 = 0$.
- **$n = 4$** : les racines quatrièmes de l'unité sont $1$, $i$, $-1$, $-i$.
- **$n = 6$** : les racines sixièmes de l'unité sont $e^{i\frac{k\pi}{3}}$ pour $k = 0, \dots, 5$, soit $1$, $\frac12 + i\frac{\sqrt3}{2}$, $-\frac12 + i\frac{\sqrt3}{2}$, $-1$, $-\frac12 - i\frac{\sqrt3}{2}$, $\frac12 - i\frac{\sqrt3}{2}$. On reconnaît les sommets d'un hexagone régulier.

**Exemple résolu : $z^3 = 8i$.** Écrivons $8i = 8e^{i\pi/2}$ : $r_0 = 8$, $\theta_0 = \frac{\pi}{2}$. Les racines sont
$$z_k = 8^{1/3} e^{i\frac{\pi/2 + 2k\pi}{3}} = 2e^{i\left(\frac{\pi}{6} + \frac{2k\pi}{3}\right)}, \qquad k = 0, 1, 2.$$
Soit :
- $z_0 = 2e^{i\pi/6} = 2\left(\frac{\sqrt3}{2} + \frac{i}{2}\right) = \sqrt3 + i$ ;
- $z_1 = 2e^{i5\pi/6} = 2\left(-\frac{\sqrt3}{2} + \frac{i}{2}\right) = -\sqrt3 + i$ ;
- $z_2 = 2e^{i3\pi/2} = -2i$.

**Vérification.** $(\sqrt3 + i)^2 = 3 + 2i\sqrt3 - 1 = 2 + 2i\sqrt3$, puis $(\sqrt3 + i)^3 = (2 + 2i\sqrt3)(\sqrt3 + i) = 2\sqrt3 + 2i + 6i - 2\sqrt3 = 8i$. $\checkmark$ Les images de ces trois nombres sont les sommets d'un triangle équilatéral de centre $O$ et de rayon $2$.

**Exemple résolu : $z^4 = -4$.** Écrivons $-4 = 4e^{i\pi}$. Alors
$$z_k = 4^{1/4} e^{i\frac{\pi + 2k\pi}{4}} = \sqrt2\, e^{i\left(\frac{\pi}{4} + \frac{k\pi}{2}\right)}, \qquad k = 0, 1, 2, 3.$$
Donc $z_0 = \sqrt2 e^{i\pi/4} = 1 + i$, $z_1 = \sqrt2 e^{i3\pi/4} = -1 + i$, $z_2 = \sqrt2 e^{i5\pi/4} = -1 - i$, $z_3 = \sqrt2 e^{i7\pi/4} = 1 - i$. **Vérification** : $(1 + i)^2 = 2i$, donc $(1 + i)^4 = (2i)^2 = -4$. $\checkmark$ Les quatre points forment un carré de centre $O$ et de rayon $\sqrt2$.

**Exemple résolu : $z^2 = -1 + i\sqrt3$.** On a $-1 + i\sqrt3 = 2e^{i\frac{2\pi}{3}}$, donc les racines sont
$$z_0 = \sqrt2\, e^{i\frac{\pi}{3}} = \sqrt2\left(\frac12 + i\frac{\sqrt3}{2}\right) = \frac{\sqrt2}{2} + i\frac{\sqrt6}{2}, \qquad z_1 = \sqrt2\, e^{i\frac{4\pi}{3}} = -\frac{\sqrt2}{2} - i\frac{\sqrt6}{2} = -z_0.$$
On retrouve les deux racines carrées opposées, comme au chapitre précédent.

**Cas général $z^n = a$ avec $a \in \mathbb{R}^*$.** Si $a > 0$, $a = a e^{i\cdot 0}$ et les racines sont $a^{1/n} e^{i\frac{2k\pi}{n}}$. Si $a < 0$, $a = |a| e^{i\pi}$ et les racines sont $|a|^{1/n} e^{i\frac{(2k+1)\pi}{n}}$.

> **Erreur classique.** Croire que $z^3 = 8i$ a une seule solution « $\sqrt[3]{8i}$ » : il n'existe pas de fonction racine $n$-ième sur $\mathbb{C}$, et l'équation $z^n = z_0$ possède **toujours $n$ solutions distinctes** (pour $z_0 \ne 0$). Ne pas oublier non plus de ramener les arguments dans l'intervalle demandé, et se méfier des angles qui dépassent $2\pi$.`,
      },
      {
        title: "5. Le plan complexe : affixe, distance et angle orienté",
        kind: "cours",
        body: r`**Le plan complexe.** On munit le plan d'un repère orthonormé direct $(O\,;\vec u\,;\vec v)$. À tout point $M$ de coordonnées $(x\,;y)$ on associe son **affixe** $z_M = x + iy$, et réciproquement. L'axe des abscisses est l'axe réel, l'axe des ordonnées l'axe imaginaire. L'origine $O$ a pour affixe $0$.

**Affixe d'un vecteur.** À tout vecteur $\vec w$ de coordonnées $(x\,;y)$ on associe l'affixe $z_{\vec w} = x + iy$. Si $A$ et $B$ ont pour affixes $a$ et $b$, alors $\overrightarrow{AB}$ a pour affixe $b - a$ (règle du parallélogramme). On en déduit :
- $AB = |b - a|$ : la **distance** entre $A$ et $B$ est le module de l'affixe de $\overrightarrow{AB}$ ;
- le milieu $I$ de $[AB]$ a pour affixe $z_I = \dfrac{a + b}{2}$ ;
- $AB = CD \iff |b - a| = |d - c|$ ;
- $AB = AC \iff |b - a| = |c - a|$.

**Angle orienté.** Soit $\vec u$ le vecteur de base unitaire de l'axe réel, d'affixe $1$. Pour $z \in \mathbb{C}^*$, $\arg(z)$ est l'angle $(\vec u\,; \vec w)$ où $\vec w$ est le vecteur d'affixe $z$. Soient $A, B, C$ trois points distincts d'affixes $a, b, c$. Alors
$$\arg\left(\frac{c - a}{b - a}\right) \equiv \left(\overrightarrow{AB}\,;\,\overrightarrow{AC}\right) \pmod{2\pi}.$$
En effet, $\frac{c - a}{b - a}$ est le quotient des affixes respectifs de $\overrightarrow{AC}$ et $\overrightarrow{AB}$ ; les arguments se soustraient, et $\arg(c - a) - \arg(b - a) \equiv (\vec u\,;\overrightarrow{AC}) - (\vec u\,;\overrightarrow{AB}) \equiv (\overrightarrow{AB}\,;\overrightarrow{AC}) \pmod{2\pi}$ par la relation de Chasles pour les angles orientés.

**Le dictionnaire fondamental.** Pour $A(a)$, $B(b)$, $C(c)$ distincts :
- longueur $AB = |b - a|$ ;
- longueur $AC = |c - a|$ ;
- angle $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv \arg\left(\dfrac{c - a}{b - a}\right) \pmod{2\pi}$ ;
- rapport des longueurs $\dfrac{AC}{AB} = \left|\dfrac{c - a}{b - a}\right|$ ;
- si $M$ a pour affixe $z$, alors $\left(\overrightarrow{AB}\,;\overrightarrow{AM}\right) \equiv \arg\left(\dfrac{z - a}{b - a}\right) \pmod{2\pi}$.

Ainsi, le nombre complexe $\dfrac{c - a}{b - a}$ contient **toute l'information** sur le triangle $ABC$ en le sommet $A$ : son module donne le rapport des côtés et son argument l'angle orienté.

**Exemple résolu.** Dans le plan complexe, on donne $A(1)$, $B(2 + i)$ et $C(1 + 2i)$. Calculons les longueurs et l'angle en $A$.
- $b - a = 1 + i$, donc $AB = |1 + i| = \sqrt2$ ;
- $c - a = 2i$, donc $AC = |2i| = 2$ ;
- $\dfrac{c - a}{b - a} = \dfrac{2i}{1 + i} = \dfrac{2i(1 - i)}{2} = i(1 - i) = 1 + i$ ;
- $\left|\dfrac{c - a}{b - a}\right| = |1 + i| = \sqrt2 = \dfrac{AC}{AB}$ et $\arg\left(\dfrac{c - a}{b - a}\right) \equiv \arg(1 + i) \equiv \dfrac{\pi}{4} \pmod{2\pi}$.

Donc $AC = \sqrt2\,AB$ et $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv \frac{\pi}{4} \pmod{2\pi}$. Vérifions $BC$ : $c - b = -1 + i$, donc $BC = \sqrt2 = AB$ : le triangle $ABC$ est isocèle en $B$.

**Exemple résolu : un angle droit.** Soient $A(i)$, $B(2 + i)$ et $C(1 + 2i)$. Alors $b - a = 2$ et $c - a = 1 + i$, donc
$$\frac{c - a}{b - a} = \frac{1 + i}{2}, \qquad \left|\frac{c - a}{b - a}\right| = \frac{\sqrt2}{2}, \qquad \arg\left(\frac{c - a}{b - a}\right) \equiv \frac{\pi}{4} \pmod{2\pi}.$$
Ainsi $AC = \frac{\sqrt2}{2} AB$ et $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv \frac{\pi}{4}$. De plus $c - b = -1 + i$, donc $BC = \sqrt2$. On a $AB = 2$, $AC = \sqrt2$, $BC = \sqrt2$ : le triangle est rectangle isocèle en $C$, car $AC = BC$ et $AC^2 + BC^2 = 2 + 2 = 4 = AB^2$ (réciproque du théorème de Pythagore).

**Angle et symétrie.** Les règles $\arg(\overline{z}) \equiv -\arg(z)$, $\arg(-z) \equiv \arg(z) + \pi$ et $\arg(z z') \equiv \arg(z) + \arg(z')$ se traduisent géométriquement :
- la symétrie par rapport à l'axe réel change un angle orienté en son opposé ;
- la symétrie centrale de centre $O$ ajoute $\pi$ à un argument ;
- composer une rotation d'angle $\theta$ et une rotation d'angle $\theta'$ (même centre) donne une rotation d'angle $\theta + \theta'$.

**Exemple résolu : alignement par les arguments.** Montrons que les points d'affixes $1$, $1 + i$ et $1 + 2i$ sont alignés : ils ont tous pour partie réelle $1$. Par les complexes :
$$\frac{(1 + 2i) - 1}{(1 + i) - 1} = \frac{2i}{i} = 2 \in \mathbb{R}.$$
Un quotient réel signifie que les vecteurs sont colinéaires, donc les points sont alignés. C'est le critère de la section suivante.

> **Erreur classique.** Dans $\arg\left(\frac{c - a}{b - a}\right)$, l'ordre des points est $(\overrightarrow{AB}\,;\overrightarrow{AC})$ : en échangeant $B$ et $C$, on obtient l'angle opposé. Écrire $\arg\left(\frac{b - a}{c - a}\right)$ donne $\left(\overrightarrow{AC}\,;\overrightarrow{AB}\right)$, qui n'est pas le même angle si le triangle n'est pas aplati.`,
      },
      {
        title: "6. Critères complexes : alignement, orthogonalité, cocyclicité et triangles remarquables",
        kind: "cours",
        body: r`Dans toute cette section, $A$, $B$, $C$, $D$ sont des points du plan complexe d'affixes $a$, $b$, $c$, $d$, et les quotients ne sont considérés que lorsque leur dénominateur est non nul.

**Théorème (alignement).** Les points $A$, $B$, $C$ distincts sont alignés si et seulement si
$$\frac{c - a}{b - a} \in \mathbb{R}.$$
**Démonstration.** $\frac{c - a}{b - a} \in \mathbb{R} \iff \arg\left(\frac{c - a}{b - a}\right) \equiv 0 \text{ ou } \pi \pmod{\pi} \iff \left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv 0 \pmod{\pi}$, ce qui signifie exactement que les vecteurs $\overrightarrow{AB}$ et $\overrightarrow{AC}$ sont colinéaires, c'est-à-dire que $A$, $B$, $C$ sont alignés. $\square$

**Théorème (orthogonalité en un point).** Les droites $(AB)$ et $(AC)$ sont perpendiculaires si et seulement si
$$\frac{c - a}{b - a} \in i\mathbb{R}^*, \quad \text{c'est-à-dire } \operatorname{Re}\left(\frac{c - a}{b - a}\right) = 0.$$
**Démonstration.** $(AB) \perp (AC)$ équivaut à $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv \frac{\pi}{2} \pmod{\pi}$, c'est-à-dire $\arg\left(\frac{c - a}{b - a}\right) \equiv \frac{\pi}{2} \pmod{\pi}$ : le quotient est imaginaire pur et non nul. $\square$

**Cas de deux droites quelconques.** Les droites $(AB)$ et $(CD)$ sont perpendiculaires si et seulement si $\dfrac{d - c}{b - a} \in i\mathbb{R}^*$. Elles sont parallèles si et seulement si $\dfrac{d - c}{b - a} \in \mathbb{R}^*$. Dans le cas d'une perpendicularité, on peut aussi écrire, sans quotient,
$$\operatorname{Re}\left((d - c)\overline{(b - a)}\right) = 0,$$
qui n'est autre que l'expression complexe du produit scalaire nul : en effet, pour $u, v$ d'affixes $u$ et $v$, $\operatorname{Re}(u\overline{v})$ est le produit scalaire des vecteurs correspondants.

**Exemple résolu.** Soient $A(1 + i)$, $B(3 + i)$ et $C(2 + 3i)$. Alors $\frac{c - a}{b - a} = \frac{1 + 2i}{2}$, qui n'est ni réel ni imaginaire pur : le triangle n'est ni aplati ni rectangle en $A$. En revanche, $AB = 2$ et $AC = \sqrt{1 + 4} = \sqrt5$. Pour voir s'il est rectangle en $C$, calculons
$$\frac{b - c}{a - c} = \frac{1 - 2i}{-1 - 2i} = \frac{(1 - 2i)(-1 + 2i)}{1 + 4} = \frac{-1 + 2i + 2i + 4}{5} = \frac{3 + 4i}{5}.$$
Ce quotient n'est pas imaginaire pur ; le triangle n'est pas rectangle en $C$. (On peut vérifier de même en $B$ : $\frac{a - b}{c - b} = \frac{-2}{-1 + 2i} = \frac{2(1 + 2i)}{5}$, non imaginaire pur.) Le triangle n'a aucun angle droit.

**Théorème (cocyclicité ou alignement de quatre points).** Soient $A, B, C, D$ quatre points **distincts**. Alors $A, B, C, D$ sont cocycliques (situés sur un même cercle) ou alignés si et seulement si le nombre complexe
$$\frac{(c - a)(d - b)}{(c - b)(d - a)} \quad \text{est réel.}$$
**Démonstration.** $A, B, C, D$ sont cocycliques ou alignés si et seulement si les points $C$ et $D$ voient le segment $[AB]$ sous le même angle (orienté modulo $\pi$) : en effet, dans un cercle, deux angles inscrits qui interceptent le même arc sont égaux (modulo $\pi$ si les points ne sont pas du même côté de $(AB)$), et la réciproque est le théorème de l'angle inscrit. Cette condition s'écrit
$$\left(\overrightarrow{CA}\,;\overrightarrow{CB}\right) \equiv \left(\overrightarrow{DA}\,;\overrightarrow{DB}\right) \pmod{\pi}.$$
Or $\arg\left(\frac{b - c}{a - c}\right) \equiv \left(\overrightarrow{CA}\,;\overrightarrow{CB}\right)$ et $\arg\left(\frac{b - d}{a - d}\right) \equiv \left(\overrightarrow{DA}\,;\overrightarrow{DB}\right)$. La condition équivaut donc à
$$\arg\left(\frac{(b - c)(a - d)}{(a - c)(b - d)}\right) \equiv 0 \pmod{\pi},$$
c'est-à-dire à la réalité du quotient. Or, en multipliant numérateur et dénominateur par $-1$ deux fois au numérateur et deux fois au dénominateur,
$$\frac{(b - c)(a - d)}{(a - c)(b - d)} = \frac{(c - b)(d - a)}{(c - a)(d - b)} = \left(\frac{(c - a)(d - b)}{(c - b)(d - a)}\right)^{-1},$$
qui est réel si et seulement si son inverse l'est. $\square$

**Exemple résolu.** Montrons que $A(0)$, $B(1)$, $C(i)$ et $D(1 + i)$ sont cocycliques. Calculons :
$$\frac{(c - a)(d - b)}{(c - b)(d - a)} = \frac{i \cdot i}{(i - 1)(1 + i)} = \frac{-1}{i + i^2 - 1 - i} = \frac{-1}{-2} = \frac12 \in \mathbb{R}.$$
Ils sont donc cocycliques. On peut identifier le cercle : les quatre points sont sur le cercle de centre $\frac{1+i}{2}$ et de rayon $\frac{\sqrt2}{2}$, car $\left|0 - \frac{1+i}{2}\right| = \left|1 - \frac{1+i}{2}\right| = \left|i - \frac{1+i}{2}\right| = \left|1 + i - \frac{1+i}{2}\right| = \frac{\sqrt2}{2}$. En effet, $A(0)$, $B(1)$, $D(1+i)$, $C(i)$ forment dans cet ordre les sommets du carré $ABDC$ : ses quatre sommets sont bien cocycliques.

**Exemple (non-cocycliques).** Pour $A(0)$, $B(1)$, $C(i)$ et $D(2)$, on a
$$\frac{(c - a)(d - b)}{(c - b)(d - a)} = \frac{i \cdot 1}{(i - 1) \cdot 2} = \frac{i}{2(i - 1)} = \frac{i(-1 - i)}{4} = \frac{1 - i}{4} \notin \mathbb{R}.$$
Ces quatre points ne sont ni cocycliques ni alignés.

**Triangle équilatéral.** Soient $A$, $B$ deux points distincts. Le triangle $ABC$ est équilatéral direct (c'est-à-dire que $(\overrightarrow{AB}\,;\overrightarrow{AC}) \equiv \frac{\pi}{3} \pmod{2\pi}$) si et seulement si
$$\frac{c - a}{b - a} = e^{i\frac{\pi}{3}} = \frac12 + i\frac{\sqrt3}{2}, \quad \text{soit } c = a + e^{i\frac{\pi}{3}}(b - a).$$
Le triangle $ABC$ est équilatéral indirect si $\frac{c - a}{b - a} = e^{-i\frac{\pi}{3}}$, soit $c = a + e^{-i\frac{\pi}{3}}(b - a)$. Il est donc équilatéral (sans préciser l'orientation) si et seulement si
$$\frac{c - a}{b - a} = e^{\pm i\frac{\pi}{3}}.$$
Il y a donc deux triangles équilatéraux de côté $[AB]$, symétriques par rapport à la droite $(AB)$.

**Caractérisation par une identité polynomiale.** Pour $A$, $B$, $C$ distincts, le triangle $ABC$ est équilatéral si et seulement si
$$a^2 + b^2 + c^2 = ab + bc + ca.$$
**Démonstration.** Posons $u = c - a$ et $v = b - a$. Alors
$$a^2 + b^2 + c^2 - ab - bc - ca = u^2 - uv + v^2.$$
Vérifions : $u^2 - uv + v^2 = (c - a)^2 - (c - a)(b - a) + (b - a)^2 = c^2 - 2ac + a^2 - bc + ab + ac - a^2 + b^2 - 2ab + a^2 = a^2 + b^2 + c^2 - ac - bc - ab$. Or, en posant $t = \frac{u}{v}$ (bien défini car $v \ne 0$),
$$u^2 - uv + v^2 = v^2(t^2 - t + 1), \qquad t^2 - t + 1 = \left(t - e^{i\frac{\pi}{3}}\right)\left(t - e^{-i\frac{\pi}{3}}\right),$$
car $e^{i\pi/3} + e^{-i\pi/3} = 1$ et $e^{i\pi/3} e^{-i\pi/3} = 1$. Ainsi $u^2 - uv + v^2 = 0 \iff t = e^{\pm i\pi/3} \iff \frac{c - a}{b - a} = e^{\pm i\pi/3}$, ce qui est exactement la condition pour que $ABC$ soit équilatéral. $\square$

**Triangle rectangle isocèle.** Le triangle $ABC$ est rectangle isocèle en $A$ si et seulement si
$$\frac{c - a}{b - a} = i \quad \text{ou} \quad \frac{c - a}{b - a} = -i.$$
En effet, $|c - a| = |b - a|$ (isocèle en $A$) et $\arg\left(\frac{c - a}{b - a}\right) \equiv \pm\frac{\pi}{2} \pmod{2\pi}$ (angle droit en $A$).

**Autres triangles.** $ABC$ est isocèle en $A$ si et seulement si $|c - a| = |b - a|$, c'est-à-dire $\left|\frac{c - a}{b - a}\right| = 1$. Il est rectangle en $A$ si et seulement si $\operatorname{Re}\left(\frac{c - a}{b - a}\right) = 0$. Un triangle est dit **direct** lorsque $A, B, C$ se suivent dans le sens trigonométrique, ce qui correspond à $\arg\left(\frac{c - a}{b - a}\right) \in ]0\,;\pi[$.

> **Piège.** Le critère d'alignement utilise un quotient **réel** (cela inclut le cas d'un quotient négatif, angle $\pi$) ; le critère d'orthogonalité utilise un quotient **imaginaire pur non nul**. Un quotient réel nul est impossible car $c \ne a$ ; en revanche un quotient imaginaire pur peut être nul si $c = a$, d'où l'exclusion $i\mathbb{R}^*$.`,
      },
      {
        title: "7. Transformations du plan : translation, homothétie, rotation, similitude directe",
        kind: "cours",
        body: r`Dans cette section, le plan complexe est muni d'un repère orthonormé direct, et $z$ désigne l'affixe d'un point $M$ quelconque, $z'$ celle de son image $M'$ par une transformation.

**1) Translation.** Soit $t \in \mathbb{C}$ et $\vec t$ le vecteur d'affixe $t$. La translation de vecteur $\vec t$ est définie par
$$z' = z + t.$$
En effet, $M' = M + \vec t$ se traduit sur les affixes par l'addition. L'écriture complexe est unique : $t = z' - z$ pour n'importe quel point $M$.

**2) Homothétie.** Soit $\Omega$ un point d'affixe $\omega$ et $k \in \mathbb{R}^*$. L'homothétie de centre $\Omega$ et de rapport $k$ est définie par
$$z' - \omega = k(z - \omega), \qquad \text{soit } z' = kz + (1 - k)\omega.$$
Le centre $\Omega$ est le seul point fixe (car $z' = z \iff (k - 1)(z - \omega) = 0 \iff z = \omega$). Pour $k > 0$, les points $M$ et $M'$ sont du même côté de $\Omega$ ; pour $k < 0$, ils sont de part et d'autre. Le cas $k = -1$ est la **symétrie centrale** de centre $\Omega$ : $z' = 2\omega - z$.

**3) Rotation.** Soit $\Omega(\omega)$ et $\alpha \in \mathbb{R}$. La rotation de centre $\Omega$ et d'angle $\alpha$ est définie par
$$z' - \omega = e^{i\alpha}(z - \omega), \qquad \text{soit } z' = e^{i\alpha}z + (1 - e^{i\alpha})\omega.$$
**Justification.** La rotation conserve les distances : $M'\Omega = M\Omega$. Elle multiplie l'angle orienté par $e^{i\alpha}$ : $\left(\overrightarrow{\Omega M}\,;\overrightarrow{\Omega M'}\right) \equiv \alpha \pmod{2\pi}$. Donc $\frac{z' - \omega}{z - \omega}$ a pour module $1$ et pour argument $\alpha$, d'où $\frac{z' - \omega}{z - \omega} = e^{i\alpha}$. Autrement dit, $z' - \omega$ s'obtient en multipliant $z - \omega$ par $e^{i\alpha}$. On retrouve les cas particuliers :
- rotation de centre $O$ et d'angle $\frac{\pi}{2}$ : $z' = iz$ ;
- rotation de centre $O$ et d'angle $-\frac{\pi}{2}$ : $z' = -iz$ ;
- rotation de centre $O$ et d'angle $\pi$ : $z' = -z$ (symétrie centrale de centre $O$).

**Exemple résolu.** Soit $A$ d'affixe $a = 1 + 2i$ et $r$ la rotation de centre $A$ et d'angle $\frac{\pi}{2}$. L'image $B$ de $O$ a pour affixe
$$z_B - a = e^{i\pi/2}(0 - a) = i(-1 - 2i) = -i - 2i^2 = 2 - i,$$
donc $z_B = 2 - i + 1 + 2i = 3 + i$. **Vérification.** $AB = |z_B - a| = |2 - i| = \sqrt5$ et $AO = |0 - a| = |1 + 2i| = \sqrt5$, donc $AB = AO$. De plus
$$\frac{z_B - a}{0 - a} = \frac{2 - i}{-1 - 2i} = \frac{(2 - i)(-1 + 2i)}{5} = \frac{-2 + 4i + i + 2}{5} = \frac{5i}{5} = i = e^{i\pi/2},$$
donc $\left(\overrightarrow{AO}\,;\overrightarrow{AB}\right) \equiv \frac{\pi}{2} \pmod{2\pi}$. $\checkmark$ L'affixe de $B$ est bien $3 + i$.

**4) Similitude directe.** On appelle **similitude directe** toute transformation du plan d'écriture complexe
$$z' = a z + b, \qquad a \in \mathbb{C}^*, \quad b \in \mathbb{C}.$$
Le nombre $a$ est le **rapport complexe** (ou multiplicateur) de la similitude. Interprétation : si $M$ et $N$ ont pour images $M'$ et $N'$, alors
$$z_{M'} - z_{N'} = a(z_M - z_N),$$
donc $M'N' = |a|\,MN$ et $\left(\overrightarrow{MN}\,;\overrightarrow{M'N'}\right) \equiv \arg(a) \pmod{2\pi}$. Une similitude directe multiplie toutes les distances par le **rapport** $|a| > 0$ et ajoute l'**angle** $\arg(a) \pmod{2\pi}$ à tous les angles orientés : elle conserve donc les angles orientés, les alignements, les orthogonalités et les rapports de distances.

**Étude des éléments caractéristiques.** Deux cas se présentent.
- Si $a = 1$, alors $z' = z + b$ : c'est la **translation** de vecteur d'affixe $b$ (l'identité si $b = 0$).
- Si $a \ne 1$, l'application possède un unique point fixe $\Omega$ d'affixe $\omega$, solution de $z = az + b$, soit
$$\omega = \frac{b}{1 - a}.$$
Pour tout $z$, on vérifie que $a\omega + b = \omega$, donc
$$z' - \omega = a(z - \omega).$$
Ainsi la similitude directe de rapport $|a|$, d'angle $\arg(a)$ et de centre $\Omega$ est la composée (commutative) de l'homothétie de centre $\Omega$ et de rapport $|a|$ avec la rotation de centre $\Omega$ et d'angle $\arg(a)$. On l'appelle **similitude directe de centre $\Omega$**, de rapport $|a|$ et d'angle $\arg(a)$.

**Démonstration de l'existence et de l'unicité du point fixe.** Si $a = 1$, l'équation $z = z + b$ n'a aucune solution lorsque $b \ne 0$ (et toutes les solutions lorsque $b = 0$, identité). Si $a \ne 1$, l'équation $z = az + b$ équivaut à $(1 - a)z = b$, qui admet l'unique solution $\omega = \frac{b}{1 - a}$ car $1 - a \ne 0$. $\square$

**Exemple résolu.** Soit $s$ la transformation d'écriture complexe $z' = (1 + i)z + 2$. Ici $a = 1 + i \ne 1$, donc $s$ est une similitude directe de rapport $|a| = \sqrt2$ et d'angle $\arg(a) = \frac{\pi}{4}$. Son centre est le point fixe :
$$\omega = \frac{2}{1 - (1 + i)} = \frac{2}{-i} = \frac{2i}{-i^2} = 2i.$$
**Vérification** : $s(2i) = (1 + i)(2i) + 2 = 2i + 2i^2 + 2 = 2i - 2 + 2 = 2i$. $\checkmark$ Ainsi $s$ est la composée de l'homothétie de centre $\Omega(2i)$ et de rapport $\sqrt2$ avec la rotation de centre $\Omega(2i)$ et d'angle $\frac{\pi}{4}$.

**Exemple.** L'image de $O$ par la similitude $z' = (1 + i)z + 1 - i$ est $z' = 1 - i$. Son centre est
$$\omega = \frac{1 - i}{1 - (1 + i)} = \frac{1 - i}{-i} = \frac{(1 - i)i}{-i^2} = i - i^2 = 1 + i.$$
Vérification : $(1 + i)(1 + i) + 1 - i = 2i + 1 - i = 1 + i$. $\checkmark$

**5) Similitudes indirectes (hors programme strict, pour information).** Les transformations d'écriture $z' = a\overline{z} + b$ ($a \in \mathbb{C}^*$) sont des **similitudes indirectes** : elles multiplient les distances par $|a|$ et **renversent** les angles orientés (une symétrie axiale suivie d'une similitude directe). La symétrie par rapport à l'axe réel est $z' = \overline{z}$ ; la symétrie par rapport à la droite passant par $O$ et de direction d'argument $\theta$ est $z' = e^{2i\theta}\overline{z}$.

**6) Composition.** La composée de deux similitudes directes $z \mapsto a_1 z + b_1$ et $z \mapsto a_2 z + b_2$ (dans cet ordre) est $z \mapsto a_2(a_1 z + b_1) + b_2 = a_2a_1 z + (a_2b_1 + b_2)$ : c'est encore une similitude directe, de rapport $|a_2a_1| = |a_2||a_1|$ et d'angle $\arg(a_2a_1) \equiv \arg(a_2) + \arg(a_1) \pmod{2\pi}$. Les rapports se multiplient et les angles s'additionnent, comme les modules et arguments.

**Exemple : composée de deux rotations de même centre.** Si $r_1$ est la rotation de centre $A$ et d'angle $\alpha$, et $r_2$ la rotation de centre $A$ et d'angle $\beta$, alors
$$r_2(r_1(z)) - a = e^{i\beta}(r_1(z) - a) = e^{i(\alpha+\beta)}(z - a) :$$
la composée est la rotation de centre $A$ et d'angle $\alpha + \beta$. En revanche, la composée de deux rotations de centres différents est en général une rotation d'angle la somme des angles (ou une translation si $\alpha + \beta \equiv 0 \pmod{2\pi}$), mais son centre n'est pas évident : il se calcule par l'écriture complexe.

> **Erreurs classiques.** La rotation de centre $\Omega$ n'est pas $z' = e^{i\alpha}z$ mais $z' - \omega = e^{i\alpha}(z - \omega)$. L'homothétie de rapport $k$ et de centre $\Omega$ n'est pas $z' = kz$. Une application $z' = az + b$ avec $a \ne 0$ n'est pas « une rotation » en général : c'est une similitude directe, et c'est une rotation (à centre) seulement si $|a| = 1$. Enfin, $z' = a\overline{z} + b$ n'est pas une similitude directe, mais indirecte.`,
      },
      {
        title: "8. Triangles remarquables et ensembles de points du plan complexe",
        kind: "cours",
        body: r`**Construire un triangle équilatéral.** Soient $A(a)$ et $B(b)$ deux points distincts. Les deux points $C$ tels que $ABC$ soit équilatéral ont pour affixes
$$c = a + e^{i\frac{\pi}{3}}(b - a) = a + \left(\frac12 + i\frac{\sqrt3}{2}\right)(b - a) \quad \text{et} \quad c' = a + e^{-i\frac{\pi}{3}}(b - a) = a + \left(\frac12 - i\frac{\sqrt3}{2}\right)(b - a).$$
Le premier donne le triangle équilatéral direct, le second le triangle équilatéral indirect ; ils sont symétriques par rapport à $(AB)$.
**Exemple.** $A(0)$, $B(2)$ : $c = e^{i\pi/3} \cdot 2 = 1 + i\sqrt3$ et $c' = 1 - i\sqrt3$. Vérification : $AB = AC = BC = 2$, car $|1 + i\sqrt3| = 2$ et $|1 + i\sqrt3 - 2| = |-1 + i\sqrt3| = 2$. $\checkmark$

**Construire un carré.** Soient $A(a)$ et $B(b)$ deux sommets consécutifs d'un carré $ABCD$ parcouru dans le sens trigonométrique. Alors
$$d = a + i(b - a), \qquad c = b + i(b - a).$$
**Exemple.** $A(0)$, $B(1)$ : $d = i$ et $c = 1 + i$ ; on retrouve le carré unité. Avec $A(1 + i)$ et $B(3 + i)$ : $d = 1 + i + 2i = 1 + 3i$ et $c = 3 + 3i$.

**Ensemble de points : les quatre types fondamentaux.** Soit $E$ un ensemble de points $M$ d'affixe $z$.
- **Équation $|z - a| = r$** avec $r > 0$ : $E$ est le **cercle** de centre $A(a)$ et de rayon $r$. Si $r = 0$, $E = \{A\}$ ; si $r < 0$, $E = \varnothing$.
- **Équation $|z - a| = |z - b|$** avec $a \ne b$ : $E$ est la **médiatrice** du segment $[AB]$. En effet, $|z - a| = |z - b| \iff MA = MB$.
- **Équation $\arg(z - a) \equiv \alpha \pmod{2\pi}$** : $E$ est la **demi-droite** de sommet $A$, de direction le vecteur d'argument $\alpha$, **privée de $A$** (demi-droite ouverte). En effet, $z - a$ doit être non nul et avoir pour argument $\alpha$.
- **Équation $\arg(z - a) \equiv \alpha \pmod{\pi}$** : $E$ est la **droite** passant par $A$ et de direction d'argument $\alpha$, privée de $A$. On peut aussi l'écrire $\frac{z - a}{e^{i\alpha}} \in \mathbb{R}^*$, ou $\operatorname{Im}\left(e^{-i\alpha}(z - a)\right) = 0$ avec $z \ne a$.
- **Équations réelles** : $\operatorname{Re}(z) = c$ est la droite verticale $x = c$ ; $\operatorname{Im}(z) = c$ est la droite horizontale $y = c$. Plus généralement, l'ensemble des points $M(z)$ tels que $\operatorname{Re}(e^{-i\alpha}(z - a)) = d$ est une droite perpendiculaire au vecteur d'argument $\alpha$ (si $d = 0$, c'est la droite passant par $A$ de direction $\alpha + \frac{\pi}{2}$).

**Exemple résolu : médiatrice.** Déterminons l'ensemble $E = \{M(z) \mid |z - 1| = |z - 2i|\}$. Écrivons $z = x + iy$ avec $x, y \in \mathbb{R}$ :
$$|z - 1|^2 = |z - 2i|^2 \iff (x - 1)^2 + y^2 = x^2 + (y - 2)^2.$$
En développant : $x^2 - 2x + 1 + y^2 = x^2 + y^2 - 4y + 4$, soit $-2x + 1 = -4y + 4$, c'est-à-dire
$$2x - 4y + 3 = 0 \quad \text{ou} \quad x - 2y + \frac32 = 0.$$
$E$ est la médiatrice du segment $[AB]$ avec $A(1)$ et $B(2i)$ : c'est bien une droite. **Contrôle** : le milieu $I$ de $[AB]$ a pour affixe $\frac{1 + 2i}{2}$, soit $I\left(\frac12\,;1\right)$ ; il vérifie $\frac12 - 2 + \frac32 = 0$. $\checkmark$ Le vecteur $\overrightarrow{AB}$ a pour coordonnées $(-1\,;2)$, et un vecteur normal à la droite $x - 2y + \frac32 = 0$ est $(1\,;-2) = -\overrightarrow{AB}$ : la droite est bien perpendiculaire à $(AB)$. $\checkmark$

**Exemple résolu : cercle.** L'ensemble $E = \{M(z) \mid |z - 1 - i| = 2\}$ est le cercle de centre $A(1 + i)$ et de rayon $2$. En posant $z = x + iy$ : $(x - 1)^2 + (y - 1)^2 = 4$, équation du cercle de centre $(1\,;1)$ et de rayon $2$.

**Exemple résolu : demi-droite.** L'ensemble $F = \{M(z) \mid \arg(z - 1 - i) \equiv \frac{\pi}{4} \pmod{2\pi}\}$ est la demi-droite de sommet $A(1 + i)$, de direction le vecteur $\left(\frac{\sqrt2}{2}\,;\frac{\sqrt2}{2}\right)$, privée de $A$. Ses points sont les $z = 1 + i + t(1 + i)$ avec $t > 0$, c'est-à-dire $z = (1 + t)(1 + i)$, $t > 0$.

**Exemple résolu : droite.** L'ensemble $G = \{M(z) \mid \arg(z - 2) \equiv \frac{\pi}{3} \pmod{\pi}\}$ est la droite passant par $A(2)$ et de direction d'argument $\frac{\pi}{3}$, privée de $A$. Un point $M(z)$ y appartient si et seulement si $z - 2 = t e^{i\pi/3}$ avec $t \in \mathbb{R}^*$.

**Lien avec la partie réelle et imaginaire.** Pour $z = x + iy$ :
- $|z - a| = r$ donne l'équation cartésienne d'un cercle (après développement) ;
- $|z - a| = |z - b|$ donne l'équation cartésienne d'une droite (les termes en $x^2 + y^2$ s'éliminent) ;
- $\arg(z - a) \equiv \alpha \pmod{\pi}$ donne $\operatorname{Im}\left(e^{-i\alpha}(z - a)\right) = 0$, équation d'une droite passant par $A$.

**Cercle de diamètre $[AB]$.** L'ensemble des points $M(z)$ tels que $\left(\overrightarrow{MA}\,;\overrightarrow{MB}\right) \equiv \frac{\pi}{2} \pmod{\pi}$ est le cercle de diamètre $[AB]$, privé de $A$ et $B$. En effet, l'angle $\widehat{AMB}$ est droit si et seulement si $M$ appartient à ce cercle (théorème de l'angle droit), et la condition s'écrit
$$\frac{z - b}{z - a} \in i\mathbb{R}^*, \qquad \text{soit } \operatorname{Re}\left(\frac{z - b}{z - a}\right) = 0, \ z \ne a, b.$$
On peut montrer que cela équivaut à $\left|z - \frac{a + b}{2}\right| = \frac{|a - b|}{2}$ avec $z \ne a, b$.

**Exemple.** Cercle de diamètre $[AB]$ avec $A(0)$ et $B(2)$ : centre $1$, rayon $1$, ensemble $\{z \mid |z - 1| = 1,\ z \ne 0,\ z \ne 2\}$ ; en $z = 0$ ou $z = 2$, le quotient n'est pas défini, on rajoute les points $A$ et $B$ en acceptant l'angle plat. Le cercle complet est $|z - 1| = 1$.

> **Erreur classique.** Ne pas oublier que $\arg(z - a) \equiv \alpha \pmod{2\pi}$ donne une **demi-droite ouverte** (le point $A$ est exclu, et il n'y a qu'un seul sens de parcours), tandis que $\arg(z - a) \equiv \alpha \pmod{\pi}$ donne une **droite privée de $A$**. De même, $|z - a| = r$ n'est un cercle que si $r > 0$ ; pour $r = 0$ c'est un point.`,
      },
      {
        title: "Erreurs fréquentes et pièges",
        body: r`- **Parler de l'argument de $0$.** Le nombre $0$ n'a pas d'argument et ne s'écrit pas $r e^{i\theta}$ avec $r > 0$. Toute formule sur les arguments suppose les nombres concernés non nuls.
- **Oublier le « modulo $2\pi$ ».** Écrire $\arg(zz') = \arg z + \arg z'$ sans préciser modulo $2\pi$ est faux : $\arg$ n'est pas une fonction bien définie de $\mathbb{C}^*$ dans $\mathbb{R}$. On écrit $\arg(zz') \equiv \arg z + \arg z' \pmod{2\pi}$.
- **Se tromper de quadrant.** Pour $z = -1 - i\sqrt3$, $\cos\theta = -\frac12$ ne suffit pas : le sinus vaut $-\frac{\sqrt3}{2}$, donc $\theta \equiv -\frac{2\pi}{3} \pmod{2\pi}$ et non $\frac{2\pi}{3}$. Toujours regarder les signes de $a$ et $b$.
- **Confondre forme algébrique et forme exponentielle.** $e^{i\theta}$ est de module $1$ ; écrire $2 + 3i = e^{i\theta}$ ou $e^{i\theta} = \cos\theta + i\sin\theta$ avec un module différent de $1$ est faux. Pour $z = a + ib$, on écrit $z = |z|e^{i\theta}$.
- **Croire que $e^{i\theta}$ est une exponentielle réelle.** $e^{i\theta}$ ne dépasse jamais $1$ en module et ne vérifie pas les règles de croissance de l'exponentielle réelle : c'est une notation pour $\cos\theta + i\sin\theta$.
- **Écrire $(e^{i\theta})^n = e^{i\theta^n}$.** La bonne règle est $(e^{i\theta})^n = e^{in\theta}$ : on multiplie l'argument par $n$.
- **Confondre Moivre et puissance classique.** $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$, et non $\cos^n\theta + i\sin^n\theta$.
- **Oublier le facteur $\frac12$ ou le $2i$ dans Euler.** $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$. Pour $\sin$, diviser par $2i$ revient à multiplier par $-\frac{i}{2}$ : $\sin\theta = \frac{i}{2}(e^{-i\theta} - e^{i\theta})$.
- **Ne donner qu'une seule racine $n$-ième.** Pour $z_0 \ne 0$, l'équation $z^n = z_0$ a exactement $n$ solutions distinctes. Les angles $\frac{\theta_0 + 2k\pi}{n}$ donnent $n$ points distincts sur le cercle de rayon $|z_0|^{1/n}$.
- **Se tromper dans les angles des racines de l'unité.** Pour $n = 3$, les racines sont $e^{i\cdot 0} = 1$, $e^{i\frac{2\pi}{3}}$ et $e^{i\frac{4\pi}{3}}$ (et non $e^{i\frac{\pi}{3}}$ ou $e^{i\frac{2\pi}{3}}$ deux fois).
- **Confondre l'ordre dans un angle orienté.** $\arg\left(\frac{c - a}{b - a}\right) \equiv \left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \pmod{2\pi}$. Le quotient $\frac{b - a}{c - a}$ donne l'angle opposé.
- **Inverser le critère d'alignement et d'orthogonalité.** Alignés : quotient **réel** (positif ou négatif). Orthogonaux : quotient **imaginaire pur non nul**. Un quotient imaginaire pur nul correspondrait à $c = a$, cas dégénéré.
- **Oublier le cas d'orientation dans un triangle équilatéral.** $ABC$ est équilatéral si $\frac{c - a}{b - a} = e^{i\pi/3}$ **ou** $e^{-i\pi/3}$. Pour un triangle équilatéral **direct**, on prend $e^{i\pi/3}$ ; pour le triangle indirect, $e^{-i\pi/3}$.
- **Se tromper dans la formule de rotation.** La rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ est $z' - \omega = e^{i\alpha}(z - \omega)$, et non $z' = e^{i\alpha}z$ (celle-ci est la rotation de centre $O$).
- **Appliquer la formule de l'homothétie avec un rapport complexe.** L'homothétie $z' - \omega = k(z - \omega)$ a un rapport $k$ **réel** non nul. Si $k$ est complexe, on parle de similitude directe.
- **Croire que $z' = az + b$ est toujours une rotation.** C'est une similitude directe de rapport $|a|$ et d'angle $\arg(a)$. C'est une rotation seulement si $|a| = 1$ (et $a \ne 1$), une translation si $a = 1$, une homothétie si $a \in \mathbb{R}^*$.
- **Oublier le centre dans l'écriture d'une similitude.** Pour $a \ne 1$, le centre est $\omega = \frac{b}{1 - a}$, et l'écriture centrée est $z' - \omega = a(z - \omega)$. Ne pas confondre $b$ et $\omega$.
- **Confondre demi-droite et droite pour un ensemble de points.** $\arg(z - a) \equiv \alpha \pmod{2\pi}$ : demi-droite ouverte. $\arg(z - a) \equiv \alpha \pmod{\pi}$ : droite privée de $A$. Dans les deux cas, le point $A$ n'appartient pas à l'ensemble (l'argument de $0$ n'existe pas).
- **Oublier les points exclus dans un cercle de diamètre.** La condition $\operatorname{Re}\left(\frac{z - b}{z - a}\right) = 0$ n'a de sens que si $z \ne a$ et $z \ne b$ ; le cercle complet s'obtient en rajoutant les extrémités du diamètre.
- **Mal appliquer le critère de cocyclicité.** Le quotient $\frac{(c - a)(d - b)}{(c - b)(d - a)}$ doit être **réel** ; un quotient imaginaire pur correspond en général à une orthogonalité, pas à une cocyclicité. Le critère suppose les quatre points distincts.
- **Confondre $z$ et $\overline{z}$ dans les transformations.** $z' = a\overline{z} + b$ est une similitude **indirecte** (elle renverse les angles orientés), pas une similitude directe.

> **Réflexe.** Traduire chaque énoncé géométrique par une égalité complexe, vérifier les hypothèses de non-nullité des quotients, puis revenir à la géométrie par une phrase de conclusion.`,
      },
      {
        title: "Approfondissement — niveau grands lycées (LLG / Henry-IV)",
        kind: "approfondissement",
        body: r`Les compléments ci-dessous dépassent le cadre strict du programme de mathématiques expertes ; ils sont signalés comme **hors programme strict** et sont destinés aux élèves qui visent les devoirs de type LLG / Henry-IV et les concours.

**A. Sommes trigonométriques et facteurs $e^{i\theta}$.** Pour $\theta \notin 2\pi\mathbb{Z}$ et $n \in \mathbb{N}^*$, on a
$$1 + e^{i\theta} + e^{2i\theta} + \cdots + e^{in\theta} = \frac{e^{i(n+1)\theta} - 1}{e^{i\theta} - 1} = e^{i\frac{n\theta}{2}}\,\frac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}.$$
**Démonstration.** La première égalité est la somme des $n + 1$ termes d'une suite géométrique de raison $e^{i\theta} \ne 1$. Pour la seconde, on met en facteur $e^{i\frac{(n+1)\theta}{2}}$ au numérateur et $e^{i\frac{\theta}{2}}$ au dénominateur :
$$\frac{e^{i(n+1)\theta} - 1}{e^{i\theta} - 1} = \frac{e^{i\frac{(n+1)\theta}{2}}\left(e^{i\frac{(n+1)\theta}{2}} - e^{-i\frac{(n+1)\theta}{2}}\right)}{e^{i\frac{\theta}{2}}\left(e^{i\frac{\theta}{2}} - e^{-i\frac{\theta}{2}}\right)} = e^{i\frac{n\theta}{2}}\,\frac{2i\sin\frac{(n+1)\theta}{2}}{2i\sin\frac{\theta}{2}}.$$
En prenant parties réelle et imaginaire, on obtient les deux formules classiques :
$$1 + \cos\theta + \cos(2\theta) + \cdots + \cos(n\theta) = \frac{\sin\frac{(n+1)\theta}{2}\cos\frac{n\theta}{2}}{\sin\frac{\theta}{2}},$$
$$\sin\theta + \sin(2\theta) + \cdots + \sin(n\theta) = \frac{\sin\frac{n\theta}{2}\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}.$$
**Exemple.** Pour $\theta = \frac{2\pi}{3}$ et $n = 2$, on a $\cos\frac{2\pi}{3} + \cos\frac{4\pi}{3} = -\frac12 - \frac12 = -1$, et en effet $1 + \cos\frac{2\pi}{3} + \cos\frac{4\pi}{3} = 0$. Plus généralement, pour $N \ge 2$, en prenant $\theta = \frac{2\pi}{N}$ dans la somme $1 + e^{i\theta} + \cdots + e^{i(N-1)\theta} = 0$, on retrouve que la somme des racines $N$-ièmes de l'unité est nulle.

**B. Linéarisation générale et formule du binôme.** La méthode d'Euler donne, pour tout $n \in \mathbb{N}$,
$$\cos^n\theta = \frac{1}{2^n}\sum_{k=0}^{n} \binom{n}{k} e^{i(n - 2k)\theta}, \qquad \sin^n\theta = \frac{1}{(2i)^n}\sum_{k=0}^{n} (-1)^k \binom{n}{k} e^{i(n - 2k)\theta}.$$
En regroupant les termes symétriques ($k$ et $n - k$), on obtient une combinaison linéaire de $\cos\bigl((n - 2k)\theta\bigr)$ (pour $n$ pair, il y a en plus un terme constant $\binom{n}{n/2}/2^n$). Exemple pour $n = 5$ :
$$\cos^5\theta = \frac{1}{16}\left(10\cos\theta + 5\cos(3\theta) + \cos(5\theta)\right).$$
Vérification par la formule : $(e^{i\theta} + e^{-i\theta})^5 = e^{5i\theta} + 5e^{3i\theta} + 10e^{i\theta} + 10e^{-i\theta} + 5e^{-3i\theta} + e^{-5i\theta} = 2\cos(5\theta) + 10\cos(3\theta) + 20\cos\theta$, et l'on divise par $2^5 = 32$. $\checkmark$

**C. Racines $n$-ièmes et polygones réguliers.** Pour $z_0 = r_0 e^{i\theta_0}$, les racines $z_k = r_0^{1/n} e^{i(\theta_0 + 2k\pi)/n}$ ($k = 0, \dots, n - 1$) sont les sommets d'un polygone régulier à $n$ côtés inscrit dans le cercle de centre $O$ et de rayon $r_0^{1/n}$. Leurs affixes sont les racines du polynôme $z^n - z_0$, donc (factorisation)
$$z^n - z_0 = \prod_{k=0}^{n-1}(z - z_k).$$
En identifiant le coefficient de $z^{n-1}$ (nul) et le terme constant ($-z_0$) dans le produit développé $\prod_{k=0}^{n-1}(z - z_k)$, on obtient sans calcul :
$$\sum_{k=0}^{n-1} z_k = 0 \quad (n \ge 2), \qquad (-1)^n \prod_{k=0}^{n-1} z_k = -z_0, \quad \text{soit} \quad \prod_{k=0}^{n-1} z_k = (-1)^{n+1} z_0 = (-1)^{n-1} z_0.$$
Pour $z_0 = 1$, le produit des racines $n$-ièmes de l'unité vaut donc $(-1)^{n-1}$. $\checkmark$

**Le pentagone régulier.** Pour $n = 5$, soit $\omega = e^{i\frac{2\pi}{5}}$ et $t = \omega + \omega^{-1} = 2\cos\frac{2\pi}{5}$. Comme $1 + \omega + \omega^2 + \omega^3 + \omega^4 = 0$, en divisant par $\omega^2$ :
$$\omega^2 + \omega + 1 + \omega^{-1} + \omega^{-2} = 0.$$
Or $\omega^2 + \omega^{-2} = t^2 - 2$, d'où $t^2 + t - 1 = 0$. Les solutions sont $t = \frac{-1 \pm \sqrt5}{2}$ ; comme $t = 2\cos\frac{2\pi}{5} > 0$, on a $t = \frac{\sqrt5 - 1}{2}$ et
$$\cos\frac{2\pi}{5} = \frac{\sqrt5 - 1}{4}, \qquad \cos\frac{4\pi}{5} = -\frac{\sqrt5 + 1}{4}.$$
On en déduit que le pentagone régulier est constructible à la règle et au compas (Gauss).

**D. Similitudes : composition et formes réduites.** Toute similitude directe s'écrit $z' = az + b$ avec $a \ne 0$. Si $a = 1$ et $b \ne 0$, c'est une translation ; si $a = 1$ et $b = 0$, l'identité ; si $a \ne 1$, c'est la similitude de centre $\omega = \frac{b}{1 - a}$, de rapport $|a|$ et d'angle $\arg(a)$. La composée de deux similitudes directes $s_1(z) = a_1z + b_1$ puis $s_2(z) = a_2z + b_2$ est $s_2 \circ s_1(z) = a_2a_1 z + (a_2b_1 + b_2)$ : rapport $|a_2a_1| = |a_2|\,|a_1|$ et angle $\arg(a_2a_1) \equiv \arg(a_2) + \arg(a_1) \pmod{2\pi}$. Selon les valeurs de $a$ et $b$, on retrouve les cas particuliers : si $a = 1$ et $b \ne 0$, c'est une translation ; si $a \ne 1$ et $\arg(a) \equiv 0 \pmod{2\pi}$ (donc $a \in \mathbb{R}^*$), c'est une homothétie de rapport $a$ ; si $|a| = 1$ et $a \ne 1$, c'est une rotation d'angle $\arg(a)$. Plus généralement, $z' - \omega = a(z - \omega)$ est la composée de l'homothétie de centre $\Omega$ et de rapport $|a|$ avec la rotation de centre $\Omega$ et d'angle $\arg(a)$. Les similitudes indirectes sont les applications $z' = a\overline{z} + b$ ($a \ne 0$) : elles multiplient les distances par $|a|$ et transforment un angle orienté en son opposé.

**Exemple.** La transformation $z' = (1 + i)z + 1 - i$ est une similitude directe de rapport $\sqrt2$ et d'angle $\frac{\pi}{4}$, de centre $\Omega(1 + i)$ (calculé à la section 7). Cherchons l'image de $O$ et de $I(1)$ : $s(0) = 1 - i$ et $s(1) = 1 + i + 1 - i = 2$. On vérifie que $s(1) - s(0) = 1 + i = (1 + i)(1 - 0)$ : le segment image a pour longueur $\sqrt2$ fois celle du segment initial, et l'angle est $\frac{\pi}{4}$.

**E. Cercle d'Apollonius.** Soient $A(a)$, $B(b)$ avec $a \ne b$, et $k > 0$, $k \ne 1$. L'ensemble des points $M(z)$ tels que $MA = k\,MB$, c'est-à-dire $|z - a| = k|z - b|$, est un cercle de centre
$$\omega = \frac{a - k^2 b}{1 - k^2} \qquad \text{et de rayon} \qquad R = \frac{k|a - b|}{|1 - k^2|}.$$
**Démonstration.** En élevant au carré : $(z - a)(\overline{z} - \overline{a}) = k^2(z - b)(\overline{z} - \overline{b})$. En développant et en regroupant les termes en $z\overline{z} = |z|^2$, on obtient
$$(1 - k^2)|z|^2 - 2\operatorname{Re}\left(z\overline{(a - k^2b)}\right) + |a|^2 - k^2|b|^2 = 0.$$
Comme $1 - k^2 \ne 0$, on divise par $1 - k^2$ et on fait apparaître le développement de $|z - \omega|^2$ :
$$|z - \omega|^2 = |\omega|^2 - \frac{|a|^2 - k^2|b|^2}{1 - k^2} = \frac{|a - k^2b|^2 - (1 - k^2)(|a|^2 - k^2|b|^2)}{(1 - k^2)^2}.$$
Le numérateur se simplifie en
$$|a|^2 - 2k^2\operatorname{Re}(a\overline{b}) + k^4|b|^2 - |a|^2 + k^2|a|^2 + k^2|b|^2 - k^4|b|^2 = k^2\left(|a|^2 + |b|^2 - 2\operatorname{Re}(a\overline{b})\right) = k^2|a - b|^2,$$
d'où $R^2 = \frac{k^2|a - b|^2}{(1 - k^2)^2}$ et $R = \frac{k|a - b|}{|1 - k^2|}$. $\square$
**Exemple.** $|z| = 2|z - 1|$ : ici $a = 0$, $b = 1$, $k = 2$, donc $\omega = \frac{0 - 4}{1 - 4} = \frac43$ et $R = \frac{2 \times 1}{|1 - 4|} = \frac23$. C'est le cercle de centre $\frac43$ et de rayon $\frac23$ ; on vérifie que $z = 2$ y appartient : $|2| = 2 = 2|2 - 1|$ et $\left|2 - \frac43\right| = \frac23$. $\checkmark$

**F. Polynômes de Tchebychev.** Pour tout $n \in \mathbb{N}$, il existe un unique polynôme $T_n$ tel que $\cos(n\theta) = T_n(\cos\theta)$ pour tout réel $\theta$. En effet, $\cos(n\theta)$ est la partie réelle de $(\cos\theta + i\sin\theta)^n$, développée par le binôme : tous les termes de partie réelle sont de la forme $\binom{n}{2k}(-1)^k\cos^{n-2k}\theta\,(1 - \cos^2\theta)^{2k}$, donc polynômes en $\cos\theta$. Les premiers sont
$$T_0(X) = 1, \qquad T_1(X) = X, \qquad T_2(X) = 2X^2 - 1, \qquad T_3(X) = 4X^3 - 3X,$$
et ils vérifient la relation de récurrence $T_{n+1}(X) = 2X\,T_n(X) - T_{n-1}(X)$, obtenue de $\cos((n+1)\theta) + \cos((n-1)\theta) = 2\cos\theta\cos(n\theta)$. Cette relation fournit une méthode efficace pour linéariser ou pour résoudre des équations polynomiales en $\cos\theta$.

**G. Critères : bilan unifié.** Avec $A(a)$, $B(b)$, $C(c)$, $D(d)$ distincts :
- $A, B, C$ alignés $\iff \frac{c - a}{b - a} \in \mathbb{R}$ ;
- $(AB) \perp (AC) \iff \frac{c - a}{b - a} \in i\mathbb{R}^*$ ;
- $ABC$ équilatéral $\iff \frac{c - a}{b - a} = e^{\pm i\pi/3} \iff a^2 + b^2 + c^2 = ab + bc + ca$ ;
- $ABC$ rectangle isocèle en $A \iff \frac{c - a}{b - a} = \pm i$ ;
- $A, B, C, D$ cocycliques ou alignés $\iff \frac{(c - a)(d - b)}{(c - b)(d - a)} \in \mathbb{R}$ ;
- $MA = k\,MB$ ($k > 0$, $k \ne 1$) $\iff$ cercle d'Apollonius.

> **Conseil de travail niveau LLG.** S'entraîner à établir chaque critère en deux lignes (module + argument), puis à les appliquer sur des configurations variées : carré, losange, triangle rectangle, points cocycliques, lieux géométriques. Savoir aussi passer d'une condition géométrique à son équation complexe, et réciproquement.`,
      },
      {
        title: "Formulaire — l'essentiel à connaître par cœur",
        kind: "formulaire",
        body: r`**Formes d'un complexe non nul.**
- $z = a + ib = r(\cos\theta + i\sin\theta) = r e^{i\theta}$, avec $r = |z| = \sqrt{a^2 + b^2} > 0$ et $\theta \equiv \arg(z) \pmod{2\pi}$.
- $\cos\theta = \dfrac{a}{r}$, $\sin\theta = \dfrac{b}{r}$ ; le quadrant est donné par les signes de $a$ et $b$.
- $r e^{i\theta} = r' e^{i\theta'} \iff r = r'$ et $\theta \equiv \theta' \pmod{2\pi}$ ($r, r' > 0$).
- $0$ n'a ni forme trigonométrique ni argument.

**Exponentielle imaginaire et valeurs remarquables.**
- $e^{i\theta} = \cos\theta + i\sin\theta$, $|e^{i\theta}| = 1$, $\overline{e^{i\theta}} = e^{-i\theta} = \dfrac{1}{e^{i\theta}}$.
- $e^{i\theta} e^{i\theta'} = e^{i(\theta+\theta')}$, $\dfrac{e^{i\theta}}{e^{i\theta'}} = e^{i(\theta-\theta')}$, $\left(e^{i\theta}\right)^n = e^{in\theta}$ ($n \in \mathbb{Z}$).
- $e^{i\pi} = -1$, $e^{i\pi/2} = i$, $e^{i\pi/3} = \dfrac12 + i\dfrac{\sqrt3}{2}$, $e^{i\pi/4} = \dfrac{\sqrt2}{2}(1 + i)$, $e^{i\pi/6} = \dfrac{\sqrt3}{2} + \dfrac{i}{2}$, $e^{2i\pi/3} = -\dfrac12 + i\dfrac{\sqrt3}{2}$, $e^{3i\pi/4} = \dfrac{\sqrt2}{2}(-1 + i)$.

**Arguments** ($z, z' \ne 0$).
- $\arg(zz') \equiv \arg z + \arg z' \pmod{2\pi}$ ; $\arg(z/z') \equiv \arg z - \arg z' \pmod{2\pi}$ ; $\arg(z^n) \equiv n\arg z \pmod{2\pi}$.
- $\arg(\overline{z}) \equiv -\arg z$ ; $\arg(-z) \equiv \arg z + \pi$ ; $\arg(1/z) \equiv -\arg z \pmod{2\pi}$.
- $z \in \mathbb{R}^* \iff \arg z \equiv 0 \pmod{\pi}$ ; $z \in i\mathbb{R}^* \iff \arg z \equiv \dfrac{\pi}{2} \pmod{\pi}$.

**Moivre, Euler, trigonométrie.**
- Moivre : $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$.
- Euler : $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$, $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.
- $\cos(\theta \pm \theta') = \cos\theta\cos\theta' \mp \sin\theta\sin\theta'$, $\sin(\theta \pm \theta') = \sin\theta\cos\theta' \pm \cos\theta\sin\theta'$.
- $\cos(2\theta) = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1 = 1 - 2\sin^2\theta$, $\sin(2\theta) = 2\sin\theta\cos\theta$.
- $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$, $\sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.
- Linéarisation : $\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$, $\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$, $\cos\theta\sin\theta = \dfrac{\sin 2\theta}{2}$,
$\cos^3\theta = \dfrac{3\cos\theta + \cos 3\theta}{4}$, $\sin^3\theta = \dfrac{3\sin\theta - \sin 3\theta}{4}$,
$\cos^4\theta = \dfrac{3 + 4\cos 2\theta + \cos 4\theta}{8}$, $\sin^4\theta = \dfrac{3 - 4\cos 2\theta + \cos 4\theta}{8}$,
$\cos^5\theta = \dfrac{10\cos\theta + 5\cos 3\theta + \cos 5\theta}{16}$.
- Factorisation : $\cos p + \cos q = 2\cos\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$, $\cos p - \cos q = -2\sin\dfrac{p+q}{2}\sin\dfrac{p-q}{2}$,
$\sin p + \sin q = 2\sin\dfrac{p+q}{2}\cos\dfrac{p-q}{2}$, $\sin p - \sin q = 2\sin\dfrac{p-q}{2}\cos\dfrac{p+q}{2}$.
- Réduction : $a\cos\theta + b\sin\theta = R\cos(\theta - \varphi)$ avec $R = \sqrt{a^2 + b^2}$, $\cos\varphi = \dfrac{a}{R}$, $\sin\varphi = \dfrac{b}{R}$.
- Équations : $\cos\theta = \cos\theta_0 \iff \theta \equiv \pm\theta_0 \pmod{2\pi}$ ; $\sin\theta = \sin\theta_0 \iff \theta \equiv \theta_0$ ou $\theta \equiv \pi - \theta_0 \pmod{2\pi}$.

**Racines $n$-ièmes** ($n \ge 2$, $z_0 = r_0 e^{i\theta_0}$, $r_0 > 0$).
- $z^n = z_0 \iff z = r_0^{1/n}\exp\left(i\dfrac{\theta_0 + 2k\pi}{n}\right)$, $k = 0, 1, \dots, n - 1$ : $n$ solutions distinctes, sommets d'un $n$-gone régulier.
- Racines $n$-ièmes de l'unité : $\omega_k = e^{i\frac{2k\pi}{n}}$ ; $\sum_{k=0}^{n-1}\omega_k = 0$ ; $\prod_{k=0}^{n-1}\omega_k = (-1)^{n-1}$ ; $z^n - 1 = \prod_{k=0}^{n-1}(z - \omega_k)$.
- Cas $n = 3$ : $1$, $j = -\frac12 + i\frac{\sqrt3}{2}$, $j^2 = -\frac12 - i\frac{\sqrt3}{2} = \overline{j}$ ; $j^3 = 1$, $1 + j + j^2 = 0$.
- Cas $n = 4$ : $1$, $i$, $-1$, $-i$.

**Géométrie : le dictionnaire.**
- $AB = |b - a|$ ; milieu de $[AB]$ : $z_I = \dfrac{a + b}{2}$.
- $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv \arg\dfrac{c - a}{b - a} \pmod{2\pi}$ ; $\dfrac{AC}{AB} = \left|\dfrac{c - a}{b - a}\right|$.
- $A, B, C$ alignés $\iff \dfrac{c - a}{b - a} \in \mathbb{R}$.
- $(AB) \perp (AC) \iff \dfrac{c - a}{b - a} \in i\mathbb{R}^*$ ; $(AB) \perp (CD) \iff \dfrac{d - c}{b - a} \in i\mathbb{R}^*$.
- $ABC$ équilatéral direct $\iff \dfrac{c - a}{b - a} = e^{i\frac{\pi}{3}}$ ; équilatéral $\iff \dfrac{c - a}{b - a} = e^{\pm i\frac{\pi}{3}} \iff a^2 + b^2 + c^2 = ab + bc + ca$.
- $ABC$ rectangle isocèle en $A \iff \dfrac{c - a}{b - a} = \pm i$.
- $A, B, C, D$ distincts cocycliques ou alignés $\iff \dfrac{(c - a)(d - b)}{(c - b)(d - a)} \in \mathbb{R}$.
- Carré $ABCD$ direct : $d = a + i(b - a)$, $c = b + i(b - a)$.

**Transformations.**
- Translation de vecteur $t$ : $z' = z + t$.
- Homothétie de centre $\Omega(\omega)$ et de rapport $k \in \mathbb{R}^*$ : $z' - \omega = k(z - \omega)$.
- Rotation de centre $\Omega(\omega)$ et d'angle $\alpha$ : $z' - \omega = e^{i\alpha}(z - \omega)$.
- Similitude directe : $z' = az + b$ avec $a \in \mathbb{C}^*$ ; rapport $|a|$, angle $\arg(a)$ ; si $a \ne 1$, centre $\omega = \dfrac{b}{1 - a}$ et $z' - \omega = a(z - \omega)$ ; si $a = 1$, translation de vecteur $b$.
- Similitude indirecte : $z' = a\overline{z} + b$ ($a \ne 0$), rapport $|a|$, angles renversés.

**Ensembles de points** ($a \ne b$, $r > 0$, $\alpha \in \mathbb{R}$).
- $|z - a| = r$ : cercle de centre $A(a)$ et de rayon $r$.
- $|z - a| = |z - b|$ : médiatrice de $[AB]$.
- $\arg(z - a) \equiv \alpha \pmod{2\pi}$ : demi-droite de sommet $A$, direction $\alpha$, privée de $A$.
- $\arg(z - a) \equiv \alpha \pmod{\pi}$ : droite passant par $A$, direction $\alpha$, privée de $A$.
- $\operatorname{Re}(z) = c$ : droite verticale ; $\operatorname{Im}(z) = c$ : droite horizontale.
- $\operatorname{Re}\left(\dfrac{z - b}{z - a}\right) = 0$ ($z \ne a, b$) : cercle de diamètre $[AB]$ privé de $A$ et $B$.
- $|z - a| = k|z - b|$ ($k > 0$, $k \ne 1$) : cercle d'Apollonius de centre $\dfrac{a - k^2b}{1 - k^2}$ et de rayon $\dfrac{k|a - b|}{|1 - k^2|}$.
- Sommes : $1 + e^{i\theta} + \cdots + e^{in\theta} = e^{i\frac{n\theta}{2}}\dfrac{\sin\frac{(n+1)\theta}{2}}{\sin\frac{\theta}{2}}$ ($\theta \notin 2\pi\mathbb{Z}$).`,
      },
    ],
    methods: [
      {
        title: "Déterminer module et argument d'un complexe",
        body: r`1. Calculer $r = |z| = \sqrt{a^2 + b^2}$.
2. Calculer $\cos\theta = \frac{a}{r}$ et $\sin\theta = \frac{b}{r}$.
3. Repérer le quadrant grâce aux signes de $a$ et $b$, puis reconnaître une valeur remarquable.
4. Donner la forme trigonométrique $z = r(\cos\theta + i\sin\theta)$ ou exponentielle $z = r e^{i\theta}$, avec $\theta$ modulo $2\pi$.
5. Vérifier en redéveloppant $r\cos\theta + i r\sin\theta$.

**Exemple.** Soit $z = -1 - i\sqrt3$. Alors $|z| = \sqrt{1 + 3} = 2$, $\cos\theta = -\frac12$ et $\sin\theta = -\frac{\sqrt3}{2}$. Le point est dans le troisième quadrant, donc $\theta \equiv -\frac{2\pi}{3} \pmod{2\pi}$. Ainsi
$$z = 2\left(\cos\left(-\frac{2\pi}{3}\right) + i\sin\left(-\frac{2\pi}{3}\right)\right) = 2e^{-i\frac{2\pi}{3}}, \qquad \operatorname{Arg}(z) = -\frac{2\pi}{3}.$$
**Vérification** : $2\cos\left(-\frac{2\pi}{3}\right) = 2 \times \left(-\frac12\right) = -1$ et $2\sin\left(-\frac{2\pi}{3}\right) = 2 \times \left(-\frac{\sqrt3}{2}\right) = -\sqrt3$. $\checkmark$`,
      },
      {
        title: "Calculer une puissance ou un produit en forme exponentielle",
        body: r`1. Écrire chaque facteur sous forme exponentielle $r e^{i\theta}$ avec $r > 0$.
2. Utiliser $zz' = rr' e^{i(\theta+\theta')}$, $\frac{z}{z'} = \frac{r}{r'} e^{i(\theta-\theta')}$ et $(r e^{i\theta})^n = r^n e^{in\theta}$.
3. Pour une grande puissance, réduire l'argument modulo $2\pi$ (ou utiliser la périodicité de $i$ : $i^{4k} = 1$, etc.).
4. Donner le résultat sous forme algébrique ou exponentielle selon la question, et vérifier le module.

**Exemple.** Calculer $\left(\dfrac{1 + i}{1 - i}\right)^{2026}$. On a $1 + i = \sqrt2 e^{i\pi/4}$ et $1 - i = \sqrt2 e^{-i\pi/4}$, donc
$$\frac{1 + i}{1 - i} = e^{i\left(\frac{\pi}{4} + \frac{\pi}{4}\right)} = e^{i\frac{\pi}{2}} = i.$$
Ainsi
$$\left(\frac{1 + i}{1 - i}\right)^{2026} = i^{2026} = i^{4 \times 506 + 2} = i^2 = -1.$$
**Vérification** : $\left(\frac{1+i}{1-i}\right)^4 = i^4 = 1$, donc la puissance $2026 = 4 \times 506 + 2$ vaut $1^{506} \times i^2 = -1$. $\checkmark$`,
      },
      {
        title: "Linéariser une expression trigonométrique",
        body: r`1. Remplacer $\cos\theta$ par $\frac{e^{i\theta} + e^{-i\theta}}{2}$ et $\sin\theta$ par $\frac{e^{i\theta} - e^{-i\theta}}{2i}$.
2. Développer la puissance avec la formule du binôme de Newton, en simplifiant les produits $e^{ik\theta} e^{-ik\theta} = 1$.
3. Regrouper les termes $e^{im\theta}$ et $e^{-im\theta}$ en utilisant $e^{im\theta} + e^{-im\theta} = 2\cos(m\theta)$ et $e^{im\theta} - e^{-im\theta} = 2i\sin(m\theta)$.
4. Simplifier les coefficients et vérifier sur une valeur simple de $\theta$ (souvent $\theta = 0$ ou $\frac{\pi}{2}$).

**Exemple.** Linéariser $\sin^4\theta$. Comme $(2i)^4 = 16$ et $e^{i\theta} e^{-i\theta} = 1$ :
$$\sin^4\theta = \frac{(e^{i\theta} - e^{-i\theta})^4}{16} = \frac{e^{4i\theta} - 4e^{2i\theta} + 6 - 4e^{-2i\theta} + e^{-4i\theta}}{16}.$$
Or $e^{4i\theta} + e^{-4i\theta} = 2\cos(4\theta)$ et $e^{2i\theta} + e^{-2i\theta} = 2\cos(2\theta)$, donc
$$\sin^4\theta = \frac{2\cos(4\theta) - 8\cos(2\theta) + 6}{16} = \frac{3 - 4\cos(2\theta) + \cos(4\theta)}{8}.$$
**Vérification** pour $\theta = \frac{\pi}{2}$ : $\sin^4\frac{\pi}{2} = 1$ et $\frac{3 - 4\cos\pi + \cos 2\pi}{8} = \frac{3 + 4 + 1}{8} = 1$. $\checkmark$`,
      },
      {
        title: "Résoudre une équation trigonométrique",
        body: r`1. Se ramener à une équation de la forme $\cos X = \cos\alpha$, $\sin X = \sin\alpha$, ou à une équation du second degré en $\cos$, $\sin$ ou $\tan$.
2. Pour $a\cos\theta + b\sin\theta = c$, réduire : $R\cos(\theta - \varphi) = c$ avec $R = \sqrt{a^2 + b^2}$ ; conclure selon que $|c| \le R$ ou $|c| > R$.
3. Utiliser $\cos X = \cos\alpha \iff X \equiv \pm\alpha \pmod{2\pi}$ et $\sin X = \sin\alpha \iff X \equiv \alpha$ ou $\pi - \alpha \pmod{2\pi}$.
4. Donner les solutions sur $\mathbb{R}$ (avec $2k\pi$, $k \in \mathbb{Z}$), ou restreindre à l'intervalle demandé.
5. Vérifier une solution sur deux dans l'équation initiale.

**Exemple.** Résoudre $\sin\theta + \cos\theta = 1$. On réduit : $\sin\theta + \cos\theta = \sqrt2\cos\left(\theta - \frac{\pi}{4}\right)$, donc l'équation devient
$$\cos\left(\theta - \frac{\pi}{4}\right) = \frac{\sqrt2}{2} = \cos\frac{\pi}{4} \iff \theta - \frac{\pi}{4} \equiv \pm\frac{\pi}{4} \pmod{2\pi}.$$
Ainsi $\theta \equiv 0$ ou $\theta \equiv \frac{\pi}{2} \pmod{2\pi}$. L'ensemble des solutions est $\left\{2k\pi,\ \frac{\pi}{2} + 2k\pi \mid k \in \mathbb{Z}\right\}$. **Vérification** : pour $\theta = 0$, $0 + 1 = 1$ ; pour $\theta = \frac{\pi}{2}$, $1 + 0 = 1$. $\checkmark$`,
      },
      {
        title: "Déterminer les racines n-ièmes d'un nombre complexe",
        body: r`1. Mettre $z_0$ sous forme exponentielle : $z_0 = r_0 e^{i\theta_0}$ avec $r_0 > 0$.
2. Écrire les solutions $z_k = r_0^{1/n}\exp\left(i\frac{\theta_0 + 2k\pi}{n}\right)$ pour $k = 0, 1, \dots, n - 1$.
3. Calculer $r_0^{1/n}$ (racine $n$-ième positive du réel $r_0 > 0$) et simplifier chaque angle.
4. Donner les affixes sous forme algébrique ou exponentielle, et éventuellement décrire le polygone régulier formé.
5. Vérifier au moins une racine en l'élevant à la puissance $n$.

**Exemple.** Résoudre $z^3 = 8i$. On écrit $8i = 8e^{i\frac{\pi}{2}}$, donc
$$z_k = 8^{1/3}\exp\left(i\,\frac{\frac{\pi}{2} + 2k\pi}{3}\right) = 2\exp\left(i\left(\frac{\pi}{6} + \frac{2k\pi}{3}\right)\right), \qquad k = 0, 1, 2.$$
D'où $z_0 = 2e^{i\pi/6} = \sqrt3 + i$, $z_1 = 2e^{i5\pi/6} = -\sqrt3 + i$ et $z_2 = 2e^{i3\pi/2} = -2i$. **Vérification** : $(\sqrt3 + i)^2 = 2 + 2i\sqrt3$, puis $(\sqrt3 + i)^3 = (2 + 2i\sqrt3)(\sqrt3 + i) = 2\sqrt3 + 2i + 6i - 2\sqrt3 = 8i$. $\checkmark$ Les trois points sont les sommets d'un triangle équilatéral de centre $O$ et de rayon $2$.`,
      },
      {
        title: "Reconnaître un triangle remarquable avec les complexes",
        body: r`1. Calculer le quotient $Z = \frac{c - a}{b - a}$ (ou le quotient adapté au sommet étudié).
2. Calculer son module $|Z|$ : il donne le rapport $\frac{AC}{AB}$.
3. Déterminer son argument : il donne l'angle $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right)$.
4. Conclure selon la valeur de $Z$ : $Z \in \mathbb{R}$ (alignés), $Z \in i\mathbb{R}^*$ (rectangle en $A$), $Z = \pm i$ (rectangle isocèle en $A$), $Z = e^{\pm i\pi/3}$ (équilatéral), $|Z| = 1$ (isocèle en $A$).
5. Rédiger la conclusion géométrique complète.

**Exemple.** Soient $A(1 + i)$, $B(3 + i)$ et $C(2 + i + i\sqrt3)$. Alors $b - a = 2$ et $c - a = 1 + i\sqrt3$, donc
$$Z = \frac{c - a}{b - a} = \frac{1 + i\sqrt3}{2} = \frac12 + i\frac{\sqrt3}{2} = e^{i\frac{\pi}{3}}.$$
Comme $|Z| = 1$ et $\arg Z \equiv \frac{\pi}{3} \pmod{2\pi}$, on a $AC = AB$ et $\left(\overrightarrow{AB}\,;\overrightarrow{AC}\right) \equiv \frac{\pi}{3}$. De plus $AB = 2$ et $AC = |1 + i\sqrt3| = 2$, donc $ABC$ est un triangle équilatéral direct de côté $2$ (en effet $BC = |c - b| = |-1 + i\sqrt3| = 2$). $\checkmark$`,
      },
      {
        title: "Déterminer un ensemble de points défini par une condition complexe",
        body: r`1. Traduire l'égalité ou l'inégalité portant sur $z$ à l'aide du module (distance) et de l'argument (angle).
2. Reconnaître le type d'ensemble : cercle, droite, demi-droite, médiatrice, cercle de diamètre.
3. En cas de doute, poser $z = x + iy$ et passer à une équation cartésienne pour identifier le centre et le rayon, ou la droite.
4. Préciser les points exclus (sommet d'une demi-droite, extrémités d'un diamètre, points qui annulent un dénominateur).
5. Conclure par une description géométrique précise.

**Exemple.** Déterminer $E = \{M(z) \mid |z - 1| = |z - 2i|\}$ et $F = \{M(z) \mid \arg(z - 1 - i) \equiv \frac{\pi}{4} \pmod{2\pi}\}$.
Pour $E$ : l'égalité signifie $MA = MB$ avec $A(1)$ et $B(2i)$, donc $E$ est la médiatrice de $[AB]$. En posant $z = x + iy$ :
$$(x - 1)^2 + y^2 = x^2 + (y - 2)^2 \iff -2x + 1 = -4y + 4 \iff 2x - 4y + 3 = 0.$$
Ainsi $E$ est la droite d'équation $x - 2y + \frac32 = 0$.
Pour $F$ : $z - 1 - i$ doit être non nul et avoir pour argument $\frac{\pi}{4}$, donc $F$ est la demi-droite de sommet $A(1 + i)$, de direction le vecteur d'affixe $e^{i\pi/4}$ (droite d'équation $y = x$, au-dessus de $A$), privée de $A$. Autrement dit, $F = \{1 + i + t(1 + i) \mid t > 0\}$.`,
      },
    ],
  },
};
