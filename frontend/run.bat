@echo off
rem Start the frontend on Windows: installs packages once, builds and serves the app.
cd /d "%~dp0"

where npm >nul 2>nul || (echo Node.js is not installed: https://nodejs.org & pause & exit /b 1)
if not exist node_modules (
    echo Installing packages...
    call npm install || goto :error
)
call npm run build || goto :error

echo App: http://localhost:4173
call npm run preview -- --open
goto :eof

:error
echo Something went wrong, see the message above.
pause
