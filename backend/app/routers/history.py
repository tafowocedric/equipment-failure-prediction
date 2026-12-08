"""Prediction history: view and download as CSV (ФТ-22, ФТ-23)."""
import pandas as pd
from fastapi import APIRouter
from fastapi.responses import Response

from app.db import get_history
from app.i18n import tr
from app.schemas import HistoryItem

router = APIRouter(prefix="/history", tags=["История"])

# Column order of the CSV; header texts are in app/messages.py ("column.<name>")
CSV_COLUMNS = ["created_at", "machine_id", "type", "air_temp_k", "process_temp_k", "rpm", "torque_nm", "tool_wear_min", "probability", "risk", "source"]


@router.get("", response_model=list[HistoryItem])
def history(machine_id: str | None = None, source: str | None = None, limit: int = 1000):
    return get_history(machine_id, source, limit)


@router.get("/export")
def export(machine_id: str | None = None, source: str | None = None):
    # Headers and labels follow the request language; utf-8-sig so that Excel opens Russian text correctly
    table = pd.DataFrame(get_history(machine_id, source, limit=100000), columns=["id", *CSV_COLUMNS])
    table["risk"] = table["risk"].map(lambda risk: tr(f"risk.{risk}"))
    table["source"] = table["source"].map(lambda name: tr(f"source.{name}"))
    csv = table.drop(columns="id").rename(columns={c: tr(f"column.{c}") for c in CSV_COLUMNS}).to_csv(index=False)

    return Response(
        content=csv.encode("utf-8-sig"),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=history.csv"},
    )
