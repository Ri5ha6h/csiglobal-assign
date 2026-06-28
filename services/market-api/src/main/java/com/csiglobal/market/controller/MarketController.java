package com.csiglobal.market.controller;

import com.csiglobal.market.client.ModelApiClient;
import com.csiglobal.market.model.HousingFeatures;
import com.csiglobal.market.model.HousingRecord;
import com.csiglobal.market.model.MarketFilters;
import com.csiglobal.market.model.MarketSummary;
import com.csiglobal.market.model.WhatIfPrediction;
import com.csiglobal.market.service.ExportService;
import com.csiglobal.market.service.MarketAnalysisService;
import jakarta.validation.Valid;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
@CrossOrigin(origins = {"http://localhost:3000", "http://127.0.0.1:3000"})
public class MarketController {
  private final MarketAnalysisService analysisService;
  private final ModelApiClient modelApiClient;
  private final ExportService exportService;

  public MarketController(MarketAnalysisService analysisService, ModelApiClient modelApiClient, ExportService exportService) {
    this.analysisService = analysisService;
    this.modelApiClient = modelApiClient;
    this.exportService = exportService;
  }

  @GetMapping("/health")
  public Map<String, Object> health() {
    return Map.of("status", "ok", "service", "market-api", "timestamp", Instant.now().toString());
  }

  @GetMapping("/market/summary")
  public MarketSummary summary(@RequestParam(required = false) Integer minBedrooms,
      @RequestParam(required = false) Integer maxBedrooms,
      @RequestParam(required = false) Double minBathrooms,
      @RequestParam(required = false) Double maxBathrooms,
      @RequestParam(required = false) Double minSchoolRating,
      @RequestParam(required = false) Double maxSchoolRating,
      @RequestParam(required = false) Double minDistance,
      @RequestParam(required = false) Double maxDistance,
      @RequestParam(required = false) Double minPrice,
      @RequestParam(required = false) Double maxPrice,
      @RequestParam(defaultValue = "price") String sortBy,
      @RequestParam(defaultValue = "desc") String sortDirection,
      @RequestParam(defaultValue = "100") Integer limit) {
    return analysisService.summarize(filters(minBedrooms, maxBedrooms, minBathrooms, maxBathrooms, minSchoolRating, maxSchoolRating, minDistance, maxDistance, minPrice, maxPrice, sortBy, sortDirection, limit));
  }

  @GetMapping("/market/properties")
  public List<HousingRecord> properties(@RequestParam(required = false) Integer minBedrooms,
      @RequestParam(required = false) Integer maxBedrooms,
      @RequestParam(required = false) Double minBathrooms,
      @RequestParam(required = false) Double maxBathrooms,
      @RequestParam(required = false) Double minSchoolRating,
      @RequestParam(required = false) Double maxSchoolRating,
      @RequestParam(required = false) Double minDistance,
      @RequestParam(required = false) Double maxDistance,
      @RequestParam(required = false) Double minPrice,
      @RequestParam(required = false) Double maxPrice,
      @RequestParam(defaultValue = "price") String sortBy,
      @RequestParam(defaultValue = "desc") String sortDirection,
      @RequestParam(defaultValue = "100") Integer limit) {
    return analysisService.properties(filters(minBedrooms, maxBedrooms, minBathrooms, maxBathrooms, minSchoolRating, maxSchoolRating, minDistance, maxDistance, minPrice, maxPrice, sortBy, sortDirection, limit));
  }

  @PostMapping("/market/what-if")
  public WhatIfPrediction whatIf(@Valid @RequestBody HousingFeatures features) {
    return new WhatIfPrediction(features, modelApiClient.predict(features));
  }

  @GetMapping("/market/export.csv")
  public ResponseEntity<byte[]> exportCsv(@RequestParam(required = false) Integer minBedrooms,
      @RequestParam(required = false) Integer maxBedrooms,
      @RequestParam(required = false) Double minBathrooms,
      @RequestParam(required = false) Double maxBathrooms,
      @RequestParam(required = false) Double minSchoolRating,
      @RequestParam(required = false) Double maxSchoolRating,
      @RequestParam(required = false) Double minDistance,
      @RequestParam(required = false) Double maxDistance,
      @RequestParam(required = false) Double minPrice,
      @RequestParam(required = false) Double maxPrice,
      @RequestParam(defaultValue = "price") String sortBy,
      @RequestParam(defaultValue = "desc") String sortDirection,
      @RequestParam(defaultValue = "250") Integer limit) {
    List<HousingRecord> rows = analysisService.properties(filters(minBedrooms, maxBedrooms, minBathrooms, maxBathrooms, minSchoolRating, maxSchoolRating, minDistance, maxDistance, minPrice, maxPrice, sortBy, sortDirection, limit));
    return downloadable(exportService.toCsv(rows), "market-export.csv", "text/csv");
  }

  @GetMapping("/market/export.pdf")
  public ResponseEntity<byte[]> exportPdf(@RequestParam(required = false) Integer minBedrooms,
      @RequestParam(required = false) Integer maxBedrooms,
      @RequestParam(required = false) Double minBathrooms,
      @RequestParam(required = false) Double maxBathrooms,
      @RequestParam(required = false) Double minSchoolRating,
      @RequestParam(required = false) Double maxSchoolRating,
      @RequestParam(required = false) Double minDistance,
      @RequestParam(required = false) Double maxDistance,
      @RequestParam(required = false) Double minPrice,
      @RequestParam(required = false) Double maxPrice,
      @RequestParam(defaultValue = "price") String sortBy,
      @RequestParam(defaultValue = "desc") String sortDirection,
      @RequestParam(defaultValue = "250") Integer limit) {
    List<HousingRecord> rows = analysisService.properties(filters(minBedrooms, maxBedrooms, minBathrooms, maxBathrooms, minSchoolRating, maxSchoolRating, minDistance, maxDistance, minPrice, maxPrice, sortBy, sortDirection, limit));
    return downloadable(exportService.toPdf(rows), "market-export.pdf", MediaType.APPLICATION_PDF_VALUE);
  }

  private ResponseEntity<byte[]> downloadable(byte[] body, String filename, String contentType) {
    return ResponseEntity.ok()
        .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename(filename).build().toString())
        .contentType(MediaType.parseMediaType(contentType))
        .body(body);
  }

  private MarketFilters filters(Integer minBedrooms, Integer maxBedrooms, Double minBathrooms, Double maxBathrooms,
      Double minSchoolRating, Double maxSchoolRating, Double minDistance, Double maxDistance, Double minPrice,
      Double maxPrice, String sortBy, String sortDirection, Integer limit) {
    return new MarketFilters(minBedrooms, maxBedrooms, minBathrooms, maxBathrooms, minSchoolRating, maxSchoolRating, minDistance, maxDistance, minPrice, maxPrice, sortBy, sortDirection, limit);
  }
}
