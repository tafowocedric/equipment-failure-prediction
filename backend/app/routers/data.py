"""Data page: check an uploaded file and show its summary (ФТ-1, ФТ-2, ФТ-3)."""
from fastapi import APIRouter, UploadFile

from app import config
from app.data.summary import summarize
from app.data.validation import validate_csv
from app.errors import NotFoundError
from app.i18n import tr

router = APIRouter(prefix="/data", tags=["Данные"])


@router.post("/validate")
async def validate(file: UploadFile):
    # Bad files raise a list of messages; good files get a summary
    data = validate_csv(file.filename or "", await file.read())
    return {"valid": True, "summary": summarize(data)}


@router.get("/summary")
def training_data_summary():
    """Summary of the dataset the current model is trained on."""
    if not config.DATA_PATH.exists():
        raise NotFoundError(tr("data_file_not_found"))
    data = validate_csv(config.DATA_PATH.name, config.DATA_PATH.read_bytes())
    return summarize(data)
