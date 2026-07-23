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
        const iframe = document.getElementById('watchIframe');
        if (iframe.requestFullscreen) {
          iframe.requestFullscreen();
        } else if (iframe.webkitRequestFullscreen) {
          iframe.webkitRequestFullscreen();
        } else if (iframe.mozRequestFullScreen) {
          iframe.mozRequestFullScreen();
        } else if (iframe.msRequestFullscreen) {
          iframe.msRequestFullscreen();
        }
      });
    }
  }
}

const watchManager = new WatchManager();