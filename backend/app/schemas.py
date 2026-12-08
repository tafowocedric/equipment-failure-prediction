"""Pydantic request and response models."""
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class Reading(BaseModel):
    """Sensor values of one machine. Limits reject impossible values (ФТ-2, Т-10)."""

    machine_id: str | None = Field(None, max_length=50)
    type: Literal["L", "M", "H"]
    air_temp_k: float = Field(gt=200, lt=400)
    process_temp_k: float = Field(gt=200, lt=400)
    rpm: float = Field(gt=0, le=10000)
    torque_nm: float = Field(ge=0, le=200)
    tool_wear_min: float = Field(ge=0, le=1000)


class UnusualSensor(BaseModel):
    feature: str
    name_ru: str
    value: float
    normal_mean: float
    z_score: float
    direction: str


class Prediction(BaseModel):
    probability: float
    risk: Literal["low", "medium", "high"]
    risk_ru: str
    warning: str | None
    unusual_sensors: list[UnusualSensor]


class BatchPrediction(BaseModel):
    rows: int
    risk_counts: dict[str, int]
    high_risk_share: float
    results: list[dict]


class HistoryItem(BaseModel):
    id: int
    created_at: str
    machine_id: str | None
    type: str
    air_temp_k: float
    process_temp_k: float
    rpm: float
    torque_nm: float
    tool_wear_min: float
    probability: float
    risk: str
    source: str


class MachineState(BaseModel):
    machine_id: str
    timestamp: datetime
    type: str
    air_temp_k: float
    process_temp_k: float
    rpm: float
    torque_nm: float
    tool_wear_min: float
    probability: float
    risk: str
    risk_ru: str


class FleetOverview(BaseModel):
    total: int
    risk_counts: dict[str, int]
    high_risk_share: float
    machines: list[MachineState]
