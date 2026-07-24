class EscapeKeyManager {
  constructor() {
    this.escLockEnabled = localStorage.getItem('horizon-esc-lock') === 'true';
    this.escPressedAt = null;
    this.escRequiredDuration = 1500;
    this.init();
  }

  init() {
    this.updateToggleUI();
    this.setupEscapeKeyListener();
    this.setupToggleListener();
  }

  setupEscapeKeyListener() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const iframeContainer = document.getElementById('iframeContainer');
        const watchIframe = document.getElementById('watchIframe');
        
        if (iframeContainer && iframeContainer.classList.contains('active')) {
          if (this.escLockEnabled) {
            if (!this.escPressedAt) {
              this.escPressedAt = Date.now();
              this.startEscTimer('app');
            }
            e.preventDefault();
          } else {
            appsManager.closeIframe();
          }
        }
      }
    });

    document.addEventListener('keyup', (e) => {
      if (e.key === 'Escape') {
        this.escPressedAt = null;
      }
    });
  }

  startEscTimer(type) {
    const checkEsc = () => {
      if (this.escPressedAt && Date.now() - this.escPressedAt >= this.escRequiredDuration) {
        if (type === 'app') {
          if (document.fullscreenElement) {
            document.exitFullscreen().then(() => {
              appsManager.closeIframe();
            }).catch(() => {
              appsManager.closeIframe();
            });
          } else {
            appsManager.closeIframe();
          }
        }
        this.escPressedAt = null;
      } else if (this.escPressedAt) {
        requestAnimationFrame(checkEsc);
      }
    };
    requestAnimationFrame(checkEsc);
  }

  setupToggleListener() {
    const toggle = document.getElementById('escLockToggle');
    if (toggle) {
      toggle.checked = this.escLockEnabled;
      toggle.addEventListener('change', () => {
        this.escLockEnabled = toggle.checked;
        localStorage.setItem('horizon-esc-lock', this.escLockEnabled);
      });
    }
  }

  updateToggleUI() {
    const toggle = document.getElementById('escLockToggle');
    if (toggle) {
      toggle.checked = this.escLockEnabled;
    }
  }
}

const escapeKeyManager = new EscapeKeyManager();

document.addEventListener('click', (e) => {
  if (e.target.closest('.nav-circle')) {
    showLoading();
    setTimeout(() => {
      hideLoading();
    }, 2000);
  }
});