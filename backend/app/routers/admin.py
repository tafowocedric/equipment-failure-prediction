"""Admin functions behind a password: upload data and retrain (ФТ-24, НФТ-14)."""
import secrets

from fastapi import APIRouter, Header, UploadFile

from app import config
from app.errors import AppError
from app.i18n import tr
from app.ml.retrain import retrain

router = APIRouter(prefix="/admin", tags=["Администрирование"])


class WrongPasswordError(AppError):
    status_code = 401

    def __init__(self):
        super().__init__(tr("wrong_password"))


def check_password(password: str | None) -> None:
    # compare_digest takes the same time for any wrong password
    if not password or not secrets.compare_digest(password, config.ADMIN_PASSWORD):
        raise WrongPasswordError()


@router.post("/login")
def login(x_admin_password: str | None = Header(None)):
    check_password(x_admin_password)
    return {"ok": True}


@router.post("/retrain")
async def retrain_model(file: UploadFile | None = None, x_admin_password: str | None = Header(None)):
    """Without a file the model is retrained on the current dataset."""
    check_password(x_admin_password)
    content = await file.read() if file else None
    info = retrain(file.filename if file else None, content)

    return {
        "model_name": info["model_name"],
        "metrics": info["metrics"],
        "trained_at": info["trained_at"],
    }
