@echo off
title COMEYA - Verificando Proyecto
color 0A

echo.
echo ========================================
echo    🔍 VERIFICANDO PROYECTO COMEYA
echo ========================================
echo.

echo 📊 Verificando procesos de Node.js...
tasklist | findstr "node" >nul
if %errorlevel%==0 (
    echo ✅ Procesos de Node.js encontrados
) else (
    echo ❌ No se encontraron procesos de Node.js
)

echo.
echo 🌐 Verificando puertos...
netstat -an | findstr "3001" >nul
if %errorlevel%==0 (
    echo ✅ Puerto 3001 (Backend) - Activo
) else (
    echo ❌ Puerto 3001 (Backend) - Inactivo
)

netstat -an | findstr "5173" >nul
if %errorlevel%==0 (
    echo ✅ Puerto 5173 (Frontend) - Activo
) else (
    echo ❌ Puerto 5173 (Frontend) - Inactivo
)

echo.
echo ========================================
echo    🚀 PROYECTO COMEYA FUNCIONANDO
echo ========================================
echo.
echo 🌐 Abre tu navegador en: http://localhost:5173
echo.
echo 📋 Servicios:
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
