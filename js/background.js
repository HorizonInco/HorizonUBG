class BackgroundManager {
  constructor() {
    this.currentBackground = localStorage.getItem('horizon-bg') || 'off';
    this.init();
  }

  init() {
    this.applyBackground(this.currentBackground);
    this.setupBackgroundListeners();
  }

  applyBackground(bg) {
    document.body.classList.remove(
      'bg-grid',
      'bg-circles',
      'bg-stripes',
      'bg-waves',
      'bg-stars',
      'bg-largecircles',
      'bg-off'
    );
    if (bg !== 'off') {
      document.body.classList.add(`bg-${bg}`);
    }
    this.currentBackground = bg;
    localStorage.setItem('horizon-bg', bg);
    this.updateBackgroundUI();
  }

  updateBackgroundUI() {
    document.querySelectorAll('.bg-square').forEach(square => {
      square.classList.remove('active');
      if (square.dataset.bg === this.currentBackground) {
        square.classList.add('active');
      }
    });
  }

  setupBackgroundListeners() {
    document.querySelectorAll('.bg-square').forEach(square => {
      square.addEventListener('click', () => {
        const bg = square.dataset.bg;
        this.applyBackground(bg);
      });
    });
  }
}

const backgroundManager = new BackgroundManager();