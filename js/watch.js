class WatchManager {
  constructor() {
    this.init();
  }

  init() {
    this.setupWatchControls();
  }

  setupWatchControls() {
    const fullscreenBtn = document.querySelector('.watch-fullscreen-btn');
    if (fullscreenBtn) {
      fullscreenBtn.addEventListener('click', () => {
        const watchPage = document.getElementById('watchPage');
        if (watchPage.requestFullscreen) {
          watchPage.requestFullscreen();
        } else if (watchPage.webkitRequestFullscreen) {
          watchPage.webkitRequestFullscreen();
        } else if (watchPage.mozRequestFullScreen) {
          watchPage.mozRequestFullScreen();
        } else if (watchPage.msRequestFullscreen) {
          watchPage.msRequestFullscreen();
        }
      });
    }
  }
}

const watchManager = new WatchManager();