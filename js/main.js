
// js/main.js

import * as ch01 from "./chapitres/chapitre01.js";
import * as ch02 from "./chapitres/chapitre02.js";
import * as ch03 from "./chapitres/chapitre03.js";
import * as ch04 from "./chapitres/chapitre04.js";
import * as ch05 from "./chapitres/chapitre05.js";
import * as ch06 from "./chapitres/chapitre06.js";

import { createNavigation } from "./navigation.js";
import { createProgressBar } from "./progression.js";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const chapterModules = [ch01, ch02, ch03, ch04, ch05, ch06];

function createChapter(chapter, chapterModule) {
  return `
    <section class="chapitre" id="${chapter.id}" name="${chapter.titre}">
      ${chapterModule.createMedia(chapter)}
    </section>
  `;
}

async function init() {
  const chapters = await loadChapters();

  const recit = document.querySelector("#recit");

  recit.innerHTML = chapters
    .map((chapter, index) =>
      createChapter(chapter, chapterModules[index])
    )
    .join("");

  await document.fonts.ready;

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
  const chaptersNodeList = document.querySelectorAll(".chapitre");

  const chaptersArr = Array.from(chaptersNodeList).map((section) => ({
    id: section.id,
    titre: section.getAttribute("name"),
  }));

  window.nav = createNavigation(chaptersArr);
  window.bar = createProgressBar();
}

async function loadChapters() {
  const response = await fetch("./data/data.json");

  if (!response.ok) {
    throw new Error(`Impossible de charger les chapitres (${response.status})`);
  }

  return await response.json();
}

init();




