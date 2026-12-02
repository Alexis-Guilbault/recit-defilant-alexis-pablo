// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  const cartes = chapter.texte.map((texte, index) => {
    const media = chapter.medias[index];

    return `
      <div class="card">
        <img src="${media.src}" alt="${media.alt}">
        <p>${texte}</p>
      </div>
    `;
  }).join("");
  console.log("Cartes générées :", cartes);

  return `
    <div class="container-allies">
      
      <div class="allies">
        ${cartes}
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
  const cartes = section.querySelectorAll(".card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

      if (!entry.isIntersecting) return;

      const index = Array.from(cartes).indexOf(entry.target);

      if (index % 2 === 0) {
        entry.target.classList.add("slide_right");
      } else {
        entry.target.classList.add("slide_left");
      }

      observer.unobserve(entry.target);
    });
  }, {
    threshold: 0.2
  });

  cartes.forEach((carte) => {
    observer.observe(carte);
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