import { z } from "zod";

export const housingFeaturesSchema = z.object({
  square_footage: z.coerce.number().positive("Square footage must be greater than zero."),
  bedrooms: z.coerce.number().int("Bedrooms must be a whole number.").positive("Bedrooms must be greater than zero."),
  bathrooms: z.coerce.number().positive("Bathrooms must be greater than zero."),
  year_built: z.coerce
    .number()
    .int("Year built must be a whole number.")
    .min(1800, "Year built must be 1800 or later.")
    .max(2100, "Year built must be 2100 or earlier."),
  lot_size: z.coerce.number().positive("Lot size must be greater than zero."),
  distance_to_city_center: z.coerce.number().nonnegative("Distance cannot be negative."),
  school_rating: z.coerce.number().min(0, "School rating cannot be below 0.").max(10, "School rating cannot be above 10.")
});

export type HousingFeatures = z.infer<typeof housingFeaturesSchema>;

export const featureFields: Array<{
  name: keyof HousingFeatures;
  label: string;
  helper: string;
  step: string;
}> = [
  { name: "square_footage", label: "Square footage", helper: "Interior living area", step: "1" },
  { name: "bedrooms", label: "Bedrooms", helper: "Whole rooms only", step: "1" },
  { name: "bathrooms", label: "Bathrooms", helper: "Decimals are supported", step: "0.5" },
  { name: "year_built", label: "Year built", helper: "Between 1800 and 2100", step: "1" },
  { name: "lot_size", label: "Lot size", helper: "Use the dataset's square-foot units", step: "1" },
  { name: "distance_to_city_center", label: "Distance to city center", helper: "Miles from downtown", step: "0.1" },
  { name: "school_rating", label: "School rating", helper: "0 to 10 rating", step: "0.1" }
];

export const defaultHousingFeatures: HousingFeatures = {
  square_footage: 1550,
  bedrooms: 3,
  bathrooms: 2,
  year_built: 1997,
  lot_size: 6800,
  distance_to_city_center: 4.1,
  school_rating: 7.6
};
