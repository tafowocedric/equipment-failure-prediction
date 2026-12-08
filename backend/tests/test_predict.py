import time

import pytest

from app import config
from app.errors import ModelNotReadyError
from app.ml import predict

NORMAL = {
    "type": "M",
    "air_temp_k": 300.0,
    "process_temp_k": 310.0,
    "rpm": 1500,
    "torque_nm": 40.0,
    "tool_wear_min": 100,
}
WORN = {
    "type": "L",
    "air_temp_k": 302.0,
    "process_temp_k": 311.0,
    "rpm": 1300,
    "torque_nm": 65.0,
    "tool_wear_min": 225,
}

needs_model = pytest.mark.skipif(not config.MODEL_PATH.exists(), reason="run python -m app.ml.train first")


def test_risk_levels():
    assert predict.risk_level(0.10) == "low"
    assert predict.risk_level(0.30) == "medium"
    assert predict.risk_level(0.70) == "medium"
    assert predict.risk_level(0.71) == "high"


@needs_model
def test_normal_reading_is_low_risk_and_fast():
    # Т-5: normal readings -> low risk in under 1 second
    predict.load_model()
    start = time.perf_counter()
    result = predict.predict_one(NORMAL)

    assert time.perf_counter() - start < 1
    assert result["risk"] == "low"
    assert result["warning"] is None


@needs_model
def test_worn_reading_is_high_risk_with_warning():
    # Т-6: high tool wear and torque -> high risk, warning, unusual sensors
    result = predict.predict_one(WORN)

    assert result["risk"] == "high"
    assert result["warning"]
    assert len(result["unusual_sensors"]) == 3


def test_missing_model_gives_clear_error(monkeypatch, tmp_path):
    monkeypatch.setattr(config, "MODEL_PATH", tmp_path / "missing.joblib")
    predict.load_model.cache_clear()

    with pytest.raises(ModelNotReadyError):
        predict.predict_one(NORMAL)
    predict.load_model.cache_clear()
