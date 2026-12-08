"""Model page: comparison, chosen model, metrics, importance, training date (ФТ-8, 10, 25)."""
from fastapi import APIRouter

from app.ml.predict import load_model

router = APIRouter(prefix="/model", tags=["Модель"])


@router.get("/info")
def model_info():
    # Missing or damaged model -> clear Russian message (НФТ-10)
    _, info = load_model()
    return info
