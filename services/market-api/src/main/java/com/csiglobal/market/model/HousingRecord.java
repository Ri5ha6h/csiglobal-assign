package com.csiglobal.market.model;

public record HousingRecord(
    int id,
    int squareFootage,
    int bedrooms,
    double bathrooms,
    int yearBuilt,
    int lotSize,
    double distanceToCityCenter,
    double schoolRating,
    double price) {}
