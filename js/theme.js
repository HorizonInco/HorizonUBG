class ThemeManager {
  constructor() {
    this.currentTheme = localStorage.getItem('horizon-theme') || 'horizon';
    this.init();
  }

  init() {
    this.applyTheme(this.currentTheme);
    this.setupThemeListeners();
  }

  applyTheme(theme) {
    document.body.classList.remove(
      'theme-horizon',
      'theme-sand-sea',
      'theme-earthy',
      'theme-nightsky'
    );
    document.body.classList.add(`theme-${theme}`);
    this.currentTheme = theme;
    localStorage.setItem('horizon-theme', theme);
    this.updateThemeUI();
  }

  updateThemeUI() {
    document.querySelectorAll('.theme-square').forEach(square => {
      square.classList.remove('active');
      if (square.dataset.theme === this.currentTheme) {
        square.classList.add('active');
      }
    });
  }

  setupThemeListeners() {
    document.querySelectorAll('.theme-square').forEach(square => {
      square.addEventListener('click', () => {
        const theme = square.dataset.theme;
        this.applyTheme(theme);
      });
    });
  }
}

const themeManager = new ThemeManager();