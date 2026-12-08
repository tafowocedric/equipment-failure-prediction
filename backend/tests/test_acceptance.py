"""Acceptance tests Т-1..Т-13 from the ТЗ (section 6.3), one test each.

scripts/run_acceptance.py runs this file and writes results/acceptance_results.md.
Т-8, Т-11 and Т-13 also have a check in the browser; here the API side is tested.
"""
import subprocess
import sys
import time

import pytest
from fastapi.testclient import TestClient

from app import config
from app.main import app
from app.ml import train
from app.ml.predict import load_model
from tests.test_api_batch import HEADER
from tests.test_predict import NORMAL, WORN

client = TestClient(app)
pytestmark = pytest.mark.skipif(
    not (config.DATA_PATH.exists() and config.MODEL_PATH.exists()),
    reason="dataset and trained model are needed",
)


def test_t01_load_ai4i_file():
    """Т-1. Загрузка файла AI4I: сводка показывает 10 000 строк и число отказов."""
    files = {"file": ("ai4i2020.csv", config.DATA_PATH.read_bytes())}
    summary = client.post("/data/validate", files=files).json()["summary"]

    assert summary["rows"] == 10000
    assert summary["failures"] == 339


def test_t02_file_with_errors():
    """Т-2. Файл с ошибками: понятное сообщение, приложение продолжает работать."""
    text = HEADER + "M,300,310,1500,40,100\nL,301,,1400,45,50\nH,299,309,-10,30,20\n"
    response = client.post("/data/validate", files={"file": ("bad.csv", text.encode())})

    assert response.status_code == 422
    assert "Строка 3: Температура процесса: значение не указано." in response.json()["detail"]
    assert client.get("/health").json()["status"] == "ok"


def test_t03_train_three_models(monkeypatch, tmp_path):
    """Т-3. Обучение: не меньше 3 моделей с precision, recall, F1, ROC-AUC, лучшая сохранена."""
    # Saved to a temporary folder so the real model is not replaced
    monkeypatch.setattr(config, "MODELS_DIR", tmp_path)
    monkeypatch.setattr(config, "MODEL_PATH", tmp_path / "model.joblib")
    monkeypatch.setattr(config, "MODEL_INFO_PATH", tmp_path / "model_info.json")
    info = train.train()

    assert len(info["comparison"]) >= 3
    for row in info["comparison"]:
        assert {"precision", "recall", "f1", "roc_auc"} <= set(row["at_high_risk"])
    assert (tmp_path / "model.joblib").exists()


def test_t04_quality_targets():
    """Т-4. Выбранная модель на тестовых данных: recall >= 0,80 и ROC-AUC >= 0,90."""
    _, info = load_model()

    assert info["metrics"]["recall"] >= 0.80
    assert info["metrics"]["roc_auc"] >= 0.90


def test_t05_normal_readings_low_risk():
    """Т-5. Нормальные показания: низкий риск быстрее чем за 1 секунду."""
    client.post("/predict", json=NORMAL)  # first call loads the model
    start = time.perf_counter()
    body = client.post("/predict", json=NORMAL).json()

    assert body["risk"] == "low"
    assert time.perf_counter() - start < 1


def test_t06_worn_machine_high_risk():
    """Т-6. Изношенный станок (износ 225 мин, момент 65 Н·м): высокий риск и предупреждение."""
    body = client.post("/predict", json=WORN).json()

    assert body["risk"] == "high"
    assert body["warning"]
    assert body["unusual_sensors"]


def test_t07_batch_10000_rows():
    """Т-7. CSV на 10 000 строк: риск рассчитан для всех строк."""
    files = {"file": ("ai4i2020.csv", config.DATA_PATH.read_bytes())}
    body = client.post("/predict/batch", files=files).json()

    assert body["rows"] == 10000
    assert sum(body["risk_counts"].values()) == 10000


def test_t08_dashboard_data():
    """Т-8. Дашборд: станки с уровнем риска, графики датчиков открываются."""
    fleet = client.get("/fleet").json()
    first = fleet["machines"][0]["machine_id"]
    readings = client.get(f"/fleet/{first}/readings").json()

    assert fleet["total"] == 20
    assert all(m["risk"] in ("low", "medium", "high") for m in fleet["machines"])
    assert len(readings) == 144


def test_t09_history_saved():
    """Т-9. Несколько прогнозов: история показывает дату, показания и риск."""
    client.post("/predict", json={**NORMAL, "machine_id": "Станок-03"})
    client.post("/predict", json={**WORN, "machine_id": "Станок-03"})
    items = client.get("/history", params={"machine_id": "Станок-03"}).json()

    assert len(items) == 2
    assert {"created_at", "torque_nm", "tool_wear_min", "risk"} <= set(items[0])


def test_t10_wrong_form_input():
    """Т-10. Неверный ввод (пустое поле, отрицательные обороты): сообщение, без сбоя."""
    bad = {**NORMAL, "rpm": -5}
    del bad["torque_nm"]
    response = client.post("/predict", json=bad)

    assert response.status_code == 422
    assert "Скорость вращения: значение должно быть больше 0." in response.json()["detail"]
    assert client.get("/health").json()["status"] == "ok"


def test_t11_russian_by_default():
    """Т-11. Все тексты на русском: ответы сервера по умолчанию на русском."""
    body = client.post("/predict", json=WORN).json()
    error = client.post("/predict", json={**NORMAL, "rpm": "abc"}).json()

    assert body["risk_ru"] == "Высокий риск"
    assert error["detail"] == ["Скорость вращения: нужно ввести число."]


def test_t12_history_survives_restart():
    """Т-12. Перезапуск: история и модель сохраняются."""
    client.post("/predict", json={**NORMAL, "machine_id": "Станок-07"})
    # A new Python process stands for the restarted server
    code = (
        "from app import config; config.DB_PATH = __import__('pathlib').Path(r'%s');"
        "from app.db import get_history; from app.ml.predict import load_model;"
        "load_model(); print(len(get_history('Станок-07')))" % config.DB_PATH
    )
    out = subprocess.run([sys.executable, "-c", code], capture_output=True, text=True, check=True)

    assert out.stdout.strip() == "1"


def test_t13_filter_by_risk():
    """Т-13. Фильтр по уровню риска работает."""
    high = client.get("/fleet", params={"risk": "high"}).json()["machines"]
    low = client.get("/fleet", params={"risk": "low"}).json()["machines"]

    assert high and all(m["risk"] == "high" for m in high)
    assert low and all(m["risk"] == "low" for m in low)
