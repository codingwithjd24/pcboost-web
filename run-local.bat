@echo off
cd /d "%~dp0"
echo PCBoost website: http://localhost:3000  (close this window to stop)
start "" http://localhost:3000
call npx --yes serve -l 3000 .
pause
