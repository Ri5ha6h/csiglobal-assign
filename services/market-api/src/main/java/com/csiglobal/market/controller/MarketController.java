package com.csiglobal.market.controller;

import com.csiglobal.market.model.HousingRecord;
import com.csiglobal.market.model.MarketFilters;
import com.csiglobal.market.model.MarketSummary;
import com.csiglobal.market.service.MarketAnalysisService;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
public class MarketController {
  private final MarketAnalysisService analysisService;

  public MarketController(MarketAnalysisService analysisService) {
    this.analysisService = analysisService;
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

  private MarketFilters filters(Integer minBedrooms, Integer maxBedrooms, Double minBathrooms, Double maxBathrooms,
      Double minSchoolRating, Double maxSchoolRating, Double minDistance, Double maxDistance, Double minPrice,
      Double maxPrice, String sortBy, String sortDirection, Integer limit) {
    return new MarketFilters(minBedrooms, maxBedrooms, minBathrooms, maxBathrooms, minSchoolRating, maxSchoolRating, minDistance, maxDistance, minPrice, maxPrice, sortBy, sortDirection, limit);
  }
}
