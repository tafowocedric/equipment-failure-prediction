"""Small client for the backend API. Every error becomes a short Russian message."""
import os

import requests

API_URL = os.getenv("API_URL", "http://127.0.0.1:8000")
TIMEOUT = 60


class ApiError(Exception):
    """Message is ready to show to the user (one text or a list of texts)."""

    def __init__(self, message: str | list[str]):
        super().__init__(message)
        self.messages = message if isinstance(message, list) else [message]


def request(method: str, path: str, **kwargs):
    try:
        response = requests.request(method, API_URL + path, timeout=TIMEOUT, **kwargs)
    except requests.ConnectionError:
        raise ApiError("Сервер недоступен. Запустите backend (run.bat) и обновите страницу.")
    except requests.Timeout:
        raise ApiError("Сервер не ответил вовремя. Попробуйте ещё раз.")

    if response.ok:
        return response
    try:
        detail = response.json()["detail"]
    except (ValueError, KeyError):
        detail = f"Ошибка сервера ({response.status_code})."
    raise ApiError(detail)


def get(path: str, **params):
    return request("GET", path, params=params).json()


def post(path: str, **kwargs):
    return request("POST", path, **kwargs).json()
