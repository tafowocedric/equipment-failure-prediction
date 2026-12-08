"""FastAPI entry point. Run: uvicorn app.main:app --port 8000"""
from fastapi import FastAPI

from app import config

app = FastAPI(title="Прогнозирование отказов оборудования", version="0.1.0")


@app.get("/health")
def health():
    # Tells the UI whether the API is up and a trained model exists
    return {"status": "ok", "model_loaded": config.MODEL_PATH.exists()}
