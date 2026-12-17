// Retourne le HTML du chapitre.
export function createMedia(chapter) {
  return `<div class="hahas">
          <div class="up-right haha">
            <p>Ha...</p>
            <p>Ha...</p>
            <p>Ha...</p>
          </div>
          <div class="down-left haha">
            <p>Ha...</p>
            <p>Ha...</p>
            <p>Ha...</p>
          </div>
        </div>
        <div class="joker villain">
          <img src="${chapter.medias[0].src}" alt="${chapter.medias[0].alt}" />
          <div>
            <h2>${chapter.soustitres[0]}</h2>
            <p>
              ${chapter.texte[0]}
            </p>
          </div>
        </div>
        <div class="two-face villain">
          <img src="${chapter.medias[1].src}" alt="${chapter.medias[1].alt}" />
          <div>
            <h2>${chapter.soustitres[1]}</h2>
            <p>
              ${chapter.texte[1]}
            </p>
          </div>
        </div>
        <div class="penguin villain">
          <img src="${chapter.medias[2].src}" alt="${chapter.medias[2].alt}" />
          <div>
            <h2>${chapter.soustitres[2]}</h2>
            <p>
              ${chapter.texte[2]}
            </p>
          </div>
        </div>
        <div class="catwoman villain">
          <img src="${chapter.medias[3].src}" alt="${chapter.medias[3].alt}" />
          <div>
            <h2>${chapter.soustitres[3]}</h2>
            <p>
              ${chapter.texte[3]}
            </p>
          </div>
        </div>
        <div class="riddler villain">
          <img src="${chapter.medias[4].src}" alt="${chapter.medias[4].alt}" />
          <div>
            <h2>${chapter.soustitres[4]}</h2>
            <p>
              ${chapter.texte[4]}
            </p>
          </div>
        </div>`;
}

// Lorsqu'appelé, créé les animations du chapitre.
export function animate(section, chapter) {
  const tl_joker = gsap.timeline({
    scrollTrigger: {
      trigger: ".joker > img",
      start: "center center",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
    },
  });
  const tl_twoface = gsap.timeline({
    scrollTrigger: {
      trigger: ".two-face > img",
      start: "center center",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
    },
  });
  const tl_penguin = gsap.timeline({
    scrollTrigger: {
      trigger: ".penguin > img",
      start: "center center",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
    },
  });
  const tl_catwoman = gsap.timeline({
    scrollTrigger: {
      trigger: ".catwoman > img",
      start: "center center",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
    },
  });
  const tl_riddler = gsap.timeline({
    scrollTrigger: {
      trigger: ".riddler > img",
      start: "center center",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
    },
  });
}
