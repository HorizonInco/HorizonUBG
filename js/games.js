class GamesManager {
  constructor() {
    this.horizonGames = [];
    this.keyGames = [];
    this.currentSource = localStorage.getItem('horizon-games-source') || 'horizon';
    this.ugsApiUrl = 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-json@main/games.json';
    this.ugsHtmlUrls = {
      1: 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-1@main/',
      2: 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-2@main/',
      3: 'https://cdn.jsdelivr.net/gh/Sea-Math/ugs-3@main/'
    };
    this.init();
  }

  init() {
    this.setupSourceSwitcher();
    this.loadHorizonGames();
    this.loadKeyGames();
    this.renderGames();
  }

  setupSourceSwitcher() {
    const select = document.getElementById('gamesSourceSelect');
    if (select) {
      select.value = this.currentSource;
      select.addEventListener('change', (e) => {
        this.currentSource = e.target.value;
        localStorage.setItem('horizon-games-source', this.currentSource);
        this.renderGames();
      });
    }
  }

  loadHorizonGames() {
    fetch('json/games.json')
      .then(res => res.json())
      .then(data => {
        this.horizonGames = data.games || [];
        if (this.currentSource === 'horizon') {
          this.renderGames();
        }
      })
      .catch(() => {
        this.horizonGames = [];
      });
  }

  loadKeyGames() {
    fetch(this.ugsApiUrl)
      .then(res => res.json())
      .then(data => {
        this.keyGames = (data.games || []).map(game => {
          const categoryId = game.category || 1;
          const htmlUrl = this.ugsHtmlUrls[categoryId] || this.ugsHtmlUrls[1];
          return {
            name: game.name,
            url: htmlUrl + game.src
          };
        });
        if (this.currentSource === 'key') {
          this.renderGames();
        }
      })
      .catch(() => {
        this.keyGames = [];
      });
  }

  renderGames() {
    const grid = document.getElementById('gamesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    const games = this.currentSource === 'key' ? this.keyGames : this.horizonGames;

    if (games.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No games available</p>';
      return;
    }

    games.forEach(game => {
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
        if (this.currentSource === 'key' && game.url) {
          this.openGameIframe(game.url, game.name);
        }
      });
      grid.appendChild(gameBox);
    });
  }

  openGameIframe(url, name) {
    const iframe = document.getElementById('iframeElement');
    const container = document.getElementById('iframeContainer');
    if (iframe && container) {
      iframe.src = url;
      container.classList.add('active');
      showLoading();
      setTimeout(() => {
        hideLoading();
      }, 300);
    }
  }
}

const gamesManager = new GamesManager();