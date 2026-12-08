"""Simulated fleet of machines built from the dataset.

The dataset has no machine ids, so rows are split in UDI order into equal blocks:
rows 1–500 are Станок-01, 501–1000 Станок-02, and so on. This is a simulation for the demo.
"""
from datetime import datetime, timedelta
from functools import lru_cache

import pandas as pd

from app import config
from app.ml.features import RENAME
from app.ml.predict import predict_batch


def machine_name(number: int) -> str:
    return f"Станок-{number:02d}"


@lru_cache(maxsize=1)
def build_fleet() -> pd.DataFrame:
    """All readings with machine, timestamp, probability and risk. Built once."""
    df = pd.read_csv(config.DATA_PATH, encoding="utf-8-sig").rename(columns=RENAME)
    # An uploaded file may have no UDI column; then the file order is used
    if "udi" in df:
        df = df.sort_values("udi")
    per_machine = len(df) // config.FLEET_SIZE
    df = df.head(per_machine * config.FLEET_SIZE).reset_index(drop=True)

    # Readings every few minutes, the last one of each machine is "now"
    step = df.index % per_machine
    now = datetime.now().replace(second=0, microsecond=0)
    minutes_back = (per_machine - 1 - step) * config.READING_INTERVAL_MIN
    df["machine_id"] = [machine_name(i // per_machine + 1) for i in df.index]
    df["timestamp"] = [now - timedelta(minutes=int(m)) for m in minutes_back]

    return predict_batch(df)


def latest_state() -> pd.DataFrame:
    """Current state = the newest reading of every machine."""
    return build_fleet().groupby("machine_id").tail(1).reset_index(drop=True)


def machine_readings(machine_id: str, limit: int | None = None) -> pd.DataFrame:
    readings = build_fleet()
    readings = readings[readings["machine_id"] == machine_id]
    return readings.tail(limit) if limit else readings
