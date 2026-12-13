
"use strict";

/* =========================================
   ДИВАННЫЙ ЗАЛ — ЛОГИКА САЙТА
========================================= */

const $ = (selector) => document.querySelector(selector);

const elements = {
  results: $("#results"),
  status: $("#status"),
  searchForm: $("#searchForm"),
  searchInput: $("#searchInput"),
  genreSelect: $("#genreSelect"),
  sortSelect: $("#sortSelect"),
  ratingRange: $("#ratingRange"),
  ratingValue: $("#ratingValue"),
  resetFilters: $("#resetFilters"),
  loadMore: $("#loadMore"),
  catalogCount: $("#catalogCount"),
  sectionTitle: $("#sectionTitle"),

  themeToggle: $("#themeToggle"),
  openWatchlist: $("#openWatchlist"),
  closeWatchlist: $("#closeWatchlist"),
  watchlistPanel: $("#watchlistPanel"),
  panelBackdrop: $("#panelBackdrop"),
  watchlistList: $("#watchlistList"),
  watchlistEmpty: $("#watchlistEmpty"),
  watchlistCount: $("#watchlistCount"),
  panelCount: $("#panelCount"),

  detailDialog: $("#detailDialog"),
  dialogContent: $("#dialogContent"),
  closeDialog: $("#closeDialog"),

  quickCategories: $("#quickCategories"),
  tabCatalog: $("#tabCatalog"),
  tabSearch: $("#tabSearch")
};


/* =========================================
   НАСТРОЙКИ
========================================= */

const PAGE_SIZE = 24;
const MAX_TVMAZE_PAGES = 3;

const STORAGE_KEYS = {
  watchlist: "dz_watchlist",
  theme: "dz_theme"
};

const CATEGORY_NAMES = [
  "Все",
  "Фильм",
  "Сериал",
  "Мультфильм",
  "Мультсериал",
  "Аниме"
];

const FALLBACK_POSTER =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#604b7b"/>
          <stop offset="1" stop-color="#211b30"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <text x="50%" y="48%" fill="#ead9ff"
        font-family="Arial" font-size="54"
        text-anchor="middle">ДЗ</text>
      <text x="50%" y="58%" fill="#c6a5ff"
        font-family="Arial" font-size="17"
        text-anchor="middle">ДИВАННЫЙ ЗАЛ</text>
    </svg>
  `);


/* =========================================
   СОСТОЯНИЕ САЙТА
========================================= */

let catalog = [];
let filteredCatalog = [];
let watchlist = loadWatchlist();

let activeCategory = "Все";
let currentPage = 1;
let searchQuery = "";
let isLoading = false;


/* =========================================
   РАБОТА С ДАННЫМИ
========================================= */

function cleanText(value) {
  if (typeof value !== "string") return "";

  const temp = document.createElement("div");
  temp.innerHTML = value;

  return temp.textContent
    .replace(/\s+/g, " ")
    .trim();
}

function safeNumber(value, fallback = 0) {
  const number = Number(value);

  return Number.isFinite(number) ? number : fallback;
}

function normalizeCategory(value, title = "") {
  const raw = String(value || "").toLowerCase();
  const combined = `${raw} ${title}`.toLowerCase();

  if (
    raw.includes("anime") ||
    raw.includes("аниме") ||
    combined.includes("аниме")
  ) {
    return "Аниме";
  }

  if (
    raw.includes("cartoon series") ||
    raw.includes("мультсериал")
  ) {
    return "Мультсериал";
  }

  if (
    raw.includes("animation series") ||
    raw.includes("animated series")
  ) {
    return "Мультсериал";
  }

  if (
    raw.includes("cartoon") ||
    raw.includes("мультфильм")
  ) {
    return "Мультфильм";
  }

  if (
    raw.includes("movie") ||
    raw.includes("film") ||
    raw.includes("фильм")
  ) {
    return "Фильм";
  }

  if (
    raw.includes("show") ||
    raw.includes("series") ||
    raw.includes("сериал")
  ) {
    return "Сериал";
  }

  if (combined.includes("anime")) return "Аниме";

  return "Сериал";
}

function normalizeGenres(value) {
  if (Array.isArray(value)) {
    return value
      .map((genre) => {
        if (typeof genre === "string") return genre;
        return genre?.name || genre?.title || "";
      })
      .filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/[,;|]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

function normalizeItem(item, source = "local") {
  if (!item || typeof item !== "object") return null;

  const title =
    item.title ||
    item.name ||
    item.originalTitle ||
    item.original_title ||
    item.ruTitle ||
    "";

  if (!String(title).trim()) return null;

  const image =
    item.image ||
    item.poster ||
    item.posterUrl ||
    item.poster_url ||
    item.imageUrl ||
    item.image_url ||
    item.cover ||
    item.img ||
    "";

  const imageUrl =
    typeof image === "string"
      ? image
      : image?.original || image?.medium || image?.url || "";

  const summary =
    item.summary ||
    item.description ||
    item.plot ||
    item.overview ||
    item.synopsis ||
    "";

  const category = normalizeCategory(
    item.category ||
    item.type ||
    item.kind ||
    item.mediaType ||
    item.media_type ||
    "",
    title
  );

  const ratingValue =
    item.rating?.average ??
    item.rating?.value ??
    item.rating ??
    item.score ??
    item.imdbRating ??
    item.imdb_rating ??
    0;

  const yearValue =
    item.year ||
    item.premiered ||
    item.releaseDate ||
    item.release_date ||
    item.first_air_date ||
    "";

  const yearMatch = String(yearValue).match(/\d{4}/);

  const id =
    item.id ??
    item.tvmazeId ??
    item.tvmaze_id ??
    `${source}-${title.toLowerCase().replace(/\s+/g, "-")}`;

  return {
    id: String(id),
    title: cleanText(String(title)),
    originalTitle: cleanText(
      String(item.originalTitle || item.original_title || "")
    ),
    category,
    genres: normalizeGenres(item.genres || item.genre),
    rating: Math.min(10, Math.max(0, safeNumber(ratingValue))),
    year: yearMatch ? Number(yearMatch[0]) : null,
    description: cleanText(
      typeof summary === "string" ? summary : ""
    ) || "Описание пока не добавлено.",
    poster: imageUrl || "",
    language: item.language || "",
    status: item.status || "",
    runtime: safeNumber(item.runtime || item.averageRuntime, 0),
    source,
    url: item.url || "",
    officialSite: item.officialSite || ""
  };
}


/* =========================================
   ЗАГРУЗКА ЛОКАЛЬНЫХ ФАЙЛОВ
========================================= */

async function loadJSON(path) {
  try {
    const response = await fetch(path, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error(`Ошибка загрузки ${path}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`Не удалось загрузить ${path}:`, error.message);
    return null;
  }
}

function extractItems(data) {
  if (Array.isArray(data)) return data;

  if (!data || typeof data !== "object") return [];

  const possibleKeys = [
    "items",
    "movies",
    "shows",
    "catalog",
    "results",
    "data",
    "titles",
    "anime"
  ];

  for (const key of possibleKeys) {
    if (Array.isArray(data[key])) return data[key];
  }

  return [];
}

async function loadLocalCatalog() {
  const files = [
    "fallback.json",
    "extra.json"
  ];

  const results = await Promise.all(
    files.map((file) => loadJSON(file))
  );

  const items = [];

  results.forEach((data) => {
    items.push(...extractItems(data));
  });

  return items
    .map((item) => normalizeItem(item, "local"))
    .filter(Boolean);
}


/* =========================================
   ЗАГРУЗКА TVMAZE
========================================= */

function normalizeTVMaze(show) {
  if (!show) return null;

  const category = show.genres?.some((genre) =>
    /animation/i.test(genre)
  )
    ? "Мультсериал"
    : "Сериал";

  return normalizeItem({
    id: `tvmaze-${show.id}`,
    title: show.name,
    originalTitle: show.name,
    category,
    genres: show.genres || [],
    rating: show.rating?.average || 0,
    premiered: show.premiered || "",
    summary: show.summary || "",
    image: show.image?.original || show.image?.medium || "",
    language: show.language || "",
    status: show.status || "",
    runtime: show.averageRuntime || show.runtime || 0,
    url: show.url || "",
    officialSite: show.officialSite || ""
  }, "tvmaze");
}

async function loadTVMazeCatalog() {
  const tasks = [];

  for (let page = 0; page < MAX_TVMAZE_PAGES; page++) {
    tasks.push(
      fetch(`https://api.tvmaze.com/shows?page=${page}`)
        .then((response) => {
          if (!response.ok) throw new Error("TVMaze недоступен");
          return response.json();
        })
        .catch((error) => {
          console.warn("TVMaze:", error.message);
          return [];
        })
    );
  }

  const pages = await Promise.all(tasks);

  return pages
    .flat()
    .map(normalizeTVMaze)
    .filter(Boolean);
}


/* =========================================
   ОБЪЕДИНЕНИЕ КАТАЛОГА
========================================= */

function mergeCatalog(...collections) {
  const map = new Map();

  collections.flat().forEach((item) => {
    if (!item || !item.title) return;

    const key = item.title
      .toLowerCase()
      .replace(/[ё]/g, "е")
      .replace(/[^a-zа-я0-9]/gi, "");

    if (!map.has(key)) {
      map.set(key, item);
      return;
    }

    const existing = map.get(key);

    map.set(key, {
      ...existing,
      ...item,
      poster: item.poster || existing.poster,
      description:
        item.description !== "Описание пока не добавлено."
          ? item.description
          : existing.description,
      genres: item.genres?.length
        ? item.genres
        : existing.genres,
      rating: item.rating || existing.rating
    });
  });

  return [...map.values()];
}


/* =========================================
   ИЗБРАННОЕ
========================================= */

function loadWatchlist() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.watchlist) || "[]"
    );

    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveWatchlist() {
  try {
    localStorage.setItem(
      STORAGE_KEYS.watchlist,
      JSON.stringify(watchlist)
    );
  } catch (error) {
    console.warn("Не удалось сохранить список:", error);
  }
}

function isFavorite(id) {
  return watchlist.some((item) => String(item.id) === String(id));
}

function toggleFavorite(id) {
  const item = catalog.find(
    (entry) => String(entry.id) === String(id)
  );

  if (!item) return;

  if (isFavorite(id)) {
    watchlist = watchlist.filter(
      (entry) => String(entry.id) !== String(id)
    );
  } else {
    watchlist.push(item);
  }

  saveWatchlist();
  updateWatchlist();
  renderCatalog();
}

function updateWatchlist() {
  if (!elements.watchlistList) return;

  elements.watchlistCount.textContent = watchlist.length;
  elements.panelCount.textContent = watchlist.length;

  elements.watchlistEmpty.hidden = watchlist.length > 0;

  elements.watchlistList.innerHTML = watchlist
    .map((item) => `
      <li class="watchlist-item">
        <img
          src="${escapeHTML(item.poster || FALLBACK_POSTER)}"
          alt=""
          loading="lazy"
        >

        <div class="watchlist-item-info">
          <b>${escapeHTML(item.title)}</b>
          <small>
            ${escapeHTML(item.category)} · ${item.year || "Год неизвестен"}
          </small>
        </div>

        <button
          class="remove-favorite"
          type="button"
          data-remove="${escapeHTML(item.id)}"
          aria-label="Удалить из списка"
        >×</button>
      </li>
    `)
    .join("");
}

function openWatchlist() {
  elements.watchlistPanel.classList.add("open");
  elements.panelBackdrop.classList.add("visible");
  elements.watchlistPanel.setAttribute("aria-hidden", "false");
}

function closeWatchlist() {
  elements.watchlistPanel.classList.remove("open");
  elements.panelBackdrop.classList.remove("visible");
  elements.watchlistPanel.setAttribute("aria-hidden", "true");
}


/* =========================================
   БЕЗОПАСНЫЙ ВЫВОД ТЕКСТА
========================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


/* =========================================
   КАРТОЧКИ
========================================= */

function createCard(item, index) {
  const favorite = isFavorite(item.id);

  return `
    <article class="movie-card" style="animation-delay:${Math.min(index, 12) * 35}ms">

      <div class="movie-poster">

        <img
          src="${escapeHTML(item.poster || FALLBACK_POSTER)}"
          alt="Постер: ${escapeHTML(item.title)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_POSTER}'"
        >

        <span class="movie-rating">
          ${item.rating ? item.rating.toFixed(1) : "—"}
        </span>

        <button
          class="favorite-button ${favorite ? "active" : ""}"
          type="button"
          data-favorite="${escapeHTML(item.id)}"
          aria-label="${favorite ? "Удалить из избранного" : "Добавить в избранное"}"
          aria-pressed="${favorite}"
        >
          ${favorite ? "♥" : "♡"}
        </button>

      </div>

      <div class="movie-info">

        <div class="movie-meta">
          <span>${item.year || "Год неизвестен"}</span>
          <span>${escapeHTML(item.category)}</span>
        </div>

        <h3 class="movie-title">
          ${escapeHTML(item.title)}
        </h3>

        <p class="movie-description">
          ${escapeHTML(item.description)}
        </p>

        <div class="movie-card-footer">

          <span class="movie-type">
            ${escapeHTML(item.genres[0] || item.category)}
          </span>

          <button
            class="details-button"
            type="button"
            data-details="${escapeHTML(item.id)}"
          >
            Подробнее ↗
          </button>

        </div>

      </div>

    </article>
  `;
}

function renderCatalog() {
  const start = 0;
  const end = currentPage * PAGE_SIZE;

  const visibleItems = filteredCatalog.slice(start, end);

  elements.results.innerHTML = visibleItems.length
    ? visibleItems.map(createCard).join("")
    : `
      <div class="empty-state">
        <strong>Ничего не нашлось 🥺</strong>
        Попробуй изменить запрос или сбросить фильтры.
      </div>
    `;

  elements.status.textContent =
    `Показано ${visibleItems.length} из ${filteredCatalog.length}`;

  elements.loadMore.hidden =
    visibleItems.length >= filteredCatalog.length;

  elements.catalogCount.textContent = catalog.length;
}


/* =========================================
   ФИЛЬТРАЦИЯ
========================================= */

function applyFilters() {
  const query = searchQuery
    .toLowerCase()
    .replace(/[ё]/g, "е")
    .trim();

  const genre = elements.genreSelect.value;
  const minimumRating = safeNumber(elements.ratingRange.value, 0);
  const sort = elements.sortSelect.value;

  filteredCatalog = catalog.filter((item) => {
    const title = item.title
      .toLowerCase()
      .replace(/[ё]/g, "е");

    const originalTitle = item.originalTitle
      .toLowerCase()
      .replace(/[ё]/g, "е");

    const description = item.description.toLowerCase();
    const genres = item.genres.join(" ").toLowerCase();

    const matchesQuery =
      !query ||
      title.includes(query) ||
      originalTitle.includes(query) ||
      description.includes(query) ||
      genres.includes(query);

    const matchesCategory =
      activeCategory === "Все" ||
      item.category === activeCategory;

    const matchesGenre =
      genre === "Все" ||
      item.genres.includes(genre);

    const matchesRating = item.rating >= minimumRating;

    return (
      matchesQuery &&
      matchesCategory &&
      matchesGenre &&
      matchesRating
    );
  });

  if (sort === "rating-desc") {
    filteredCatalog.sort((a, b) => b.rating - a.rating);
  } else if (sort === "rating-asc") {
    filteredCatalog.sort((a, b) => a.rating - b.rating);
  } else if (sort === "year-desc") {
    filteredCatalog.sort((a, b) => (b.year || 0) - (a.year || 0));
  } else if (sort === "title") {
    filteredCatalog.sort((a, b) =>
      a.title.localeCompare(b.title, "ru")
    );
  } else {
    filteredCatalog.sort((a, b) => b.rating - a.rating);
  }

  currentPage = 1;
  renderCatalog();
}

function updateGenres() {
  const genres = [
    ...new Set(catalog.flatMap((item) => item.genres))
  ].sort((a, b) => a.localeCompare(b, "ru"));

  const previous = elements.genreSelect.value;

  elements.genreSelect.innerHTML = `
    <option value="Все">Все жанры</option>
    ${genres.map((genre) => `
      <option value="${escapeHTML(genre)}">
        ${escapeHTML(genre)}
      </option>
    `).join("")}
  `;

  if (genres.includes(previous)) {
    elements.genreSelect.value = previous;
  }
}

function resetFilters() {
  searchQuery = "";
  activeCategory = "Все";

  elements.searchInput.value = "";
  elements.genreSelect.value = "Все";
  elements.sortSelect.value = "popular";
  elements.ratingRange.value = "0";
  elements.ratingValue.textContent = "0";

  document.querySelectorAll(".category-chip").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.category === "Все"
    );
  });

  applyFilters();
}


/* =========================================
   ПОДРОБНОСТИ О ПРОИЗВЕДЕНИИ
========================================= */

function openDetails(id) {
  const item = catalog.find(
    (entry) => String(entry.id) === String(id)
  );

  if (!item) return;

  elements.dialogContent.innerHTML = `
    <div class="detail-layout">

      <img
        class="detail-poster"
        src="${escapeHTML(item.poster || FALLBACK_POSTER)}"
        alt="Постер: ${escapeHTML(item.title)}"
      >

      <div class="detail-copy">

        <div class="detail-tags">
          <span>${escapeHTML(item.category)}</span>
          ${item.year ? `<span>${item.year}</span>` : ""}
          ${item.rating ? `<span>★ ${item.rating.toFixed(1)}</span>` : ""}
        </div>

        <h2>${escapeHTML(item.title)}</h2>

        ${item.originalTitle
          ? `<p>Оригинальное название: ${escapeHTML(item.originalTitle)}</p>`
          : ""
        }

        <p>${escapeHTML(item.description)}</p>

        <div class="detail-tags">
          ${item.genres.map((genre) =>
            `<span>${escapeHTML(genre)}</span>`
          ).join("")}
        </div>

        ${item.runtime
          ? `<p>Продолжительность: ${item.runtime} мин.</p>`
          : ""
        }

        ${item.language
          ? `<p>Язык: ${escapeHTML(item.language)}</p>`
          : ""
        }

        ${item.status
          ? `<p>Статус: ${escapeHTML(item.status)}</p>`
          : ""
        }

        <button
          class="search-submit"
          type="button"
          data-favorite="${escapeHTML(item.id)}"
        >
          ${isFavorite(item.id)
            ? "♥ Убрать из моего списка"
            : "♡ Добавить в мой список"
          }
        </button>

        ${item.url
          ? `<p><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Открыть страницу произведения ↗</a></p>`
          : ""
        }

      </div>
    </div>
  `;

  elements.detailDialog.showModal();
}


/* =========================================
   ТЕМА
========================================= */

function setTheme(theme) {
  const selected = theme === "light" ? "light" : "dark";

  document.documentElement.dataset.theme = selected;

  try {
    localStorage.setItem(STORAGE_KEYS.theme, selected);
  } catch {}

  elements.themeToggle.textContent =
    selected === "dark" ? "☀" : "☾";
}

function toggleTheme() {
  const current = document.documentElement.dataset.theme;

  setTheme(current === "dark" ? "light" : "dark");
}


/* =========================================
   СОБЫТИЯ
========================================= */

function bindEvents() {
  elements.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();

    searchQuery = elements.searchInput.value;
    applyFilters();

    elements.sectionTitle.innerHTML =
      searchQuery
        ? `Результаты <span>поиска</span>`
        : `Популярное <span>для вечера</span>`;
  });

  elements.searchInput.addEventListener("input", () => {
    if (!elements.searchInput.value.trim()) {
      searchQuery = "";
      elements.sectionTitle.innerHTML =
        `Популярное <span>для вечера</span>`;
      applyFilters();
    }
  });

  elements.genreSelect.addEventListener("change", applyFilters);
  elements.sortSelect.addEventListener("change", applyFilters);

  elements.ratingRange.addEventListener("input", () => {
    elements.ratingValue.textContent = elements.ratingRange.value;
    applyFilters();
  });

  elements.resetFilters.addEventListener("click", resetFilters);

  elements.quickCategories.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");

    if (!button) return;

    activeCategory = button.dataset.category;

    document.querySelectorAll(".category-chip").forEach((chip) => {
      chip.classList.toggle("active", chip === button);
    });

    applyFilters();
  });

  elements.results.addEventListener("click", (event) => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const detailsButton = event.target.closest("[data-details]");

    if (favoriteButton) {
      toggleFavorite(favoriteButton.dataset.favorite);
      return;
    }

    if (detailsButton) {
      openDetails(detailsButton.dataset.details);
    }
  });

  elements.watchlistList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");

    if (!button) return;

    toggleFavorite(button.dataset.remove);
  });

  elements.openWatchlist.addEventListener("click", openWatchlist);
  elements.closeWatchlist.addEventListener("click", closeWatchlist);
  elements.panelBackdrop.addEventListener("click", closeWatchlist);

  elements.themeToggle.addEventListener("click", toggleTheme);

  elements.closeDialog.addEventListener("click", () => {
    elements.detailDialog.close();
  });

  elements.detailDialog.addEventListener("click", (event) => {
    if (event.target === elements.detailDialog) {
      elements.detailDialog.close();
    }

    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
      const id = favoriteButton.dataset.favorite;
      toggleFavorite(id);

      const item = catalog.find(
        (entry) => String(entry.id) === String(id)
      );

      if (item) openDetails(id);
    }
  });

  elements.loadMore.addEventListener("click", () => {
    currentPage++;
    renderCatalog();
  });

  elements.tabCatalog.addEventListener("click", () => {
    elements.tabCatalog.classList.add("active");
    elements.tabSearch.classList.remove("active");

    elements.searchInput.focus();
    document.querySelector(".discovery").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  elements.tabSearch.addEventListener("click", () => {
    elements.tabSearch.classList.add("active");
    elements.tabCatalog.classList.remove("active");

    elements.searchInput.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeWatchlist();
    }
  });
}


/* =========================================
   ЗАПУСК
========================================= */

async function init() {
  bindEvents();

  let savedTheme = "dark";

  try {
    savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "dark";
  } catch {}

  setTheme(savedTheme);
  updateWatchlist();

  elements.status.textContent = "Загружаем твою кинотеку...";

  const localItems = await loadLocalCatalog();

  catalog = mergeCatalog(localItems);

  // Сначала показываем локальные данные:
  // каталог может работать даже без интернета.
  updateGenres();
  applyFilters();

  // Затем пробуем дополнить каталог данными TVMaze.
  isLoading = true;

  const onlineItems = await loadTVMazeCatalog();

  catalog = mergeCatalog(catalog, onlineItems);

  isLoading = false;

  updateGenres();
  applyFilters();

  if (catalog.length === 0) {
    elements.status.textContent =
      "Не удалось загрузить каталог. Проверь локальные JSON-файлы.";
  } else {
    elements.status.textContent =
      `В каталоге ${catalog.length} произведений`;
  }
}

init().catch((error) => {
  console.error("Ошибка запуска сайта:", error);

  elements.status.textContent =
    "Возникла ошибка при загрузке каталога.";
});
