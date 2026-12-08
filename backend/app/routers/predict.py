"""Prediction endpoint for one machine (ФТ-11, ФТ-14)."""
from fastapi import APIRouter

from app.ml.predict import predict_one
from app.schemas import Prediction, Reading

router = APIRouter(prefix="/predict", tags=["Прогноз"])


@router.post("", response_model=Prediction)
def predict(reading: Reading):
    # machine_id is not a model input; it is kept for the history
    return predict_one(reading.model_dump(exclude={"machine_id"}))
