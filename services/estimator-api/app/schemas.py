from typing import Annotated

from pydantic import BaseModel, Field


class HousingFeatures(BaseModel):
    square_footage: Annotated[float, Field(gt=0, examples=[1550])]
    bedrooms: Annotated[int, Field(gt=0, examples=[3])]
    bathrooms: Annotated[float, Field(gt=0, examples=[2])]
    year_built: Annotated[int, Field(ge=1800, le=2100, examples=[1997])]
    lot_size: Annotated[float, Field(gt=0, examples=[6800])]
    distance_to_city_center: Annotated[float, Field(ge=0, examples=[4.1])]
    school_rating: Annotated[float, Field(ge=0, le=10, examples=[7.6])]


class HealthResponse(BaseModel):
    status: str
    model_api_url: str


class EstimateResponse(BaseModel):
    predicted_price: float
    input: HousingFeatures
    model_api_url: str
