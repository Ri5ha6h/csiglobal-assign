import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";

import { PredictionResult } from "@/components/estimator/PredictionResult";
import { defaultHousingFeatures } from "@/lib/housing-schema";

describe("PredictionResult", () => {
  it("renders the returned prediction in a summary and table", () => {
    render(<PredictionResult result={{ predicted_price: 312500, model_api_url: "http://localhost:8000", input: defaultHousingFeatures }} />);

    expect(screen.getByText("$312,500")).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /square footage 1550/i })).toBeInTheDocument();
  });
});
