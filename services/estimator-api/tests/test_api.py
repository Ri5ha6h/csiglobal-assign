import json

import httpx
from fastapi.testclient import TestClient

from app.main import app, get_http_client

VALID_FEATURES = {
    "square_footage": 1550,
    "bedrooms": 3,
    "bathrooms": 2,
    "year_built": 1997,
    "lot_size": 6800,
    "distance_to_city_center": 4.1,
    "school_rating": 7.6,
}


def override_client(handler):
    async def dependency():
        transport = httpx.MockTransport(handler)
        async with httpx.AsyncClient(transport=transport) as client:
            yield client

    return dependency


def test_health() -> None:
    with TestClient(app) as client:
        response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "ok"
    assert response.json()["model_api_url"]


def test_valid_submission_calls_model_api() -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        assert request.url.path == "/predict"
        assert request.method == "POST"
        assert json.loads(request.content)["square_footage"] == 1550
        return httpx.Response(200, json={"predictions": [{"input_index": 0, "predicted_price": 287500.25}]})

    app.dependency_overrides[get_http_client] = override_client(handler)
    try:
        with TestClient(app) as client:
            response = client.post("/estimate", json=VALID_FEATURES)
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 200
    assert response.json()["predicted_price"] == 287500.25
    assert response.json()["input"]["school_rating"] == 7.6


def test_validation_error() -> None:
    with TestClient(app) as client:
        response = client.post("/estimate", json=VALID_FEATURES | {"bedrooms": 0})

    assert response.status_code == 422
    assert "detail" in response.json()


def test_model_api_failure_maps_to_safe_error() -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(500, json={"detail": "stack trace"})

    app.dependency_overrides[get_http_client] = override_client(handler)
    try:
        with TestClient(app) as client:
            response = client.post("/estimate", json=VALID_FEATURES)
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 502
    assert response.json()["detail"] == "The prediction model returned an unexpected error."
