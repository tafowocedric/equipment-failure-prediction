# Frontend

React web app for the equipment failure prediction system. Russian by default, English with the switch in the sidebar.
It talks to the FastAPI backend through `/api` (Vite forwards it to http://127.0.0.1:8000).

## Run

Needs Node.js 20+ and the backend running (see `../backend`).

Windows: double-click `run.bat`. Linux / macOS: `./run.sh`.
The app opens at http://localhost:4173.

For development with live reload:

```bash
npm install
npm run dev        # http://localhost:5173
```

Another backend address: set `API_URL`, e.g. `API_URL=http://192.168.1.10:8000 npm run dev`.

## Pages

| Page | What it shows |
|---|---|
| Обзор оборудования | simulated fleet of 20 machines, risk colours, filters, sensor charts per machine |
| Прогноз | risk for one machine (form) or for a CSV file, warning and unusual sensor values |
| История | saved predictions, filters, CSV download |
| Модель | comparison of 3 models, chosen model metrics, confusion matrix, feature importance |
| Данные | dataset summary and checking a CSV file |
| Администрирование | password, retraining on a new file |

## Structure

```
src/
  api/          client.ts (fetch + errors), types.ts (backend response shapes)
  i18n/         labels.ts (shared RU/EN words), format.ts (numbers, dates), useI18n.ts, LanguageProvider.tsx
  components/   shared UI: Card, Button, RiskBadge, StatTile, Segmented, Notice, Sheet, FileDrop, Layout…
  lib/          useApi.ts (loading data), motion.ts (spring presets), format.ts
  pages/        one folder per page, each with its own text.ts (RU/EN) and small components
  styles/       tokens.css (colours, spacing, light/dark), global.css
```

## Design

Apple-style: system font with size-specific letter spacing, rounded cards, a translucent sidebar,
critically damped spring animations, press feedback on pointer-down, side panels that leave the way they came.
Light and dark mode follow the system; reduced motion and reduced transparency are respected.
Risk is always shown by colour and text.
