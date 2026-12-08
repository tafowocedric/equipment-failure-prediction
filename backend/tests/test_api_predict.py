from fastapi.testclient import TestClient

from app.main import app
from tests.test_predict import NORMAL, WORN, needs_model

client = TestClient(app)


@needs_model
def test_predict_normal_machine():
    response = client.post("/predict", json={**NORMAL, "machine_id": "Станок-01"})

    assert response.status_code == 200
    assert response.json()["risk_ru"] == "Низкий риск"


@needs_model
def test_predict_worn_machine():
    response = client.post("/predict", json=WORN)

    assert response.status_code == 200
    assert response.json()["risk_ru"] == "Высокий риск"


def test_wrong_input_gives_russian_messages():
    # Т-10: negative rpm, empty field, wrong type -> clear errors, no crash
    bad = {**NORMAL, "rpm": -5, "type": "X"}
    del bad["torque_nm"]
    response = client.post("/predict", json=bad)

    assert response.status_code == 422
    messages = response.json()["detail"]
    assert "Скорость вращения: значение должно быть больше 0." in messages
    assert "Крутящий момент: значение не указано." in messages
    assert "Тип продукции: допустимые значения L, M или H." in messages


def test_text_instead_of_number():
    response = client.post("/predict", json={**NORMAL, "rpm": "abc"})

    assert response.json()["detail"] == ["Скорость вращения: нужно ввести число."]
