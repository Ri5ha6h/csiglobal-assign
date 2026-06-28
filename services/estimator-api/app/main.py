import os
from collections.abc import AsyncIterator

import httpx
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import EstimateResponse, HealthResponse, HousingFeatures

MODEL_API_URL = os.getenv("MODEL_API_URL", "http://localhost:8000").rstrip("/")

app = FastAPI(
    title="CSI Global Property Value Estimator API",
    description="Validate estimator submissions and delegate predictions to the model API.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ALLOW_ORIGINS", "http://localhost:3000").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


async def get_http_client() -> AsyncIterator[httpx.AsyncClient]:
    async with httpx.AsyncClient(timeout=5.0) as client:
        yield client


@app.get("/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    return HealthResponse(status="ok", model_api_url=MODEL_API_URL)


@app.post("/estimate", response_model=EstimateResponse, tags=["estimator"])
async def estimate(
    features: HousingFeatures,
    client: httpx.AsyncClient = Depends(get_http_client),
) -> EstimateResponse:
    try:
        response = await client.post(f"{MODEL_API_URL}/predict", json=features.model_dump())
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="The prediction model is currently unavailable. Please try again shortly.",
        ) from exc

    if response.status_code == status.HTTP_422_UNPROCESSABLE_ENTITY:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The prediction model rejected the validated estimator payload.",
        )

    if response.status_code >= 400:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The prediction model returned an unexpected error.",
        )

    try:
        payload = response.json()
        predicted_price = float(payload["predictions"][0]["predicted_price"])
    except (KeyError, IndexError, TypeError, ValueError) as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="The prediction model returned an invalid response.",
        ) from exc

    return EstimateResponse(predicted_price=predicted_price, input=features, model_api_url=MODEL_API_URL)
