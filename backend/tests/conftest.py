import pytest

from app import config


@pytest.fixture(autouse=True)
def temp_database(monkeypatch, tmp_path):
    # Every test gets its own empty database, the real history is never touched
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "test.db")
