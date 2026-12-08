@echo off
rem Start the backend on Windows: creates the environment, gets data, trains, runs the API.
chcp 65001 >nul
cd /d "%~dp0"

if not exist .venv (
    echo Creating virtual environment...
    py -m venv .venv || python -m venv .venv || goto :error
)
call .venv\Scripts\activate.bat
pip install -q -r requirements.txt || goto :error

if not exist data\ai4i2020.csv python -m app.data.download || goto :error
if not exist models\best_model.joblib python -m app.ml.train || goto :error
if "%ADMIN_PASSWORD%"=="" echo Note: ADMIN_PASSWORD is not set, the default password is used.

echo API: http://127.0.0.1:8000/docs
uvicorn app.main:app --host 127.0.0.1 --port 8000
goto :eof

:error
echo Something went wrong, see the message above.
pause
