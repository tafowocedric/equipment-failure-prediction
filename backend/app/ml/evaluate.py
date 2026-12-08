"""Metrics, threshold choice and feature importance."""
import numpy as np
import pandas as pd
from sklearn.metrics import confusion_matrix, f1_score, precision_score, recall_score, roc_auc_score
from sklearn.pipeline import Pipeline

from app.config import RECALL_TARGET


def metrics_at(y_true, proba, threshold: float) -> dict:
    """Precision, recall, F1, ROC-AUC and confusion matrix at one threshold (ФТ-8)."""
    pred = (proba >= threshold).astype(int)
    tn, fp, fn, tp = confusion_matrix(y_true, pred, labels=[0, 1]).ravel()

    return {
        "threshold": round(float(threshold), 2),
        "precision": round(precision_score(y_true, pred, zero_division=0), 4),
        "recall": round(recall_score(y_true, pred), 4),
        "f1": round(f1_score(y_true, pred), 4),
        "roc_auc": round(roc_auc_score(y_true, proba), 4),
        "confusion": {"tn": int(tn), "fp": int(fp), "fn": int(fn), "tp": int(tp)},
    }


def choose_threshold(y_true, proba) -> float:
    """Best F1 among thresholds that keep recall at or above the target."""
    best_t, best_f1 = 0.5, -1.0
    for t in np.arange(0.05, 0.96, 0.01):
        pred = (proba >= t).astype(int)
        if recall_score(y_true, pred) < RECALL_TARGET:
            continue
        f1 = f1_score(y_true, pred)
        if f1 > best_f1:
            best_t, best_f1 = round(float(t), 2), f1
    return best_t


def feature_importance(model: Pipeline) -> list[dict]:
    """Share of importance per feature (ФТ-10); |coefficient| for logistic regression."""
    names = model.named_steps["prep"].get_feature_names_out()
    clf = model.named_steps["clf"]
    raw = clf.feature_importances_ if hasattr(clf, "feature_importances_") else np.abs(clf.coef_[0])

    table = pd.DataFrame({"feature": names, "importance": raw.astype(float)})
    table["share"] = (table["importance"] / table["importance"].sum()).round(4)
    return table.sort_values("share", ascending=False)[["feature", "share"]].to_dict("records")
