# Ваш Продукт — лендинг

Одностраничный сайт на Vite + Tailwind CSS.

## Быстрый старт

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173) в браузере.

## Как изменить тексты

Все тексты находятся в файле [`index.html`](index.html):

- **Название продукта** — замените «Ваш Продукт» по всему файлу
- **Описание** — блок Hero (подзаголовок)
- **Преимущества** — секция `#features`
- **Шаги** — секция `#how-it-works`
- **Кнопка CTA** — ссылка `mailto:hello@example.com` в секции `#cta`

## Как изменить стили

Цвета и эффекты — в [`src/style.css`](src/style.css).

## Сборка для продакшена

```bash
npm run build
```

Результат появится в папке `dist/`.

## Деплой на Vercel

### Быстрый способ (рекомендуется)

```powershell
.\publish.ps1
```

Скрипт проведёт через вход в GitHub, создание репозитория и деплой на Vercel.

### Ручной способ

Подробная инструкция — в файле [`DEPLOY.md`](DEPLOY.md).

## Структура проекта

```
my-landing/
├── index.html       # главная страница
├── src/
│   ├── style.css    # стили Tailwind
│   └── main.js      # меню и прокрутка
├── public/          # favicon, изображения
├── package.json
└── vite.config.js
```
