class NavigationManager {
  constructor() {
    this.currentPage = 'homePage';
    this.init();
  }

  init() {
    this.setupNavigation();
  }

  showPage(pageId) {
    showLoading();
    
    setTimeout(() => {
      document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
      });
      
      const targetPage = document.getElementById(pageId);
      if (targetPage) {
        targetPage.classList.add('active');
        this.currentPage = pageId;
      }
      
      hideLoading();
    }, 300);
  }

  setupNavigation() {
    document.querySelectorAll('.nav-circle').forEach(circle => {
      circle.addEventListener('click', () => {
        const page = circle.dataset.page;
        const pageMap = {
          'games': 'gamesPage',
          'apps': 'appsPage',
          'watch': 'watchPage',
          'settings': 'settingsPage'
        };
        this.showPage(pageMap[page]);
      });
    });

    document.querySelectorAll('.back-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.showPage('homePage');
      });
    });
  }
}

const navigationManager = new NavigationManager();