@echo off
echo 🚀 Iniciando proyecto COMEYA...
echo.

echo 📦 Iniciando Backend...
start "Backend COMEYA" cmd /k "node server.cjs"

timeout /t 3 /nobreak >nul

echo 📱 Iniciando Frontend...
start "Frontend COMEYA" cmd /k "npm run dev:frontend"

timeout /t 5 /nobreak >nul

echo.
echo ✅ Proyecto iniciado correctamente!
echo 🌐 Abre tu navegador en: http://localhost:5173
echo.
echo Presiona cualquier tecla para cerrar...
pause >nul

