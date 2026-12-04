// js/main.js
// Un module par chapitre, dans l'ordre du récit
import * as ch01 from "./chapitres/chapitre01.js";
import * as ch02 from "./chapitres/chapitre02.js";
import * as ch03 from "./chapitres/chapitre03.js";
import * as ch04 from "./chapitres/chapitre04.js";
import * as ch05 from "./chapitres/chapitre05.js";
import * as ch06 from "./chapitres/chapitre06.js";

import { createNavigation } from "./navigation.js";
import { createProgressBar } from "./progression.js";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06];

// Une section par chapitre : le texte (commun à tous),
// puis le média, créé par le module du chapitre
function createChapter(chapter, chapterModule) {
  // ... les paragraphes (voir « Du JSON aux chapitres », étape 3)
  return `
    <section class="chapitre" id="${chapter.id}">
      <h2>${chapter.titre}</h2>
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  // 1. Charger les chapitres (voir « Du JSON aux chapitres »)
  const chapters = await loadChapters();

  chapters.forEach((chapter) => {
    console.log(chapter.titre + " " + chapter.numero);
  });

  // 2. Le HTML de chaque chapitre, avec le module du même rang
  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join("");

  // Attendre que les polices soient chargées
  await document.fonts.ready;

  // 3. Puis, chaque chapitre anime sa propre section
  chapters.forEach((chapter, index) => {

    const section = document.getElementById(chapter.id);
    chapterModules[index].animate(section, chapter);
  });
  ScrollTrigger.refresh();

  // Mouvement réduit : chaque animation saute à sa fin
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  ScrollTrigger.getAll().forEach((st) => {
    const anim = st.animation;
    st.kill(true, true); // retire le pin, garde l'animation
    if (anim) anim.progress(1); // l'animation saute à sa fin
  });
  // Les animations sans ScrollTrigger (ex. une boucle)
  gsap.globalTimeline.getChildren().forEach((t) => {
    t.progress(1).pause();
  });
}
}

async function loadChapters() {
  const response = await fetch("./data/data.json");
  if (!response.ok) {
    throw new Error(`Impossible de charger les chapitres (${response.status})`);
  }
  const chapters = await response.json();
  return chapters;
}

init();

const chaptersNodeList = document.querySelectorAll(".chapitre");

const chaptersArr = Array.from(chaptersNodeList).map((section) => ({
  id: section.id,
  titre: section.getAttribute("name"),
}));

window.nav = createNavigation(chaptersArr);
window.bar = createProgressBar();


