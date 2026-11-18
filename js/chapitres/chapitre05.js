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
    chars: "010010101001",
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