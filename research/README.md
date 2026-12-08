# Research

Jupyter notebooks for the equipment failure prediction project: download the dataset,
explore it, and train and test a first model. The backend (API) and frontend (UI) will
reuse what we learn here.

Dataset: **AI4I 2020 Predictive Maintenance Dataset** (UCI Machine Learning Repository, id 601).
It is **synthetic** data modelled on real milling-machine data. 10 000 rows, 339 failures (3.39%).

## Folder layout

```
research/
  README.md
  requirements.txt            pinned package versions
  scripts/download_data.py    downloads ai4i2020.csv into data/raw/
  notebooks/
    01_data_analysis.ipynb        checks, statistics, charts
    02_train_and_inference.ipynb  3 models, threshold, best model, prediction, timings
  data/raw/ai4i2020.csv       the dataset (not in git, download it)
  models/                     best_model.joblib (not in git) + model_info.json
  results/                    numbers and charts for the report and slides
```

## Setup

Python 3.11 or newer.

Linux / macOS:

```bash
cd research
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python scripts/download_data.py
```

Windows (PowerShell):

```powershell
cd research
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python scripts\download_data.py
```

If the download fails, get `ai4i2020.csv` by hand from
https://archive.ics.uci.edu/dataset/601/ai4i+2020+predictive+maintenance+dataset
and put it in `data/raw/`.

## Run the notebooks

Interactively:

```bash
jupyter lab
```

Open `notebooks/` and run 01, then 02.

Or run both from the command line (outputs are saved inside the notebooks):

```bash
cd notebooks
jupyter nbconvert --to notebook --execute --inplace 01_data_analysis.ipynb
jupyter nbconvert --to notebook --execute --inplace 02_train_and_inference.ipynb
```

## What each notebook does

**01_data_analysis**
- loads the CSV, renames columns to short names (`air_temp_k`, `rpm`, ...)
- validation: missing values, duplicates, unknown `Type`, negative values (ТЗ ФТ-1, ФТ-2)
- summary: row count, failure share, per-sensor stats, failure modes, failure rate per `Type` (ФТ-3)
- charts with Russian labels, saved to `results/figures/`
- engineered features: temperature difference, mechanical power, wear × torque
- writes `results/data_summary.json`

**02_train_and_inference**
- stratified 80/20 train/test split, `random_state=42` (ФТ-5)
- three models with class weights: logistic regression, random forest, LightGBM (ФТ-6, ФТ-7)
- the decision threshold is chosen on **training data only** (5-fold out-of-fold predictions):
  best F1 with recall ≥ 0.80. The test set is used once, for the final numbers (НФТ-7)
- comparison on the test set: precision, recall, F1, ROC-AUC (ФТ-8)
- saves the best model as one scikit-learn pipeline (features + encoding + classifier) (ФТ-9)
- feature importance, ROC curves, confusion matrix (ФТ-10)
- reloads the saved model and predicts a normal machine and a worn machine, with risk level
  (низкий < 30%, средний 30–70%, высокий > 70%) and the 3 most unusual values by z-score (ФТ-11, 13, 20)
- times a single prediction and a batch of 10 000 rows (НФТ-1, НФТ-2)

Leakage rule: `TWF`, `HDF`, `PWF`, `OSF`, `RNF`, `UDI` and `Product ID` are **never** model inputs.
The model only sees `Type`, the five sensor values, and the three features computed from them.

## Output files

| File | Content |
|---|---|
| `results/data_summary.json` | rows, failures, validation checks, sensor stats, failure modes |
| `results/figures/*.png` | class balance, failure modes, sensor distributions, correlation, engineered features |
| `results/model_comparison.csv` / `.md` | metrics of all 3 models at threshold 0.50 and at the tuned threshold |
| `results/best_model.json` | chosen model, threshold, test metrics, confusion matrix, training date |
| `results/feature_importance.csv` / `.png` | feature importance of the chosen model |
| `results/roc_curves.png`, `results/confusion_matrix.png` | test-set charts |
| `results/timings_research.json` | single and batch prediction time, training time per model |
| `models/best_model.joblib` | the trained pipeline (input: DataFrame with `model_info.json["input_columns"]`) |
| `models/model_info.json` | threshold, risk limits, metrics, normal-data mean/std for z-scores, library versions |

## Current results (test set, 2 000 rows, 68 failures, run on 2026-12-08)

| Model | Threshold | Precision | Recall | F1 | ROC-AUC |
|---|---|---|---|---|---|
| Logistic regression | 0.56 | 0.200 | 0.838 | 0.323 | 0.939 |
| Random forest | 0.64 | 0.947 | 0.794 | 0.864 | 0.980 |
| **LightGBM (chosen)** | 0.82 | 0.949 | 0.824 | 0.882 | 0.981 |

Chosen model: LightGBM. Both ТЗ targets are met (recall ≥ 0.80, ROC-AUC ≥ 0.90).
The test set finds 56 of the 68 failures, with 3 false alarms.
A single prediction takes about 4 ms. A batch of 10 000 rows takes about 0.05 s.

Caveats:
- The test set has only 68 failures, so each missed failure moves recall by about 0.015.
  Recall 0.824 is just above the 0.80 target: two more misses would bring it below.
- The risk counts in the 10 000-row batch include training rows. They only show speed, not quality.
- RNF (random failures) cannot be predicted by design, so some misses are expected.
- The label is not fully consistent with the failure modes: 9 failures have no mode flagged,
  and 18 rows have a mode flag but no failure.

## Open questions for the backend

- The model has two cut-offs: the decision threshold (0.82, tuned for recall) and the ТЗ risk levels
  (30% / 70%, used for colours). We still need to decide how the UI shows both without contradiction.
- LightGBM gives very extreme probabilities (almost all near 0 or 1), so the "средний" level is rare
  (5 of 10 000 rows). Probability calibration could be tried if a smoother risk scale is wanted.
