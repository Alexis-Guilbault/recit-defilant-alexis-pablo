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

const observer_left = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;   // pas encore visible

    entry.target.classList.add("slide_right");
    // ou : loadWeather(entry.target);

    observer_left.unobserve(entry.target);    // une seule fois
  });
}, {
  threshold: 1,                          // visible à 100 %
});

document.querySelectorAll("#intro-allies>div:nth-child(odd)").forEach((card) => {
  observer_left.observe(card);
});

const observer_right = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;   // pas encore visible

    entry.target.classList.add("slide_left");
    // ou : loadWeather(entry.target);

    observer_right.unobserve(entry.target);    // une seule fois
  });
}, {
  threshold: 1,                          // visible à 100 %
});

document.querySelectorAll("#intro-allies>div:nth-child(even)").forEach((card) => {
  observer_right.observe(card);
});