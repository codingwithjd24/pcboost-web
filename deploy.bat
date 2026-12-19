@echo off
cd /d "%~dp0"
echo Deploying PCBoost website to Vercel. A browser window opens the first time so you can sign in.
call npx --yes vercel@latest --prod
pause
