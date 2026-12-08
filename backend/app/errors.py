"""Clear error messages in Russian (НФТ-8)."""


class AppError(Exception):
    """Base error: the message is shown to the user as it is."""

    status_code = 400

    def __init__(self, message: str):
        super().__init__(message)
        self.message = message


class ModelNotReadyError(AppError):
    # Model file missing or damaged (НФТ-10)
    status_code = 503

    def __init__(self):
        super().__init__("Модель не найдена или повреждена. Переобучите модель в разделе «Администрирование».")
