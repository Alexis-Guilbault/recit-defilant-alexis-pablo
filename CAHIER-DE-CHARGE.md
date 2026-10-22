# Cahier de charges : L’Héritage du Chevalier Noir

**Équipe** : Alexis Guilbault, Pablo Pereira Calderon
**Thème** : Vitrine
**Brainstorm** : https://www.figma.com/board/RfP2XjwQjj9ft4zaItZGAn/Sans-titre?node-id=0-1&t=k0OFb5um0OSZR6re-1
**Storyboard Figma** : [lien](https://www.figma.com/design/rrR964BsTOOmtJR4onWqOR/storyboard_guilbault_alexis_pereira_pablo_web_05?node-id=0-1&t=8CeYh0fSN7QPqKj0-1)
**Storyboard PDF** : [documentation/storyboard.pdf](storyboard.pdf)

## 1. Le concept

[En 3 à 5 phrases : de quoi parle votre récit, quelle émotion ou quelle idée le visiteur doit retenir, et à qui il s'adresse.]
Le récit agit d'introduction à l'univers de Batman. Il parle de l'homme derrière le masque, la ville où il réside, ses rivaux et alliés, et son impact sur les bandes-dessinés DC et ses adaptations en dehors de la page. L'esthétique relète celle des bandes-dessinées Batman (esthétique moderne) pour introduire l'univers visuel de Batman au lecteur.

**En une phrase** : Présentation de l'univers Batman à l'audience général.

## 2. Le storyboard
Le projet commence avec une présentation de Batman, puis le défilement de la page permet de découvrir Gotham City ses alliés et ses ennemis à travers différentes animations. On découvre ensuite son rôle et son importance dans l'univers de DC, notamment avec la Justice League. Pour terminer, une ligne du temps présente l'évolution de Batman et sa présence dans différents médias.

[Storyboard](https://www.figma.com/design/rrR964BsTOOmtJR4onWqOR/storyboard_guilbault_alexis_pereira_pablo_web_05?node-id=0-1&t=8CeYh0fSN7QPqKj0-1)

## 3. Les chapitres

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | Qui est Batman ? | L'origine de Batman, qui est derrière le masque, ses autres noms | À droite, le texte reste fixe. À gauche, des images de différents pages couvertures de Batman défilent. | GSAP + ScrollTrigger | Images régulières | Pablo |
| 2 | Où réside-t-il ? | La ville de Gotham | Parrallax de Gotham, avec Arkham Asylum dans le fond | CSS au défilement | Parrallax (4 couches) | Alexis |
| 3 | Les alliés de Batman | Qui sont Robin, le commissaire Gordon, Batgirl, Alfred, etc. | Les personnages et leur description apparaissent au scroll | CSS au défilement | Images régulières | Pablo |
| 4 | Les ennemis de Batman | Qui sont les ennemis principaux de Batman | La page devient noir, des "Ha ha !" apparaissent et ensuite le Joker suivi d'autres méchants apparaissent à tour de rôle. | InteractionObserver | couches (5) | Alexis |
| 5 | L'impact de Batman dans l'univers DC | La ligue des justiciers | On voit des hologrammes des membres de la ligue des justiciers | CSS ay défilement | Parrallax (2 couches - 6 images) | Pablo |
| 6 | La transmédialité de Batman | L'adaptation en films, jeux, séries | scroll horizontal d'une ligne de temps | GSAP + ScrollTrigger | Images régulières | Alexis |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 1, 3, 5 | Pablo | Contenu, intégration, animations |
| Chapitres 2, 4, 6 | Alexis | Contenu, intégration, animations |
| Média animable 1 : Parrallax (Chapitre 2) | Alexis | Préparation et intégration |
| Média animable 2 : Parrallax | Pablo (Chapitre 5) | Préparation et intégration |
| Composant Vue : [navigateur de chapitres ou barre de progression] | Pablo | Programmation |
| *Fetch* externe et dataviz | Alexis | Programmation |
| Chargement des chapitres (JSON) | Pablo | Programmation |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | Programmation |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON (inspirez-vous des [deux exemples plus haut](#le-modele-de-donnees-json)) :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **La question** à laquelle le moment répond : [ex. combien de fois la Terre a-t-elle tremblé cette semaine?]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **La forme imaginée** : [chiffre géant / une unité par donnée / barres / échelle / ligne du temps / autre]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases : la chute]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| img |  | | | |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques (NE PAS REMPLIR TOUT DE SUITE)

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
|---|---|---|
| 23 oct. | | |
| 28 oct. | | |
| 4 nov. | | |
| 11 nov. | | |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]