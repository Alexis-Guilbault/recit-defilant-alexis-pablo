// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `<div class="foret"></div>`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  // Vos animations ici : IntersectionObserver, GSAP...
  // Cherchez vos éléments DANS la section :
  // section.querySelector(".foret")
}

const tl_text = gsap.timeline({
  scrollTrigger: {
    trigger: ".text-ch1",
    start: "top top",
    end: "+=370%",     // la séquence dure 2 écrans de défilement
    pin: true,         // la scène reste en place pendant ce temps
    pinSpacing: false
  },
});

/*gsap.fromTo(".container-ch1",{
  backgroundColor :"#838B2F",
},{
  backgroundColor:"#ff0000",
  duration: 2.5,
  repeat: -1,
  yoyo: true
});*/

