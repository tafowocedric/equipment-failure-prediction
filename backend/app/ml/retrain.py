"""Retrain the model, optionally on a newly uploaded file (ФТ-24)."""
import shutil
import tempfile
from pathlib import Path

from app import config
from app.data.fleet import build_fleet
from app.data.validation import validate_csv
from app.errors import DataValidationError
from app.ml.features import TARGET
from app.ml.predict import load_model
from app.ml.train import train

MIN_FAILURES = 20


def check_training_file(filename: str, content: bytes) -> None:
    # Training needs the failure column with 0/1 and enough failures for cross-validation
    data = validate_csv(filename, content)
    if TARGET not in data:
        raise DataValidationError(["Для обучения нужен столбец «Machine failure» (0 или 1)."])
    if not data[TARGET].isin([0, 1]).all():
        raise DataValidationError(["Столбец «Machine failure» должен содержать только 0 и 1."])
    if data[TARGET].sum() < MIN_FAILURES:
        raise DataValidationError([f"Слишком мало отказов для обучения, нужно не меньше {MIN_FAILURES}."])


def retrain(filename: str | None = None, content: bytes | None = None) -> dict:
    """Train on the uploaded file (or the current dataset). The old data is replaced only on success."""
    if content is None:
        info = train(config.DATA_PATH)
    else:
        check_training_file(filename or "", content)
        with tempfile.TemporaryDirectory() as folder:
            new_data = Path(folder) / "new_data.csv"
            new_data.write_bytes(content)
            info = train(new_data)
            config.DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(new_data, config.DATA_PATH)

    # Drop cached model and fleet so the next request uses the new ones
    load_model.cache_clear()
    build_fleet.cache_clear()
    return info
