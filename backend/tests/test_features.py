import math

import pandas as pd

from app.ml.features import ENGINEERED, INPUT_COLUMNS, add_features


def test_add_features_values():
    row = pd.DataFrame([
        {
            "type": "M",
            "air_temp_k": 300.0,
            "process_temp_k": 310.0,
            "rpm": 1500,
            "torque_nm": 40.0,
            "tool_wear_min": 100
        }
    ])

    out = add_features(row).iloc[0]
    assert out["temp_diff_k"] == 10.0
    assert math.isclose(out["power_w"], 40.0 * 1500 * 2 * math.pi / 60)
    assert out["wear_x_torque"] == 4000.0


def test_add_features_keeps_input_unchanged():
    row = pd.DataFrame([dict.fromkeys(INPUT_COLUMNS, 1)])
    add_features(row)
    assert not set(ENGINEERED) & set(row.columns)
