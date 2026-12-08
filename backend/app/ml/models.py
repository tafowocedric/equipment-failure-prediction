"""The three candidate models, each a full pipeline from raw inputs to probability."""
import lightgbm as lgb
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import FunctionTransformer, OneHotEncoder, StandardScaler

from app.config import SEED
from app.ml.features import CATEGORICAL, NUMERIC, PRODUCT_TYPES, add_features


def make_pipeline(classifier, scale: bool) -> Pipeline:
    # Features -> encode Type (and scale numbers if needed) -> classifier
    encoder = OneHotEncoder(categories=[PRODUCT_TYPES], handle_unknown="ignore")
    prep = ColumnTransformer(
        [
            ("num", StandardScaler() if scale else "passthrough", NUMERIC),
            ("cat", encoder, CATEGORICAL),
        ],
        verbose_feature_names_out=False,
    )

    return Pipeline([
        ("features", FunctionTransformer(add_features)),
        ("prep", prep),
        ("clf", classifier),
    ])


def build_models(pos_weight: float) -> dict[str, Pipeline]:
    """Class weights handle the imbalance (ФТ-7); pos_weight = normal / failure count."""
    logreg = LogisticRegression(
        class_weight="balanced",
        max_iter=2000,
        random_state=SEED
    )

    forest = RandomForestClassifier(
        n_estimators=300,
        min_samples_leaf=2,
        class_weight="balanced",
        n_jobs=-1,
        random_state=SEED,
    )

    boosting = lgb.LGBMClassifier(
        n_estimators=400,
        learning_rate=0.05,
        num_leaves=31,
        scale_pos_weight=pos_weight,
        subsample=0.8,
        subsample_freq=1,
        colsample_bytree=0.8,
        random_state=SEED,
        verbose=-1,
    )

    return {
        "Логистическая регрессия": make_pipeline(logreg, scale=True),
        "Случайный лес": make_pipeline(forest, scale=False),
        "LightGBM": make_pipeline(boosting, scale=False),
    }
