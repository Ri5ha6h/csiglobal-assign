package com.csiglobal.market.model;

import java.util.Map;

public record MarketSummary(
    int totalProperties,
    double averagePrice,
    double minPrice,
    double maxPrice,
    double averageSquareFootage,
    double averageDistanceToCityCenter,
    double averageSchoolRating,
    Map<String, Long> bedroomSegments,
    Map<String, Long> bathroomSegments,
    Map<String, Long> schoolRatingSegments) {}
