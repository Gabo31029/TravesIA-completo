@echo off
echo.
echo ========================================
echo      TRAVESIA - Servidor de Desarrollo
echo ========================================
echo.
SET PATH=%PATH%;C:\Program Files\nodejs
cd /d "%~dp0"
call npm run dev
