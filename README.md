# equipment-failure-prediction

Information system for predicting equipment failures with machine learning
(«Информационная система прогнозирования отказов оборудования на основе машинного обучения»). Course project, ЯГТУ.

The model predicts the failure risk of a milling machine from its sensor readings (AI4I 2020 dataset, synthetic, UCI id 601).

## Parts

| Folder | What it is |
|---|---|
| [research/](research/) | Jupyter notebooks: dataset download, analysis, first model and results |
| [backend/](backend/) | FastAPI service: checks, training, prediction, history, simulated fleet, admin |
| [frontend/](frontend/) | React web app, Russian and English |

## Run everything

Needs Python 3.11+ and Node.js 20+.

Windows: double-click `run.bat` (opens two windows: backend and frontend).

Linux / macOS:

```bash
./run.sh
```

Then open http://localhost:4173. The API docs are at http://127.0.0.1:8000/docs.
Each folder's README explains how to run it on its own.
A short guide in Russian: [README_RU.md](README_RU.md).
