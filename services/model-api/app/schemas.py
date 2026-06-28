from typing import Annotated

from pydantic import BaseModel, Field, RootModel


class HousingFeatures(BaseModel):
    square_footage: Annotated[float, Field(gt=0, examples=[1550])]
    bedrooms: Annotated[int, Field(gt=0, examples=[3])]
    bathrooms: Annotated[float, Field(gt=0, examples=[2])]
    year_built: Annotated[int, Field(ge=1800, le=2100, examples=[1997])]
    lot_size: Annotated[float, Field(gt=0, examples=[6800])]
    distance_to_city_center: Annotated[float, Field(ge=0, examples=[4.1])]
    school_rating: Annotated[float, Field(ge=0, le=10, examples=[7.6])]


class PredictionRequest(RootModel[HousingFeatures | list[HousingFeatures]]):
    root: HousingFeatures | list[HousingFeatures]

    def as_list(self) -> list[HousingFeatures]:
        if isinstance(self.root, list):
            return self.root
        return [self.root]


class PredictionResult(BaseModel):
    input_index: int
    predicted_price: float


class PredictionResponse(BaseModel):
    predictions: list[PredictionResult]


class ModelMetrics(BaseModel):
    mean_absolute_error: float
    root_mean_squared_error: float
    r2_score: float


class ModelInfoResponse(BaseModel):
    model_type: str
    feature_columns: list[str]
    target_column: str
    training_rows: int
    evaluation_rows: int
    intercept: float
    coefficients: dict[str, float]
    metrics: ModelMetrics


class HealthResponse(BaseModel):
    status: str
    model_ready: bool
