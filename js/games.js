class GamesManager {
  constructor() {
    this.games = [];
    this.ugsApiUrl = 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-json@main/games.json';
    this.ugsHtmlUrls = {
      1: 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-1@main/index.html?game=',
      2: 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-2@main/index.html?game=',
      3: 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-3@main/index.html?game='
    };
    this.init();
  }

  init() {
    this.loadGames();
  }

  loadGames() {
    fetch(this.ugsApiUrl)
      .then(res => res.json())
      .then(data => {
        this.games = (data || []).map(game => {
          const categoryId = game.category || 1;
          const baseUrl = this.ugsHtmlUrls[categoryId] || this.ugsHtmlUrls[1];
          return {
            name: game.name,
            url: baseUrl + (game.src || game.id || game.name)
          };
        });
        this.renderGames();
      })
      .catch(err => {
        console.error('Error loading games:', err);
        this.renderGames();
      });
  }

  renderGames() {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    if (this.games.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">Loading games...</p>';
      return;
    }

    this.games.forEach(game => {
      const gameBox = document.createElement('div');
      gameBox.className = 'game-box';
      gameBox.innerHTML = `
        <svg class="lucid-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="6" y="2" width="12" height="20" rx="1"></rect>
          <path d="M9 9h6M9 15h6"></path>
        </svg>
        <span>${game.name}</span>
      `;
      gameBox.addEventListener('click', () => {
        this.openGameIframe(game.url, game.name);
      });
      grid.appendChild(gameBox);
    });
  }

  openGameIframe(url, name) {
    const iframe = document.getElementById('iframeElement');
    const container = document.getElementById('iframeContainer');
    if (iframe && container) {
      showLoading();
      iframe.src = url;
      container.classList.add('active');
      setTimeout(() => {
        hideLoading();
      }, 300);
    }
  }
}

const gamesManager = new GamesManager();
