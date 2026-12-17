/* API : BatmanAPI */
const COORDO_URL = "https://api.batmanapi.com/v1/locations/1";

/* La fonction prend les coordonnées de Gotham City depuis l'API et la met dans les balises correspondantes. */
async function loadCoordinates() {
  const response = await fetch(COORDO_URL);
  if (!response.ok) {
    throw new Error("Coordonnées introuvable (" + response.status + ")");
  }
  const data = await response.json();

  let texte_longitude = document.querySelector("#longitude");
  let texte_latitude = document.querySelector("#latitude");

  texte_longitude.innerHTML = data.data.attributes.coordinates.longitude;
  texte_latitude.innerHTML = data.data.attributes.coordinates.latitude;
}

// Retourne le HTML du chapitre
export function createMedia(chapter) {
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

// Lorsqu'appelé, exécute la fonction loadCoordinates plus haut.
export function animate(section, chapter) {
  loadCoordinates();
}