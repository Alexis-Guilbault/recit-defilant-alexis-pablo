# Cahier de charges : L’Héritage du Chevalier Noir

**Équipe** : Alexis Guilbault, Pablo Pereira Calderon

**Thème** : Vitrine

**Brainstorm** : https://www.figma.com/board/RfP2XjwQjj9ft4zaItZGAn/Sans-titre?node-id=0-1&t=k0OFb5um0OSZR6re-1

**Storyboard Figma** : [lien](https://www.figma.com/design/rrR964BsTOOmtJR4onWqOR/storyboard_guilbault_alexis_pereira_pablo_web_05?node-id=0-1&t=8CeYh0fSN7QPqKj0-1)

**Storyboard PDF** : [storyboard](documentation\storyboard_v2.pdf)

## 1. Le concept

Le récit agit d'introduction à l'univers de Batman. Il parle de l'homme derrière le masque, la ville où il réside, ses rivaux et alliés, et son impact sur les bandes-dessinés DC et ses adaptations en dehors de la page. L'esthétique relète celle des bandes-dessinées Batman (esthétique moderne) pour introduire l'univers visuel de Batman au lecteur.

**En une phrase** : Présentation de l'univers Batman à l'audience général.

## 2. Le storyboard
L'histoire commence avec une présentation de Batman, puis le défilement de la page permet de découvrir Gotham City, ses alliés et ses ennemis à travers différentes animations. On découvre ensuite son rôle et son importance dans l'univers de DC, notamment avec la ligue des justiciers. Pour terminer, la page web montre l'évolution de Batman et sa présence dans différents médiums. (tel que le cinéma, la télévision et le jeu vidéo)

[Storyboard](https://www.figma.com/design/rrR964BsTOOmtJR4onWqOR/storyboard_guilbault_alexis_pereira_pablo_web_05?node-id=0-1&t=8CeYh0fSN7QPqKj0-1)

## 3. Les chapitres

| # | Titre | Ce que le chapitre raconte | Animation signature | Technique | Médias | Responsable |
|---|---|---|---|---|---|---|
| 1 | Qui est Batman ? | L'origine de Batman, qui est derrière le masque, ses autres noms | À droite, le texte reste fixe. À gauche, des images de différents pages couvertures de Batman défilent. | GSAP + ScrollTrigger | Images régulières | Pablo |
| 2 | Où réside-t-il ? | La ville de Gotham | Parrallax de Gotham, avec Arkham Asylum dans le fond | CSS au défilement | Parrallax (4 couches) | Alexis |
| 3 | Les alliés de Batman | Qui sont Robin, le commissaire Gordon, Batgirl, Alfred, etc. | Les personnages et leur description apparaissent au scroll | IntersectionObserver | Images régulières | Pablo |
| 4 | Les ennemis de Batman | Qui sont les ennemis principaux de Batman | La page devient noir, des "Ha ha !" apparaissent et ensuite le Joker suivi d'autres méchants apparaissent à tour de rôle. | GSAP + ScrollTrigger | couches (5) | Alexis |
| 5 | L'impact de Batman dans l'univers DC | La ligue des justiciers | On voit des hologrammes des membres de la ligue des justiciers | CSS au défilement | Parrallax (2 couches - 7 images) | Pablo |
| 6 | La transmédialité de Batman | L'adaptation en films, jeux, séries | scroll horizontal d'une ligne de temps | GSAP + ScrollTrigger | Images régulières | Alexis |

## 4. La matrice de responsabilités

| Élément | Responsable | Ce que ça comprend |
|---|---|---|
| Chapitres 1, 3, 5 | Pablo | Contenu, intégration, animations |
| Chapitres 2, 4, 6 | Alexis | Contenu, intégration, animations |
| Média animable 1 : Parrallax (Chapitre 2) | Alexis | Préparation et intégration |
| Média animable 2 : Parrallax (Chapitre 5) | Pablo | Préparation et intégration |
| Composant Vue : navigateur de chapitres | Alexis | Programmation |
| Composant Vue : barre de progression | Pablo | Programmation |
| *Fetch* externe et dataviz | Alexis | Programmation |
| Chargement des chapitres (JSON) | Ensemble | Programmation |
| Structure commune (HTML, CSS de base, mise en page) | Ensemble | Programmation |
| Extension GSAP : ScrambleText, chapitre 5 | Pablo | Le titre de ce chapitre et une partie du texte nommant des personnages se décode au scroll (totalement décodé une fois le texte au centre) |

## 5. Le modèle de données
```json
{
  "id": 4,
  "titre": "Les ennemis de Batman",
  "texte": "...",
  "type":"fade-in",
  "medias": [
    { "type": "image", "src": "assets/images/joker.webp", "alt": "...", "titre":"Le Joker", "alt":"..." },
    { "type": "image", "src": "assets/images/riddler.webp", "alt": "...", "titre":"Le Sphinx", "alt":"..." },
    { "type": "image", "src": "assets/images/catwoman.webp", "alt": "...", "titre":"Catwoman", "alt":"..." },
    { "type": "image", "src": "assets/images/twoface.webp", "alt": "...", "titre":"Pile ou face", "alt":"..." },
    { "type": "image", "src": "assets/images/penguin.webp", "alt": "...", "titre":"Le Pingouin", "alt":"..." }
  ]
}
```

<del>Avec ce modèle, on peut spécifier le type d'animation et adapter le JSON en conséquence via un switch et beaucoup de if. De plus, on vise la simplicité avec ce format.</del>

<ins>Ce modèle assez simple permet de reproduire fidèlement le HTML qu'on a fait durant la partie 1 en Javascript.</ins>

## 6. La dataviz

- **Chapitre** : 2
- **La question** à laquelle le moment répond : Où serait situé Gotham ?
- **Genre de données souhaitées** : Coordonnées de Gotham
- **La forme imaginée** : Chiffre géant
- **Ce qu'elles racontent dans le récit** : Positionnement géographique de Gotham
- **API** : BatmanAPI

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
|---|---|---|---|---|
| 5 Pages couverture de Batman | 1 | Trouvés dans des banques de BDs | Images matricielles | Pablo |
| 4 couches pour un parrallax (bat-signal, batîsses, asile d'Arkham, île d'Arkham) | 2 | Produites | Images vectorielles | Alexis |
| Images des personnages suivant : Robin (Dick Grayson), Batgirl (Barbara Gordon), Commisionnaire Gordon et Alfred | 3 | Trouvés de la série animée | Images matricielles | Pablo |
| Images des personnages suivant : Joker, Sphinx, Pingouin, Pile ou Face et Catwoman | 4 | Trouvés de la série animée | Images matricielles | Alexis |
| 2 calques (Bat-cave et Ligue des justiciers (donc Wonder Woman, Superman, Martian Manhunter, Aquaman, Flash et Green Lantern)) | 5 | Trouvés de la série animée | Images matricielles ou vectorielles | Pablo |
| 6 posters de films, jeux ou séries Batman | 6 | Banque d'images | Images matricielles | Alexis |

Médias animables choisis :

- Alexis : image en calques, pour le chapitre 2
- Pablo : image en calques, pour le chapitre 5

## 8. Les choix technologiques (NE PAS REMPLIR TOUT DE SUITE)

- **GSAP + ScrollTrigger** : Pour créer des animations au défilement facilement et pour apprendre et intégrer une bibliothèque utilisée dans l'industrie.
- **Vue.js (CDN)** : Pour créer une composante interactive facilement et pour apprendre et intégrer une bibliothèque utilisée dans l'industrie.
- **Hébergement** : Dans GitHub Pages, choisi pour rester simple. On ne se complique pas la vie.

<small>*Je présume qu'il faut le remplir maintenant ?*</small>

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