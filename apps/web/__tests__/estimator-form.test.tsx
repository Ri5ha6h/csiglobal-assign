import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import EstimatorPage from "@/app/estimator/page";
import { EstimatorForm } from "@/components/estimator/EstimatorForm";
import { defaultHousingFeatures } from "@/lib/housing-schema";

function renderWithQuery(ui: React.ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe("EstimatorForm", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    window.localStorage.clear();
  });

  it("shows client-side validation errors before submission", async () => {
    const user = userEvent.setup();
    renderWithQuery(<EstimatorForm onResult={vi.fn()} />);

    await user.clear(screen.getByLabelText(/school rating/i));
    await user.type(screen.getByLabelText(/school rating/i), "12");
    await user.click(screen.getByRole("button", { name: /generate estimate/i }));

    expect(await screen.findByText(/school rating cannot be above 10/i)).toBeInTheDocument();
  });

  it("submits valid features and returns the prediction", async () => {
    const onResult = vi.fn();
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ predicted_price: 275000, model_api_url: "http://model-api:8000", input: { square_footage: 1550 } })
      })
    );

    const user = userEvent.setup();
    renderWithQuery(<EstimatorForm onResult={onResult} />);
    await user.click(screen.getByRole("button", { name: /generate estimate/i }));

    await waitFor(() => expect(onResult).toHaveBeenCalled());
    expect(onResult.mock.calls[0][0]).toEqual(expect.objectContaining({ predicted_price: 275000 }));
  });

  it("adds successful submissions to estimator history", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ predicted_price: 286000, model_api_url: "http://model-api:8000", input: defaultHousingFeatures })
      })
    );

    const user = userEvent.setup();
    renderWithQuery(<EstimatorPage />);
    await user.click(screen.getByRole("button", { name: /generate estimate/i }));

    expect(await screen.findAllByText("$286,000")).toHaveLength(3);
    expect(await screen.findByText(/1,550 sq ft \/ 3 beds \/ 2 baths \/ school 7.6/i)).toBeInTheDocument();
    expect(window.localStorage.getItem("csiglobal.estimate-history.v1")).toContain("286000");
  });
});
