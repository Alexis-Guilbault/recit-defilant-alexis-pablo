// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {

  return `
        <div class="container-ch1">
          <div class="comic-cover">
            <div class="comic-mouvement">
              <img src="${chapter.medias[0].src}" alt="${chapter.medias[0].alt}" />
              <img src="${chapter.medias[1].src}" alt="${chapter.medias[1].alt}"/>
              <img src="${chapter.medias[2].src}" alt="${chapter.medias[2].alt}" />
              <img src="${chapter.medias[3].src}" alt="${chapter.medias[3].alt}"/>
              <img src="${chapter.medias[4].src}" alt="${chapter.medias[4].alt}"/>
              <img src="${chapter.medias[5].src}" alt="${chapter.medias[5].alt}"/>
            </div>
          </div>
          <p class="text-ch1">
            ${chapter.texte}
          </p>
        </div>
  `;
}


// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
  const texte = section.querySelector(".text-ch1");
  const images = section.querySelectorAll(".comic-mouvement img");

  const tl_text = gsap.timeline({
    scrollTrigger: {
      trigger: texte,
      start: "top top",
      end: "+=370%",
      pin: true,
      pinSpacing: false,
      
    }
});
}


