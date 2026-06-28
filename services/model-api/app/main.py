from contextlib import asynccontextmanager
from typing import AsyncIterator

from fastapi import FastAPI, HTTPException, status

from app.model import HousingPriceModel
from app.schemas import HealthResponse, ModelInfoResponse, PredictionRequest, PredictionResponse


model_state: dict[str, HousingPriceModel] = {}


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    model_state["model"] = HousingPriceModel.train()
    yield
    model_state.clear()


app = FastAPI(
    title="CSI Global Housing Price Model API",
    description="Train and serve a linear-regression housing price model from the assignment CSV.",
    version="0.1.0",
    lifespan=lifespan,
)


def get_model() -> HousingPriceModel:
    model = model_state.get("model")
    if model is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Model is not ready.",
        )
    return model


@app.get("/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    return HealthResponse(status="ok", model_ready="model" in model_state)


@app.get("/model-info", response_model=ModelInfoResponse, tags=["model"])
def model_info() -> ModelInfoResponse:
    return get_model().info()


@app.post("/predict", response_model=PredictionResponse, tags=["model"])
def predict(request: PredictionRequest) -> PredictionResponse:
    return PredictionResponse(predictions=get_model().predict(request.as_list()))
