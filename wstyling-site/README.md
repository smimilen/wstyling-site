# WStyling — Премиум детейлинг студия

## Быстрый старт

```bash
npm install
npm run dev
```

## Деплой на GitHub Pages

### Автоматический (через GitHub Actions)

1. Создайте репозиторий на GitHub
2. В `vite.config.js` измените `REPO_NAME` на название вашего репозитория
3. В настройках репозитория: **Settings → Pages → Source → GitHub Actions**
4. Запушьте код — деплой запустится автоматически

### Ручной деплой

```bash
# 1. Измените REPO_NAME в vite.config.js
# 2. Запустите:
npm run deploy
```

## Технологии

- **React 18** — UI фреймворк
- **Vite 5** — сборщик
- **Three.js** — 3D графика (интерактивный автомобиль)
- **GSAP + ScrollTrigger** — анимации прокрутки
- **Anton** — шрифт заголовков (Google Fonts)

## Структура

```
src/
  components/
    Car3D.jsx       — 3D автомобиль (Three.js, drag to rotate)
    Hero.jsx        — Главный экран
    Services.jsx    — Горизонтальная прокрутка услуг
    Process.jsx     — Процесс работы
    Contact.jsx     — Форма обратной связи
    Footer.jsx      — Футер
  App.jsx
  main.jsx
  index.css
```
