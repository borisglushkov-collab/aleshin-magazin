# Скрипт публикации сайта
# Запустите в PowerShell: .\publish.ps1

$ErrorActionPreference = "Stop"
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Set-Location $PSScriptRoot

Write-Host "=== Публикация лендинга ===" -ForegroundColor Cyan
Write-Host ""

# Проверка GitHub
$ghAuth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Шаг 1: Вход в GitHub" -ForegroundColor Yellow
    Write-Host "Сейчас откроется браузер для входа в GitHub."
    Write-Host "Если у вас нет аккаунта — зарегистрируйтесь на https://github.com/signup"
    Write-Host ""
    gh auth login
}

# Создание репозитория
$remote = git remote get-url origin 2>$null
if (-not $remote) {
    Write-Host ""
    Write-Host "Шаг 2: Создание репозитория на GitHub" -ForegroundColor Yellow
    $repoName = Read-Host "Введите имя репозитория (например: my-landing)"
    if (-not $repoName) { $repoName = "my-landing" }
    gh repo create $repoName --public --source=. --remote=origin --push
} else {
    Write-Host "Репозиторий уже подключён: $remote" -ForegroundColor Green
    git push -u origin main
}

Write-Host ""
Write-Host "Шаг 3: Деплой на Vercel" -ForegroundColor Yellow
Write-Host "Сейчас откроется браузер для входа в Vercel (можно через GitHub)."
Write-Host ""
npx vercel --prod

Write-Host ""
Write-Host "Готово! Сайт опубликован." -ForegroundColor Green
