// ============ БАЗА ФИЛЬМОВ (ВСТРОЕНА В КОД) ============
const FALLBACK_DATA = [
  { "id": "fb-1", "title": "Побег из Шоушенка (The Shawshank Redemption)", "year": "1994", "genres": ["Драма"], "rating": 9.3, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-2", "title": "Крестный отец (The Godfather)", "year": "1972", "genres": ["Криминал"], "rating": 9.2, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-3", "title": "Крестный отец 2 (The Godfather Part II)", "year": "1974", "genres": ["Криминал"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-4", "title": "Темный рыцарь (The Dark Knight)", "year": "2008", "genres": ["Боевик"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-5", "title": "Список Шиндлера (Schindler's List)", "year": "1993", "genres": ["Драма"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-6", "title": "12 разгневанных мужчин (12 Angry Men)", "year": "1957", "genres": ["Драма"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-7", "title": "Форрест Гамп (Forrest Gump)", "year": "1994", "genres": ["Драма"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-8", "title": "Бойцовский клуб (Fight Club)", "year": "1999", "genres": ["Драма"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-9", "title": "Начало (Inception)", "year": "2010", "genres": ["Фантастика"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-10", "title": "Матрица (The Matrix)", "year": "1999", "genres": ["Фантастика"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-11", "title": "Интерстеллар (Interstellar)", "year": "2014", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-12", "title": "Молчание ягнят (The Silence of the Lambs)", "year": "1991", "genres": ["Триллер"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-13", "title": "Семь (Se7en)", "year": "1995", "genres": ["Триллер"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-14", "title": "Город Бога (City of God)", "year": "2002", "genres": ["Драма"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-15", "title": "Жизнь прекрасна (Life Is Beautiful)", "year": "1997", "genres": ["Драма"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-16", "title": "Зеленая миля (The Green Mile)", "year": "1999", "genres": ["Драма"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-17", "title": "Спасение рядового Райана (Saving Private Ryan)", "year": "1998", "genres": ["Драма"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-18", "title": "Бесславные ублюдки (Inglourious Basterds)", "year": "2009", "genres": ["Боевик"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-19", "title": "Джанго освобожденный (Django Unchained)", "year": "2012", "genres": ["Драма"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-20", "title": "Отступники (The Departed)", "year": "2006", "genres": ["Триллер"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-21", "title": "Властелин колец: Возвращение короля (The Lord of the Rings: The Return of the King)", "year": "2003", "genres": ["Фэнтези"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-22", "title": "Властелин колец: Братство Кольца", "year": "2001", "genres": ["Фэнтези"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-23", "title": "Властелин колец: Две крепости", "year": "2002", "genres": ["Фэнтези"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-24", "title": "Звездные войны: Эпизод 5 – Империя наносит ответный удар", "year": "1980", "genres": ["Фантастика"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-25", "title": "Аватар (Avatar)", "year": "2009", "genres": ["Фантастика"], "rating": 7.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-26", "title": "Титаник (Titanic)", "year": "1997", "genres": ["Драма"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-27", "title": "Назад в будущее (Back to the Future)", "year": "1985", "genres": ["Фантастика"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-28", "title": "Чужой (Alien)", "year": "1979", "genres": ["Ужасы"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-29", "title": "Терминатор 2: Судный день (Terminator 2: Judgment Day)", "year": "1991", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-30", "title": "Парк Юрского периода (Jurassic Park)", "year": "1993", "genres": ["Фантастика"], "rating": 8.2, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-31", "title": "Индиана Джонс: В поисках утраченного ковчега", "year": "1981", "genres": ["Приключения"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-32", "title": "Гарри Поттер и философский камень", "year": "2001", "genres": ["Фэнтези"], "rating": 7.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-33", "title": "Хоббит: Нежданное путешествие", "year": "2012", "genres": ["Фэнтези"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-34", "title": "Дюна (Dune, 2021)", "year": "2021", "genres": ["Фантастика"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-35", "title": "Бегущий по лезвию 2049 (Blade Runner 2049)", "year": "2017", "genres": ["Фантастика"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-36", "title": "1+1 (Intouchables)", "year": "2011", "genres": ["Комедия"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-37", "title": "Амели (Amélie)", "year": "2001", "genres": ["Комедия"], "rating": 8.3, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-38", "title": "Реальные упыри (What We Do in the Shadows)", "year": "2014", "genres": ["Комедия"], "rating": 7.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-39", "title": "Мальчишник в Вегасе (The Hangover)", "year": "2009", "genres": ["Комедия"], "rating": 7.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-40", "title": "Гранд Отель Будапешт (The Grand Budapest Hotel)", "year": "2014", "genres": ["Комедия"], "rating": 8.1, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-41", "title": "Ла-Ла Ленд (La La Land)", "year": "2016", "genres": ["Мюзикл"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-42", "title": "Романтический холостяк (Notting Hill)", "year": "1999", "genres": ["Романтика"], "rating": 7.2, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-43", "title": "Красотка (Pretty Woman)", "year": "1990", "genres": ["Романтика"], "rating": 7.1, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-44", "title": "День сурка (Groundhog Day)", "year": "1993", "genres": ["Комедия"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-45", "title": "Суперперцы (Superbad)", "year": "2007", "genres": ["Комедия"], "rating": 7.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-46", "title": "Сияние (The Shining)", "year": "1980", "genres": ["Ужасы"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-47", "title": "Психо (Psycho)", "year": "1960", "genres": ["Ужасы"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-48", "title": "Изгоняющий дьявола (The Exorcist)", "year": "1973", "genres": ["Ужасы"], "rating": 8.1, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-49", "title": "Оно (It, 2017)", "year": "2017", "genres": ["Ужасы"], "rating": 7.3, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-50", "title": "Прочь (Get Out)", "year": "2017", "genres": ["Ужасы"], "rating": 7.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-51", "title": "Тихое место (A Quiet Place)", "year": "2018", "genres": ["Ужасы"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-52", "title": "Реинкарнация (Hereditary)", "year": "2018", "genres": ["Ужасы"], "rating": 7.3, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-53", "title": "Ведьма (The Witch)", "year": "2015", "genres": ["Ужасы"], "rating": 7.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-54", "title": "Унесенные призраками (Spirited Away)", "year": "2001", "genres": ["Аниме"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-55", "title": "Король Лев (The Lion King, 1994)", "year": "1994", "genres": ["Анимация"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-56", "title": "История игрушек (Toy Story)", "year": "1995", "genres": ["Анимация"], "rating": 8.3, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-57", "title": "ВАЛЛ-И (WALL-E)", "year": "2008", "genres": ["Анимация"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-58", "title": "Коко (Coco)", "year": "2017", "genres": ["Анимация"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-59", "title": "Человек-паук: Через вселенные (Spider-Man: Into the Spider-Verse)", "year": "2018", "genres": ["Анимация"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-60", "title": "Твое имя (Kimi no Na wa)", "year": "2016", "genres": ["Аниме"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-61", "title": "Акира (Akira)", "year": "1988", "genres": ["Аниме"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-62", "title": "Евангелион: Смерть и возрождение", "year": "1997", "genres": ["Аниме"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-63", "title": "Брат", "year": "1997", "genres": ["Драма"], "rating": 7.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-64", "title": "Брат 2", "year": "2000", "genres": ["Боевик"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-65", "title": "Левиафан", "year": "2014", "genres": ["Драма"], "rating": 7.7, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-66", "title": "Нелюбовь", "year": "2017", "genres": ["Драма"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-67", "title": "Сталкер", "year": "1979", "genres": ["Фантастика"], "rating": 8.1, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-68", "title": "Солярис (Тарковский)", "year": "1972", "genres": ["Фантастика"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-69", "title": "Ирония судьбы, или С легким паром!", "year": "1975", "genres": ["Комедия"], "rating": 8.1, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-70", "title": "Кавказская пленница", "year": "1966", "genres": ["Комедия"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-71", "title": "Операция «Ы» и другие приключения Шурика", "year": "1965", "genres": ["Комедия"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-72", "title": "Москва слезам не верит", "year": "1979", "genres": ["Драма"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-73", "title": "Доживем до понедельника", "year": "1968", "genres": ["Драма"], "rating": 7.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-74", "title": "Географ глобус пропил", "year": "2013", "genres": ["Драма"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-75", "title": "Майор Гром: Чумной доктор", "year": "2021", "genres": ["Боевик"], "rating": 7.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-76", "title": "Чебурашка (2023)", "year": "2023", "genres": ["Семейный"], "rating": 7.0, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-77", "title": "Вызов (2023)", "year": "2023", "genres": ["Драма"], "rating": 7.2, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-78", "title": "Холоп", "year": "2019", "genres": ["Комедия"], "rating": 6.9, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-79", "title": "Текст", "year": "2019", "genres": ["Драма"], "rating": 7.2, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-80", "title": "Дау. Серия фильмов", "year": "2020", "genres": ["Драма"], "rating": 6.5, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-81", "title": "Во все тяжкие (Breaking Bad)", "year": "2008", "genres": ["Криминал"], "rating": 9.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-82", "title": "Лучше звоните Солу (Better Call Saul)", "year": "2015", "genres": ["Драма"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-83", "title": "Игра престолов (Game of Thrones)", "year": "2011", "genres": ["Фэнтези"], "rating": 9.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-84", "title": "Sopranos (Клан Сопрано)", "year": "1999", "genres": ["Криминал"], "rating": 9.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-85", "title": "Прослушка (The Wire)", "year": "2002", "genres": ["Криминал"], "rating": 9.3, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-86", "title": "Чернобыль (Chernobyl)", "year": "2019", "genres": ["Драма"], "rating": 9.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-87", "title": "Наследники (Succession)", "year": "2018", "genres": ["Драма"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-88", "title": "Корона (The Crown)", "year": "2016", "genres": ["Драма"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-89", "title": "Безумцы (Mad Men)", "year": "2007", "genres": ["Драма"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-90", "title": "Карточный домик (House of Cards)", "year": "2013", "genres": ["Драма"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-91", "title": "Подпольная империя (Boardwalk Empire)", "year": "2010", "genres": ["Драма"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-92", "title": "Рим (Rome)", "year": "2005", "genres": ["Драма"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-93", "title": "Тюрьма Оз (Oz)", "year": "1997", "genres": ["Драма"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-94", "title": "Фарго (Fargo)", "year": "2014", "genres": ["Криминал"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-95", "title": "Настоящий детектив (True Detective, 1 сезон)", "year": "2014", "genres": ["Детектив"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-96", "title": "Очень странные дела (Stranger Things)", "year": "2016", "genres": ["Фантастика"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-97", "title": "Черное зеркало (Black Mirror)", "year": "2011", "genres": ["Фантастика"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-98", "title": "Мир Дикого Запада (Westworld)", "year": "2016", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-99", "title": "Доктора Кто (Doctor Who)", "year": "2005", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-100", "title": "Секретные материалы (The X-Files)", "year": "1993", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-101", "title": "Сверхъестественное (Supernatural)", "year": "2005", "genres": ["Фэнтези"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-102", "title": "Гримм (Grimm)", "year": "2011", "genres": ["Фэнтези"], "rating": 7.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-103", "title": "Видоизмененный углерод (Altered Carbon)", "year": "2018", "genres": ["Фантастика"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-104", "title": "Мандалорец (The Mandalorian)", "year": "2019", "genres": ["Фантастика"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-105", "title": "Пацаны (The Boys)", "year": "2019", "genres": ["Боевик"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-106", "title": "Последний из нас (The Last of Us)", "year": "2023", "genres": ["Драма"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-107", "title": "Дом Дракона (House of the Dragon)", "year": "2022", "genres": ["Фэнтези"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-108", "title": "Локи (Loki)", "year": "2021", "genres": ["Фантастика"], "rating": 8.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-109", "title": "Ван Пис (One Piece, live-action)", "year": "2023", "genres": ["Приключения"], "rating": 8.3, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-110", "title": "Тьма (Dark)", "year": "2017", "genres": ["Фантастика"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-111", "title": "Друзья (Friends)", "year": "1994", "genres": ["Комедия"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-112", "title": "Как я встретил вашу маму (How I Met Your Mother)", "year": "2005", "genres": ["Комедия"], "rating": 8.3, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-113", "title": "Офис (The Office US)", "year": "2005", "genres": ["Комедия"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-114", "title": "Парки и зоны отдыха (Parks and Recreation)", "year": "2009", "genres": ["Комедия"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-115", "title": "Теория большого взрыва (The Big Bang Theory)", "year": "2007", "genres": ["Комедия"], "rating": 8.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-116", "title": "Клиника (Scrubs)", "year": "2001", "genres": ["Комедия"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-117", "title": "Сообщество (Community)", "year": "2009", "genres": ["Комедия"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-118", "title": "Арестованные (Arrested Development)", "year": "2003", "genres": ["Комедия"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-119", "title": "Кремниевая долина (Silicon Valley)", "year": "2014", "genres": ["Комедия"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-120", "title": "Что мы делаем в тени (What We Do in the Shadows, сериал)", "year": "2019", "genres": ["Комедия"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-121", "title": "Тед Лассо (Ted Lasso)", "year": "2020", "genres": ["Комедия"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-122", "title": "Бруклин 9-9 (Brooklyn Nine-Nine)", "year": "2013", "genres": ["Комедия"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-123", "title": "Аббатство Даунтон (Downton Abbey)", "year": "2010", "genres": ["Драма"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-124", "title": "Фиби идет в Гарвард (Gilmore Girls)", "year": "2000", "genres": ["Драма"], "rating": 8.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-125", "title": "Секс в большом городе (Sex and the City)", "year": "1998", "genres": ["Комедия"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-126", "title": "Шерлок (Sherlock)", "year": "2010", "genres": ["Детектив"], "rating": 9.1, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-127", "title": "Лютер (Luther)", "year": "2010", "genres": ["Детектив"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-128", "title": "Декстер (Dexter)", "year": "2006", "genres": ["Криминал"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-129", "title": "Ганнибал (Hannibal)", "year": "2013", "genres": ["Триллер"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-130", "title": "Миндхантер (Mindhunter)", "year": "2017", "genres": ["Криминал"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-131", "title": "Острые козырьки (Peaky Blinders)", "year": "2013", "genres": ["Криминал"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-132", "title": "Нарко (Narcos)", "year": "2015", "genres": ["Криминал"], "rating": 8.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-133", "title": "Озарк (Ozark)", "year": "2017", "genres": ["Криминал"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-134", "title": "Убивая Еву (Killing Eve)", "year": "2018", "genres": ["Триллер"], "rating": 8.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-135", "title": "Большая маленькая ложь (Big Little Lies)", "year": "2017", "genres": ["Драма"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-136", "title": "Маленькие обманы (Little Lies)", "year": "2019", "genres": ["Драма"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-137", "title": "Родина (Homeland)", "year": "2011", "genres": ["Триллер"], "rating": 8.3, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-138", "title": "24 часа (24)", "year": "2001", "genres": ["Боевик"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-139", "title": "Менталист (The Mentalist)", "year": "2008", "genres": ["Детектив"], "rating": 8.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-140", "title": "Касл (Castle)", "year": "2009", "genres": ["Детектив"], "rating": 8.1, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-141", "title": "Бригада", "year": "2002", "genres": ["Криминал"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-142", "title": "Бандитский Петербург", "year": "2000", "genres": ["Криминал"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-143", "title": "Улицы разбитых фонарей", "year": "1998", "genres": ["Детектив"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-144", "title": "Глухарь", "year": "2008", "genres": ["Криминал"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-145", "title": "Метод", "year": "2015", "genres": ["Триллер"], "rating": 7.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-146", "title": "Эпидемия", "year": "2019", "genres": ["Триллер"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-147", "title": "Топи", "year": "2021", "genres": ["Мистика"], "rating": 6.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-148", "title": "Содержанки", "year": "2019", "genres": ["Драма"], "rating": 6.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-149", "title": "Триггер", "year": "2018", "genres": ["Драма"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-150", "title": "Слово пацана. Кровь на асфальте", "year": "2023", "genres": ["Драма"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-151", "title": "Фишер", "year": "2023", "genres": ["Детектив"], "rating": 7.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-152", "title": "Шерлок в России", "year": "2020", "genres": ["Детектив"], "rating": 7.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-153", "title": "Звоните ДиКаприо!", "year": "2018", "genres": ["Комедия"], "rating": 7.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-154", "title": "Кухня", "year": "2012", "genres": ["Комедия"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-155", "title": "Универ", "year": "2008", "genres": ["Комедия"], "rating": 7.2, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-156", "title": "Интерны", "year": "2010", "genres": ["Комедия"], "rating": 7.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-157", "title": "Моя прекрасная няня", "year": "2004", "genres": ["Комедия"], "rating": 6.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-158", "title": "Бедная Настя", "year": "2003", "genres": ["Драма"], "rating": 7.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-159", "title": "Ликвидация", "year": "2007", "genres": ["Детектив"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-160", "title": "Шпион", "year": "2012", "genres": ["Детектив"], "rating": 7.1, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-161", "title": "Атака титанов (Attack on Titan)", "year": "2013", "genres": ["Аниме"], "rating": 9.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-162", "title": "Тетрадь смерти (Death Note)", "year": "2006", "genres": ["Аниме"], "rating": 8.9, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-163", "title": "Наруто (Naruto / Shippuden)", "year": "2002", "genres": ["Аниме"], "rating": 8.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-164", "title": "One Piece (Ван Пис)", "year": "1999", "genres": ["Аниме"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-165", "title": "Стальной алхимик (Fullmetal Alchemist: Brotherhood)", "year": "2009", "genres": ["Аниме"], "rating": 9.1, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-166", "title": "Токийский гуль (Tokyo Ghoul)", "year": "2014", "genres": ["Аниме"], "rating": 7.8, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-167", "title": "Клинок, рассекающий демонов (Demon Slayer)", "year": "2019", "genres": ["Аниме"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-168", "title": "Jujutsu Kaisen (Магическая битва)", "year": "2020", "genres": ["Аниме"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-169", "title": "Chainsaw Man (Человек-бензопила)", "year": "2022", "genres": ["Аниме"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-170", "title": "Spy x Family", "year": "2022", "genres": ["Аниме"], "rating": 8.5, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-171", "title": "Планета Земля (Planet Earth)", "year": "2006", "genres": ["Документальный"], "rating": 9.4, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-172", "title": "Нашествие (Our Planet)", "year": "2019", "genres": ["Документальный"], "rating": 9.3, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-173", "title": "Повар на ножах (Chef's Table)", "year": "2015", "genres": ["Документальный"], "rating": 8.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-174", "title": "Тигр. Королевство джунглей", "year": "2018", "genres": ["Документальный"], "rating": 8.7, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-175", "title": "Социальная дилемма (The Social Dilemma)", "year": "2020", "genres": ["Документальный"], "rating": 7.6, "summary": "Классика мирового кино.", "type": "Фильм" },
  { "id": "fb-176", "title": "Игра в кальмара (Squid Game)", "year": "2021", "genres": ["Триллер"], "rating": 8.0, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "fb-177", "title": "Король Тигров (Tiger King)", "year": "2020", "genres": ["Документальный"], "rating": 7.6, "summary": "Классика мирового кино.", "type": "Сериал" },
  { "id": "new-1", "title": "Once Upon a Time", "year": "2011", "genres": ["Фэнтези"], "rating": 8.5, "summary": "Сериал о сказочных персонажах, застрявших в реальном мире.", "type": "Сериал" },
  { "id": "new-2", "title": "Harry Potter", "year": "2001", "genres": ["Фэнтези"], "rating": 8.5, "summary": "Мальчик узнаёт, что он волшебник, и отправляется в школу магии Хогвартс.", "type": "Фильм" },
  { "id": "new-3", "title": "Home Alone", "year": "1990", "genres": ["Комедия"], "rating": 7.6, "summary": "Мальчик остаётся один дома и защищает его от грабителей.", "type": "Фильм" },
  { "id": "new-4", "title": "Karate Kid", "year": "1984", "genres": ["Спорт"], "rating": 7.2, "summary": "Подросток учится карате у мудрого мастера.", "type": "Фильм" },
  { "id": "new-5", "title": "Bud Air", "year": "1997", "genres": ["Комедия"], "rating": 7.0, "summary": "Приключенческая комедия.", "type": "Фильм" },
  { "id": "new-6", "title": "Хулиганы зеленой улицы", "year": "2005", "genres": ["Драма"], "rating": 7.5, "summary": "История о футбольных фанатах.", "type": "Фильм" },
  { "id": "new-7", "title": "Гордость и предубеждение", "year": "2005", "genres": ["Романтика"], "rating": 8.0, "summary": "Элизабет Беннет знакомится с мистером Дарси.", "type": "Фильм" },
  { "id": "new-8", "title": "Мстители", "year": "2012", "genres": ["Фантастика", "Боевик"], "rating": 8.0, "summary": "Команда супергероев объединяется, чтобы спасти Землю.", "type": "Фильм" },
  { "id": "new-9", "title": "Мстители: Эра Альтрона", "year": "2015", "genres": ["Фантастика", "Боевик"], "rating": 7.3, "summary": "Мстители сражаются с искусственным интеллектом Альтроном.", "type": "Фильм" },
  { "id": "new-10", "title": "Мстители: Война бесконечности", "year": "2018", "genres": ["Фантастика", "Боевик"], "rating": 8.4, "summary": "Танос стремится собрать все камни бесконечности.", "type": "Фильм" },
  { "id": "new-11", "title": "Мстители: Финал", "year": "2019", "genres": ["Фантастика", "Боевик"], "rating": 8.4, "summary": "Финальная битва с Таносом.", "type": "Фильм" },
  { "id": "new-12", "title": "Мстители: Доктор Дум", "year": "2026", "genres": ["Фантастика", "Боевик"], "rating": 8.0, "summary": "Доктор Дум бросает вызов Мстителям.", "type": "Фильм" },
  { "id": "new-13", "title": "Маленькие женщины", "year": "2019", "genres": ["Драма"], "rating": 7.8, "summary": "История четырёх сестёр Марч.", "type": "Фильм" },
  { "id": "new-14", "title": "Дрянные девчонки", "year": "2004", "genres": ["Комедия"], "rating": 7.1, "summary": "Новая ученица пытается разобраться в школьной иерархии.", "type": "Фильм" },
  { "id": "new-15", "title": "Блондинка в законе", "year": "2001", "genres": ["Комедия"], "rating": 6.8, "summary": "Девушка поступает в Гарвардскую школу права.", "type": "Фильм" },
  { "id": "new-16", "title": "Черный лебедь", "year": "2010", "genres": ["Триллер", "Драма"], "rating": 8.0, "summary": "Балерина погружается в безумие на пути к совершенству.", "type": "Фильм" },
  { "id": "new-17", "title": "Сваты", "year": "2008", "genres": ["Комедия"], "rating": 7.8, "summary": "Комедийный сериал о двух семьях, которые постоянно попадают в забавные ситуации.", "type": "Сериал" }
];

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

// Элементы вкладок
const tabSearch = $('tabSearch');
const tabCatalog = $('tabCatalog');
const searchSection = $('searchSection');
const catalogSection = $('catalogSection');
const catalogOnlySeries = $('catalogOnlySeries');
const catalogSortSelect = $('catalogSortSelect');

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

    const watchBtn = document.createElement('button');
    watchBtn.className = 'watch-btn';
    watchBtn.textContent = '▶ Смотреть';
    watchBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const url = `https://rutube.ru/search/?query=${encodeURIComponent(item.title)}`;
      window.open(url, '_blank');
    });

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

function fetchFallback(query) {
  const q = query.trim().toLowerCase();
  if (!q) return FALLBACK_DATA;
  
  const words = q.split(/\s+/);
  return FALLBACK_DATA.filter((item) => {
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
      items = fetchFallback(q);
      if (items.length > 0) fromFallback = true;
    }
  } catch (err) {
    setStatus('Сети нет — ищем в локальном каталоге…');
    items = fetchFallback(q);
    fromFallback = true;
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

// ============ ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК ============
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

// ============ ЛОГИКА КАТАЛОГА ============
function renderCatalog() {
  setStatus('');
  let items = [...FALLBACK_DATA];

  if (catalogOnlySeries.checked) {
    items = items.filter((item) => item.type && /сериал|series/i.test(item.type));
  }

  if (catalogSortSelect.value === 'rating-desc') {
    items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (catalogSortSelect.value === 'rating-asc') {
    items.sort((a, b) => (a.rating || 0) - (b.rating || 0));
  } else {
    items.sort((a, b) => a.title.localeCompare(b.title));
  }

  setStatus(`📚 В каталоге: ${items.length} тайтлов`);
  renderCards(items);
}

catalogOnlySeries.addEventListener('change', renderCatalog);
catalogSortSelect.addEventListener('change', renderCatalog);

// ============ СОБЫТИЯ ПОИСКА ============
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
// Убрали автозапуск поиска, при входе поле пустое!
