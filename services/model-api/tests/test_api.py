from fastapi.testclient import TestClient

from app.main import app
from app.model import FEATURE_COLUMNS


VALID_FEATURES = {
    "square_footage": 1550,
    "bedrooms": 3,
    "bathrooms": 2,
    "year_built": 1997,
    "lot_size": 6800,
    "distance_to_city_center": 4.1,
    "school_rating": 7.6,
}


def test_health_reports_ready_model() -> None:
    with TestClient(app) as client:
        response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "model_ready": True}


def test_model_info_shape() -> None:
    with TestClient(app) as client:
        response = client.get("/model-info")

    body = response.json()
    assert response.status_code == 200
    assert body["model_type"] == "Pipeline(StandardScaler, LinearRegression)"
    assert body["feature_columns"] == FEATURE_COLUMNS
    assert body["target_column"] == "price"
    assert body["training_rows"] > 0
    assert body["evaluation_rows"] > 0
    assert set(body["coefficients"]) == set(FEATURE_COLUMNS)
    assert set(body["metrics"]) == {
        "mean_absolute_error",
        "root_mean_squared_error",
        "r2_score",
    }


def test_single_prediction() -> None:
    with TestClient(app) as client:
        response = client.post("/predict", json=VALID_FEATURES)

    body = response.json()
    assert response.status_code == 200
    assert len(body["predictions"]) == 1
    assert body["predictions"][0]["input_index"] == 0
    assert isinstance(body["predictions"][0]["predicted_price"], float)


def test_batch_prediction() -> None:
    with TestClient(app) as client:
        response = client.post("/predict", json=[VALID_FEATURES, VALID_FEATURES | {"bedrooms": 4}])

    body = response.json()
    assert response.status_code == 200
    assert [prediction["input_index"] for prediction in body["predictions"]] == [0, 1]
    assert all(isinstance(prediction["predicted_price"], float) for prediction in body["predictions"])


def test_validation_failure_response() -> None:
    invalid_features = VALID_FEATURES | {"school_rating": 11}

    with TestClient(app) as client:
        response = client.post("/predict", json=invalid_features)

    assert response.status_code == 422
    assert "detail" in response.json()
