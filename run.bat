@echo off
rem Start the whole system on Windows: backend and frontend in two windows.
cd /d "%~dp0"
start "Backend" cmd /k backend\run.bat
start "Frontend" cmd /k frontend\run.bat
