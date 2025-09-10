@echo off
title COMEYA - Iniciando Proyecto
color 0A

echo.
echo ========================================
echo    🚀 INICIANDO PROYECTO COMEYA!
echo ========================================
echo.

echo 📦 Iniciando Backend (Puerto 3001)...
start "Backend COMEYA" cmd /c "cd /d %~dp0 && node server.cjs && pause"

echo ⏳ Esperando 3 segundos...
timeout /t 3 /nobreak >nul

echo 📱 Iniciando Frontend (Puerto 5173)...
start "Frontend COMEYA" cmd /c "cd /d %~dp0 && npm run dev:frontend && pause"

echo ⏳ Esperando 5 segundos...
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo    ✅ PROYECTO INICIADO CORRECTAMENTE!
echo ========================================
echo.
echo 🌐 Abre tu navegador en: http://localhost:5173
echo.
echo 📋 Servicios activos:
echo    - Backend: http://localhost:3001
echo    - Frontend: http://localhost:5173
echo.
echo Presiona cualquier tecla para abrir el navegador...
pause >nul

start http://localhost:5173

echo.
echo 🎉 ¡Proyecto COMEYA funcionando!
echo.
pause

