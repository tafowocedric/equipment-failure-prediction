import shutil

import pandas as pd
import pytest
from fastapi.testclient import TestClient

from app import config
from app.data.fleet import build_fleet
from app.main import app
from app.ml.predict import load_model

client = TestClient(app)
REAL_DATA = config.DATA_PATH
needs_data = pytest.mark.skipif(not REAL_DATA.exists(), reason="dataset not in backend/data/")


@pytest.fixture
def temp_model(monkeypatch, tmp_path):
    # Retraining writes to temporary files, the real model and data stay untouched
    monkeypatch.setattr(config, "MODELS_DIR", tmp_path)
    monkeypatch.setattr(config, "MODEL_PATH", tmp_path / "model.joblib")
    monkeypatch.setattr(config, "MODEL_INFO_PATH", tmp_path / "model_info.json")
    monkeypatch.setattr(config, "DATA_PATH", tmp_path / "data.csv")
    yield tmp_path
    load_model.cache_clear()
    build_fleet.cache_clear()


def sample_file(rows: int = 3000) -> bytes:
    return pd.read_csv(REAL_DATA).sample(rows, random_state=1).to_csv(index=False).encode()


def test_wrong_or_missing_password():
    # НФТ-14: admin functions need the password
    assert client.post("/admin/login", headers={"X-Admin-Password": "wrong"}).status_code == 401
    response = client.post("/admin/retrain")
    assert response.status_code == 401
    assert response.json()["detail"] == "Неверный пароль администратора."


def test_correct_password():
    assert client.post("/admin/login", headers={"X-Admin-Password": config.ADMIN_PASSWORD}).json() == {"ok": True}


@needs_data
def test_upload_and_retrain(temp_model):
    # ФТ-24: new file -> new model, new data file, predictions use the new model
    response = client.post(
        "/admin/retrain",
        files={"file": ("new.csv", sample_file())},
        headers={"X-Admin-Password": config.ADMIN_PASSWORD},
    )

    assert response.status_code == 200
    assert config.MODEL_PATH.exists()
    assert len(pd.read_csv(config.DATA_PATH)) == 3000
    assert client.get("/model/info").json()["rows"] == {"train": 2400, "test": 600}


@needs_data
def test_file_without_failures_is_refused(temp_model):
    shutil.copyfile(REAL_DATA, config.DATA_PATH)
    text = pd.read_csv(REAL_DATA).head(50).drop(columns="Machine failure").to_csv(index=False)
    response = client.post(
        "/admin/retrain",
        files={"file": ("new.csv", text.encode())},
        headers={"X-Admin-Password": config.ADMIN_PASSWORD},
    )

    assert response.status_code == 422
    assert "Machine failure" in response.json()["detail"][0]
    assert not config.MODEL_PATH.exists()
    assert len(pd.read_csv(config.DATA_PATH)) == 10000
