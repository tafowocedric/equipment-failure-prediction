import io

import pandas as pd
from fastapi.testclient import TestClient

from app import db
from app.main import app
from tests.test_predict import NORMAL, WORN, needs_model

client = TestClient(app)


@needs_model
def test_predictions_appear_in_history():
    # Т-9: several predictions -> history with date, readings and risk
    client.post("/predict", json={**NORMAL, "machine_id": "Станок-01"})
    client.post("/predict", json={**WORN, "machine_id": "Станок-02"})

    items = client.get("/history").json()
    assert len(items) == 2
    assert items[0]["machine_id"] == "Станок-02"
    assert items[0]["risk"] == "high"
    assert items[0]["created_at"]


@needs_model
def test_history_for_one_machine():
    client.post("/predict", json={**NORMAL, "machine_id": "Станок-01"})
    client.post("/predict", json={**WORN, "machine_id": "Станок-02"})

    items = client.get("/history", params={"machine_id": "Станок-01"}).json()
    assert [i["machine_id"] for i in items] == ["Станок-01"]


def test_history_survives_new_connection():
    # Т-12: data is on disk, a new connection (like after a restart) still sees it
    db.save_prediction({**NORMAL, "machine_id": "Станок-03"}, 0.01, "low")

    assert db.get_history("Станок-03")[0]["probability"] == 0.01


def test_export_csv_in_russian():
    db.save_prediction({**WORN, "machine_id": "Станок-04"}, 0.99, "high")
    response = client.get("/history/export")

    table = pd.read_csv(io.BytesIO(response.content), encoding="utf-8-sig")
    assert response.headers["content-type"].startswith("text/csv")
    assert table.loc[0, "Станок"] == "Станок-04"
    assert table.loc[0, "Уровень риска"] == "Высокий риск"


def test_empty_history():
    assert client.get("/history").json() == []
    assert client.get("/history/export").status_code == 200
