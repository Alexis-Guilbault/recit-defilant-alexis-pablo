// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
          <h2>${chapter.titre}</h2>
          <div class="scroll-right">
          <div>
            <img src="${chapter.medias[0].src}" alt="${chapter.medias[0].alt}" />
            <div>
              <h3>${chapter.soustitres[0]}</h3>
              <p>${chapter.texte[0][0]}</p>
              <p>${chapter.texte[0][1]}</p>
              <p>${chapter.texte[0][2]}</p>
              <p>${chapter.texte[0][3]}</p>
            </div>
          </div>
          <div>
            <img src="${chapter.medias[1].src}" alt="${chapter.medias[1].alt}" />
            <div>
              <h3>${chapter.soustitres[1]}</h3>
              <p>${chapter.texte[1][0]}</p>
              <p>${chapter.texte[1][1]}</p>
              <p>${chapter.texte[1][2]}</p>
              <p>${chapter.texte[1][3]}</p>
            </div>
          </div>
          <div>
            <img src="${chapter.medias[2].src}" alt="${chapter.medias[2].alt}" />
            <div>
              <h3>${chapter.soustitres[2]}</h3>
              <p>${chapter.texte[2][0]}</p>
              <p>${chapter.texte[2][1]}</p>
              <p>${chapter.texte[2][2]}</p>
              <p>${chapter.texte[2][3]}</p>
            </div>
          </div>
          <div>
            <img src="${chapter.medias[3].src}" alt="${chapter.medias[3].alt}" />
            <div>
              <h3>${chapter.soustitres[3]}</h3>
              <p>${chapter.texte[3][0]}</p>
              <p>${chapter.texte[3][1]}</p>
              <p>${chapter.texte[3][2]}</p>
              <p>${chapter.texte[3][3]}</p>
            </div>
          </div>
          <div>
            <img src="${chapter.medias[4].src}" alt="${chapter.medias[4].alt}" />
            <div>
              <h3>${chapter.soustitres[4]}</h3>
              <p>${chapter.texte[4][0]}</p>
              <p>${chapter.texte[4][1]}</p>
              <p>${chapter.texte[4][2]}</p>
              <p>${chapter.texte[4][3]}</p>
            </div>
          </div>
          <div>
            <img src="${chapter.medias[5].src}" alt="${chapter.medias[5].alt}" />
            <div>
              <h3>${chapter.soustitres[5]}</h3>
              <p>${chapter.texte[5][0]}</p>
              <p>${chapter.texte[5][1]}</p>
              <p>${chapter.texte[5][2]}</p>
              <p>${chapter.texte[5][3]}</p>
            </div>
          </div>
        </div>
  `;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".scroll-right",
        start: "top top", // le haut de la scène touche le haut de l'écran
        end: "+=1500%", // la séquence dure 2 écrans de défilement
        pin: true, // la scène reste en place pendant ce temps
        scrub: true,
      },
    });
    tl.to(".scroll-right", {
      x: "-1500vw",
    });
  });
}
