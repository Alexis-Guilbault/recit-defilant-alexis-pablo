// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
        <div class="bg-batcave">
  
          <div class="membre-ligue1 image">
            <div><img src="${chapter.medias[1].src}" alt="${chapter.medias[1].alt}"></div>
            <div><img src="${chapter.medias[2].src}" alt="${chapter.medias[2].alt}"></div>
            <div><img src="${chapter.medias[3].src}" alt="${chapter.medias[3].alt}"></div>
          </div>
          <div class="intro-dc-text">
            <h2>${chapter.titre}</h2>
            <p>
              ${chapter.texte}
            </p>
          </div>
          <div class="membre-ligue2 image">
            <div><img src="${chapter.medias[4].src}" alt="${chapter.medias[4].src}"></div>
            <div><img src="${chapter.medias[5].src}" alt="${chapter.medias[5].alt}"></div>
            <div><img src="${chapter.medias[6].src}" alt="${chapter.medias[6].alt}"></div>
          </div>
  
        </div>
        `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  const tl = gsap.timeline({
  repeat: -1,
  repeatDelay: 3.5,
});

// "{original}" : le texte déjà dans
// le HTML. Il se brouille, puis
// se révèle, lettre par lettre.
tl.to(".intro-dc-text>h2", {
  duration: 1,
  scrambleText: {
    text: "{original}",
    chars: "0101101",
  },
})
  .to(".intro-dc-text>p>span", {
    duration: 2,
    scrambleText: {
      text: "{original}",
      chars: "upperCase",
      revealDelay: 0.5,
    },
  });

}

