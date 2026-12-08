import time

import pytest
from fastapi.testclient import TestClient

from app import config
from app.main import app
from tests.test_predict import needs_model

client = TestClient(app)
HEADER = "Type,Air temperature [K],Process temperature [K],Rotational speed [rpm],Torque [Nm],Tool wear [min]\n"


def upload(text: str, name: str = "data.csv"):
    return client.post("/predict/batch", files={"file": (name, text.encode())})


@needs_model
@pytest.mark.skipif(not config.DATA_PATH.exists(), reason="dataset not in backend/data/")
def test_full_dataset_in_time():
    # Т-7 and НФТ-2: 10 000 rows, all get a risk, within 30 seconds
    start = time.perf_counter()
    response = client.post("/predict/batch", files={"file": ("ai4i2020.csv", config.DATA_PATH.read_bytes())})
    seconds = time.perf_counter() - start

    body = response.json()
    assert response.status_code == 200
    assert body["rows"] == 10000
    assert sum(body["risk_counts"].values()) == 10000
    assert seconds < 30


def test_file_with_errors_gives_messages():
    # Т-2: empty value and negative rpm -> clear messages with row numbers
    text = HEADER + "M,300,310,1500,40,100\nL,301,,1400,45,50\nH,299,309,-10,30,20\n"
    response = upload(text)

    assert response.status_code == 422
    assert response.json()["detail"] == [
        "Строка 3: Температура процесса: значение не указано.",
        "Строка 4: Скорость вращения: значение должно быть больше 0.",
    ]


def test_missing_columns():
    response = upload("Type,rpm\nM,1500\n")

    assert response.status_code == 422
    assert "Нет обязательных столбцов" in response.json()["detail"][0]


def test_not_a_csv():
    response = upload("hello", name="data.xlsx")

    assert response.json()["detail"] == ["Нужен файл в формате CSV."]


def test_app_keeps_working_after_bad_file():
    upload("garbage")

    assert client.get("/health").status_code == 200
