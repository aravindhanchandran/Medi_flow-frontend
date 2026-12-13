# MediFlow

Medicine demand forecasting and stock management for primary health centres (PHCs): a FastAPI + scikit-learn backend and a React dashboard in one repository.

**Status:** Prototype. The model is trained on synthetic data.

| Folder | What it is | Docs |
|---|---|---|
| [`backend/`](backend) | FastAPI service, forecasting model, expiry and redistribution logic, Gemini recommendations | [backend/README.md](backend/README.md) |
| [`frontend/`](frontend) | React 19 + Vite dashboard (Material UI, Recharts) | [frontend/README.md](frontend/README.md) |

## Quick start

Run the API (terminal 1):

```bash
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                                  # add GEMINI_API_KEY and WEATHER_API_KEY
uvicorn app.main:app --reload
```

Run the dashboard (terminal 2):

```bash
cd frontend
npm install
npm run dev
```

The frontend expects the API at `http://127.0.0.1:8000`, and the backend allows CORS from `http://localhost:5173` (the Vite dev server).

## License

No license specified yet.
