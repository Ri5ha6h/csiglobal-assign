import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { afterEach, describe, expect, it } from "vitest";

import { ComparisonTable } from "@/components/estimator/ComparisonTable";
import { useEstimateHistory } from "@/hooks/useEstimateHistory";
import { EstimateResponse } from "@/lib/api/estimator";
import { defaultHousingFeatures } from "@/lib/housing-schema";

const sampleEstimate: EstimateResponse = {
  predicted_price: 312500,
  model_api_url: "http://localhost:8000",
  input: defaultHousingFeatures
};

function HistoryHarness() {
  const { records, selectedRecords, addEstimate, clearHistory } = useEstimateHistory();

  return (
    <div>
      <button type="button" onClick={() => addEstimate(sampleEstimate)}>Add estimate</button>
      <button type="button" onClick={clearHistory}>Clear estimates</button>
      <p>History count: {records.length}</p>
      <ComparisonTable records={selectedRecords} />
    </div>
  );
}

describe("estimate history", () => {
  afterEach(() => {
    window.localStorage.clear();
  });

  it("persists estimates in local storage and restores them", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<HistoryHarness />);

    await user.click(screen.getByRole("button", { name: /add estimate/i }));

    expect(await screen.findByText("History count: 1")).toBeInTheDocument();
    expect(window.localStorage.getItem("csiglobal.estimate-history.v1")).toContain("312500");

    unmount();
    render(<HistoryHarness />);

    await waitFor(() => expect(screen.getByText("History count: 1")).toBeInTheDocument());
    expect(screen.getByRole("row", { name: /predicted price \$312,500/i })).toBeInTheDocument();
  });

  it("renders selected properties across features and predicted price", () => {
    render(
      <ComparisonTable
        records={[
          { ...sampleEstimate, id: "one", createdAt: "2026-06-28T10:00:00.000Z" },
          { ...sampleEstimate, predicted_price: 410000, id: "two", createdAt: "2026-06-28T11:00:00.000Z", input: { ...defaultHousingFeatures, bedrooms: 4 } }
        ]}
      />
    );

    expect(screen.getByRole("row", { name: /predicted price \$312,500 \$410,000/i })).toBeInTheDocument();
    expect(screen.getByRole("row", { name: /bedrooms 3 4/i })).toBeInTheDocument();
  });
});
