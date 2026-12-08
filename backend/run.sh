#!/usr/bin/env bash
# Start the backend on Linux/macOS: creates the environment, gets data, trains, runs the API.
set -e
cd "$(dirname "$0")"

if [ ! -d .venv ]; then
    echo "Creating virtual environment..."
    python3 -m venv .venv
fi
source .venv/bin/activate
pip install -q -r requirements.txt

[ -f data/ai4i2020.csv ] || python -m app.data.download
[ -f models/best_model.joblib ] || python -m app.ml.train
[ -n "$ADMIN_PASSWORD" ] || echo "Note: ADMIN_PASSWORD is not set, the default password is used."

echo "API: http://127.0.0.1:8000/docs"
uvicorn app.main:app --host 127.0.0.1 --port 8000
