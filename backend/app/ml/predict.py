"""Load the model, predict, risk level, unusual sensors."""
import json
from functools import lru_cache

import joblib
import pandas as pd

from app import config
from app.errors import ModelNotReadyError
from app.ml.features import FEATURE_NAMES_RU, INPUT_COLUMNS, add_features

RISK_LABELS_RU = {
    "low": "Низкий риск",
    "medium": "Средний риск",
    "high": "Высокий риск",
}
HIGH_RISK_WARNING = "Внимание! Высокий риск отказа. Рекомендуется проверить оборудование."


@lru_cache(maxsize=1)
def load_model():
    """Model and its info, loaded once. Call load_model.cache_clear() after retraining."""
    try:
        model = joblib.load(config.MODEL_PATH)
        info = json.loads(config.MODEL_INFO_PATH.read_text())
    except Exception as exc:
        raise ModelNotReadyError() from exc
    return model, info


def risk_level(probability: float) -> str:
    # ФТ-13: low < 30%, medium 30–70%, high > 70%
    if probability < config.RISK_LOW:
        return "low"
    if probability > config.RISK_HIGH:
        return "high"
    return "medium"


def unusual_sensors(row: pd.Series, reference: dict, top: int = 3) -> list[dict]:
    """Values furthest from healthy machines, by z-score (ФТ-20)."""
    scores = []
    for name, ref in reference.items():
        z = (row[name] - ref["mean"]) / ref["std"]
        scores.append({
            "feature": name,
            "name_ru": FEATURE_NAMES_RU[name],
            "value": round(float(row[name]), 2),
            "normal_mean": round(ref["mean"], 2),
            "z_score": round(float(z), 2),
            "direction": "выше нормы" if z > 0 else "ниже нормы",
        })
    return sorted(scores, key=lambda s: abs(s["z_score"]), reverse=True)[:top]


def predict_batch(data: pd.DataFrame) -> pd.DataFrame:
    """Add probability and risk level to every row (ФТ-12)."""
    model, _ = load_model()
    result = data.copy()
    result["probability"] = model.predict_proba(data[INPUT_COLUMNS])[:, 1].round(4)
    result["risk"] = result["probability"].map(risk_level)
    result["risk_ru"] = result["risk"].map(RISK_LABELS_RU)
    return result


def predict_one(reading: dict) -> dict:
    """One machine: probability, risk, warning and unusual sensors (ФТ-11, 19, 20)."""
    _, info = load_model()
    row = pd.DataFrame([reading], columns=INPUT_COLUMNS)
    result = predict_batch(row).iloc[0]
    features = add_features(row).iloc[0]

    return {
        "probability": float(result["probability"]),
        "risk": result["risk"],
        "risk_ru": result["risk_ru"],
        "warning": HIGH_RISK_WARNING if result["risk"] == "high" else None,
        "unusual_sensors": unusual_sensors(features, info["normal_reference"]),
    }
