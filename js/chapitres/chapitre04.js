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

const tl_joker = gsap.timeline({
  scrollTrigger: {
    trigger: ".joker > img",
    start: "center center",  // le haut de la scène touche le haut de l'écran
    end: "+=600%",     // la séquence dure 2 écrans de défilement
    pin: true,         // la scène reste en place pendant ce temps
    pinSpacing: false
  },
});
const tl_twoface = gsap.timeline({
  scrollTrigger: {
    trigger: ".two-face > img",
    start: "center center",  // le haut de la scène touche le haut de l'écran
    end: "+=475%",     // la séquence dure 2 écrans de défilement
    pin: true,         // la scène reste en place pendant ce temps
    pinSpacing: false
  },
});
const tl_penguin = gsap.timeline({
  scrollTrigger: {
    trigger: ".penguin > img",
    start: "center center",  // le haut de la scène touche le haut de l'écran
    end: "+=360%",     // la séquence dure 2 écrans de défilement
    pin: true,         // la scène reste en place pendant ce temps
    pinSpacing: false
  },
});
const tl_catwoman = gsap.timeline({
  scrollTrigger: {
    trigger: ".catwoman > img",
    start: "center center",  // le haut de la scène touche le haut de l'écran
    end: "+=240%",     // la séquence dure 2 écrans de défilement
    pin: true,         // la scène reste en place pendant ce temps
    pinSpacing: false
  },
});
const tl_riddler = gsap.timeline({
  scrollTrigger: {
    trigger: ".riddler > img",
    start: "center center",  // le haut de la scène touche le haut de l'écran
    end: "+=100%",     // la séquence dure 2 écrans de défilement
    pin: true,         // la scène reste en place pendant ce temps
    pinSpacing: false
  },
});