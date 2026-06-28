# CSI Global Housing Assignment

Full-stack housing analytics assignment organized as a small monorepo. The current implementation includes the model-serving API foundation; the estimator portal, estimator backend, market backend, and orchestration will be added in later phases.

## Services

| Service | Path | Port | Status | Purpose |
| --- | --- | --- | --- | --- |
| Model API | `services/model-api` | `8000` | Implemented | Trains a housing price model and serves predictions. |
| Estimator API | `services/estimator-api` | `8001` | Planned | Validates estimator submissions and delegates prediction requests. |
| Market API | `services/market-api` | `8080` | Planned | Serves market aggregate, filtering, what-if, and export endpoints. |
| Web Portal | `apps/web` | `3000` | Planned | Provides the estimator and market analysis user interface. |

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

## Docker Compose

The root `docker-compose.yml` currently runs the implemented model service. Additional services will be added to the same compose file as their phases land.

```bash
docker compose up --build model-api
```

Then open `http://localhost:8000/docs`.

## Environment

Copy `.env.example` to `.env` for local overrides when additional services are implemented:

```bash
cp .env.example .env
```

Current variables:

- `HOUSING_DATASET_PATH`: optional model API dataset override.
- `MODEL_API_URL`: service URL used by future estimator and market APIs.
- `ESTIMATOR_API_URL`: service URL used by the future web portal.
- `MARKET_API_URL`: service URL used by the future web portal.

## Repository Hygiene

The project ignores generated caches, virtual environments, Node build artifacts, Java build outputs, local env files, logs, IDE folders, Docker-local state, cloud-synced HumanLayer task artifacts, and `assign-docs/`.
