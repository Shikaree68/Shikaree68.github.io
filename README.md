<p align="center"><sub><b>Русский</b></sub></p>

# shikaree68.github.io

Статическое портфолио **Дмитрия Сычёва** — C++-разработчика: системное
программное обеспечение, embedded и компьютерная графика.

Сайт: <https://shikaree68.github.io/>

## Что внутри

- Один HTML-файл без сборки и зависимостей: `index.html`, `styles.css`, `app.js`.
- Переключатель RU/EN: тексты хранятся в атрибутах `data-ru` / `data-en`,
  выбор запоминается в `localStorage`.
- Карточки шести избранных проектов со ссылками на код, CI и релизы.
- Список остальных учебных проектов, разделы «О себе» и «Контакты».
- Адаптивная вёрстка, тёмная тема, `prefers-reduced-motion`, skip-link.
- Open Graph и Twitter Card с картинкой 1280×640 (`assets/og.png`),
  микроразметка Schema.org `Person`, `robots.txt` и `sitemap.xml`.

## Локальный просмотр

```bash
python -m http.server 8000
```

Откройте <http://127.0.0.1:8000/>. Сборка не нужна: GitHub Pages отдаёт файлы
из ветки `main` как есть.

## Структура

```
index.html        страница портфолио
404.html          страница ошибки
styles.css        оформление
app.js            переключение языка и год в подвале
favicon.svg       иконка сайта
assets/           аватар, OG-картинка, GIF Battle City
robots.txt        правила для поисковых роботов
sitemap.xml       карта сайта
```
