# CSI Global Housing Assignment

Full-stack housing analytics assignment organized as a reviewable monorepo. It includes a FastAPI/scikit-learn model service, a Python FastAPI estimator facade, a Java 21 / Spring Boot market backend, and a Next.js App Router portal for the Property Value Estimator and Property Market Analysis applications.

## Service Map

| Service | Path | Port | Responsibility |
| --- | --- | --- | --- |
| Model API | `services/model-api` | `8000` | Trains the regression model from `data/House Price Dataset.csv`, exposes health, model-info, prediction, and Swagger docs. |
| Estimator API | `services/estimator-api` | `8001` | Validates App 1 submissions, calls the model API, and maps upstream failures into user-safe responses. |
| Market API | `services/market-api` | `8080` | Loads the housing dataset, computes aggregate market analytics, caches filtered responses, delegates what-if predictions, and generates CSV/PDF exports. |
| Web Portal | `apps/web` | `3000` | Provides shared navigation, accessible loading/error/not-found states, estimator history/comparison, market dashboard, what-if, and export controls. |

## Data

The canonical assignment data lives in `data/`:

- `data/House Price Dataset.csv` trains the model and powers market analytics.
- `data/Test Data For Prediction.csv` provides sample prediction inputs for demos.

The assignment source documents live in `assign-docs/` and are intentionally ignored by Git.

## Quick Start With Docker

Docker Compose is the easiest interview-demo path. It builds and runs all four services on one local network.

```bash
docker compose up --build
```

Open these URLs after the services are healthy:

- Portal: `http://localhost:3000`
- Property Value Estimator: `http://localhost:3000/estimator`
- Property Market Analysis: `http://localhost:3000/market`
- Model Swagger/OpenAPI: `http://localhost:8000/docs`
- Estimator Swagger/OpenAPI: `http://localhost:8001/docs`
- Model health: `http://localhost:8000/health`
- Estimator health: `http://localhost:8001/health`
- Market health: `http://localhost:8080/health`
- Market summary: `http://localhost:8080/market/summary`

Stop the stack with:

```bash
docker compose down
```

## Environment

Copy `.env.example` to `.env` if you want local overrides:

```bash
cp .env.example .env
```

Important variables:

- `HOUSING_DATASET_PATH`: dataset path for the model API inside Docker.
- `DATASET_PATH`: dataset path for the market API inside Docker.
- `MODEL_API_URL`: service URL used by estimator and market backends.
- `ESTIMATOR_API_URL`: server-side estimator URL available to the web app.
- `MARKET_API_URL`: server-side market URL used by server-rendered market data.
- `NEXT_PUBLIC_MODEL_API_URL`: browser-facing model URL for landing-page service checks.
- `NEXT_PUBLIC_ESTIMATOR_API_URL`: browser-facing estimator URL used by estimator submissions.
- `NEXT_PUBLIC_MARKET_API_URL`: browser-facing market URL used by what-if/export controls and service checks.

## Local Development

Install web dependencies from the repository root:

```bash
npm install
```

Run each service in a separate terminal.

### Model API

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
      "square_footage": 1550,
      "bedrooms": 3,
      "bathrooms": 2,
      "year_built": 1997,
      "lot_size": 6800,
      "distance_to_city_center": 4.1,
      "school_rating": 7.6
    }
  ]
}
```

### Estimator API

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

### Market API

The market backend requires Java 21 and Maven.

```bash
cd services/market-api
./mvnw test
DATASET_PATH="../../data/House Price Dataset.csv" MODEL_API_URL=http://localhost:8000 ./mvnw spring-boot:run
```

Useful endpoints:

- Health: `http://localhost:8080/health`
- Market summary: `http://localhost:8080/market/summary`
- Filtered property rows: `http://localhost:8080/market/properties`
- What-if prediction: `POST http://localhost:8080/market/what-if`
- CSV export: `http://localhost:8080/market/export.csv`
- PDF export: `http://localhost:8080/market/export.pdf`

Example filtered request:

```bash
curl "http://localhost:8080/market/properties?minBedrooms=3&minSchoolRating=8&maxDistance=5&sortBy=price&sortDirection=desc&limit=25"
```

### Web Portal

```bash
npm --workspace apps/web run dev
```

Open `http://localhost:3000` for the portal, `http://localhost:3000/estimator` for App 1, or `http://localhost:3000/market` for App 2.

## Verification

Run the full source verification suite from the repository root:

```bash
./scripts/verify.sh
```

The script runs:

- `cd services/model-api && python -m pytest`
- `cd services/estimator-api && python -m pytest`
- `cd services/market-api && ./mvnw test`
- `cd apps/web && npm run typecheck`
- `cd apps/web && npm run lint`
- `cd apps/web && npm test -- --run`
- `cd apps/web && npm run build`

Individual web commands are also available from the repository root:

```bash
npm --workspace apps/web run typecheck
npm --workspace apps/web run lint
npm --workspace apps/web test -- --run
npm --workspace apps/web run build
```

## Assignment Feature Checklist

- [x] FastAPI model service with health, model-info, prediction, batch prediction, Dockerfile, and Swagger support.
- [x] Python estimator backend with validation, safe upstream error mapping, and model API delegation.
- [x] Next.js App Router portal shell with shared navigation, responsive Tailwind styling, loading boundaries, error boundaries, and not-found state.
- [x] Property Value Estimator form for the seven canonical housing features, prediction display, local history, charting, and comparison.
- [x] Java market analysis API with aggregate statistics, segment filters, cached responses, what-if prediction, CSV export, and PDF export.
- [x] Property Market Analysis dashboard with summary cards, filters, responsive table, what-if tool, and export actions.
- [x] Docker Compose orchestration for `web`, `model-api`, `estimator-api`, and `market-api`.
- [x] Single verification script for backend, frontend, and build checks.

## Demo Walkthrough

1. Start the stack with `docker compose up --build`.
2. Open `http://localhost:3000` and confirm the landing page service-health badges render.
3. Navigate to `/estimator`, submit a valid property, refresh, and confirm history persists.
4. Navigate to `/market`, apply filters, submit a what-if scenario, and download CSV/PDF exports.
5. Open `http://localhost:8000/docs`, run `/model-info`, and submit a sample `/predict` request.

## Repository Hygiene

The project ignores generated caches, Python virtual environments, Node build artifacts, Java build outputs, local env files, logs, IDE folders, Docker-local state, cloud-synced HumanLayer artifacts, and assignment source documents.
