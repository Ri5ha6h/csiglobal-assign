package com.csiglobal.market.service;

import com.csiglobal.market.model.HousingRecord;
import com.csiglobal.market.model.MarketFilters;
import com.csiglobal.market.model.MarketSummary;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

@Service
public class MarketAnalysisService {
  private final HousingDatasetService datasetService;

  public MarketAnalysisService(HousingDatasetService datasetService) {
    this.datasetService = datasetService;
  }

  @Cacheable("marketSummary")
  public MarketSummary summarize(MarketFilters filters) {
    List<HousingRecord> rows = properties(filters, false);
    if (rows.isEmpty()) {
      return new MarketSummary(0, 0, 0, 0, 0, 0, 0, Map.of(), Map.of(), Map.of());
    }
    return new MarketSummary(
        rows.size(),
        average(rows, HousingRecord::price),
        rows.stream().mapToDouble(HousingRecord::price).min().orElse(0),
        rows.stream().mapToDouble(HousingRecord::price).max().orElse(0),
        average(rows, row -> (double) row.squareFootage()),
        average(rows, HousingRecord::distanceToCityCenter),
        average(rows, HousingRecord::schoolRating),
        segment(rows, row -> row.bedrooms() + " bedrooms"),
        segment(rows, row -> formatNumber(row.bathrooms()) + " baths"),
        segment(rows, this::schoolRatingBand));
  }

  @Cacheable("marketProperties")
  public List<HousingRecord> properties(MarketFilters filters) {
    return properties(filters, true);
  }

  private List<HousingRecord> properties(MarketFilters filters, boolean applyLimit) {
    MarketFilters safeFilters = filters == null ? emptyFilters() : filters;
    Comparator<HousingRecord> comparator = comparatorFor(safeFilters.sortBy());
    if ("desc".equalsIgnoreCase(safeFilters.sortDirection())) {
      comparator = comparator.reversed();
    }
    int limit = safeFilters.limit() == null || safeFilters.limit() < 1 ? 100 : Math.min(safeFilters.limit(), 250);
    var stream = datasetService.allRecords().stream().filter(safeFilters::matches).sorted(comparator);
    if (applyLimit) {
      stream = stream.limit(limit);
    }
    return stream.toList();
  }

  private MarketFilters emptyFilters() {
    return new MarketFilters(null, null, null, null, null, null, null, null, null, null, "price", "desc", 100);
  }

  private Comparator<HousingRecord> comparatorFor(String sortBy) {
    return switch (sortBy == null ? "price" : sortBy) {
      case "squareFootage" -> Comparator.comparingInt(HousingRecord::squareFootage);
      case "bedrooms" -> Comparator.comparingInt(HousingRecord::bedrooms);
      case "bathrooms" -> Comparator.comparingDouble(HousingRecord::bathrooms);
      case "schoolRating" -> Comparator.comparingDouble(HousingRecord::schoolRating);
      case "distanceToCityCenter" -> Comparator.comparingDouble(HousingRecord::distanceToCityCenter);
      case "yearBuilt" -> Comparator.comparingInt(HousingRecord::yearBuilt);
      default -> Comparator.comparingDouble(HousingRecord::price);
    };
  }

  private double average(List<HousingRecord> rows, Function<HousingRecord, Double> mapper) {
    return rows.stream().map(mapper).mapToDouble(Double::doubleValue).average().orElse(0);
  }

  private Map<String, Long> segment(List<HousingRecord> rows, Function<HousingRecord, String> classifier) {
    return rows.stream().collect(Collectors.groupingBy(classifier, TreeMap::new, Collectors.counting()));
  }

  private String schoolRatingBand(HousingRecord record) {
    if (record.schoolRating() >= 8.5) {
      return "8.5+ elite";
    }
    if (record.schoolRating() >= 7.5) {
      return "7.5-8.4 strong";
    }
    return "below 7.5 emerging";
  }

  private String formatNumber(double value) {
    return value == Math.rint(value) ? Integer.toString((int) value) : Double.toString(value);
  }
}
