"""Run the acceptance tests Т-1..Т-13 and measure timings, save both to results/.

Run from the backend folder: python -m scripts.run_acceptance
Browser checks (Т-8, Т-11, Т-13 on screen) are read from results/manual_checks.json.
"""
import json
import platform
import statistics
import subprocess
import sys
import tempfile
import time
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path

from fastapi.testclient import TestClient

from app import config

RESULTS = Path(__file__).resolve().parents[1] / "results"
NORMAL = {"type": "M", "air_temp_k": 300.0, "process_temp_k": 310.0, "rpm": 1500, "torque_nm": 40.0, "tool_wear_min": 100}


def run_tests() -> list[dict]:
    # pytest writes a junit xml file; each test docstring is its description
    report = Path(tempfile.mkdtemp()) / "report.xml"
    subprocess.run([sys.executable, "-m", "pytest", "-q", "tests/test_acceptance.py", f"--junitxml={report}"])
    from tests import test_acceptance

    results = []
    for case in ET.parse(report).getroot().iter("testcase"):
        failure = case.find("failure")
        doc = getattr(test_acceptance, case.get("name")).__doc__.strip()
        results.append({
            "test": doc.split(".")[0],
            "description": doc.split(". ", 1)[1],
            "passed": failure is None and case.find("skipped") is None,
            "error": failure.get("message") if failure is not None else None,
            "seconds": round(float(case.get("time")), 2),
        })
    return results


def cpu_name() -> str:
    cpuinfo = Path("/proc/cpuinfo")
    if cpuinfo.exists():
        for line in cpuinfo.read_text().splitlines():
            if line.startswith("model name"):
                return line.split(":", 1)[1].strip()
    return platform.processor() or platform.machine()


def ru(value: float) -> str:
    # Russian decimal comma: 16.0 -> 16,0
    return str(value).replace(".", ",")


def measure_timings() -> dict:
    # Everything goes to temporary files: the real history and model are not touched
    tmp = Path(tempfile.mkdtemp())
    config.DB_PATH = tmp / "timings.db"
    from app.main import app
    from app.data.fleet import build_fleet
    from app.ml import train

    client = TestClient(app)
    client.post("/predict", json=NORMAL)
    single = []
    for _ in range(50):
        start = time.perf_counter()
        client.post("/predict", json=NORMAL)
        single.append(time.perf_counter() - start)

    start = time.perf_counter()
    response = client.post("/predict/batch", files={"file": ("ai4i2020.csv", config.DATA_PATH.read_bytes())})
    batch = time.perf_counter() - start
    assert response.json()["rows"] == 10000

    build_fleet.cache_clear()
    start = time.perf_counter()
    assert client.get("/fleet").json()["total"] == config.FLEET_SIZE
    fleet_first = time.perf_counter() - start

    config.MODELS_DIR, config.MODEL_PATH, config.MODEL_INFO_PATH = tmp, tmp / "m.joblib", tmp / "m.json"
    start = time.perf_counter()
    train.train()
    training = time.perf_counter() - start

    return {
        "single_prediction_ms": {"median": round(statistics.median(single) * 1000, 1), "max": round(max(single) * 1000, 1), "runs": 50, "target_ms": 1000},
        "batch_10000_rows_s": {"value": round(batch, 2), "target_s": 30},
        "fleet_first_load_s": {"value": round(fleet_first, 2), "note": "сервер строит парк станков и считает риск для 10 000 показаний"},
        "training_s": {"value": round(training, 1), "target_s": 600, "note": "3 модели, 5-кратная кросс-валидация для порога и обучение"},
        "machine": {"python": platform.python_version(), "system": platform.platform(), "processor": cpu_name()},
        "measured_at": datetime.now().isoformat(timespec="seconds"),
    }


def write_report(tests: list[dict], manual: list[dict], timings: dict) -> str:
    passed = sum(t["passed"] for t in tests)
    lines = [
        "# Результаты приёмочных испытаний",
        "",
        f"Дата: {timings['measured_at'][:10]}. Автоматические тесты: {passed} из {len(tests)} пройдено.",
        "",
        "## Автоматические тесты (pytest, tests/test_acceptance.py)",
        "",
    ]
    for t in tests:
        status = "пройден" if t["passed"] else f"не пройден: {t['error']}"
        lines.append(f"- {t['test']}. {t['description']} Результат: {status} ({ru(t['seconds'])} с).")
    if manual:
        lines += ["", "## Проверка в браузере", ""]
        lines += [f"- {m['test']}. {m['check']} Результат: {m['result']}." for m in manual]
    single, batch = timings["single_prediction_ms"], timings["batch_10000_rows_s"]
    lines += [
        "",
        "## Время работы",
        "",
        f"- Один прогноз: медиана {ru(single['median'])} мс, максимум {ru(single['max'])} мс из {single['runs']} запусков (норма 1 с).",
        f"- Пакет из 10 000 строк: {ru(batch['value'])} с (норма 30 с).",
        f"- Первая загрузка парка станков на сервере: {ru(timings['fleet_first_load_s']['value'])} с.",
        f"- Обучение трёх моделей: {ru(timings['training_s']['value'])} с (норма 10 мин).",
        f"- Компьютер: {timings['machine']['processor']}, Python {timings['machine']['python']}, {timings['machine']['system']}.",
    ]
    return "\n".join(lines) + "\n"


def main():
    RESULTS.mkdir(exist_ok=True)
    tests = run_tests()
    timings = measure_timings()
    manual_file = RESULTS / "manual_checks.json"
    manual = json.loads(manual_file.read_text()) if manual_file.exists() else []

    (RESULTS / "acceptance_tests.json").write_text(json.dumps(tests, indent=2, ensure_ascii=False))
    (RESULTS / "timings.json").write_text(json.dumps(timings, indent=2, ensure_ascii=False))
    (RESULTS / "acceptance_results.md").write_text(write_report(tests, manual, timings))
    print(f"Passed {sum(t['passed'] for t in tests)} of {len(tests)}, results in {RESULTS}")


if __name__ == "__main__":
    main()
