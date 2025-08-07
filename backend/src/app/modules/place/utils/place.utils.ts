import { Place } from "@prisma/client";
import { GroupByCountry } from "../types/place.types";

export const thumbnailOfCountry = <T extends keyof Place>(
  places: Place[],
  c: GroupByCountry,
  prop: T,
) => {
  return places
    .filter((place) => place.country === c.country)
    .map((country) => country[prop]);
};

/**
 * @description Helper function to get specific props from places array
 * @param {Place[]} places - Array of places
 * @param {string} target - Target city or country
 * @param {keyof Place} prop - Property to get
 * @param {'city' | 'country'} [by='city'] - By city or country
 * @returns {any[]} Array of props
 */
export const getPropsByCityOrCountry = <T extends keyof Place>(
  places: Place[],
  target: string,
  prop: T,
  by: "city" | "country" = "city",
): any[] => {
  return places
    .filter((place) =>
      by === "city" ? target === place.city : target === place.country,
    )
    .map((place) => place[prop]);
};
