"""Train 3 models, pick the best, save model and metrics.

Run from the backend folder: python -m app.ml.train
"""
import json
import time
from datetime import datetime
from pathlib import Path

import joblib
import pandas as pd
from sklearn.model_selection import StratifiedKFold, cross_val_predict, train_test_split

from app import config
from app.ml.evaluate import choose_threshold, feature_importance, metrics_at
from app.ml.features import INPUT_COLUMNS, NUMERIC, RENAME, TARGET, add_features
from app.ml.models import build_models


def load_dataset(path: Path) -> tuple[pd.DataFrame, pd.Series]:
    df = pd.read_csv(path).rename(columns=RENAME)
    return df[INPUT_COLUMNS], df[TARGET]


def compare_models(X_train, X_test, y_train, y_test) -> tuple[list[dict], dict]:
    # Threshold comes from out-of-fold predictions on train only; test is used once (НФТ-7)
    pos_weight = float((y_train == 0).sum() / (y_train == 1).sum())
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=config.SEED)
    results, fitted = [], {}

    for name, model in build_models(pos_weight).items():
        oof = cross_val_predict(model, X_train, y_train, cv=cv, method="predict_proba")[:, 1]
        threshold = choose_threshold(y_train, oof)

        start = time.perf_counter()
        model.fit(X_train, y_train)
        train_seconds = round(time.perf_counter() - start, 3)

        proba = model.predict_proba(X_test)[:, 1]
        results.append({
            "model": name,
            "train_seconds": train_seconds,
            "tuned": metrics_at(y_test, proba, threshold),
            "at_high_risk": metrics_at(y_test, proba, config.RISK_HIGH),
        })
        fitted[name] = model
    return results, fitted


def normal_reference(X_train, y_train) -> dict:
    # Mean and std of healthy machines, used to find unusual sensor values (ФТ-20)
    normal = add_features(X_train[y_train == 0])
    return {c: {"mean": float(normal[c].mean()), "std": float(normal[c].std())} for c in NUMERIC}


def train(data_path: Path = config.DATA_PATH) -> dict:
    X, y = load_dataset(data_path)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=config.TEST_SIZE, stratify=y, random_state=config.SEED
    )
    results, fitted = compare_models(X_train, X_test, y_train, y_test)

    # "Высокий риск" (> 70%) means failure expected, so models are judged at that cut-off.
    # The tuned threshold stays in the comparison to show it gives no extra gain.
    best = max(results, key=lambda r: r["at_high_risk"]["f1"])
    model = fitted[best["model"]]
    info = {
        "model_name": best["model"],
        "threshold": config.RISK_HIGH,
        "metrics": best["at_high_risk"],
        "comparison": results,
        "feature_importance": feature_importance(model),
        "normal_reference": normal_reference(X_train, y_train),
        "rows": {"train": len(X_train), "test": len(X_test)},
        "trained_at": datetime.now().isoformat(timespec="seconds"),
    }

    config.MODELS_DIR.mkdir(parents=True, exist_ok=True)
    joblib.dump(model, config.MODEL_PATH)
    config.MODEL_INFO_PATH.write_text(json.dumps(info, indent=2, ensure_ascii=False))
    return info


if __name__ == "__main__":
    info = train()
    for r in info["comparison"]:
        t = r["at_high_risk"]
        print(f"{r['model']:25s} thr={t['threshold']:.2f} P={t['precision']:.3f} R={t['recall']:.3f} F1={t['f1']:.3f} AUC={t['roc_auc']:.3f}")
    print("Best:", info["model_name"], "saved to", config.MODEL_PATH)
