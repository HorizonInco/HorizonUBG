class AppsManager {
  constructor() {
    this.init();
  }

  init() {
    this.setupAppListeners();
    this.setupIframeControls();
  }

  setupAppListeners() {
    document.querySelectorAll('.app-square').forEach(square => {
      square.addEventListener('click', () => {
        const appKey = square.dataset.app;
        this.openApp(appKey);
      });
    });
  }

  openApp(appKey) {
    const app = CONFIG.apps[appKey];
    if (app) {
      showLoading();
      setTimeout(() => {
        this.showIframe(app.url, app.name);
        hideLoading();
      }, 300);
    }
  }

  showIframe(url, name) {
    const container = document.getElementById('iframeContainer');
    const iframe = document.getElementById('iframeElement');
    
    iframe.src = url;
    iframe.setAttribute('data-app', name);
    container.classList.add('active');
  }

  closeIframe() {
    const container = document.getElementById('iframeContainer');
    const iframe = document.getElementById('iframeElement');
    
    container.classList.remove('active');
    iframe.src = '';
    showLoading();
    setTimeout(() => {
      hideLoading();
    }, 300);
  }

  setupIframeControls() {
    document.querySelector('.iframe-back-btn').addEventListener('click', () => {
      this.closeIframe();
    });

    document.querySelector('.iframe-fullscreen-btn').addEventListener('click', () => {
      const iframe = document.getElementById('iframeElement');
      if (iframe.requestFullscreen) {
        iframe.requestFullscreen();
      }
    });
  }
}

const appsManager = new AppsManager();