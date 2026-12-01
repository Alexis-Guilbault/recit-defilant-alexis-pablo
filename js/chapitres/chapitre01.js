// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
   const images = chapter.medias.map((media) => `
    <img src="${media.src}" alt="${media.alt}">
  `).join("");

  return `
    <div class="container-ch1">

      <div class="comic-cover">
        <div class="comic-mouvement">
          ${images}
        </div>
      </div>

      <div class="text-ch1">
        <h2>${chapter.titre}</h2>
        <p>${chapter.texte}</p>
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


