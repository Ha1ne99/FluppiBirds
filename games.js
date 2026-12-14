(function () {
  'use strict';

  var GAMES = [
    {
      title: 'Fluppi Birds',
      description: 'Пролетай между колоннами, собирай звёзды, щиты и открывай новые скины.',
      genre: 'АРКАДА',
      icon: '🐥',
      theme: 'fluppi',
      url: 'fluppi-birds.html'
    },
    {
      title: 'Супер Вася',
      description: 'Классический платформер: прыгай по блокам, собирай монеты и проходи уровни.',
      genre: 'ПЛАТФОРМЕР',
      icon: '🍄',
      theme: 'mario',
      url: 'super_vasya.html'
    }
  ];

  function isSafeUrl(url) {
    if (typeof url !== 'string' || !url.trim()) return false;
    var trimmed = url.trim();
    if (/^(https?:)?\/\//i.test(trimmed)) {
      return /^https?:\/\//i.test(trimmed);
    }
    return !/^[a-z][a-z0-9+.-]*:/i.test(trimmed);
  }

  function createGameCard(game) {
    var safe = isSafeUrl(game.url);
    var card = document.createElement(safe ? 'a' : 'div');
    card.className = 'game-card' + (safe ? '' : ' is-soon');

    if (safe) {
      card.href = game.url;
      if (/^https?:\/\//i.test(game.url)) {
        card.rel = 'noopener noreferrer';
      }
    }

    var cover = document.createElement('div');
    cover.className = 'card-cover card-cover--' + (game.theme || 'soon');

    var icon = document.createElement('div');
    icon.className = 'card-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = game.icon || '🎮';

    var tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = game.genre || 'ИГРА';

    cover.appendChild(icon);
    cover.appendChild(tag);

    var body = document.createElement('div');
    body.className = 'card-body';

    var title = document.createElement('h2');
    title.className = 'card-title';
    title.textContent = game.title;

    var desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = game.description;

    var btn = document.createElement('div');
    btn.className = 'play-btn';
    btn.textContent = safe ? '▶ ИГРАТЬ' : 'СКОРО';

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(btn);

    card.appendChild(cover);
    card.appendChild(body);

    return card;
  }

  function render() {
    var grid = document.getElementById('games-grid');
    var counter = document.getElementById('games-count');
    if (!grid) return;

    grid.textContent = '';

    var activeCount = 0;
    GAMES.forEach(function (game) {
      if (isSafeUrl(game.url)) activeCount++;
      grid.appendChild(createGameCard(game));
    });

    if (counter) {
      counter.textContent = 'Доступно игр: ' + activeCount;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
