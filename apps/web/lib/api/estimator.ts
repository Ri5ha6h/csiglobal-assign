import { HousingFeatures } from "@/lib/housing-schema";

export type EstimateResponse = {
  predicted_price: number;
  input: HousingFeatures;
  model_api_url: string;
};

export class EstimatorApiError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "EstimatorApiError";
  }
}

const estimatorApiUrl = process.env.NEXT_PUBLIC_ESTIMATOR_API_URL ?? process.env.ESTIMATOR_API_URL ?? "http://localhost:8001";

export async function requestEstimate(features: HousingFeatures): Promise<EstimateResponse> {
  const response = await fetch(`${estimatorApiUrl}/estimate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(features)
  });

  if (!response.ok) {
    let message = "Estimator service is unavailable. Please try again.";
    try {
      const body = (await response.json()) as { detail?: string };
      message = body.detail ?? message;
    } catch {
      // Keep the generic message if the backend returns non-JSON content.
    }
    throw new EstimatorApiError(message, response.status);
  }

  return response.json() as Promise<EstimateResponse>;
}
