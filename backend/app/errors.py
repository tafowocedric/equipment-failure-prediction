"""Clear error messages in the request language, Russian by default (НФТ-8)."""
from app.i18n import has, tr


class AppError(Exception):
    """Base error: the message is shown to the user as it is."""

    status_code = 400

    def __init__(self, message: str | list[str]):
        super().__init__(message)
        self.message = message


class NotFoundError(AppError):
    status_code = 404


class DataValidationError(AppError):
    # Uploaded file has the wrong format or bad values; message is a list of problems
    status_code = 422


class ModelNotReadyError(AppError):
    # Model file missing or damaged (НФТ-10)
    status_code = 503

    def __init__(self):
        super().__init__(tr("model_not_ready"))


VALIDATION_KEYS = {
    "missing": "value_missing",
    "greater_than": "value_gt",
    "greater_than_equal": "value_ge",
    "less_than": "value_lt",
    "less_than_equal": "value_le",
    "float_parsing": "value_number",
    "float_type": "value_number",
}


def explain_validation_error(error: dict) -> str:
    """Turn one Pydantic error into a short sentence in the request language (Т-10)."""
    name = str(error["loc"][-1])
    field = tr(f"field.{name}") if has(f"field.{name}") else name
    kind = error["type"]
    # The limit that was broken, e.g. {"gt": 0} -> 0
    ctx = error.get("ctx") or {}
    bound = next(iter(ctx.values()), None)
    if isinstance(bound, float) and bound.is_integer():
        bound = int(bound)
    if kind == "literal_error":
        allowed = str(ctx.get("expected", "")).replace("'", "").replace(" or ", f" {tr('or')} ")
        return tr("value_allowed", field=field, allowed=allowed)
    return tr(VALIDATION_KEYS.get(kind, "value_wrong"), field=field, bound=bound)
