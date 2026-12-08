"""Language of the current request (Russian by default) and translated messages."""
from contextvars import ContextVar

from app.messages import MESSAGES

LANGUAGES = ("ru", "en")
# Set once per request by the middleware in main.py, read anywhere with tr()
LANGUAGE: ContextVar[str] = ContextVar("language", default="ru")


def pick_language(lang: str | None, accept_language: str | None) -> str:
    """The lang query parameter wins (download links), then the Accept-Language header."""
    if lang in LANGUAGES:
        return lang
    if accept_language and accept_language.strip().lower().startswith("en"):
        return "en"
    return "ru"


def tr(key: str, **values) -> str:
    """Message in the current language, with {placeholders} filled in."""
    return MESSAGES[key][LANGUAGE.get()].format(**values)


def has(key: str) -> bool:
    return key in MESSAGES
