import io

import pandas as pd
from fastapi.testclient import TestClient

from app import db
from app.i18n import pick_language
from app.main import app
from tests.test_predict import NORMAL, WORN, needs_model

client = TestClient(app)
ENGLISH = {"Accept-Language": "en"}


def test_language_rule():
    # Russian by default; English only when asked for
    assert pick_language(None, None) == "ru"
    assert pick_language(None, "en-US,en;q=0.9") == "en"
    assert pick_language(None, "ru-RU") == "ru"
    assert pick_language("en", "ru") == "en"
    assert pick_language("de", None) == "ru"


def test_wrong_input_in_english():
    bad = {**NORMAL, "rpm": -5, "type": "X"}
    del bad["torque_nm"]
    messages = client.post("/predict", json=bad, headers=ENGLISH).json()["detail"]

    assert "Rotational speed: must be greater than 0." in messages
    assert "Torque: value is missing." in messages
    assert "Product type: allowed values are L, M or H." in messages


def test_no_header_gives_russian():
    response = client.post("/predict", json={**NORMAL, "rpm": -5})

    assert response.json()["detail"] == ["Скорость вращения: значение должно быть больше 0."]


def test_wrong_password_in_english():
    response = client.post("/admin/login", headers={**ENGLISH, "X-Admin-Password": "wrong"})

    assert response.status_code == 401
    assert response.json()["detail"] == "Wrong admin password."


def test_csv_file_errors_in_english():
    response = client.post("/data/validate", files={"file": ("data.txt", b"x")}, headers=ENGLISH)

    assert response.json()["detail"] == ["Please upload a CSV file."]


def test_export_csv_in_english():
    db.save_prediction({**WORN, "machine_id": "Станок-04"}, 0.99, "high")
    response = client.get("/history/export", params={"lang": "en"})

    table = pd.read_csv(io.BytesIO(response.content), encoding="utf-8-sig")
    assert list(table.columns)[:2] == ["Date and time", "Machine"]
    assert table.loc[0, "Risk level"] == "High risk"
    assert table.loc[0, "Source"] == "Manual input"


@needs_model
def test_warning_in_english():
    result = client.post("/predict", json=WORN, headers=ENGLISH).json()

    assert result["warning"] == "Warning! High risk of failure. Please check the equipment."
    assert result["risk_ru"] == "Высокий риск"
    assert result["unusual_sensors"][0]["direction"] in ("above normal", "below normal")
