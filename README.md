<p align="center"><sub><b>Русский</b> · <a href="#english">English</a></sub></p>

# shikaree68.github.io

Статическое портфолио **Дмитрия Сычёва** — C++-разработчика: системное
программное обеспечение, embedded и компьютерная графика.

Сайт: <https://shikaree68.github.io/>

## Что внутри

- Две статические страницы без сборки и зависимостей: русская `index.html`
  и английская `en/index.html`; общие `styles.css` и `app.js`.
- Переключатель языка — обычная ссылка между `/` и `/en/`, без JavaScript
  и `localStorage`. У страниц есть `hreflang` и `x-default`.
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
index.html        русская страница портфолио
en/index.html     английская страница портфолио
404.html          страница ошибки
styles.css        оформление
app.js            год в подвале
favicon.svg       иконка сайта
assets/           аватар, OG-картинка, GIF Battle City
robots.txt        правила для поисковых роботов
sitemap.xml       карта сайта с hreflang
```

## English

Static portfolio of **Dmitrii Sychev**, a C++ developer working on systems
software, embedded and computer graphics. The Russian page is served at `/`
and the English one at `/en/`; the language switch is a plain link.

```bash
python -m http.server 8000
# http://127.0.0.1:8000/      (ru)
# http://127.0.0.1:8000/en/   (en)
```
