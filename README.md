# CSI Global Housing Assignment

Full-stack housing analytics assignment organized as a small monorepo. The current implementation includes the model-serving API foundation plus the first Property Value Estimator vertical slice through a Next.js portal and a separate Python estimator backend.

## Services

| Service | Path | Port | Status | Purpose |
| --- | --- | --- | --- | --- |
| Model API | `services/model-api` | `8000` | Implemented | Trains a housing price model and serves predictions. |
| Estimator API | `services/estimator-api` | `8001` | Implemented | Validates estimator submissions and delegates prediction requests. |
| Market API | `services/market-api` | `8080` | Planned | Serves market aggregate, filtering, what-if, and export endpoints. |
| Web Portal | `apps/web` | `3000` | Implemented | Provides the shared portal shell and estimator submission UI. |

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

Open `http://localhost:3000` for the portal or `http://localhost:3000/estimator` for the Property Value Estimator. The browser calls `NEXT_PUBLIC_ESTIMATOR_API_URL`, which defaults to `http://localhost:8001`.

## Docker Compose

The root `docker-compose.yml` runs the model API, estimator API, and web portal for the Phase 2 demo path.

```bash
docker compose up --build model-api estimator-api web
```

Then open:

- Portal: `http://localhost:3000`
- Estimator: `http://localhost:3000/estimator`
- Model Swagger: `http://localhost:8000/docs`
- Estimator Swagger: `http://localhost:8001/docs`

## Environment

Copy `.env.example` to `.env` for local overrides when additional services are implemented:

```bash
cp .env.example .env
```

Current variables:

- `HOUSING_DATASET_PATH`: optional model API dataset override.
- `MODEL_API_URL`: service URL used by estimator and future market APIs.
- `ESTIMATOR_API_URL`: server-side estimator service URL used by the web portal.
- `NEXT_PUBLIC_ESTIMATOR_API_URL`: browser-facing estimator service URL used by the web portal.
- `MARKET_API_URL`: service URL used by the future web portal.

## Assignment Feature Checklist

- [x] FastAPI model service with health, model-info, prediction, and Swagger support.
- [x] Python estimator backend with validation, safe upstream error mapping, and model API delegation.
- [x] Next.js App Router portal shell with accessible navigation, loading state, error boundary, and responsive Tailwind styling.
- [x] Property Value Estimator form for the seven canonical housing features and prediction result display.
- [ ] Estimator history, chart, and comparison view.
- [ ] Java market analysis API and dashboard.

## Repository Hygiene

The project ignores generated caches, virtual environments, Node build artifacts, Java build outputs, local env files, logs, IDE folders, Docker-local state, cloud-synced HumanLayer task artifacts, and `assign-docs/`.
