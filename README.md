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

1. Создайте аккаунт на [github.com](https://github.com) и [vercel.com](https://vercel.com)
2. Создайте публичный репозиторий на GitHub
3. Загрузите код:

```bash
git remote add origin https://github.com/<ваш-логин>/my-landing.git
git push -u origin main
```

4. В Vercel: **Add New Project** → выберите репозиторий → **Deploy**

После деплоя сайт будет доступен по адресу `https://my-landing.vercel.app` (или похожему).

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
