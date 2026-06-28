# CSI Global Housing Assignment

Full-stack housing analytics assignment organized as a small monorepo. The current implementation includes the model-serving API, the Property Value Estimator flow, and the first Java-backed Property Market Analysis dashboard slice.

## Services

| Service | Path | Port | Status | Purpose |
| --- | --- | --- | --- | --- |
| Model API | `services/model-api` | `8000` | Implemented | Trains a housing price model and serves predictions. |
| Estimator API | `services/estimator-api` | `8001` | Implemented | Validates estimator submissions and delegates prediction requests. |
| Market API | `services/market-api` | `8080` | Implemented | Serves market aggregate statistics and filtered property rows. |
| Web Portal | `apps/web` | `3000` | Implemented | Provides the shared portal shell, estimator UI, and market dashboard. |

## Data

The canonical assignment data lives in `data/`:

- `data/House Price Dataset.csv` is used to train the model.
- `data/Test Data For Prediction.csv` is used for demos and prediction fixtures.

The source assignment documents in `assign-docs/` are intentionally ignored by Git.

## Model API

From the repository root:

```bash
cd services/model-api
python -m venv .venv
source .venv/bin/activate
python -m pip install -e ".[test]"
python -m pytest
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000
```

Useful endpoints:

- Swagger UI: `http://localhost:8000/docs`
- Health: `http://localhost:8000/health`
- Model metadata: `http://localhost:8000/model-info`
- Predictions: `POST http://localhost:8000/predict`

Example prediction request:

```json
{
  "items": [
    {
      "square_footage": 2200,
      "bedrooms": 4,
      "bathrooms": 2.5,
      "year_built": 2015,
      "lot_size": 0.25,
      "distance_to_city_center": 8.2,
      "school_rating": 8
    }
  ]
}
```

## Estimator API

From the repository root:

```bash
cd services/estimator-api
python -m venv .venv
source .venv/bin/activate
python -m pip install -e ".[test]"
MODEL_API_URL=http://localhost:8000 python -m pytest
MODEL_API_URL=http://localhost:8000 python -m uvicorn app.main:app --host 0.0.0.0 --port 8001
```

Useful endpoints:

- Swagger UI: `http://localhost:8001/docs`
- Health: `http://localhost:8001/health`
- Estimate: `POST http://localhost:8001/estimate`

Example estimator request:

```json
{
  "square_footage": 1550,
  "bedrooms": 3,
  "bathrooms": 2,
  "year_built": 1997,
  "lot_size": 6800,
  "distance_to_city_center": 4.1,
  "school_rating": 7.6
}
```

## Web Portal

Install and run the Next.js portal from the repository root:

```bash
npm install
npm --workspace apps/web run dev
```

Useful commands:

- `npm --workspace apps/web run typecheck`
- `npm --workspace apps/web run lint`
- `npm --workspace apps/web test -- --run`
- `npm --workspace apps/web run build`

Open `http://localhost:3000` for the portal, `http://localhost:3000/estimator` for the Property Value Estimator, or `http://localhost:3000/market` for Property Market Analysis. The browser calls `NEXT_PUBLIC_ESTIMATOR_API_URL`, which defaults to `http://localhost:8001`. Server-rendered market data uses `MARKET_API_URL`, which defaults to `http://localhost:8080` locally and `http://market-api:8080` in Docker Compose.

## Market API

The market backend requires Java 21 and Maven. From the repository root:

```bash
cd services/market-api
./mvnw test
DATASET_PATH="../../data/House Price Dataset.csv" ./mvnw spring-boot:run
```

Useful endpoints:

- Health: `http://localhost:8080/health`
- Market summary: `http://localhost:8080/market/summary`
- Filtered property rows: `http://localhost:8080/market/properties`

Example filtered request:

```bash
curl "http://localhost:8080/market/properties?minBedrooms=3&minSchoolRating=8&maxDistance=5&sortBy=price&sortDirection=desc&limit=25"
```

## Docker Compose

The root `docker-compose.yml` runs the model API, estimator API, market API, and web portal for the current demo path.

```bash
docker compose up --build
```

Then open:

- Portal: `http://localhost:3000`
- Estimator: `http://localhost:3000/estimator`
- Market dashboard: `http://localhost:3000/market`
- Model Swagger: `http://localhost:8000/docs`
- Estimator Swagger: `http://localhost:8001/docs`
- Market health: `http://localhost:8080/health`
- Market summary: `http://localhost:8080/market/summary`

## Environment

Copy `.env.example` to `.env` for local overrides when additional services are implemented:

```bash
cp .env.example .env
```

Current variables:

- `HOUSING_DATASET_PATH`: optional model API dataset override.
- `MODEL_API_URL`: service URL used by estimator and future market what-if APIs.
- `ESTIMATOR_API_URL`: server-side estimator service URL used by the web portal.
- `NEXT_PUBLIC_ESTIMATOR_API_URL`: browser-facing estimator service URL used by the web portal.
- `MARKET_API_URL`: server-side market service URL used by the web portal.
- `NEXT_PUBLIC_MARKET_API_URL`: browser-facing market service URL reserved for client-side market features.

## Assignment Feature Checklist

- [x] FastAPI model service with health, model-info, prediction, and Swagger support.
- [x] Python estimator backend with validation, safe upstream error mapping, and model API delegation.
- [x] Next.js App Router portal shell with accessible navigation, loading state, error boundary, and responsive Tailwind styling.
- [x] Property Value Estimator form for the seven canonical housing features and prediction result display.
- [x] Estimator history, chart, and comparison view.
- [x] Java market analysis API and dashboard summary/table slice.
- [ ] Market what-if analysis and CSV/PDF exports.

## Repository Hygiene

The project ignores generated caches, virtual environments, Node build artifacts, Java build outputs, local env files, logs, IDE folders, Docker-local state, cloud-synced HumanLayer task artifacts, and `assign-docs/`.
