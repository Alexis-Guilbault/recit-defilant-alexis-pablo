// js/navigation.js
export function createNavigation(chaptersArr) {
  return Vue.createApp({
    data() {
      return {
        chapters: chaptersArr,
        activeChapterIndex: 0,
      };
    },
    methods: {
      goTo(id) {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(id).scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
        });
      },
      updateActive() {
        const middle = window.innerHeight / 2;
        this.chapters.forEach((chapter, index) => {
          const section = document.getElementById(chapter.id);
          if (section.getBoundingClientRect().top <= middle) {
            this.activeChapterIndex = index;
          }
        });
      },
    },
    mounted() {
        window.addEventListener("scroll", this.updateActive);
        this.updateActive(document.querySelectorAll("a"));
        let i = 0;
        Array.from(document.querySelectorAll("a")).map((link) => {
            link.title = chaptersArr[i].titre;
            i++;
        })
    }
  }).mount("#navigation");
}
