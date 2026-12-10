# D10 Design — сайт d10.design

Сайт студии, перенесённый с Тильды. Обычный статический HTML/CSS/JS без сборки и без библиотек. Хостинг — GitHub Pages.

## Структура

```
index.html            главная
projects.html         портфолио (/projects), фильтры по типам работ
policy.html           политика конфиденциальности (/policy)
404.html              страница «не найдено»
assets/
  css/style.css       все стили; 1rem = 10px макета 1200px
  js/projects-data.js список проектов (карточки на главной и в портфолио) + окна «Project details»
  js/main.js          слайдер, фильтры, всплывающие окна, видеоплеер, анимации появления
  img/…               картинки, разложены по разделам
  video/hero-dice.mp4 крутящийся кубик на первом экране
```

## Как править

- **Тексты, цены, услуги** — прямо в `index.html`. Каждая услуга — отдельный блок `<article class="svc …">`, под ней блок `What's included` (`<div class="ticket">`).
- **Добавить проект** — скопировать запись в `assets/js/projects-data.js`, положить картинки в `assets/img/projects/<slug>/`.
  `home: N` — место в слайдере на главной, `tags` — фильтры в портфолио.
  Ссылка `#popup-<slug>` открывает окно «Project details»; его плитки описаны в `PROJECT_DETAILS` в конце того же файла.
- **Отзывы** — блок `reviews` и окна `<dialog id="review-…">` в конце `index.html`.
- **Кнопки записи** ведут на Calendly: `https://calendly.com/artem-d10-design/30min`.

## Посмотреть локально

```
npx serve .
```

Затем открыть http://localhost:3000. `serve` понимает адреса без `.html` (`/projects`), как GitHub Pages.

## Подключено

- Шрифт New Hero — Adobe Fonts, набор `opx8mby` (тот же, что на Тильде).
- Google Tag Manager `GTM-NTPPJZ55` и Яндекс Метрика, счётчик `102760953` (с вебвизором), на всех страницах — как было на Тильде.

## Перенос домена d10.design с Тильды

1. Settings → Pages: Source — `Deploy from a branch`, ветка `main`, папка `/ (root)`. Проверить сайт на `https://<логин>.github.io/<репозиторий>/`.
2. Там же, в Custom domain, указать `d10.design` (GitHub сам создаст файл `CNAME`).
3. У регистратора домена заменить записи Тильды:
   - `A` для `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` для `www`: `<логин>.github.io`
   - запись `media` (видео с кубиком) **не трогать**.
4. После обновления DNS включить в Settings → Pages галочку **Enforce HTTPS**.
5. Отключить домен в настройках проекта на Тильде.

## Что ещё лежит не у нас

- Два ролика хранятся на `tilda-files.testers-site.ru`: видео в ноутбуке (блок Landing pages) и The Crimson Queen (блок Kickstarter Video). Их лучше скачать в `assets/video/` и поменять ссылки в `index.html`.
