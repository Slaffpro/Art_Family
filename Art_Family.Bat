@echo off
cd /d C:\Users\EvenlyV\Desktop\Art_family_WebSite\art-family

if not exist "package.json" (
    echo Ошибка: файл package.json не найден в папке!
    pause
    exit /b 1
)

echo Zapusk Art Family
call npm install
if errorlevel 1 (
    echo Ошибка при выполнении npm install. Проверьте подключение к интернету и package.json.
    pause
    exit /b 1
)

echo Запуск Next.js в режиме разработки...
start "Next.js Dev Server" cmd /k "npm run dev"

timeout /t 8 >nul