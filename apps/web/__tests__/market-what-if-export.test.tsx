import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ExportActions } from "@/components/market/ExportActions";
import { WhatIfTool } from "@/components/market/WhatIfTool";

describe("market what-if and exports", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders a Java-backed what-if prediction result", async () => {
    const user = userEvent.setup();
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ predictedPrice: 312500, features: {} })
    } as Response);

    render(<WhatIfTool />);
    await user.click(screen.getByRole("button", { name: /run what-if/i }));

    expect(await screen.findByText("$312,500")).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(new URL("http://localhost:8080/market/what-if"), expect.objectContaining({ method: "POST" }));
  });

  it("includes active filters in CSV and PDF export links", () => {
    render(<ExportActions filters={{ minBedrooms: 4, minSchoolRating: 8.5, maxPrice: 400000 }} />);

    const csv = screen.getByRole("link", { name: /download csv/i });
    const pdf = screen.getByRole("link", { name: /download pdf/i });

    expect(csv).toHaveAttribute("href", expect.stringContaining("/market/export.csv?"));
    expect(csv).toHaveAttribute("href", expect.stringContaining("minBedrooms=4"));
    expect(csv).toHaveAttribute("href", expect.stringContaining("minSchoolRating=8.5"));
    expect(pdf).toHaveAttribute("href", expect.stringContaining("/market/export.pdf?"));
    expect(pdf).toHaveAttribute("href", expect.stringContaining("maxPrice=400000"));
  });
});
