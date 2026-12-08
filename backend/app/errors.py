"""Clear error messages in Russian (НФТ-8)."""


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
        super().__init__("Модель не найдена или повреждена. Переобучите модель в разделе «Администрирование».")


FIELD_NAMES_RU = {
    "machine_id": "Станок",
    "type": "Тип продукции",
    "air_temp_k": "Температура воздуха",
    "process_temp_k": "Температура процесса",
    "rpm": "Скорость вращения",
    "torque_nm": "Крутящий момент",
    "tool_wear_min": "Износ инструмента",
    "risk": "Уровень риска",
}


def explain_validation_error(error: dict) -> str:
    """Turn one Pydantic error into a short Russian sentence (Т-10)."""
    field = FIELD_NAMES_RU.get(str(error["loc"][-1]), str(error["loc"][-1]))
    kind = error["type"]
    # The limit that was broken, e.g. {"gt": 0} -> 0
    ctx = error.get("ctx") or {}
    bound = next(iter(ctx.values()), None)
    if isinstance(bound, float) and bound.is_integer():
        bound = int(bound)

    if kind == "missing":
        return f"{field}: значение не указано."
    if kind == "literal_error":
        allowed = str(ctx.get("expected", "")).replace("'", "").replace(" or ", " или ")
        return f"{field}: допустимые значения {allowed}."
    if kind == "greater_than":
        return f"{field}: значение должно быть больше {bound}."
    if kind == "greater_than_equal":
        return f"{field}: значение должно быть не меньше {bound}."
    if kind == "less_than":
        return f"{field}: значение должно быть меньше {bound}."
    if kind == "less_than_equal":
        return f"{field}: значение должно быть не больше {bound}."
    if kind in ("float_parsing", "float_type"):
        return f"{field}: нужно ввести число."
    return f"{field}: неверное значение."
