"""Check an uploaded CSV: columns, types, impossible values (ФТ-1, ФТ-2, НФТ-15)."""
import io

import pandas as pd
from pydantic import ValidationError

from app import config
from app.errors import DataValidationError, explain_validation_error
from app.ml.features import FAILURE_MODES, INPUT_COLUMNS, RENAME, TARGET
from app.schemas import Reading

MAX_MESSAGES = 20
ID_COLUMNS = ["machine_id", "udi", "product_id"]
# Label columns are kept for the summary only, they are never model inputs
LABEL_COLUMNS = [TARGET] + FAILURE_MODES


def read_csv(filename: str, content: bytes) -> pd.DataFrame:
    """Read the file and rename original AI4I columns to short names."""
    if not filename.lower().endswith(".csv"):
        raise DataValidationError(["Нужен файл в формате CSV."])
    if len(content) > config.MAX_UPLOAD_MB * 1024 * 1024:
        raise DataValidationError([f"Файл больше {config.MAX_UPLOAD_MB} МБ."])

    try:
        df = pd.read_csv(io.BytesIO(content), encoding="utf-8-sig")
    except Exception:
        raise DataValidationError(["Не удалось прочитать файл. Проверьте, что это CSV с запятыми."])

    if df.empty:
        raise DataValidationError(["Файл не содержит данных."])
    return df.rename(columns=RENAME)


def check_rows(df: pd.DataFrame) -> list[str]:
    # Each row goes through the same rules as the manual form (schemas.Reading)
    problems = []
    for number, record in enumerate(df[INPUT_COLUMNS].to_dict("records"), start=2):
        values = {k: v for k, v in record.items() if pd.notna(v)}
        try:
            Reading(**values)
        except ValidationError as exc:
            problems += [f"Строка {number}: {explain_validation_error(e)}" for e in exc.errors()]
        if len(problems) >= MAX_MESSAGES:
            problems.append("Показаны первые ошибки, исправьте их и загрузите файл снова.")
            break
    return problems


def validate_csv(filename: str, content: bytes) -> pd.DataFrame:
    """Return a clean table with id and input columns, or raise a list of Russian messages."""
    df = read_csv(filename, content)

    missing = [c for c in INPUT_COLUMNS if c not in df.columns]
    if missing:
        raise DataValidationError([f"Нет обязательных столбцов: {', '.join(missing)}."])

    problems = check_rows(df)
    if problems:
        raise DataValidationError(problems)

    ids = [c for c in ID_COLUMNS if c in df.columns]
    labels = [c for c in LABEL_COLUMNS if c in df.columns]
    return df[ids + INPUT_COLUMNS + labels]
