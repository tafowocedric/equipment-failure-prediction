"""Prediction endpoints: one machine and a CSV batch (ФТ-11, ФТ-12, ФТ-14)."""
from fastapi import APIRouter, UploadFile

from app.data.validation import validate_csv
from app.db import save_prediction, save_predictions
from app.ml.features import INPUT_COLUMNS
from app.ml.predict import predict_batch, predict_one
from app.schemas import BatchPrediction, Prediction, Reading

router = APIRouter(prefix="/predict", tags=["Прогноз"])


@router.post("", response_model=Prediction)
def predict(reading: Reading):
    # machine_id is not a model input; it is only saved in the history
    result = predict_one(reading.model_dump(exclude={"machine_id"}))
    save_prediction(reading.model_dump(), result["probability"], result["risk"])
    return result


@router.post("/batch", response_model=BatchPrediction)
async def predict_file(file: UploadFile):
    data = validate_csv(file.filename or "", await file.read())
    result = predict_batch(data)
    counts = result["risk"].value_counts()

    # Machine name for the history: machine_id column if given, else Product ID
    names = result["machine_id"] if "machine_id" in result else result.get("product_id")
    history = result[INPUT_COLUMNS + ["probability", "risk"]].assign(machine_id=names)
    save_predictions(history.to_dict("records"), "batch")

    return {
        "rows": len(result),
        "risk_counts": {level: int(counts.get(level, 0)) for level in ("low", "medium", "high")},
        "high_risk_share": round(float((result["risk"] == "high").mean()), 4),
        "results": result.to_dict("records"),
    }
