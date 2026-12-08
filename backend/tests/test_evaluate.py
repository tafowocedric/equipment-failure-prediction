import numpy as np

from app.ml.evaluate import choose_threshold, metrics_at


def test_metrics_at_counts_errors():
    y = np.array([0, 0, 1, 1])
    proba = np.array([0.1, 0.8, 0.9, 0.2])

    m = metrics_at(y, proba, 0.5)
    assert m["confusion"] == {"tn": 1, "fp": 1, "fn": 1, "tp": 1}
    assert m["recall"] == 0.5


def test_choose_threshold_keeps_recall():
    y = np.array([0, 0, 0, 1, 1, 1, 1, 1])
    proba = np.array([0.1, 0.2, 0.6, 0.3, 0.7, 0.8, 0.9, 0.95])

    t = choose_threshold(y, proba)
    recall = ((proba >= t) & (y == 1)).sum() / y.sum()
    assert recall >= 0.8
