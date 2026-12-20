@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js first.& pause& exit /b 1)
if not exist .env (echo Copy .env.example to .env and set your PostgreSQL and admin passwords.& pause& exit /b 1)
if not exist node_modules call npm install
if errorlevel 1 (pause& exit /b 1)
call npm start
pause
