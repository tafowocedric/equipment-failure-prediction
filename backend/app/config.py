"""Settings in one place: paths, risk levels, limits, admin password."""
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_PATH = Path(os.getenv("DATA_PATH", BASE_DIR / "data" / "ai4i2020.csv"))
MODELS_DIR = BASE_DIR / "models"
MODEL_PATH = MODELS_DIR / "best_model.joblib"
MODEL_INFO_PATH = MODELS_DIR / "model_info.json"
DB_PATH = BASE_DIR / "storage" / "app.db"

# Risk levels from the ТЗ (ФТ-13): low < 30%, medium 30–70%, high > 70%
RISK_LOW = 0.30
RISK_HIGH = 0.70

# Training settings, same as the research notebook
SEED = 42
TEST_SIZE = 0.2
RECALL_TARGET = 0.80

# Fleet simulation: rows are split between machines in UDI order
FLEET_SIZE = 20
READING_INTERVAL_MIN = 10

MAX_UPLOAD_MB = 50
# Set ADMIN_PASSWORD before the demo; the default is only for local testing
ADMIN_PASSWORD = os.getenv("ADMIN_PASSWORD", "admin123")
