// ============ БАЗА ФИЛЬМОВ ============
const FALLBACK_DATA = [
  { "id": "fb-1", "title": "Побег из Шоушенка (The Shawshank Redemption)", "year": "1994", "genres": ["Драма"], "rating": 9.3, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-2", "title": "Крестный отец (The Godfather)", "year": "1972", "genres": ["Криминал"], "rating": 9.2, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-3", "title": "Темный рыцарь (The Dark Knight)", "year": "2008", "genres": ["Боевик"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-4", "title": "Список Шиндлера (Schindler's List)", "year": "1993", "genres": ["Драма"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-5", "title": "Форрест Гамп (Forrest Gump)", "year": "1994", "genres": ["Драма"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-6", "title": "Бойцовский клуб (Fight Club)", "year": "1999", "genres": ["Драма"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-7", "title": "Начало (Inception)", "year": "2010", "genres": ["Фантастика"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-8", "title": "Матрица (The Matrix)", "year": "1999", "genres": ["Фантастика"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-9", "title": "Интерстеллар (Interstellar)", "year": "2014", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-10", "title": "Молчание ягнят (The Silence of the Lambs)", "year": "1991", "genres": ["Триллер"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-11", "title": "Властелин колец: Братство Кольца", "year": "2001", "genres": ["Фэнтези"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-12", "title": "Гарри Поттер и философский камень", "year": "2001", "genres": ["Фэнтези"], "rating": 7.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-13", "title": "1+1 (Intouchables)", "year": "2011", "genres": ["Комедия"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-14", "title": "Брат", "year": "1997", "genres": ["Драма"], "rating": 7.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-15", "title": "Брат 2", "year": "2000", "genres": ["Боевик"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-16", "title": "Майор Гром: Чумной доктор", "year": "2021", "genres": ["Боевик"], "rating": 7.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-17", "title": "Во все тяжкие (Breaking Bad)", "year": "2008", "genres": ["Криминал"], "rating": 9.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-18", "title": "Игра престолов (Game of Thrones)", "year": "2011", "genres": ["Фэнтези"], "rating": 9.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-19", "title": "Шерлок (Sherlock)", "year": "2010", "genres": ["Детектив"], "rating": 9.1, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-20", "title": "Друзья (Friends)", "year": "1994", "genres": ["Комедия"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-21", "title": "Очень странные дела (Stranger Things)", "year": "2016", "genres": ["Фантастика"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-22", "title": "Сваты", "year": "2008", "genres": ["Комедия"], "rating": 7.8, "summary": "Комедийный сериал о двух семьях.", "type": "Сериал" },
  { "id": "fb-23", "title": "Кухня", "year": "2012", "genres": ["Комедия"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-24", "title": "Слово пацана. Кровь на асфальте", "year": "2023", "genres": ["Драма"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-25", "title": "Атака титанов (Attack on Titan)", "year": "2013", "genres": ["Аниме"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-26", "title": "Тетрадь смерти (Death Note)", "year": "2006", "genres": ["Аниме"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-27", "title": "Once Upon a Time", "year": "2011", "genres": ["Фэнтези"], "rating": 8.5, "summary": "Сериал о сказочных персонажах в реальном мире.", "type": "Сериал" },
  { "id": "fb-28", "title": "Harry Potter", "year": "2001", "genres": ["Фэнтези"], "rating": 8.5, "summary": "Мальчик узнаёт, что он волшебник.", "type": "Фильм" },
  { "id": "fb-29", "title": "Home Alone", "year": "1990", "genres": ["Комедия"], "rating": 7.6, "summary": "Мальчик остаётся один дома.", "type": "Фильм" },
  { "id": "fb-30", "title": "Karate Kid", "year": "1984", "genres": ["Спорт"], "rating": 7.2, "summary": "Подросток учится карате.", "type": "Фильм" },
  { "id": "fb-31", "title": "Bud Air", "year": "1997", "genres": ["Комедия"], "rating": 7.0, "summary": "Приключенческая комедия.", "type": "Фильм" },
  { "id": "fb-32", "title": "Хулиганы зеленой улицы", "year": "2005", "genres": ["Драма"], "rating": 7.5, "summary": "История о футбольных фанатах.", "type": "Фильм" },
  { "id": "fb-33", "title": "Гордость и предубеждение", "year": "2005", "genres": ["Романтика"], "rating": 8.0, "summary": "Элизабет Беннет знакомится с мистером Дарси.", "type": "Фильм" },
  { "id": "fb-34", "title": "Мстители", "year": "2012", "genres": ["Фантастика", "Боевик"], "rating": 8.0, "summary": "Команда супергероев объединяется, чтобы спасти Землю.", "type": "Фильм" },
  { "id": "fb-35", "title": "Мстители: Эра Альтрона", "year": "2015", "genres": ["Фантастика", "Боевик"], "rating": 7.3, "summary": "Мстители сражаются с искусственным интеллектом Альтроном.", "type": "Фильм" },
  { "id": "fb-36", "title": "Мстители: Война бесконечности", "year": "2018", "genres": ["Фантастика", "Боевик"], "rating": 8.4, "summary": "Танос стремится собрать все камни бесконечности.", "type": "Фильм" },
  { "id": "fb-37", "title": "Мстители: Финал", "year": "2019", "genres": ["Фантастика", "Боевик"], "rating": 8.4, "summary": "Финальная битва с Таносом.", "type": "Фильм" },
  { "id": "fb-38", "title": "Мстители: Доктор Дум", "year": "2026", "genres": ["Фантастика", "Боевик"], "rating": 8.0, "summary": "Доктор Дум бросает вызов Мстителям.", "type": "Фильм" },
  { "id": "fb-39", "title": "Маленькие женщины", "year": "2019", "genres": ["Драма"], "rating": 7.8, "summary": "История четырёх сестёр Марч.", "type": "Фильм" },
  { "id": "fb-40", "title": "Дрянные девчонки", "year": "2004", "genres": ["Комедия"], "rating": 7.1, "summary": "Новая ученица пытается разобраться в школьной иерархии.", "type": "Фильм" },
  { "id": "fb-41", "title": "Блондинка в законе", "year": "2001", "genres": ["Комедия"], "rating": 6.8, "summary": "Девушка поступает в Гарвардскую школу права.", "type": "Фильм" },
  { "id": "fb-42", "title": "Черный лебедь", "year": "2010", "genres": ["Триллер", "Драма"], "rating": 8.0, "summary": "Балерина погружается в безумие на пути к совершенству.", "type": "Фильм" }
];

// ============ КОНСТАНТЫ И ПЕРЕМЕННЫЕ ============
const TVMAZE_URL = 'https://corsproxy.io/?https://api.tvmaze.com/search/shows?q=';
const STORAGE_WATCHLIST = 'dz_watchlist';
const STORAGE_THEME = 'dz_theme';
const PLACEHOLDER_COLORS = ['#e50914', '#0b6e4f', '#3a0ca3', '#f77f00', '#0077b6'];

let watchlist = [];
let lastResults = [];

// ============ DOM ЭЛЕМЕНТЫ ============
const $ = (id) => document.getElementById(id);
const searchForm = $('searchForm');
const searchInput = $('searchInput');
const statusEl = $('status');
const resultsEl = $('results');
const onlySeries = $('onlySeries');
const sortSelect = $('sortSelect');
const themeToggle = $('themeToggle');
const watchlistFab = $('openWatchlist');
const watchlistPanel = $('watchlistPanel');
const closeWatchlist = $('closeWatchlist');
const watchlistList = $('watchlistList');
const watchlistEmpty = $('watchlistEmpty');
const watchlistCount = $('watchlistCount');
const detailDialog = $('detailDialog');
const dialogContent = $('dialogContent');
const closeDialogBtn = $('closeDialog');

const tabSearch = $('tabSearch');
const tabCatalog = $('tabCatalog');
const searchSection = $('searchSection');
const catalogSection = $('catalogSection');
const catalogOnlySeries = $('catalogOnlySeries');
const catalogSortSelect = $('catalogSortSelect');

// ============ ИНИЦИАЛИЗАЦИЯ ТЕМЫ ============
function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME) || 'light';
  document.documentElement.dataset.theme = saved;
  themeToggle.textContent = saved === 'dark' ? '☀️' : '🌙';
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme;
  const newTheme = current === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = newTheme;
  themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(STORAGE_THEME, newTheme);
});

// ============ ИЗБРАННОЕ ============
function loadWatchlist() {
  try {
    watchlist = JSON.parse(localStorage.getItem(STORAGE_WATCHLIST)) || [];
  } catch { watchlist = []; }
  renderWatchlist();
}

function saveWatchlist() {
  localStorage.setItem(STORAGE_WATCHLIST, JSON.stringify(watchlist));
  renderWatchlist();
}

function isInWatchlist(id) { return watchlist.some(x => x.id === id); }

function toggleWatchlist(item) {
  if (isInWatchlist(item.id)) {
    watchlist = watchlist.filter(x => x.id !== item.id);
  } else {
    watchlist.push({ id: item.id, title: item.title, year: item.year, seen: false });
  }
  saveWatchlist();
  renderCards(lastResults);
}

function renderWatchlist() {
  watchlistList.innerHTML = '';
  watchlistCount.textContent = watchlist.length;
  watchlistEmpty.hidden = watchlist.length > 0;

  watchlist.forEach(item => {
    const li = document.createElement('li');
    li.style.display = 'flex'; li.style.justifyContent = 'space-between'; li.style.alignItems = 'center';
    
    const info = document.createElement('div');
    const title = document.createElement('span');
    title.textContent = `${item.title} (${item.year})`;
    if (item.seen) title.style.textDecoration = 'line-through';
    
    const seenLabel = document.createElement('label');
    seenLabel.style.fontSize = '0.75rem';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = item.seen;
    check.addEventListener('change', (e) => { item.seen = e.target.checked; saveWatchlist(); });
    seenLabel.append(check, ' Видели');
    
    info.append(title, document.createElement('br'), seenLabel);
    
    const delBtn = document.createElement('button');
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => {
      watchlist = watchlist.filter(x => x.id !== item.id);
      saveWatchlist();
      renderCards(lastResults);
    });
    
    li.append(info, delBtn);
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
function getColor(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
  return PLACEHOLDER_COLORS[Math.abs(hash) % PLACEHOLDER_COLORS.length];
}

function renderCards(items) {
  lastResults = items;
  resultsEl.innerHTML = '';

  if (items.length === 0) {
    resultsEl.innerHTML = '<div class="empty-state"><span class="emoji">🍿</span>Ничего не найдено.</div>';
    return;
  }

  items.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.setProperty('--i', index);
    card.tabIndex = 0;

    const poster = document.createElement('div');
    poster.className = 'card-poster';
    poster.style.background = getColor(item.id);
    poster.textContent = (item.title || '?').charAt(0).toUpperCase();

    const body = document.createElement('div');
    body.className = 'card-body';

    const h3 = document.createElement('h3');
    h3.className = 'card-title';
    h3.textContent = item.title;

    const meta = document.createElement('p');
    meta.className = 'card-meta';
    meta.textContent = [item.year, item.type, item.rating ? '★ ' + item.rating : ''].filter(Boolean).join(' · ');

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const watchBtn = document.createElement('button');
    watchBtn.className = 'watch-btn';
    watchBtn.textContent = '▶ Смотреть';
    watchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.open(`https://rutube.ru/search/?query=${encodeURIComponent(item.title)}`, '_blank');
    });

    const addBtn = document.createElement('button');
    addBtn.textContent = isInWatchlist(item.id) ? '★ В списке' : '+ Посмотрим';
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWatchlist(item);
    });

    actions.append(watchBtn, addBtn);
    body.append(h3, meta, actions);
    card.append(poster, body);

    card.addEventListener('click', () => openDetails(item));
    resultsEl.appendChild(card);
  });
}

// ============ МОДАЛКА ============
function openDetails(item) {
  dialogContent.innerHTML = `
    <h2 class="detail-title">${item.title}</h2>
    <p class="card-meta">${[item.year, item.type].filter(Boolean).join(' · ')}</p>
    <p class="detail-rating">${item.rating ? '★ ' + item.rating : ''}</p>
    <p class="detail-summary">${item.summary || 'Описание отсутствует.'}</p>
    <a class="detail-watch-btn" href="https://rutube.ru/search/?query=${encodeURIComponent(item.title)}" target="_blank">▶ Смотреть на Rutube</a>
  `;
  detailDialog.showModal();
}

closeDialogBtn.addEventListener('click', () => detailDialog.close());
detailDialog.addEventListener('click', (e) => { if (e.target === detailDialog) detailDialog.close(); });

// ============ ПОИСК ============
async function doSearch(query) {
  const q = query.trim();
  if (!q) {
    setStatus('Введите название.');
    renderCards([]);
    return;
  }

  setStatus('Загружаем…');
  resultsEl.innerHTML = '';

  let items = [];
  let fromFallback = false;

  try {
    const res = await fetch(TVMAZE_URL + encodeURIComponent(q));
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    items = data.map(({ show }) => ({
      id: 'tv-' + show.id,
      title: show.name,
      year: show.premiered ? show.premiered.slice(0, 4) : '',
      type: show.type || '',
      rating: show.rating?.average || null,
      summary: show.summary ? show.summary.replace(/<[^>]+>/g, '') : ''
    }));
    
    if (items.length === 0) {
      items = fetchFallback(q);
      if (items.length > 0) fromFallback = true;
    }
  } catch (err) {
    items = fetchFallback(q);
    fromFallback = true;
  }

  if (onlySeries.checked) {
    items = items.filter(i => /сериал|series/i.test(i.type));
  }

  if (sortSelect.value === 'rating-desc') items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else if (sortSelect.value === 'rating-asc') items.sort((a, b) => (a.rating || 0) - (b.rating || 0));

  if (!items.length) {
    setStatus('Ничего не найдено.');
    renderCards([]);
    return;
  }

  setStatus((fromFallback ? '📁 Локальный каталог: ' : '') + `Найдено: ${items.length}`);
  renderCards(items);
}

function fetchFallback(query) {
  const q = query.toLowerCase();
  return FALLBACK_DATA.filter(item => item.title.toLowerCase().includes(q));
}

function setStatus(text) { statusEl.textContent = text; }

// ============ ВКЛАДКИ И КАТАЛОГ ============
tabSearch.addEventListener('click', () => {
  tabSearch.classList.add('active');
  tabCatalog.classList.remove('active');
  searchSection.style.display = 'block';
  catalogSection.style.display = 'none';
  resultsEl.innerHTML = '';
  setStatus('');
});

tabCatalog.addEventListener('click', () => {
  tabCatalog.classList.add('active');
  tabSearch.classList.remove('active');
  searchSection.style.display = 'none';
  catalogSection.style.display = 'block';
  renderCatalog();
});

function renderCatalog() {
  setStatus('');
  let items = [...FALLBACK_DATA];

  if (catalogOnlySeries.checked) {
    items = items.filter(i => /сериал|series/i.test(i.type));
  }

  if (catalogSortSelect.value === 'rating-desc') items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else if (catalogSortSelect.value === 'rating-asc') items.sort((a, b) => (a.rating || 0) - (b.rating || 0));
  else items.sort((a, b) => a.title.localeCompare(b.title));

  setStatus(`📚 В каталоге: ${items.length}`);
  renderCards(items);
}

catalogOnlySeries.addEventListener('change', renderCatalog);
catalogSortSelect.addEventListener('change', renderCatalog);

// ============ СОБЫТИЯ ============
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  doSearch(searchInput.value);
});

onlySeries.addEventListener('change', () => { if (searchInput.value.trim()) doSearch(searchInput.value); });
sortSelect.addEventListener('change', () => { if (searchInput.value.trim()) doSearch(searchInput.value); });

// ============ СТАРТ ============
initTheme();
loadWatchlist();
