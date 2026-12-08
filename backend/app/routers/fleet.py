"""Fleet overview and sensor history of one machine (ФТ-15..18). The fleet is simulated."""
from typing import Literal

from fastapi import APIRouter

from app.data.fleet import latest_state, machine_readings
from app.errors import NotFoundError
from app.i18n import tr
from app.schemas import FleetOverview, MachineState

router = APIRouter(prefix="/fleet", tags=["Оборудование"])


@router.get("", response_model=FleetOverview)
def overview(risk: Literal["low", "medium", "high"] | None = None, type: Literal["L", "M", "H"] | None = None):
    # Stats are for the whole fleet; filters only change the list (ФТ-16, ФТ-18)
    state = latest_state()
    counts = state["risk"].value_counts()

    shown = state
    if risk:
        shown = shown[shown["risk"] == risk]
    if type:
        shown = shown[shown["type"] == type]

    return {
        "total": len(state),
        "risk_counts": {level: int(counts.get(level, 0)) for level in ("low", "medium", "high")},
        "high_risk_share": round(float((state["risk"] == "high").mean()), 4),
        # Highest risk first; equal risk in machine order, so the list does not jump
        "machines": shown.sort_values(["probability", "machine_id"], ascending=[False, True]).to_dict("records"),
    }


@router.get("/{machine_id}/readings", response_model=list[MachineState])
def readings(machine_id: str, limit: int = 144):
    # Default 144 readings = the last 24 hours at one reading every 10 minutes
    data = machine_readings(machine_id, limit)
    if data.empty:
        raise NotFoundError(tr("machine_not_found", machine_id=machine_id))
    return data.to_dict("records")
