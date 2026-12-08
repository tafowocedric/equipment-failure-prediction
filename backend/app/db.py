"""SQLite storage for the prediction history (ФТ-21, ФТ-22, НФТ-9)."""
import sqlite3
from contextlib import contextmanager
from datetime import datetime

from app import config

CREATE_TABLE = """
CREATE TABLE IF NOT EXISTS predictions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    machine_id TEXT,
    type TEXT NOT NULL,
    air_temp_k REAL NOT NULL,
    process_temp_k REAL NOT NULL,
    rpm REAL NOT NULL,
    torque_nm REAL NOT NULL,
    tool_wear_min REAL NOT NULL,
    probability REAL NOT NULL,
    risk TEXT NOT NULL
)
"""


@contextmanager
def connect():
    """Open, commit and always close. The table is created on first use."""
    config.DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(config.DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        conn.execute(CREATE_TABLE)
        yield conn
        conn.commit()
    finally:
        conn.close()


def save_prediction(reading: dict, probability: float, risk: str) -> int:
    row = {
        **reading,
        "created_at": datetime.now().isoformat(timespec="seconds"),
        "probability": probability,
        "risk": risk,
    }
    columns = ", ".join(row)
    marks = ", ".join(f":{name}" for name in row)

    with connect() as conn:
        cursor = conn.execute(f"INSERT INTO predictions ({columns}) VALUES ({marks})", row)
    return cursor.lastrowid


def get_history(machine_id: str | None = None, limit: int = 1000) -> list[dict]:
    """Newest first, optionally for one machine only."""
    query = "SELECT * FROM predictions"
    params: list = []
    if machine_id:
        query += " WHERE machine_id = ?"
        params.append(machine_id)
    query += " ORDER BY id DESC LIMIT ?"
    params.append(limit)

    with connect() as conn:
        return [dict(r) for r in conn.execute(query, params)]
