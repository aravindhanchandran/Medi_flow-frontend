# MediFlow Backend

REST API for medicine demand forecasting and stock management across primary health centres (PHCs).

**Status:** Prototype. Companion UI: [`../frontend`](../frontend).

## Problem

Health centres need to anticipate medicine demand (driven by disease patterns, weather and season), spot stock expiring soon, and move surplus stock between centres before shortages occur.

## Features

- Medicine, patient, usage and PHC-stock records (SQLAlchemy models, SQLite storage)
- Demand forecasting with a scikit-learn `RandomForestRegressor`
- Expiry alerts (default 30-day window)
- Redistribution suggestions between PHCs
- Disease-trend and weather-aware analytics endpoints
- Natural-language recommendations generated with the Gemini API, returned in the `/forecast` response as `ai_recommendation`
- Weather lookup via the Tomorrow.io forecast API

## Architecture

```
app/
  main.py          FastAPI routes, CORS, DB session dependency
  models.py        SQLAlchemy models (Medicine, Patient, MedicineUsage, PHCStock, MedicineHistory)
  schemas.py       Pydantic request/response schemas
  crud.py          Database access
  database.py      SQLite engine (health.db)
  ai.py            Stock prediction helper
  ml/              train_model.py, train_from_db.py, predict.py, predict_v2.py (+ serialized model/encoders)
  services/        forecast, analytics, alert, expiry, redistribution, disease, weather, gemini, history
data/              generate_dataset.py, demand/usage CSVs
```

## API endpoints

`GET /`, `GET|POST /medicines`, `GET|POST /patients`, `GET|POST /phc-stock`, `GET /prediction`, `GET /usage`, `GET /forecast`, `GET /analytics`, `GET /history`, `GET /analytics/monthly-demand`, `GET /analytics/medicine-usage`, `GET /analytics/disease`, `GET /analytics/weather`.

Interactive docs: `http://127.0.0.1:8000/docs` once running.

## Model

Features: month, patient count, daily usage, disease, weather, recurring patients, medicine, current stock. Target: demand. Categorical fields are label-encoded. Run `python -m app.ml.train_model` to train and print MAE, RMSE and R² on a held-out split.

**Data:** the training dataset is produced by `data/generate_dataset.py`, which draws values with Python's `random` module, so the model is trained on **synthetic data**, not real clinical records. Treat results as a demonstration of the pipeline.

## Installation

```bash
git clone https://github.com/aravindhanchandran/Medi_flow-frontend.git MediFlow
cd MediFlow/backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## Configuration

Copy `.env.example` to `.env` and set:

| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Google Gemini API (recommendations) |
| `WEATHER_API_KEY` | Tomorrow.io weather forecast |

Never commit `.env`.

## Run

```bash
uvicorn app.main:app --reload
```

The CORS configuration currently allows `http://localhost:5173` (the Vite dev server).

## Testing

`test_*.py` files in the repository root are manual smoke scripts, not an automated suite. Converting them to `pytest` assertions is on the roadmap.

## Limitations

- Prototype; not validated on real health-centre data
- SQLite and CORS settings are for local development
- No authentication
- No automated tests yet

## Roadmap

- Pytest suite with assertions for forecasting, expiry and redistribution logic
- Retrain pipeline reproducible from one command with logged metrics
- Authentication and role separation
- Configurable CORS origins and database URL

## License

No license specified yet.
