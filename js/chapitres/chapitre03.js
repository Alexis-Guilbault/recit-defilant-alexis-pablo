// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
// Comme le ch1 on prend les donnees du json 
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)

    return `
        <div>
          <img src="${chapter.medias[0].src}" alt="${chapter.medias[0].alt}" />
          <p>
            ${chapter.texte[0]}
          </p>
        </div>
        <div>
          <img src="${chapter.medias[1].src}" alt="${chapter.medias[1].alt}"/>
          <p>
            ${chapter.texte[1]}
          </p>
        </div>
        <div>
          <img src="${chapter.medias[2].src}" alt="${chapter.medias[2].alt}"/>
          <p>
            ${chapter.texte[2]}
          </p>
        </div>
        <div>
          <img src="${chapter.medias[3].src}" alt="${chapter.medias[3].alt}" />
          <p>
            ${chapter.texte[3]}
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
const observer_left = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;   // pas encore visible

    entry.target.classList.add("slide_right");
    observer_left.unobserve(entry.target);    // une seule fois
  });
}, {
  threshold: 1,                          // visible à 100 %
});

//fait l'anim pour les img odd 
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
//fait l'anim pour les img even 
document.querySelectorAll("#intro-allies>div:nth-child(even)").forEach((card) => {
  observer_right.observe(card);
});
  
}




//const observer_left = new IntersectionObserver((entries) => {
//entries.forEach((entry) => {
//if (!entry.isIntersecting) return;   // pas encore visible

//entry.target.classList.add("slide_right");
//observer_left.unobserve(entry.target);    // une seule fois
// });
//}, {
//threshold: 1,                          // visible à 100 %
//});

//document.querySelectorAll("#intro-allies>div:nth-child(odd)").forEach((card) => {
//  observer_left.observe(card);
//});
//
//const observer_right = new IntersectionObserver((entries) => {
//  entries.forEach((entry) => {
//    if (!entry.isIntersecting) return;   // pas encore visible
//
//    entry.target.classList.add("slide_left");
//    // ou : loadWeather(entry.target);
//
//    observer_right.unobserve(entry.target);    // une seule fois
//  });
//}, {
//  threshold: 1,                          // visible à 100 %
//});
//
//document.querySelectorAll("#intro-allies>div:nth-child(even)").forEach((card) => {
//  observer_right.observe(card);
//});