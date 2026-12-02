// js/chapitres/ch-03.js
// Chapitre 3 : responsable, Prénom

// js/chapitres/ch-05.js
const COORDO_URL = "https://api.batmanapi.com/v1/locations/1";

async function loadCoordinates() {
  const response = await fetch(COORDO_URL);
  if (!response.ok) {
    throw new Error("Coordonnées introuvable (" + response.status + ")");
  }
  const data = await response.json();
  console.log(data); // d'abord, regardez ce qui arrive

  let texte_longitude = document.querySelector("#longitude");
  let texte_latitude = document.querySelector("#latitude");

  texte_longitude.innerHTML = data.data.attributes.coordinates.longitude;
  texte_latitude.innerHTML = data.data.attributes.coordinates.latitude;
}

// Appelée par main.js pendant la construction de la section.
// Retourne le HTML du média de ce chapitre.
export function createMedia(chapter) {
  // Vos données : chapter.contenu (ex. chapter.contenu.sprite)
  return `
        <div class="texte">
          <h2>${chapter.titre}</h2>
          <p>
            ${chapter.texte}
          </p>
          <p>longitude : <span id="longitude"></span></p>
          <p>latitude : <span id="latitude"></span></p>
        </div>
        <div class="images">
          <img src="${chapter.medias[0].src}" alt="${chapter.medias[0].alt}" class="calque-gotham" />
          <img src="${chapter.medias[1].src}" alt="${chapter.medias[1].alt}" class="calque-gotham" />
          <img src="${chapter.medias[2].src}" alt="${chapter.medias[2].alt}" class="calque-gotham" />
          <img src="${chapter.medias[3].src}" alt="${chapter.medias[3].alt}" class="calque-gotham" />
        </div>`;
}

// Appelée par main.js, une fois tout le HTML dans la page.
// section : l'élément <section> de ce chapitre.
export function animate(section, chapter) {
  loadCoordinates();
}