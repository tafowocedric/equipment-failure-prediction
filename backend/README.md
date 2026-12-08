# Backend

FastAPI service with all the logic of the equipment failure prediction system:
data checks, model training, prediction, history, the simulated machine fleet and admin retraining.
The React frontend (in `frontend/`) talks to it over HTTP.

## Quick start

Windows: double-click `run.bat`, or in a terminal:

```bat
cd backend
run.bat
```

Linux / macOS:

```bash
cd backend
./run.sh
```

On the first run the script creates `.venv`, installs the packages, downloads the dataset and trains the model (about 15 s).
Then the API runs at http://127.0.0.1:8000, with interactive docs at http://127.0.0.1:8000/docs.

Set your own admin password before the demo (the default is `admin123`):

```bat
set ADMIN_PASSWORD=your-password
run.bat
```

If the dataset download fails, download `ai4i2020.csv` by hand from
https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset
and put it in `backend/data/`.

## Manual commands

```bash
python -m venv .venv
.venv\Scripts\activate          # Windows
source .venv/bin/activate       # Linux / macOS
pip install -r requirements.txt
python -m app.data.download     # dataset -> data/ai4i2020.csv
python -m app.ml.train          # model -> models/best_model.joblib
uvicorn app.main:app --port 8000
python -m pytest -q             # tests
```

## Structure

```
backend/
  app/
    main.py            FastAPI app, error handlers, routers
    config.py          paths, risk levels, limits, admin password
    schemas.py         request and response formats with input limits
    errors.py          Russian error messages
    db.py              SQLite prediction history
    ml/
      features.py      column names, engineered features
      models.py        the 3 model pipelines
      evaluate.py      metrics, threshold, feature importance
      train.py         train, compare, save the best model
      predict.py       load model, predict, risk level, unusual sensors
      retrain.py       retrain on an uploaded file
    data/
      download.py      dataset download
      validation.py    CSV checks
      summary.py       dataset summary
      fleet.py         simulated machine fleet
    routers/           one file per page: predict, history, fleet, model, data, admin
  tests/               pytest, mapped to the ТЗ acceptance tests
  models/              best_model.joblib (not in git), model_info.json
  storage/app.db       prediction history (not in git)
  data/ai4i2020.csv    dataset (not in git)
```

## Endpoints

| Method | Path | What it does |
|---|---|---|
| GET | `/health` | API is up, model exists |
| POST | `/predict` | one machine -> probability, risk, warning, unusual values; saved to history |
| POST | `/predict/batch` | CSV file -> risk for every row; saved to history |
| GET | `/history` | history, filters `machine_id` and `source` (`manual` / `batch`) |
| GET | `/history/export` | history as CSV with Russian column names |
| GET | `/fleet` | latest state of every machine, filters `risk` and `type`, fleet stats |
| GET | `/fleet/{machine_id}/readings` | sensor history of one machine (last 24 h by default) |
| GET | `/model/info` | model comparison, chosen model, metrics, feature importance, training date |
| POST | `/data/validate` | check a CSV file and return its summary |
| GET | `/data/summary` | summary of the training dataset |
| POST | `/admin/login` | check the admin password (header `X-Admin-Password`) |
| POST | `/admin/retrain` | retrain, optionally on an uploaded CSV (password required) |

Example:

```bash
curl -X POST http://127.0.0.1:8000/predict -H "Content-Type: application/json" \
  -d '{"machine_id": "Станок-01", "type": "L", "air_temp_k": 302, "process_temp_k": 311, "rpm": 1300, "torque_nm": 65, "tool_wear_min": 225}'
```

## Key rules

- Model inputs: `Type` and the 5 sensors, plus 3 features computed from them. `TWF`, `HDF`, `PWF`, `OSF`, `RNF`, `UDI` and `Product ID` are never inputs.
- Risk levels: low < 30%, medium 30–70%, high > 70%. High risk means "failure expected".
- Test results of the current model (2 000 rows, 68 failures): LightGBM, precision 0.949, recall 0.824, ROC-AUC 0.981.
- The machine fleet is simulated: 10 000 rows split in UDI order into 20 machines of 500 readings, one every 10 minutes.
- The dataset is synthetic (AI4I 2020, UCI id 601).
