// ============ КОНСТАНТЫ ============
const TVMAZE_URL = 'https://corsproxy.io/?https://api.tvmaze.com/search/shows?q=';
const STORAGE_WATCHLIST = 'dz_watchlist';
const STORAGE_THEME = 'dz_theme';

const PLACEHOLDER_COLORS = [
  '#e50914', '#0b6e4f', '#3a0ca3', '#f77f00',
  '#0077b6', '#9d0208', '#2a9d8f', '#5f0f40'
];

// ============ DOM ============
const $ = (id) => document.getElementById(id);
const searchForm   = $('searchForm');
const searchInput  = $('searchInput');
const statusEl     = $('status');
const resultsEl    = $('results');
const onlySeries   = $('onlySeries');
const sortSelect   = $('sortSelect');
const themeToggle  = $('themeToggle');
const watchlistFab = $('openWatchlist');
const watchlistPanel = $('watchlistPanel');
const closeWatchlist = $('closeWatchlist');
const watchlistList  = $('watchlistList');
const watchlistEmpty = $('watchlistEmpty');
const watchlistCount = $('watchlistCount');
const detailDialog   = $('detailDialog');
const dialogContent  = $('dialogContent');
const closeDialogBtn = $('closeDialog');

// ============ STATE ============
let watchlist = [];
let lastResults = [];

// ============ ТЕМА ============
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(STORAGE_THEME, theme);
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME) || 'light';
  applyTheme(saved);
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme;
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// ============ WATCHLIST ============
function loadWatchlist() {
  try {
    watchlist = JSON.parse(localStorage.getItem(STORAGE_WATCHLIST)) || [];
  } catch {
    watchlist = [];
  }
  renderWatchlist();
}

function saveWatchlist() {
  localStorage.setItem(STORAGE_WATCHLIST, JSON.stringify(watchlist));
  renderWatchlist();
}

function isInWatchlist(id) {
  return watchlist.some((item) => item.id === id);
}

function toggleWatchlist(item) {
  if (isInWatchlist(item.id)) {
    watchlist = watchlist.filter((x) => x.id !== item.id);
  } else {
    watchlist.push({
      id: item.id,
      title: item.title,
      year: item.year,
      note: '',
      seen: false 
    });
  }
  saveWatchlist();
  renderCards(lastResults);
}

function removeFromWatchlist(id) {
  watchlist = watchlist.filter((x) => x.id !== id);
  saveWatchlist();
  renderCards(lastResults);
}

function renderWatchlist() {
  watchlistList.innerHTML = '';
  watchlistCount.textContent = watchlist.length;
  watchlistEmpty.hidden = watchlist.length > 0;

  watchlist.forEach((item) => {
    const li = document.createElement('li');
    li.style.display = 'flex';
    li.style.justifyContent = 'space-between';
    li.style.alignItems = 'center';

    const leftPart = document.createElement('div');
    leftPart.style.display = 'flex';
    leftPart.style.flexDirection = 'column';
    leftPart.style.gap = '0.2rem';

    const title = document.createElement('span');
    title.textContent = `${item.title}${item.year ? ' (' + item.year + ')' : ''}`;
    
    if (item.seen) {
      title.style.textDecoration = 'line-through';
      title.style.opacity = '0.5';
    }

    const seenLabel = document.createElement('label');
    seenLabel.style.fontSize = '0.75rem';
    seenLabel.style.color = 'var(--muted)';
    seenLabel.style.display = 'flex';
    seenLabel.style.alignItems = 'center';
    seenLabel.style.gap = '0.3rem';
    seenLabel.style.cursor = 'pointer';

    const seenCheck = document.createElement('input');
    seenCheck.type = 'checkbox';
    seenCheck.checked = item.seen || false;
    seenCheck.addEventListener('change', (e) => {
      item.seen = e.target.checked;
      saveWatchlist();
    });

    seenLabel.append(seenCheck, 'Уже видели');
    leftPart.append(title, seenLabel);

    const removeBtn = document.createElement('button');
    removeBtn.textContent = '✕';
    removeBtn.setAttribute('aria-label', `Убрать «${item.title}» из списка`);
    removeBtn.addEventListener('click', () => removeFromWatchlist(item.id));

    li.append(leftPart, removeBtn);
    watchlistList.appendChild(li);
  });
}

watchlistFab.addEventListener('click', () => {
  watchlistPanel.classList.add('open');
  watchlistPanel.setAttribute('aria-hidden', 'false');
});

closeWatchlist.addEventListener('click', () => {
  watchlistPanel.classList.remove('open');
  watchlistPanel.setAttribute('aria-hidden', 'true');
});

// ============ ОТРИСОВКА КАРТОЧЕК ============
function colorForId(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return PLACEHOLDER_COLORS[Math.abs(hash) % PLACEHOLDER_COLORS.length];
}

function firstLetter(title) {
  return (title || '?').trim().charAt(0).toUpperCase();
}

function renderCards(items) {
  lastResults = items;
  resultsEl.innerHTML = '';

  if (items.length === 0) {
    const emptyDiv = document.createElement('div');
    emptyDiv.className = 'empty-state';
    emptyDiv.innerHTML = '<span class="emoji">🍿</span>Ничего не найдено.<br>Попробуйте ввести другое название.';
    resultsEl.appendChild(emptyDiv);
    return;
  }

  items.forEach((item, index) => { 
    const card = document.createElement('article');
    card.className = 'card';
    card.tabIndex = 0;
    card.style.setProperty('--i', index); 

    const poster = document.createElement('div');
    poster.className = 'card-poster';
    poster.style.background = colorForId(item.id);
    poster.textContent = firstLetter(item.title);

    const body = document.createElement('div');
    body.className = 'card-body';

    const h3 = document.createElement('h3');
    h3.className = 'card-title';
    h3.textContent = item.title;

    const meta = document.createElement('p');
    meta.className = 'card-meta';
    const parts = [];
    if (item.year) parts.push(item.year);
    if (item.type) parts.push(item.type);
    if (item.rating) parts.push('★ ' + item.rating);
    meta.textContent = parts.join(' · ');

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    // Кнопка Смотреть
    const watchBtn = document.createElement('button');
    watchBtn.className = 'watch-btn';
    watchBtn.textContent = '▶ Смотреть';
    watchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const url = `https://rutube.ru/search/?query=${encodeURIComponent(item.title)}`;
      window.open(url, '_blank');
    });

    // Кнопка Посмотрим
    const addBtn = document.createElement('button');
    const inList = isInWatchlist(item.id);
    addBtn.textContent = inList ? '★ В списке' : '+ Посмотрим';
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWatchlist(item);
    });

    actions.appendChild(watchBtn);
    actions.appendChild(addBtn);
    body.append(h3, meta, actions);
    card.append(poster, body);

    card.addEventListener('click', () => openDetails(item));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') openDetails(item);
    });

    resultsEl.appendChild(card);
  });
}

// ============ МОДАЛКА ДЕТАЛЕЙ ============
function openDetails(item) {
  dialogContent.innerHTML = '';

  const h2 = document.createElement('h2');
  h2.className = 'detail-title';
  h2.textContent = item.title;

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  meta.textContent = [item.year, item.type].filter(Boolean).join(' · ');

  const rating = document.createElement('p');
  rating.className = 'detail-rating';
  rating.textContent = item.rating ? '★ ' + item.rating : '';

  const summary = document.createElement('p');
  summary.className = 'detail-summary';
  summary.textContent = item.summary || 'Описание отсутствует.';

  // Большая кнопка смотреть в модалке
  const watchLink = document.createElement('a');
  watchLink.className = 'detail-watch-btn';
  watchLink.textContent = '▶ Смотреть на Rutube';
  watchLink.href = `https://rutube.ru/search/?query=${encodeURIComponent(item.title)}`;
  watchLink.target = '_blank';
  watchLink.rel = 'noopener noreferrer';

  dialogContent.append(h2, meta, rating, summary, watchLink);

  if (typeof detailDialog.showModal === 'function') {
    detailDialog.showModal();
  } else {
    detailDialog.setAttribute('open', '');
  }
}

closeDialogBtn.addEventListener('click', () => detailDialog.close());
detailDialog.addEventListener('click', (e) => {
  if (e.target === detailDialog) detailDialog.close();
});

// ============ API + FALLBACK ============
async function fetchFromTvMaze(query) {
  const res = await fetch(TVMAZE_URL + encodeURIComponent(query));
  if (!res.ok) throw new Error('TVMaze error ' + res.status);
  const data = await res.json();
  return data.map(({ show }) => ({
    id: 'tv-' + show.id,
    title: show.name,
    year: show.premiered ? show.premiered.slice(0, 4) : '',
    type: show.type || '',
    rating: show.rating && show.rating.average ? show.rating.average : null,
    summary: stripHtml(show.summary || ''),
    genres: show.genres || []
  }));
}

function stripHtml(html) {
  if (!html) return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
}

async function fetchFallback(query) {
  const res = await fetch('fallback.json');
  if (!res.ok) throw new Error('fallback missing');
  const all = await res.json();
  const q = query.trim().toLowerCase();
  if (!q) return all;
  
  // Умный поиск по словам (ищет "темный рыцарь", даже если в базе "Темный рыцарь (The Dark Knight)")
  const words = q.split(/\s+/);
  return all.filter((item) => {
    const title = item.title.toLowerCase();
    return words.every(word => title.includes(word));
  });
}

// ============ ПОИСК И СОРТИРОВКА ============
async function doSearch(query) {
  const q = query.trim();
  if (!q) {
    setStatus('Введите название — пустой запрос не отправляем.');
    renderCards([]);
    return;
  }

  setStatus('Загружаем…');
  resultsEl.innerHTML = '';

  let items = [];
  let fromFallback = false;

  try {
    items = await fetchFromTvMaze(q);
    
    if (items.length === 0) {
      setStatus('В интернете пусто, проверяем локальный каталог…');
      try {
        const localItems = await fetchFallback(q);
        if (localItems.length > 0) {
          items = localItems;
          fromFallback = true;
        }
      } catch (e) {}
    }
  } catch (err) {
    setStatus('Сети нет — ищем в локальном каталоге…');
    try {
      items = await fetchFallback(q);
      fromFallback = true;
    } catch {
      setStatus('Не удалось загрузить даже локальный каталог.');
      renderCards([]);
      return;
    }
  }

  if (onlySeries.checked) {
    items = items.filter((item) => item.type && /сериал|series/i.test(item.type));
  }

  if (sortSelect.value === 'rating-desc') {
    items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sortSelect.value === 'rating-asc') {
    items.sort((a, b) => (a.rating || 0) - (b.rating || 0));
  }

  if (!items.length) {
    setStatus(fromFallback ? 'В локальном каталоге ничего не нашлось.' : 'Ничего не найдено.');
    renderCards([]);
    return;
  }

  setStatus((fromFallback ? '📁 Локальный каталог: ' : '') + `Найдено: ${items.length}`);
  renderCards(items);
}

function setStatus(text) {
  statusEl.textContent = text;
}

// ============ СОБЫТИЯ ============
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  doSearch(searchInput.value);
});

onlySeries.addEventListener('change', () => {
  if (searchInput.value.trim()) doSearch(searchInput.value);
});

sortSelect.addEventListener('change', () => {
  if (searchInput.value.trim()) doSearch(searchInput.value);
});

// ============ СТАРТ ============
initTheme();
loadWatchlist();

window.addEventListener('DOMContentLoaded', () => {
  searchInput.value = 'Гарри'; 
  doSearch('Гарри'); 
});