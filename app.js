    const poster = document.createElement('div');
    poster.className = 'card-poster';
    
    // Пытаемся загрузить картинку с открытой базы TMDB
    const img = document.createElement('img');
    // Формируем ссылку по названию (TMDB ищет по英文 названию, поэтому если не найдет - покажет заглушку)
    const searchTitle = item.title.replace(/\s*\(.*?\)\s*/g, '').trim(); 
    img.src = `https://image.tmdb.org/t/p/w500/`; // Заглушка
    // Тут мы просто ставим цветной фон и букву, так как для 100% картинок нужен API ключ.
    // Но если хочешь, можно поставить ссылку на генератор постеров:
    poster.style.background = colorForId(item.id);
    poster.textContent = firstLetter(item.title);
