package com.csiglobal.market.client;

import com.csiglobal.market.model.HousingFeatures;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;

@Component
public class ModelApiClient {
  private final ObjectMapper objectMapper;
  private final URI predictUri;

  public ModelApiClient(ObjectMapper objectMapper, @Value("${MODEL_API_URL:http://localhost:8000}") String modelApiUrl) {
    this.objectMapper = objectMapper;
    this.predictUri = URI.create(modelApiUrl + "/predict");
  }

  public double predict(HousingFeatures features) {
    PredictionResponse response = sendPredictionRequest(features);

    if (response == null || response.predictions() == null || response.predictions().isEmpty()) {
      throw new IllegalStateException("Model API returned no predictions.");
    }
    return response.predictions().get(0).predictedPrice();
  }

  private PredictionResponse sendPredictionRequest(HousingFeatures features) {
    String body = toJson(features);
    try {
      HttpURLConnection connection = (HttpURLConnection) predictUri.toURL().openConnection();
      connection.setRequestMethod("POST");
      connection.setRequestProperty("Content-Type", MediaType.APPLICATION_JSON_VALUE);
      connection.setRequestProperty("Accept", MediaType.APPLICATION_JSON_VALUE);
      connection.setDoOutput(true);
      byte[] bytes = body.getBytes(java.nio.charset.StandardCharsets.UTF_8);
      connection.setFixedLengthStreamingMode(bytes.length);
      try (OutputStream output = connection.getOutputStream()) {
        output.write(bytes);
      }
      String responseBody = new String(
          (connection.getResponseCode() >= 400 ? connection.getErrorStream() : connection.getInputStream()).readAllBytes(),
          java.nio.charset.StandardCharsets.UTF_8);
      if (connection.getResponseCode() >= 400) {
        throw new IllegalStateException("Model API request failed with status " + connection.getResponseCode() + ": " + responseBody);
      }
      return objectMapper.readValue(responseBody, PredictionResponse.class);
    } catch (IOException exception) {
      throw new IllegalStateException("Unable to call model prediction API.", exception);
    }
  }

  private String toJson(HousingFeatures features) {
    try {
      return objectMapper.writeValueAsString(features);
    } catch (JsonProcessingException exception) {
      throw new IllegalStateException("Unable to serialize model prediction request.", exception);
    }
  }

  private record PredictionResponse(List<PredictionResult> predictions) {}

  private record PredictionResult(@JsonProperty("input_index") int inputIndex,
      @JsonProperty("predicted_price") double predictedPrice) {}
}
