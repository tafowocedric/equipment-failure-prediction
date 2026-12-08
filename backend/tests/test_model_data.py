import pytest
from fastapi.testclient import TestClient

from app import config
from app.main import app
from app.ml import predict
from tests.test_api_batch import HEADER
from tests.test_predict import needs_model

client = TestClient(app)
needs_data = pytest.mark.skipif(not config.DATA_PATH.exists(), reason="dataset not in backend/data/")


@needs_data
def test_ai4i_file_summary():
    # Т-1: uploading the AI4I file shows 10 000 rows and the failure count
    files = {"file": ("ai4i2020.csv", config.DATA_PATH.read_bytes())}
    summary = client.post("/data/validate", files=files).json()["summary"]

    assert summary["rows"] == 10000
    assert summary["failures"] == 339
    assert summary["failure_modes"]["HDF"] == 115
    assert set(summary["sensors"]) == {"air_temp_k", "process_temp_k", "rpm", "torque_nm", "tool_wear_min"}


def test_summary_without_failure_column():
    text = HEADER + "M,300,310,1500,40,100\nL,302,311,1300,65,225\n"
    summary = client.post("/data/validate", files={"file": ("x.csv", text.encode())}).json()["summary"]

    assert summary["rows"] == 2
    assert "failures" not in summary
    assert summary["type_counts"] == {"L": 1, "M": 1, "H": 0}


@needs_data
def test_training_data_summary():
    assert client.get("/data/summary").json()["rows"] == 10000


@needs_model
def test_model_info():
    # Т-3: comparison of 3 models with precision, recall, F1, ROC-AUC, and the chosen one
    info = client.get("/model/info").json()

    assert len(info["comparison"]) == 3
    assert set(info["metrics"]) >= {"precision", "recall", "f1", "roc_auc"}
    assert info["model_name"] in [c["model"] for c in info["comparison"]]
    assert info["trained_at"]


def test_model_info_without_model(monkeypatch, tmp_path):
    monkeypatch.setattr(config, "MODEL_PATH", tmp_path / "missing.joblib")
    predict.load_model.cache_clear()

    response = client.get("/model/info")
    assert response.status_code == 503
    assert "Переобучите модель" in response.json()["detail"]
    predict.load_model.cache_clear()
