# Инструкция по публикации сайта

Проект готов локально. Осталось создать аккаунты и опубликовать сайт в интернет.

## Шаг 1: Создайте аккаунт GitHub

1. Откройте [github.com/signup](https://github.com/signup)
2. Зарегистрируйтесь и подтвердите email

## Шаг 2: Войдите через GitHub CLI

Откройте терминал в папке проекта и выполните:

```powershell
cd C:\Users\Boris\Projects\my-landing
gh auth login
```

Выберите:
- GitHub.com
- HTTPS
- Login with a web browser (откроется браузер для входа)

## Шаг 3: Создайте репозиторий и загрузите код

```powershell
gh repo create my-landing --public --source=. --remote=origin --push
```

Если репозиторий с таким именем уже занят, используйте другое имя:

```powershell
gh repo create my-landing-site --public --source=. --remote=origin --push
```

## Шаг 4: Создайте аккаунт Vercel

1. Откройте [vercel.com/signup](https://vercel.com/signup)
2. Нажмите **Continue with GitHub** (войдите через GitHub)

## Шаг 5: Деплой на Vercel

1. На [vercel.com/new](https://vercel.com/new) нажмите **Import** рядом с репозиторием `my-landing`
2. Оставьте настройки по умолчанию (Framework: Vite)
3. Нажмите **Deploy**

Через 1–2 минуты сайт будет доступен по адресу вида:

`https://my-landing-xxxx.vercel.app`

## Альтернатива: деплой через Vercel CLI

Если не хотите подключать GitHub к Vercel:

```powershell
cd C:\Users\Boris\Projects\my-landing
npx vercel login
npx vercel --prod
```

## Локальный просмотр

```powershell
cd C:\Users\Boris\Projects\my-landing
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173)

## Настройка git (один раз)

Перед коммитами в будущем укажите своё имя и email:

```powershell
git config --global user.name "Ваше Имя"
git config --global user.email "ваш@email.com"
```

## Что менять на сайте

| Что | Где |
|-----|-----|
| Тексты | `index.html` |
| Стили и цвета | `src/style.css` |
| Кнопка «Оставить заявку» | `href="mailto:hello@example.com"` в `index.html` |
| Картинки | папка `public/` |

После любых изменений:

```powershell
git add .
git commit -m "Обновление текстов"
git push
```

Vercel автоматически обновит сайт после каждого push.
