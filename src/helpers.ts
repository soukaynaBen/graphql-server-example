import type { Amenity } from "./types.ts";

export const validateFullAmenities = (amenityList: Amenity[]) => amenityList.some(hasOwnPropertyName)

const hasOwnPropertyName = (amenity: Amenity): boolean => "name" in amenity