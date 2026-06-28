package com.csiglobal.market.model;

public record MarketFilters(
    Integer minBedrooms,
    Integer maxBedrooms,
    Double minBathrooms,
    Double maxBathrooms,
    Double minSchoolRating,
    Double maxSchoolRating,
    Double minDistance,
    Double maxDistance,
    Double minPrice,
    Double maxPrice,
    String sortBy,
    String sortDirection,
    Integer limit) {
  public boolean matches(HousingRecord record) {
    return (minBedrooms == null || record.bedrooms() >= minBedrooms)
        && (maxBedrooms == null || record.bedrooms() <= maxBedrooms)
        && (minBathrooms == null || record.bathrooms() >= minBathrooms)
        && (maxBathrooms == null || record.bathrooms() <= maxBathrooms)
        && (minSchoolRating == null || record.schoolRating() >= minSchoolRating)
        && (maxSchoolRating == null || record.schoolRating() <= maxSchoolRating)
        && (minDistance == null || record.distanceToCityCenter() >= minDistance)
        && (maxDistance == null || record.distanceToCityCenter() <= maxDistance)
        && (minPrice == null || record.price() >= minPrice)
        && (maxPrice == null || record.price() <= maxPrice);
  }
}
