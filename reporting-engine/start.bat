@echo off
setlocal

where npm >nul 2>nul
if errorlevel 1 (
  echo npm no esta disponible. Instala Node.js primero.
  exit /b 1
)

call npm run start

start http://localhost:4173
endlocal
