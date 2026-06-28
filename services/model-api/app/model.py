from dataclasses import dataclass
import os
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from app.schemas import HousingFeatures, ModelInfoResponse, ModelMetrics, PredictionResult


FEATURE_COLUMNS = [
    "square_footage",
    "bedrooms",
    "bathrooms",
    "year_built",
    "lot_size",
    "distance_to_city_center",
    "school_rating",
]
TARGET_COLUMN = "price"


def default_dataset_path() -> Path:
    if configured_path := os.getenv("HOUSING_DATASET_PATH"):
        return Path(configured_path)

    current_file = Path(__file__).resolve()
    candidates = [parent / "data" / "House Price Dataset.csv" for parent in current_file.parents]
    for candidate in candidates:
        if candidate.exists():
            return candidate

    return candidates[-1]


@dataclass
class HousingPriceModel:
    pipeline: Pipeline
    metrics: ModelMetrics
    training_rows: int
    evaluation_rows: int

    @classmethod
    def train(cls, dataset_path: Path | None = None) -> "HousingPriceModel":
        dataset_path = dataset_path or default_dataset_path()
        frame = pd.read_csv(dataset_path, encoding="utf-8-sig")
        missing_columns = [
            column for column in [*FEATURE_COLUMNS, TARGET_COLUMN] if column not in frame.columns
        ]
        if missing_columns:
            raise ValueError(f"Dataset is missing required columns: {', '.join(missing_columns)}")

        model_frame = frame[[*FEATURE_COLUMNS, TARGET_COLUMN]].dropna()
        x = model_frame[FEATURE_COLUMNS]
        y = model_frame[TARGET_COLUMN]

        x_train, x_test, y_train, y_test = train_test_split(
            x,
            y,
            test_size=0.2,
            random_state=42,
        )
        pipeline = Pipeline(
            steps=[
                ("scaler", StandardScaler()),
                ("regressor", LinearRegression()),
            ]
        )
        pipeline.fit(x_train, y_train)

        predicted = pipeline.predict(x_test)
        metrics = ModelMetrics(
            mean_absolute_error=float(mean_absolute_error(y_test, predicted)),
            root_mean_squared_error=float(np.sqrt(mean_squared_error(y_test, predicted))),
            r2_score=float(r2_score(y_test, predicted)),
        )
        return cls(
            pipeline=pipeline,
            metrics=metrics,
            training_rows=int(len(x_train)),
            evaluation_rows=int(len(x_test)),
        )

    def predict(self, features: list[HousingFeatures]) -> list[PredictionResult]:
        frame = pd.DataFrame([feature.model_dump() for feature in features], columns=FEATURE_COLUMNS)
        predictions = self.pipeline.predict(frame)
        return [
            PredictionResult(input_index=index, predicted_price=round(float(value), 2))
            for index, value in enumerate(predictions)
        ]

    def info(self) -> ModelInfoResponse:
        regressor: LinearRegression = self.pipeline.named_steps["regressor"]
        coefficients = {
            feature: float(coefficient)
            for feature, coefficient in zip(FEATURE_COLUMNS, regressor.coef_, strict=True)
        }
        return ModelInfoResponse(
            model_type="Pipeline(StandardScaler, LinearRegression)",
            feature_columns=FEATURE_COLUMNS,
            target_column=TARGET_COLUMN,
            training_rows=self.training_rows,
            evaluation_rows=self.evaluation_rows,
            intercept=float(regressor.intercept_),
            coefficients=coefficients,
            metrics=self.metrics,
        )
