# Cahier de charges : L’Héritage du Chevalier Noir

**Équipe** : Alexis Guilbault, Pablo Pereira Calderon
**Thème** : Vitrine
**Brainstorm** : https://www.figma.com/board/RfP2XjwQjj9ft4zaItZGAn/Sans-titre?node-id=0-1&t=k0OFb5um0OSZR6re-1
**Storyboard Figma** : [lien](https://www.figma.com/design/rrR964BsTOOmtJR4onWqOR/storyboard_guilbault_alexis_pereira_pablo_web_05?node-id=0-1&t=8CeYh0fSN7QPqKj0-1)
**Storyboard PDF** : [documentation/storyboard.pdf](storyboard.pdf)

## 1. Le concept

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
| 5 | L'impact de Batman dans l'univers DC | La ligue des justiciers | On voit des hologrammes des membres de la ligue des justiciers | CSS au défilement | Parrallax (2 couches - 7 images) | Pablo |
| 6 | La transmédialité de Batman | L'adaptation en films, jeux, séries | scroll horizontal d'une ligne de temps | GSAP + ScrollTrigger | Images régulières | Alexis |

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 1, 3, 5 | Pablo | Contenu, intégration, animations |
| Chapitres 2, 4, 6 | Alexis | Contenu, intégration, animations |
| Média animable 1 : Parrallax (Chapitre 2) | Alexis | Préparation et intégration |
| Média animable 2 : Parrallax (Chapitre 5) | Pablo | Préparation et intégration |
| Composant Vue : [navigateur de chapitres] | Alexis | Programmation |
| Composant Vue : [barre de progression] | Pablo | Programmation |
| *Fetch* externe et dataviz | Alexis | Programmation |
| Chargement des chapitres (JSON) | Pablo | Programmation |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | Programmation |
| Extension GSAP : ScrambleText, chapitre 5 | Pablo | Le texte de ce chapitre se décode au scroll (totalement décodé une fois le texte au centre) |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON (inspirez-vous des [deux exemples plus haut](#le-modele-de-donnees-json)) :

```json
{
  "id": 4,
  "titre": "Les ennemis de Batman",
  "texte": "...",
  "type":"fade-in",
  "medias": [
    { "type": "image", "src": "assets/images/joker.webp", "alt": "...", "titre":"Le Joker", "position_fadein":"[nombre]" }
    { "type": "image", "src": "assets/images/riddler.webp", "alt": "...", "titre":"Le Sphinx", "position_fadein":"[nombre]" }
    { "type": "image", "src": "assets/images/catwoman.webp", "alt": "...", "titre":"Catwoman", "position_fadein":"[nombre]" }
    { "type": "image", "src": "assets/images/twoface.webp", "alt": "...", "titre":"Pile ou face", "position_fadein":"[nombre]" }
    { "type": "image", "src": "assets/images/penguin.webp", "alt": "...", "titre":"Le Pingouin", "position_fadein":"[nombre]" }
  ]
}
```

Avec ce modèle, on peut spécifier le type d'animation et adapter le JSON en conséquence via un switch et beaucoup de if. De plus, on vise la simplicité avec ce format.

## 6. La dataviz

- **Chapitre** : 1
- **La question** à laquelle le moment répond : Combien de bandes-dessinnées contiennent Batman ?
- **Genre de données souhaitées** : Nombre de numéros de BD contenant Batman
- **La forme imaginée** : Chiffre géant
- **Ce qu'elles racontent dans le récit** : L'importance de Batman dans l'univers des bandes-dessinées.

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| 5 Pages couverture de Batman | 1 | Trouvés dans des banques de BDs | Images matricielles | Pablo |
| 4 couches pour un parrallax (lune ou bat-signal, montagnes, asile d'Arkham, île d'Arkham) | 2 | Produites | Images vectorielles | Alexis |
| Images des personnages suivant : Robin (Dick Grayson), Batgirl (Barbara Gordon), Commisionnaire Gordon et Alfred | 3 | Trouvés dans des banques de BDs et isolés de leur fond | Images matricielles | Pablo |
| Images des personnages suivant : Joker, Sphinx, Pingouin, Pile ou Face et Catwoman | 4 | Trouvés dans des banques de BDs et isolés de leur fond | Images matricielles | Alexis |
| 2 calques (Bat-cave et Ligue des justiciers (donc Wonder Woman, Superman, Martian Manhunter, Aquaman, Flash et Green Lantern)) | 5 | Trouvés dans des banques de BDs et isolés ou produites | Images matricielles ou vectorielles | Pablo |
| 5-6 posters de films, jeux ou séries Batman | 6 | Banque d'images | Images matricielles | Alexis |

Médias animables choisis :

- Alexis : image en calques, pour le chapitre 2
- Pablo : image en calques, pour le chapitre 5

## 8. Les choix technologiques (NE PAS REMPLIR TOUT DE SUITE)

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au cours du 28 octobre)

**Alexis:**
- Créer les médias des chapitres 2 et 4
- Rédiger le texte du chapitre 2

**Pablo:**
- Créer les médias des chapitres 1 et 3
- Rédiger le texte du chapitre 1

## 10. Les risques et le plan B

1. Si le moment Dataviz est infaisable (Manque d'API pour la donnée voulue ou donnée inexacte), on pourrait le changer pour, par exemple, des données sur des films Batman
2. Si le modèle JSON devient trop limité pour ce qui est voulu, il pourrait être changer en s'inspirant, par exemple, du deuxième exemple dans le wiki.