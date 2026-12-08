"""Feature engineering shared by training and prediction."""
import numpy as np
import pandas as pd

# Original CSV names -> short names (LightGBM rejects brackets in names)
RENAME = {
    "UDI": "udi",
    "Product ID": "product_id",
    "Type": "type",
    "Air temperature [K]": "air_temp_k",
    "Process temperature [K]": "process_temp_k",
    "Rotational speed [rpm]": "rpm",
    "Torque [Nm]": "torque_nm",
    "Tool wear [min]": "tool_wear_min",
    "Machine failure": "failure",
    "TWF": "twf",
    "HDF": "hdf",
    "PWF": "pwf",
    "OSF": "osf",
    "RNF": "rnf",
}

TARGET = "failure"
FAILURE_MODES = ["twf", "hdf", "pwf", "osf", "rnf"]
SENSORS = ["air_temp_k", "process_temp_k", "rpm", "torque_nm", "tool_wear_min"]
INPUT_COLUMNS = ["type"] + SENSORS
ENGINEERED = ["temp_diff_k", "power_w", "wear_x_torque"]
NUMERIC = SENSORS + ENGINEERED
CATEGORICAL = ["type"]
PRODUCT_TYPES = ["L", "M", "H"]

FEATURE_NAMES_RU = {
    "air_temp_k": "Температура воздуха",
    "process_temp_k": "Температура процесса",
    "rpm": "Скорость вращения",
    "torque_nm": "Крутящий момент",
    "tool_wear_min": "Износ инструмента",
    "temp_diff_k": "Разница температур",
    "power_w": "Мощность",
    "wear_x_torque": "Износ × момент",
}


def add_features(X: pd.DataFrame) -> pd.DataFrame:
    """Add temperature difference, mechanical power and wear × torque."""
    X = X.copy()
    X["temp_diff_k"] = X["process_temp_k"] - X["air_temp_k"]
    X["power_w"] = X["torque_nm"] * X["rpm"] * 2 * np.pi / 60
    X["wear_x_torque"] = X["tool_wear_min"] * X["torque_nm"]
    return X

