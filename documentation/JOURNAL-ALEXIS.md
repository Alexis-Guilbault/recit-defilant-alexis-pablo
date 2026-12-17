# QA croisée (QA que j'ai fait du récit d'une autre équipe)

- Dépôt testé : https://github.com/CherriRaspberri/recit_defilant_laliberte_sirois-tanguay
- Récit testé : https://cherriraspberri.github.io/recit_defilant_laliberte_sirois-tanguay/
- Mon rapport de tests croisés : https://github.com/CherriRaspberri/recit_defilant_laliberte_sirois-tanguay/issues/18

# Bloc 1 : Concept

https://www.sbs.com.au/theboat/ : Effets parallax (ex. images défilent plus lentement derrière le texte, effets de tweening avec parallax sur certaines animations d'images) Je garderais l'effet parallax du texte vs. les images.

https://pudding.cool/2026/06/mow/ : Une section reste figée pendant que l'autre scroll. La section figée aide à visuellement démontrer ce qui est lu par le texte. Je garderais les éléments qui se modifient au scroll selon le défilement du texte.

https://symboolic.com/en : À un moment, il y a une section qui scroll et une figée, le scroll fait augmenter l'opacité de certaines parties de l'image à gauche, en même temps de faire défiler les cartes à droite.

**Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)**

J'ai rempli la plupart du cahier de charge et fait une grosse partie du scénarimage desktop et mobile.

**Quelle a été ma principale difficulté et comment je l'ai surmontée?**

La maquette du scénarimage sur Figma a été très difficile à utiliser (particulièrement puisqu'il a été importé comme composante Figma, donc non ou peu modifiable, ce qui a causé du trouble lors de l'assemblage des panneaux.)

**Qu'est-ce que j'ai appris que je ne savais pas avant?**

À quel point les APIs sont accessibles. C'est un concept qui a toujours été superflu pour moi avant ce projet.

**Quelle est ma prochaine étape concrète?**

Trouver et créer les médias nécessaires pour la réalisation du projet.

**Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?**

Pas d'IA utilisé.

# Bloc 2 : Point de contrôle
**Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)**

Test d'animation, structure de base du projet, trouver et créer les médias.

**Quelle a été ma principale difficulté et comment je l'ai surmontée?**

Créer les calques du parallax (chapitre 2) pour lequel je n'avais pas de motivation à créer et j'ai eu plusieurs problèmes de couleur et perspective. Je l'ai surmonté via de la détermination et via des gradients (pour donner une impression d'ombres).

**Qu'est-ce que j'ai appris que je ne savais pas avant?**

Comment marche GSAP.

**Quelle est ma prochaine étape concrète?**

Faire le HTML (directement dans le document HTML ou dans le JSON selon les consignes) du projet.

**Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?**

Pas d'IA utilisé.

# Bloc 3 : Prototype
**Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)**

HTML, CSS et JavaScript de la page web.

**Quelle a été ma principale difficulté et comment je l'ai surmontée?**

Faire fonctionner les animations du chapitre 4 : Il a fallu adapter manuellement plusieurs valeurs de padding et de range pour que ça paraisse assez fluide.

**Qu'est-ce que j'ai appris que je ne savais pas avant?**

Comment marche IntersectionObserver.

**Quelle est ma prochaine étape concrète?**

Corriger les animation, intégrer le composant VueJS

**Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?**

Pas d'IA utilisé.

# Bloc 4 : Beta
**Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)**

Passage de la phase 1 à la phase 2. Intégration de l'Api, composante VueJS (composante de navigation)

**Quelle a été ma principale difficulté et comment je l'ai surmontée?**

Faire le passage du HTML au JSON. Pour une raison qui m'est étrangère, ce concept m'a été totalement incompréhensible avant qu'il fonctionne et que je réalise que c'était beaucoup plus simple.

Heureusement, Pablo m'a aidé pour cette partie.

**Qu'est-ce que j'ai appris que je ne savais pas avant?**

L'intégration d'APIs dans le web.

**Quelle est ma prochaine étape concrète?**

Responsive

**Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?**

Pas d'IA utilisé.

# Bloc 5 : Final
## Optimisation
Avant l'optimisation : 
![Poids des images](image.png)

Après l'optimisation :
![Poids des images](image-1.png)

## Questions du bloc final
**Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)**

Corrections des rapports de QA, responsive (mobile et desktop), mouvement réduit et optimisation des médias.

**Quelle a été ma principale difficulté et comment je l'ai surmontée?**

Faire fonctionner la barre de navigation. J'ai réussi à le corriger en plaçant les fonctions pour créer les composantes Vue dans la fonction init() pour que le HTML soit chargé avant la création de la barre de navigation (qui, autrement, n'a aucun HTML pour se créer.)

**Qu'est-ce que j'ai appris que je ne savais pas avant?**

Comment fonctionne les GitHub issues, et comment faire le QA avec cette technologie.

**Quelle est ma prochaine étape concrète?**

Présentation du projet.

**Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?**

Pas d'IA utilisé.