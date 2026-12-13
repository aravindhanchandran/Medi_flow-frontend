# Medi Flow – Frontend

React dashboard for Medi Flow: medicine demand forecasting, disease and weather analytics, expiry alerts and redistribution suggestions.

## Stack

React 19, Vite, Material UI (MUI), Recharts, Axios.

## Getting started

```bash
npm install
npm run dev      # development server
npm run build    # production build
npm run lint     # oxlint
```

## Backend

The app expects the Medi Flow API at `http://127.0.0.1:8000` (set in `src/services/api.js`). Endpoints used:

- `GET /forecast`
- `GET /analytics/disease`
- `GET /analytics/medicine-usage`
- `GET /analytics/monthly-demand`
- `GET /analytics/weather`

Backend repository: [Medi_flow-backend](https://github.com/aravindhanchandran/Medi_flow-backend)

## Project structure

```
src/
  pages/         Dashboard, Analytics
  components/    cards, tables, filters; charts/ and dialogs/ subfolders
  services/      api.js (Axios instance)
  theme/         MUI theme
```
