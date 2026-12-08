"""FastAPI entry point. Run: uvicorn app.main:app --port 8000"""
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from app import config
from app.errors import AppError, explain_validation_error
from app.routers import admin, data, fleet, history, model, predict

app = FastAPI(title="Прогнозирование отказов оборудования", version="0.1.0")
app.include_router(predict.router)
app.include_router(history.router)
app.include_router(fleet.router)
app.include_router(model.router)
app.include_router(data.router)
app.include_router(admin.router)


@app.exception_handler(AppError)
def app_error(request: Request, exc: AppError):
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.message})


@app.exception_handler(RequestValidationError)
def invalid_input(request: Request, exc: RequestValidationError):
    # Wrong input -> list of Russian messages, never a crash (НФТ-8)
    messages = [explain_validation_error(e) for e in exc.errors()]
    return JSONResponse(status_code=422, content={"detail": messages})


@app.get("/health")
def health():
    # Tells the UI whether the API is up and a trained model exists
    return {"status": "ok", "model_loaded": config.MODEL_PATH.exists()}
