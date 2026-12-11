//Le code pour la barre de progression
export function createProgressBar() {
  return Vue.createApp({
    data: function () { 
      return {
        progress: 0
      };
    },
    methods: {
      // cest ici qu'on calcule la distance en scroll 
        updateProgress() {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          this.progress = max > 0 ? window.scrollY / max : 0;
        }
    },
    mounted() {
      window.addEventListener("scroll", this.updateProgress, {
        passive: true
      });
      this.updateProgress ();  
    }
    //c'est avec ca qu'on le dirige vers le html
  }).mount("#barre-progression");
}