# D10 Design — сайт d10.design

Сайт студии, перенесённый с Тильды. Обычный статический HTML/CSS/JS без сборки и без библиотек. Хостинг — GitHub Pages.

## Структура

```
index.html            главная
free-resources.html   бесплатные ресурсы (/free-resources): 3D-генератор коробок и шаблон Kickstarter-страницы в Figma
3d-box.html           страница 3D-генератора коробок (/3d-box), сам инструмент — в tools/3d-box-app.html (показан во фрейме)
tools/3d-box-app.html 3D box mockup generator: HTML + WebGL, всё работает в браузере, файлы никуда не загружаются
projects.html         старый адрес /projects, перенаправляет на главную
policy.html           политика конфиденциальности (/policy)
404.html              страница «не найдено»
assets/
  css/style.css       все стили; 1rem = 10px макета 1200px; от 1024px вся страница масштабируется как макет, уже — одна колонка
  js/main.js          карусели (превью Kickstarter-страниц, видео, партнёры), анимации появления
  img/…               картинки, разложены по разделам
  video/hero-dice-loop.mp4 крутящийся кубик на первом экране (800 КБ); img/hero-dice.avif — он же анимированной картинкой, включается сам, если браузер не даёт видео играть без нажатия (iPhone в режиме энергосбережения)
```

## Как править

- **Тексты, цены, услуги** — прямо в `index.html`. Каждая услуга — отдельный блок `<article class="svc …">`, под ней блок `What's included` (`<div class="ticket">`).
- **Free Resources** — блоки `<article class="res">` в `free-resources.html`: слева превью и кнопки, справа видео Loom (`https://www.loom.com/embed/<id>`).
  Ссылка `#popup-<slug>` открывает окно «Project details»; его плитки описаны в `PROJECT_DETAILS` в конце того же файла.
- **Партнёры** — `<li>` в блоке `carousel--partners` в `index.html`: на экранах от 1024px все в одну строку, уже — по три с листанием.
- **Кнопки записи** ведут на Calendly: `https://calendly.com/artem-d10-design/30min`.
- **Почта на страницах.** Содержимое `<body>` каждой страницы обёрнуто в `<!--email_off-->` … `<!--/email_off-->`: иначе Cloudflare заменяет адрес почты на «[email protected]», и роботы без JavaScript его не видят. Новые страницы копировать вместе с этими комментариями.

## Кэш браузера

GitHub Pages разрешает браузерам хранить файлы до 10 минут. Если меняется `style.css` или `.js`, увеличьте число `?v=…` в ссылках на них во всех `.html`, иначе посетители какое-то время будут видеть новый HTML со старыми стилями.

## Посмотреть локально

```
npx serve .
```

Затем открыть http://localhost:3000. `serve` понимает адреса без `.html` (`/projects`), как GitHub Pages.

## Подключено

- Шрифт New Hero — Adobe Fonts, набор `opx8mby` (тот же, что на Тильде).
- Google Tag Manager `GTM-NTPPJZ55` и Яндекс Метрика, счётчик `102760953` (с вебвизором), на всех страницах — как было на Тильде.

## Домен d10.design

Сайт работает с GitHub Pages на домене `d10.design` с 10.12.2026. Домен закреплён файлом `CNAME` в корне репозитория — его не удалять.

DNS в GoDaddy (d10.design → DNS):
- `A` для `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` для `www`: `artemstepanovd10.github.io`
- `media`, `files`, `files2`, `www.files`, `www.files2`, почта (MX) и TXT — не трогать.

Откат на Тильду, если понадобится: `A @` → `176.57.65.134` (одна запись вместо четырёх), `CNAME www` → `d10.design.`, удалить файл `CNAME`.

## Карусели на главной

- **Kickstarter Page Design** — превью страниц: `<li>` в блоке `carousel--shots` в `index.html`, картинки `assets/img/services/ks-page-<slug>.webp` (544×936, длинный скриншот страницы Kickstarter от вкладок вниз).
- **Kickstarter Video** — `<li class="vslide">` в блоке `carousel--video` (YouTube: `data-youtube="ID"`, свой файл: `data-mp4="assets/video/…"`, `data-poster` — обложка). Карусель бесконечная, текущее видео по центру, соседние видны по бокам.
