@echo off
cd /d "%~dp0"
echo Demarrage de E-Scooter World...
start "E-Scooter World Server" /min cmd /c "py -m http.server 8000"
timeout /t 2 /nobreak >nul
start "" http://localhost:8000
