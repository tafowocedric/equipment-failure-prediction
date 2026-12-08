import time

import pytest
from fastapi.testclient import TestClient

from app import config
from app.main import app
from tests.test_predict import needs_model

client = TestClient(app)
needs_data = pytest.mark.skipif(not config.DATA_PATH.exists(), reason="dataset not in backend/data/")


@needs_model
@needs_data
def test_overview_lists_all_machines_fast():
    # Т-8 and НФТ-3: every machine with readings and a colour level, quickly
    start = time.perf_counter()
    body = client.get("/fleet").json()

    assert time.perf_counter() - start < 3
    assert body["total"] == config.FLEET_SIZE
    assert len(body["machines"]) == config.FLEET_SIZE
    assert sum(body["risk_counts"].values()) == config.FLEET_SIZE
    assert body["machines"][0]["risk_ru"]


@needs_model
@needs_data
def test_filter_by_risk_and_type():
    # Т-13: the filter returns only matching machines, stats stay for the whole fleet
    high = client.get("/fleet", params={"risk": "high"}).json()
    assert all(m["risk"] == "high" for m in high["machines"])
    assert len(high["machines"]) == high["risk_counts"]["high"]

    type_l = client.get("/fleet", params={"type": "L"}).json()
    assert all(m["type"] == "L" for m in type_l["machines"])


@needs_model
@needs_data
def test_machine_readings_for_charts():
    # Т-8: sensor history of one machine, oldest to newest
    readings = client.get("/fleet/Станок-01/readings", params={"limit": 50}).json()

    assert len(readings) == 50
    assert readings[0]["timestamp"] < readings[-1]["timestamp"]
    assert {r["machine_id"] for r in readings} == {"Станок-01"}


@needs_model
@needs_data
def test_unknown_machine_and_bad_filter():
    assert client.get("/fleet/Станок-99/readings").json() == {"detail": "Станок «Станок-99» не найден."}
    assert client.get("/fleet", params={"risk": "red"}).json() == {
        "detail": ["Уровень риска: допустимые значения low, medium или high."]
    }


@needs_model
@needs_data
def test_order_by_risk_then_name():
    # Highest probability first; machines with the same probability keep their number order
    machines = client.get("/fleet").json()["machines"]
    keys = [(-m["probability"], m["machine_id"]) for m in machines]

    assert keys == sorted(keys)
