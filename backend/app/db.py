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
    risk TEXT NOT NULL,
    source TEXT NOT NULL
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


COLUMNS = [
    "created_at",
    "machine_id",
    "type",
    "air_temp_k",
    "process_temp_k",
    "rpm",
    "torque_nm",
    "tool_wear_min",
    "probability",
    "risk",
    "source",
]


def save_predictions(rows: list[dict], source: str) -> None:
    """Save many predictions at once; source is "manual" (form) or "batch" (CSV)."""
    now = datetime.now().isoformat(timespec="seconds")
    records = [{"machine_id": None, **row, "created_at": now, "source": source} for row in rows]
    marks = ", ".join(f":{name}" for name in COLUMNS)

    with connect() as conn:
        conn.executemany(f"INSERT INTO predictions ({', '.join(COLUMNS)}) VALUES ({marks})", records)


def save_prediction(reading: dict, probability: float, risk: str) -> None:
    save_predictions([{**reading, "probability": probability, "risk": risk}], "manual")


def get_history(machine_id: str | None = None, source: str | None = None, limit: int = 1000) -> list[dict]:
    """Newest first, optionally for one machine or one source only."""
    filters, params = [], []
    if machine_id:
        # Part of the name is enough: "Станок-0" finds Станок-01 … Станок-09
        filters.append("machine_id LIKE ?")
        params.append(f"%{machine_id}%")
    if source:
        filters.append("source = ?")
        params.append(source)

    query = "SELECT * FROM predictions"
    if filters:
        query += " WHERE " + " AND ".join(filters)
    query += " ORDER BY id DESC LIMIT ?"
    params.append(limit)

    with connect() as conn:
        return [dict(r) for r in conn.execute(query, params)]
