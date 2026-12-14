(function () {
  'use strict';

  function getVasyaProgressLabel() {
    try {
      var raw = localStorage.getItem('super_vasya_unlocked_level');
      var parsed = parseInt(raw, 10);
      if (!isNaN(parsed) && parsed > 0) {
        if (parsed >= 6) return 'Усі 6 рівнів пройдено ★';
        return 'Відкрито рівнів: ' + Math.min(6, parsed + 1) + ' / 6';
      }
    } catch (e) {}
    return '6 рівнів • Сюжет та боси';
  }

  var GAMES = [
    {
      title: 'Fluppi Birds',
      description: 'Пролітай між колонами, збирай зірки й щити, відкривай нові скіни та 16 унікальних карт.',
      genre: 'АРКАДА',
      badge: '16 КАРТ',
      meta: 'Рекорди • Магазин • Досягнення',
      icon: '🐥',
      theme: 'fluppi',
      url: 'fluppi-birds.html'
    },
    {
      title: 'Супер Вася',
      description: 'Допоможи синьому Васі пройти 6 світів, здолати їжачків і Дядю Боса Андрюшу та врятувати Машу!',
      genre: 'ПЛАТФОРМЕР',
      badge: '6 СВІТІВ',
      meta: getVasyaProgressLabel(),
      icon: '🍄',
      theme: 'mario',
      url: 'super_vasya.html'
    }
  ];

  var activeFilter = 'all';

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

    if (game.badge) {
      var leftBadge = document.createElement('span');
      leftBadge.className = 'card-badge-left';
      leftBadge.textContent = game.badge;
      cover.appendChild(leftBadge);
    }

    var icon = document.createElement('div');
    icon.className = 'card-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = game.icon || '🎮';

    var tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = game.genre || 'ГРА';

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

    body.appendChild(title);
    body.appendChild(desc);

    if (game.meta) {
      var meta = document.createElement('div');
      meta.className = 'card-meta';
      meta.textContent = game.meta;
      body.appendChild(meta);
    }

    var btn = document.createElement('div');
    btn.className = 'play-btn';
    btn.textContent = safe ? '▶ ГРАТИ' : 'СКОРО';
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

    var filtered = GAMES.filter(function (game) {
      return activeFilter === 'all' || game.genre === activeFilter;
    });

    var activeCount = 0;
    filtered.forEach(function (game) {
      if (isSafeUrl(game.url)) activeCount++;
      grid.appendChild(createGameCard(game));
    });

    if (counter) {
      counter.textContent = 'Доступно ігор: ' + activeCount;
    }
  }

  function bindControls() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFilter = btn.getAttribute('data-filter') || 'all';
        filterBtns.forEach(function (other) {
          other.classList.toggle('is-active', other === btn);
        });
        render();
      });
    });

    var randomBtn = document.getElementById('random-game-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', function () {
        var playable = GAMES.filter(function (g) { return isSafeUrl(g.url); });
        if (!playable.length) return;
        var chosen = playable[Math.floor(Math.random() * playable.length)];
        window.location.href = chosen.url;
      });
    }
  }

  function init() {
    bindControls();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
