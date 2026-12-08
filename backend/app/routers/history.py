"""Prediction history: view and download as CSV (ФТ-22, ФТ-23)."""
import pandas as pd
from fastapi import APIRouter
from fastapi.responses import Response

from app.db import get_history
from app.ml.predict import RISK_LABELS_RU
from app.schemas import HistoryItem

router = APIRouter(prefix="/history", tags=["История"])

CSV_HEADERS_RU = {
    "created_at": "Дата и время",
    "machine_id": "Станок",
    "type": "Тип",
    "air_temp_k": "Температура воздуха, K",
    "process_temp_k": "Температура процесса, K",
    "rpm": "Скорость вращения, об/мин",
    "torque_nm": "Крутящий момент, Н·м",
    "tool_wear_min": "Износ инструмента, мин",
    "probability": "Вероятность отказа",
    "risk": "Уровень риска",
    "source": "Источник",
}
SOURCE_RU = {
    "manual": "Ручной ввод",
    "batch": "Файл CSV",
}


@router.get("", response_model=list[HistoryItem])
def history(machine_id: str | None = None, source: str | None = None, limit: int = 1000):
    return get_history(machine_id, source, limit)


@router.get("/export")
def export(machine_id: str | None = None, source: str | None = None):
    # utf-8-sig so that Excel opens Russian text correctly
    table = pd.DataFrame(get_history(machine_id, source, limit=100000), columns=["id", *CSV_HEADERS_RU])
    table["risk"] = table["risk"].map(RISK_LABELS_RU)
    table["source"] = table["source"].map(SOURCE_RU)
    csv = table.drop(columns="id").rename(columns=CSV_HEADERS_RU).to_csv(index=False)

    return Response(
        content=csv.encode("utf-8-sig"),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=history.csv"},
    )
