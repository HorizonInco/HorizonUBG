class GamesManager {
  constructor() {
    this.games = [];
    this.init();
  }

  init() {
    this.loadGames();
    this.renderGames();
  }

  loadGames() {
    this.games = [];
  }

  renderGames() {
    const grid = document.getElementById('gamesGrid');
    grid.innerHTML = '';
    
    if (this.games.length === 0) {
      grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">Add games in the games folder</p>';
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
      grid.appendChild(gameBox);
    });
  }
}

const gamesManager = new GamesManager();