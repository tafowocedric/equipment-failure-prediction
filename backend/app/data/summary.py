"""Dataset summary: rows, failures, sensor stats (ФТ-3)."""
import pandas as pd

from app.ml.features import FAILURE_MODES, PRODUCT_TYPES, SENSORS, TARGET


def summarize(df: pd.DataFrame) -> dict:
    """Failure numbers appear only if the file has the target column."""
    summary = {
        "rows": len(df),
        "type_counts": {t: int((df["type"] == t).sum()) for t in PRODUCT_TYPES},
        "sensors": {
            name: {
                "min": round(float(df[name].min()), 2),
                "max": round(float(df[name].max()), 2),
                "mean": round(float(df[name].mean()), 2),
                "std": round(float(df[name].std()), 2),
            }
            for name in SENSORS
        },
    }

    if TARGET in df:
        failures = int(pd.to_numeric(df[TARGET], errors="coerce").sum())
        summary["failures"] = failures
        summary["failure_share"] = round(failures / len(df), 4)
    modes = [m for m in FAILURE_MODES if m in df]
    if modes:
        summary["failure_modes"] = {m.upper(): int(pd.to_numeric(df[m], errors="coerce").sum()) for m in modes}
    return summary
